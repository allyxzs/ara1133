import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1133", porta: 11330 });
});

test("GET /api/demo returns the fictional assessment", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.score, 61.28);
  assert.equal(d.band, "fair");
  assert.equal(d.components.length, 8);
  assert.equal(d.priorities[0].code, "fix-feet-support");
});

test("POST /api/assess assesses a user workstation", async () => {
  const r = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      screenDistanceCm: 65, elbowAngleDeg: 95, feetSupported: true,
      lumbarSupport: false, kneeAngleDeg: 100, breaksPerHour: 2,
      mouseCloseToBody: true, screenGlare: false,
    }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.score, 90.2);
  assert.equal(d.band, "good");
  assert.deepEqual(d.priorities.map((p: { code: string }) => p.code), ["fix-lumbar-support"]);
});

test("POST /api/assess rejects invalid JSON and invalid fields", async () => {
  const bad = await fetch(`${baseUrl}/api/assess`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/assess`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ screenDistanceCm: 65 }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1133"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  assert.ok(html.includes("/api/assess") && html.includes("/api/demo"));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
