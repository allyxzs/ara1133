// demo.ts — deterministic offline demo (fictional workstation, fixed date)
// plus the trilingual text report used by the CLI (--lang en|pt|es).
import { avaliar } from "./postura.ts";
import type { Avaliacao, EstacaoEntrada } from "./postura.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const ESTACAO_DEMO: EstacaoEntrada = {
  name: "Demo desk",
  screenDistanceCm: 42,
  elbowAngleDeg: 125,
  feetSupported: false,
  lumbarSupport: true,
  kneeAngleDeg: 78,
  breaksPerHour: 1,
  mouseCloseToBody: false,
  screenGlare: true,
};

export function executarDemo(): Avaliacao {
  return avaliar(ESTACAO_DEMO, DATA_REFERENCIA);
}

export type IdiomaCli = "en" | "pt" | "es";

const TEXTOS = {
  en: {
    titulo: "ARA 1133 Posture Support",
    demo: "demo (fictional workstation)",
    avaliacaoDe: "assessment of",
    score: "Ergonomic score",
    componentes: "Components (score / weight / points lost):",
    prioridades: "Priorities (most points lost first):",
    nenhuma: "  none — every component at full marks.",
    pontos: "pts lost", peso: "weight",
    faixa: { "good": "good", "fair": "fair", "needs-attention": "needs attention" },
    comp: {
      "screen-distance": "Screen distance", "elbow-angle": "Elbow angle",
      "feet-support": "Feet support", "lumbar-support": "Lumbar support",
      "knee-angle": "Knee angle", "breaks": "Breaks per hour",
      "mouse-position": "Mouse position", "screen-glare": "Screen glare",
    },
    fix: {
      "fix-screen-distance": "Move the screen to about an arm's length (50–80 cm).",
      "fix-elbow-angle": "Bring elbows near your body, roughly 85–110°.",
      "fix-feet-support": "Support your feet flat on the floor or a footrest.",
      "fix-lumbar-support": "Add lumbar support so your lower back rests on the chair.",
      "fix-knee-angle": "Adjust chair height so knees sit around 90–110°.",
      "fix-breaks": "Take at least two short breaks or position changes per hour.",
      "fix-mouse-position": "Bring the mouse close to your body; avoid reaching forward.",
      "fix-screen-glare": "Reduce screen glare: reposition the screen or the light source.",
    },
    ressalva: [
      "Note: practical ergonomic support only — this does not replace a",
      "health professional and is not medical advice or a diagnosis.",
      "Persistent pain, tingling/numbness or weakness: see a health",
      "professional.",
    ],
  },
  pt: {
    titulo: "ARA 1133 Apoio de Postura",
    demo: "demo (estação fictícia)",
    avaliacaoDe: "avaliação de",
    score: "Nota ergonômica",
    componentes: "Componentes (nota / peso / pontos perdidos):",
    prioridades: "Prioridades (mais pontos perdidos primeiro):",
    nenhuma: "  nenhuma — todos os componentes com nota máxima.",
    pontos: "pts perdidos", peso: "peso",
    faixa: { "good": "boa", "fair": "regular", "needs-attention": "precisa de atenção" },
    comp: {
      "screen-distance": "Distância da tela", "elbow-angle": "Ângulo do cotovelo",
      "feet-support": "Apoio dos pés", "lumbar-support": "Apoio lombar",
      "knee-angle": "Ângulo dos joelhos", "breaks": "Pausas por hora",
      "mouse-position": "Posição do mouse", "screen-glare": "Reflexo na tela",
    },
    fix: {
      "fix-screen-distance": "Afaste a tela para cerca de um braço de distância (50–80 cm).",
      "fix-elbow-angle": "Traga os cotovelos para perto do corpo, cerca de 85–110°.",
      "fix-feet-support": "Apoie os pés inteiros no chão ou num apoio para pés.",
      "fix-lumbar-support": "Adicione apoio lombar para as costas descansarem na cadeira.",
      "fix-knee-angle": "Ajuste a altura da cadeira para joelhos em torno de 90–110°.",
      "fix-breaks": "Faça pelo menos duas pausas curtas ou mudanças de posição por hora.",
      "fix-mouse-position": "Traga o mouse para perto do corpo; evite alcançar para a frente.",
      "fix-screen-glare": "Reduza o reflexo: reposicione a tela ou a fonte de luz.",
    },
    ressalva: [
      "Nota: só apoio ergonômico prático — isto não substitui um",
      "profissional de saúde e não é aconselhamento médico nem diagnóstico.",
      "Dor persistente, formigamento/dormência ou fraqueza: procure um",
      "profissional de saúde.",
    ],
  },
  es: {
    titulo: "ARA 1133 Apoyo de Postura",
    demo: "demo (estación ficticia)",
    avaliacaoDe: "evaluación de",
    score: "Nota ergonómica",
    componentes: "Componentes (nota / peso / puntos perdidos):",
    prioridades: "Prioridades (más puntos perdidos primero):",
    nenhuma: "  ninguna — todos los componentes con nota máxima.",
    pontos: "pts perdidos", peso: "peso",
    faixa: { "good": "buena", "fair": "regular", "needs-attention": "necesita atención" },
    comp: {
      "screen-distance": "Distancia de la pantalla", "elbow-angle": "Ángulo del codo",
      "feet-support": "Apoyo de los pies", "lumbar-support": "Apoyo lumbar",
      "knee-angle": "Ángulo de las rodillas", "breaks": "Pausas por hora",
      "mouse-position": "Posición del ratón", "screen-glare": "Reflejo en la pantalla",
    },
    fix: {
      "fix-screen-distance": "Aleja la pantalla a cerca de un brazo de distancia (50–80 cm).",
      "fix-elbow-angle": "Acerca los codos al cuerpo, alrededor de 85–110°.",
      "fix-feet-support": "Apoya los pies completos en el suelo o en un reposapiés.",
      "fix-lumbar-support": "Añade apoyo lumbar para que la espalda descanse en la silla.",
      "fix-knee-angle": "Ajusta la altura de la silla para rodillas en torno a 90–110°.",
      "fix-breaks": "Haz al menos dos pausas cortas o cambios de posición por hora.",
      "fix-mouse-position": "Acerca el ratón al cuerpo; evita alcanzar hacia adelante.",
      "fix-screen-glare": "Reduce el reflejo: reposiciona la pantalla o la fuente de luz.",
    },
    ressalva: [
      "Nota: solo apoyo ergonómico práctico — esto no reemplaza a un",
      "profesional de salud y no es consejo médico ni diagnóstico.",
      "Dolor persistente, hormigueo/entumecimiento o debilidad: consulta a",
      "un profesional de salud.",
    ],
  },
} as const;

export function relatorio(a: Avaliacao, lang: IdiomaCli = "en", titulo?: string): string {
  const t = TEXTOS[lang];
  const cab = titulo ?? (a.referenceDate ? `${t.demo} (${a.referenceDate})` : a.name);
  const lines = [
    `${t.titulo} — ${cab}`,
    `${t.score}: ${a.score}/100 (${t.faixa[a.band]})`,
    "",
    t.componentes,
    ...a.components.map((c) =>
      `  ${t.comp[c.code].padEnd(22)} ${String(c.score).padStart(6)}/100  ${t.peso}=${c.weight}  -${c.pointsLost}  ${t.faixa[c.band]}`),
    "",
    t.prioridades,
    ...(a.priorities.length
      ? a.priorities.map((p, i) =>
          `  ${i + 1}. [${p.code}] -${p.pointsLost} ${t.pontos} — ${t.fix[p.code as keyof typeof t.fix] ?? p.code}`)
      : [t.nenhuma]),
    "",
    ...t.ressalva,
  ];
  return lines.join("\n") + "\n";
}

export function relatorioDemo(lang: IdiomaCli = "en"): string {
  return relatorio(executarDemo(), lang);
}
