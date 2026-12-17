// postura.ts — core of ARA 1133 Posture Support (Apoio de Postura).
// Pure, deterministic, offline. Turns a workstation description supplied
// by the user (screen distance, elbow/knee angles, feet and lumbar
// support, breaks, mouse position, screen glare) into a component score
// (0–100 each), a weighted overall score, a band and priorities ordered
// by weighted points lost, with stable translatable codes.
//
// It is practical ergonomic support only — NOT medical advice and NOT a
// diagnosis. It does not replace a health professional. Persistent pain,
// tingling/numbness or weakness means: see a health professional.

export type Faixa = "good" | "fair" | "needs-attention";
export type ComponenteCodigo =
  | "screen-distance" | "elbow-angle" | "feet-support" | "lumbar-support"
  | "knee-angle" | "breaks" | "mouse-position" | "screen-glare";

export interface EstacaoEntrada {
  name?: string;
  screenDistanceCm: number;   // eyes to screen, cm
  elbowAngleDeg: number;      // inner elbow angle while typing
  feetSupported: boolean;     // feet flat on floor or footrest
  lumbarSupport: boolean;     // lower back supported by the chair
  kneeAngleDeg: number;       // inner knee angle while seated
  breaksPerHour: number;      // short breaks / position changes per hour
  mouseCloseToBody: boolean;  // mouse near the body, not reaching forward
  screenGlare: boolean;       // reflections/glare on the screen
}

export interface Componente {
  code: ComponenteCodigo;
  score: number;              // 0..100
  weight: number;             // points of the overall score (sum = 100)
  weightedPoints: number;     // score * weight / 100
  pointsLost: number;         // weight - weightedPoints
  band: Faixa;
  value: number | boolean;    // the input value behind the score
}

export interface Prioridade {
  code: string;               // stable translatable code, e.g. fix-feet-support
  component: ComponenteCodigo;
  score: number;
  pointsLost: number;         // weighted points lost (ordering key)
  detail: string;             // stable machine-readable detail + numbers
}

export interface Avaliacao {
  name: string;
  referenceDate: string | null;
  input: Required<Omit<EstacaoEntrada, "name">>;
  score: number;              // 0..100 weighted
  band: Faixa;
  components: Componente[];
  priorities: Prioridade[];   // most weighted points lost first
  weakestComponent: ComponenteCodigo;
  strongestComponent: ComponenteCodigo;
}

export class ErroPostura extends Error {}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round2 = (v: number) => Math.round(v * 100) / 100;

export function faixa(score: number): Faixa {
  return score >= 80 ? "good" : score >= 60 ? "fair" : "needs-attention";
}

// Ideal-range scoring: 100 inside [lo, hi], linear taper outside.
function faixaIdeal(v: number, lo: number, hi: number, perdaAbaixo: number, perdaAcima: number): number {
  if (v >= lo && v <= hi) return 100;
  if (v < lo) return clamp(100 - (lo - v) * perdaAbaixo, 0, 100);
  return clamp(100 - (v - hi) * perdaAcima, 0, 100);
}

export const PESOS: Record<ComponenteCodigo, number> = {
  "screen-distance": 18,
  "elbow-angle": 16,
  "feet-support": 10,
  "lumbar-support": 14,
  "knee-angle": 12,
  "breaks": 14,
  "mouse-position": 8,
  "screen-glare": 8,
};

export const ORDEM: ComponenteCodigo[] = [
  "screen-distance", "elbow-angle", "feet-support", "lumbar-support",
  "knee-angle", "breaks", "mouse-position", "screen-glare",
];

function numero(v: unknown, campo: string): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroPostura(`field "${campo}" must be a finite number`);
  return v;
}
function booleano(v: unknown, campo: string): boolean {
  if (typeof v !== "boolean")
    throw new ErroPostura(`field "${campo}" must be true or false`);
  return v;
}

