import { test } from "node:test";
import assert from "node:assert/strict";
import { avaliar, faixa, ErroPostura, PESOS } from "../src/postura.ts";
import { executarDemo, relatorio, relatorioDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

const PERFEITA = {
  screenDistanceCm: 65, elbowAngleDeg: 95, feetSupported: true,
  lumbarSupport: true, kneeAngleDeg: 100, breaksPerHour: 2,
  mouseCloseToBody: true, screenGlare: false,
};

test("perfect workstation scores 100, band good, no priorities", () => {
  const a = avaliar(PERFEITA);
  assert.equal(a.score, 100);
  assert.equal(a.band, "good");
  assert.equal(a.priorities.length, 0);
  assert.ok(a.components.every((c) => c.score === 100 && c.pointsLost === 0));
});

test("weights sum to 100 and every component is 0..100", () => {
  assert.equal(Object.values(PESOS).reduce((s, w) => s + w, 0), 100);
  const a = executarDemo();
  assert.equal(a.components.length, 8);
  for (const c of a.components) assert.ok(c.score >= 0 && c.score <= 100);
});

test("demo is deterministic: score 61.28, fair, fixed date", () => {
  const a = executarDemo();
  assert.equal(a.score, 61.28);
  assert.equal(a.band, "fair");
  assert.equal(a.referenceDate, "2026-12-17");
  assert.deepEqual(executarDemo(), a);
});

test("priorities are ordered by weighted points lost, feet first in demo", () => {
  const a = executarDemo();
  assert.equal(a.priorities[0].code, "fix-feet-support");
  assert.equal(a.priorities[0].pointsLost, 8);
  for (let i = 1; i < a.priorities.length; i++)
    assert.ok(a.priorities[i - 1].pointsLost >= a.priorities[i].pointsLost);
  // lumbar support is perfect in the demo, so it is not a priority.
  assert.ok(!a.priorities.some((p) => p.component === "lumbar-support"));
  assert.equal(a.weakestComponent, "feet-support");
});

test("component scoring: ideal ranges, tapers and booleans", () => {
  const comp = (patch: object, code: string) =>
    avaliar({ ...PERFEITA, ...patch }).components.find((c) => c.code === code)!.score;
  assert.equal(comp({ screenDistanceCm: 50 }, "screen-distance"), 100);
  assert.equal(comp({ screenDistanceCm: 42 }, "screen-distance"), 76);
  assert.equal(comp({ elbowAngleDeg: 125 }, "elbow-angle"), 62.5);
  assert.equal(comp({ kneeAngleDeg: 78 }, "knee-angle"), 70);
  assert.equal(comp({ breaksPerHour: 0 }, "breaks"), 20);
  assert.equal(comp({ breaksPerHour: 1 }, "breaks"), 60);
  assert.equal(comp({ breaksPerHour: 4 }, "breaks"), 100);
  assert.equal(comp({ feetSupported: false }, "feet-support"), 20);
  assert.equal(comp({ screenGlare: true }, "screen-glare"), 30);
});

test("bands: good >= 80, fair >= 60, else needs-attention", () => {
  assert.equal(faixa(80), "good");
  assert.equal(faixa(79.9), "fair");
  assert.equal(faixa(60), "fair");
  assert.equal(faixa(59.9), "needs-attention");
  const ruim = avaliar({
    screenDistanceCm: 30, elbowAngleDeg: 150, feetSupported: false,
    lumbarSupport: false, kneeAngleDeg: 60, breaksPerHour: 0,
    mouseCloseToBody: false, screenGlare: true,
  });
  assert.equal(ruim.band, "needs-attention");
  assert.ok(ruim.score < 60);
});

test("wrapper {workstation:{...}} accepted; name kept", () => {
  const a = avaliar({ workstation: { name: "Home desk", ...PERFEITA } });
  assert.equal(a.name, "Home desk");
  assert.equal(a.score, 100);
});

test("invalid input is rejected with a named field", () => {
  assert.throws(() => avaliar(null), ErroPostura);
  assert.throws(() => avaliar({ ...PERFEITA, screenDistanceCm: 5 }), /screenDistanceCm/);
  assert.throws(() => avaliar({ ...PERFEITA, elbowAngleDeg: "x" }), /elbowAngleDeg/);
  assert.throws(() => avaliar({ ...PERFEITA, feetSupported: "yes" }), /feetSupported/);
  const { breaksPerHour, ...semPausas } = PERFEITA;
  assert.throws(() => avaliar(semPausas), /breaksPerHour/);
});

test("trilingual report carries the health disclaimer in en/pt/es", () => {
  assert.match(relatorioDemo("en"), /does not replace a/);
  assert.match(relatorioDemo("en"), /tingling\/numbness or weakness/);
  assert.match(relatorioDemo("pt"), /não substitui um/);
  assert.match(relatorioDemo("pt"), /formigamento\/dormência ou fraqueza/);
  assert.match(relatorioDemo("es"), /no reemplaza a un/);
  assert.match(relatorioDemo("es"), /hormigueo\/entumecimiento o debilidad/);
  assert.match(relatorio(avaliar(PERFEITA), "en"), /100\/100 \(good\)/);
});

test("grafico is deterministic SVG with the demo score", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("61.28"));
  assert.ok(svg.includes("ARA 1133"));
});
