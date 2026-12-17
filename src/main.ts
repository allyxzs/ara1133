// main.ts — CLI of ARA 1133 Posture Support (Apoio de Postura).
//
//   bin/ara1133 demo [--json] [--lang en|pt|es]
//   bin/ara1133 assess exemplo/workstation.json [--json] [--lang en|pt|es]
//   bin/ara1133 grafico [file.svg]
//   bin/ara1133 serve [--porta 11330]
//   bin/ara1133 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { avaliar, ErroPostura } from "./postura.ts";
import { executarDemo, relatorio, relatorioDemo } from "./demo.ts";
import type { IdiomaCli } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1133 · Posture Support ${VERSAO}
Practical ergonomic support for your desk and chair — local and private.

Describe your workstation (screen distance, elbow/knee angles, feet and
lumbar support, breaks per hour, mouse position, screen glare) and get a
component score (0–100 each), a weighted overall score with band
(good / fair / needs attention) and priorities ordered by weighted
points lost. Practical support only: it does not replace a health
professional and is not medical advice or a diagnosis. Persistent pain,
tingling/numbness or weakness: see a health professional.

Usage:
  ./bin/ara1133 demo                              offline demo (fictional workstation)
  ./bin/ara1133 demo --json                       the same demo as JSON
  ./bin/ara1133 demo --lang pt                    demo report in Portuguese (en|pt|es)
  ./bin/ara1133 assess exemplo/workstation.json   assess a workstation JSON file
  ./bin/ara1133 assess file.json --json           full assessment as JSON
  ./bin/ara1133 grafico                           print assets/grafico.svg
  ./bin/ara1133 grafico out.svg                   write the chart to out.svg
  ./bin/ara1133 serve                             station at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1133 --version                         version
  ./bin/ara1133 help                              this help

Input JSON: an object (or {"workstation": {...}}) with
  screenDistanceCm (20..200), elbowAngleDeg (30..180),
  feetSupported (bool), lumbarSupport (bool), kneeAngleDeg (30..180),
  breaksPerHour (0..12), mouseCloseToBody (bool), screenGlare (bool),
  and optionally name.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): IdiomaCli {
  const v = opcao(args, "--lang") ?? "en";
  if (v !== "en" && v !== "pt" && v !== "es")
    throw new ErroPostura("--lang must be en, pt or es");
  return v;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1133 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorioDemo(idioma(rest)).trimEnd());
    } else if (cmd === "assess" || cmd === "avaliar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroPostura("usage: ara1133 assess <workstation.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroPostura(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const avaliacao = avaliar(parsed);
      console.log(rest.includes("--json")
        ? JSON.stringify(avaliacao, null, 2)
        : relatorio(avaliacao, idioma(rest), `${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroPostura("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