export function validarEstacao(raw: unknown): EstacaoEntrada {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw))
    throw new ErroPostura("input must be a JSON object describing the workstation");
  let p = raw as Record<string, unknown>;
  // Accept {"workstation": {...}} / {"station": {...}} wrappers too.
  for (const chave of ["workstation", "station", "estacao"]) {
    const inner = p[chave];
    if (inner !== null && typeof inner === "object" && !Array.isArray(inner)) {
      p = inner as Record<string, unknown>;
      break;
    }
  }
  const e: EstacaoEntrada = {
    name: typeof p.name === "string" && p.name.trim() ? p.name.trim() : undefined,
    screenDistanceCm: numero(p.screenDistanceCm, "screenDistanceCm"),
    elbowAngleDeg: numero(p.elbowAngleDeg, "elbowAngleDeg"),
    feetSupported: booleano(p.feetSupported, "feetSupported"),
    lumbarSupport: booleano(p.lumbarSupport, "lumbarSupport"),
    kneeAngleDeg: numero(p.kneeAngleDeg, "kneeAngleDeg"),
    breaksPerHour: numero(p.breaksPerHour, "breaksPerHour"),
    mouseCloseToBody: booleano(p.mouseCloseToBody, "mouseCloseToBody"),
    screenGlare: booleano(p.screenGlare, "screenGlare"),
  };
  if (e.screenDistanceCm < 20 || e.screenDistanceCm > 200)
    throw new ErroPostura("screenDistanceCm must be 20..200");
  if (e.elbowAngleDeg < 30 || e.elbowAngleDeg > 180)
    throw new ErroPostura("elbowAngleDeg must be 30..180");
  if (e.kneeAngleDeg < 30 || e.kneeAngleDeg > 180)
    throw new ErroPostura("kneeAngleDeg must be 30..180");
  if (e.breaksPerHour < 0 || e.breaksPerHour > 12)
    throw new ErroPostura("breaksPerHour must be 0..12");
  return e;
}

export function pontuarComponentes(e: EstacaoEntrada): Componente[] {
  const brutos: Record<ComponenteCodigo, { score: number; value: number | boolean; detail: string }> = {
    // Screen about an arm's length away: 50–80 cm ideal.
    "screen-distance": {
      score: faixaIdeal(e.screenDistanceCm, 50, 80, 3, 1.5),
      value: e.screenDistanceCm, detail: `screenDistanceCm=${e.screenDistanceCm} ideal=50..80`,
    },
    // Elbows near the body, roughly a right angle: 85–110°.
    "elbow-angle": {
      score: faixaIdeal(e.elbowAngleDeg, 85, 110, 2.5, 2.5),
      value: e.elbowAngleDeg, detail: `elbowAngleDeg=${e.elbowAngleDeg} ideal=85..110`,
    },
    "feet-support": {
      score: e.feetSupported ? 100 : 20,
      value: e.feetSupported, detail: `feetSupported=${e.feetSupported}`,
    },
    "lumbar-support": {
      score: e.lumbarSupport ? 100 : 30,
      value: e.lumbarSupport, detail: `lumbarSupport=${e.lumbarSupport}`,
    },
    // Knees roughly level with hips: 90–110°.
    "knee-angle": {
      score: faixaIdeal(e.kneeAngleDeg, 90, 110, 2.5, 2.5),
      value: e.kneeAngleDeg, detail: `kneeAngleDeg=${e.kneeAngleDeg} ideal=90..110`,
    },
    // Two short breaks / position changes per hour reaches full marks.
    "breaks": {
      score: clamp(20 + 40 * e.breaksPerHour, 0, 100),
      value: e.breaksPerHour, detail: `breaksPerHour=${e.breaksPerHour} ideal>=2`,
    },
    "mouse-position": {
      score: e.mouseCloseToBody ? 100 : 30,
      value: e.mouseCloseToBody, detail: `mouseCloseToBody=${e.mouseCloseToBody}`,
    },
    "screen-glare": {
      score: e.screenGlare ? 30 : 100,
      value: e.screenGlare, detail: `screenGlare=${e.screenGlare}`,
    },
  };
  return ORDEM.map((code) => {
    const b = brutos[code];
    const score = round2(b.score);
    const weight = PESOS[code];
    const weightedPoints = round2((score * weight) / 100);
    return {
      code, score, weight, weightedPoints,
      pointsLost: round2(weight - weightedPoints),
      band: faixa(score), value: b.value,
    };
  });
}

export function avaliar(raw: unknown, referenceDate: string | null = null): Avaliacao {
  const e = validarEstacao(raw);
  const components = pontuarComponentes(e);
  const score = round2(components.reduce((s, c) => s + c.weightedPoints, 0));
  const priorities: Prioridade[] = components
    .filter((c) => c.score < 100)
    .map((c) => ({
      code: `fix-${c.code}`,
      component: c.code,
      score: c.score,
      pointsLost: c.pointsLost,
      detail: `${c.code} score=${c.score} pointsLost=${c.pointsLost}`,
    }))
    // Most weighted points lost first; component order breaks ties.
    .sort((a, b) => b.pointsLost - a.pointsLost || ORDEM.indexOf(a.component) - ORDEM.indexOf(b.component));
  const ordenados = [...components].sort((a, b) => a.score - b.score);
  const { name, ...input } = e;
  return {
    name: name ?? "workstation",
    referenceDate,
    input,
    score,
    band: faixa(score),
    components,
    priorities,
    weakestComponent: ordenados[0].code,
    strongestComponent: ordenados[ordenados.length - 1].code,
  };
}
