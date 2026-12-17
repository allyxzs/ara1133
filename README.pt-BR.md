# ARA 1133 · Apoio de Postura

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1133 Apoio de Postura](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1133" width="96" align="left">

**Suporte ergonômico prático para sua mesa e cadeira — pontue cada parte
da estação e corrija primeiro o que mais perde pontos.**

O ARA 1133 (Posture Support, família 11xx) avalia uma estação de
trabalho que você descreve — distância da tela, ângulo do cotovelo,
apoio dos pés, apoio lombar, ângulo dos joelhos, pausas por hora,
posição do mouse e reflexo na tela — e devolve nota por componente
(0–100), nota geral ponderada com faixa (boa / regular / precisa de
atenção) e prioridades ordenadas por pontos ponderados perdidos, cada
uma com código estável traduzível. Tudo roda na sua máquina: sem conta,
sem telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

> **Nota de saúde:** isto é só suporte ergonômico prático. Não substitui
> um profissional de saúde e não é aconselhamento médico nem
> diagnóstico. Dor persistente, formigamento/dormência ou fraqueza:
> procure um profissional de saúde.

<br clear="left">

![Página da estação ergonômica com o checklist mesa & cadeira](assets/print.png)

## O que faz

- **Nota por componente (0–100 cada)** — distância da tela (ideal
  50–80 cm, peso 18), ângulo do cotovelo (85–110°, 16), apoio dos pés
  (10), apoio lombar (14), ângulo dos joelhos (90–110°, 12), pausas por
  hora (2+ atinge a nota máxima, 14), posição do mouse (8) e reflexo na
  tela (8). Os pesos somam 100; faixas ideais valem 100 com queda linear
  fora delas.
- **Nota geral e faixa** — ponderada de 0–100, classificada como boa
  (≥80), regular (≥60) ou precisa de atenção (<60), com componente mais
  fraco e mais forte.
- **Prioridades por pontos perdidos** — todo componente abaixo da nota
  máxima, ordenado por pontos ponderados perdidos, com códigos como
  `fix-feet-support` que a página e a CLI traduzem em orientação clara.
- **Página de estação ergonômica trilíngue** — interface completa em
  inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é o checklist interativo
  mesa & cadeira ao lado do diagrama da estação: toque num item para ir
  ao campo dele; itens sim/não alternam e recalculam na hora pela API
  local.

![Notas por componente da estação da demo, geradas pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1133 demo --lang pt
ARA 1133 Apoio de Postura — demo (estação fictícia) (2026-12-17)
Nota ergonômica: 61.28/100 (regular)

Componentes (nota / peso / pontos perdidos):
  Distância da tela          76/100  peso=18  -4.32  regular
  Ângulo do cotovelo       62.5/100  peso=16  -6  regular
  Apoio dos pés              20/100  peso=10  -8  precisa de atenção
  Apoio lombar              100/100  peso=14  -0  boa
  Ângulo dos joelhos         70/100  peso=12  -3.6  regular
  Pausas por hora            60/100  peso=14  -5.6  regular
  Posição do mouse           30/100  peso=8  -5.6  precisa de atenção
  Reflexo na tela            30/100  peso=8  -5.6  precisa de atenção

Prioridades (mais pontos perdidos primeiro):
  1. [fix-feet-support] -8 pts perdidos — Apoie os pés inteiros no chão ou num apoio para pés.
  2. [fix-elbow-angle] -6 pts perdidos — Traga os cotovelos para perto do corpo, cerca de 85–110°.
  3. [fix-breaks] -5.6 pts perdidos — Faça pelo menos duas pausas curtas ou mudanças de posição por hora.
  4. [fix-mouse-position] -5.6 pts perdidos — Traga o mouse para perto do corpo; evite alcançar para a frente.
  5. [fix-screen-glare] -5.6 pts perdidos — Reduza o reflexo: reposicione a tela ou a fonte de luz.
  6. [fix-screen-distance] -4.32 pts perdidos — Afaste a tela para cerca de um braço de distância (50–80 cm).
  7. [fix-knee-angle] -3.6 pts perdidos — Ajuste a altura da cadeira para joelhos em torno de 90–110°.
```

A estação da demo é fictícia e a data é fixa (2026-12-17), então a
saída acima é reproduzível byte a byte. O relatório completo termina
com a nota de saúde citada no topo deste README.

## Como rodar

Requer Node 22+ (type stripping nativo do TypeScript). Sem instalação.

```console
./bin/ara1133 demo                              # demo offline
./bin/ara1133 demo --json                       # demo em JSON
./bin/ara1133 demo --lang pt                    # relatório em português (en|pt|es)
./bin/ara1133 assess exemplo/workstation.json   # avalia sua estação
./bin/ara1133 assess arquivo.json --json        # avaliação completa em JSON
./bin/ara1133 grafico                           # imprime assets/grafico.svg
./bin/ara1133 serve                             # página em http://127.0.0.1:11330/
./bin/ara1133 --version
make test                                       # node --test tests/*.test.ts
make check                                      # testes + diff do gráfico + demo + exemplo
```

O JSON de entrada é um objeto (ou `{"workstation": {...}}`) com
`screenDistanceCm` (20–200), `elbowAngleDeg` (30–180), `feetSupported`
(bool), `lumbarSupport` (bool), `kneeAngleDeg` (30–180),
`breaksPerHour` (0–12), `mouseCloseToBody` (bool), `screenGlare`
(bool) e, opcionalmente, `name`. Veja
[`exemplo/workstation.json`](exemplo/workstation.json) — esse exemplo
tira 90.2 (boa), com o apoio lombar como única prioridade.

## API local

O servidor escuta **só em 127.0.0.1:11330**.

| Rota | O que devolve |
| --- | --- |
| `GET /` | Página da estação ergonômica trilíngue (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1133","porta":11330}` |
| `GET /api/demo` | Avaliação da estação fictícia da demo |
| `POST /api/assess` | Avaliação do JSON de estação que você enviar |

JSON inválido ou campos fora da faixa retornam HTTP 400 nomeando o campo.

## Testes

`make test` roda a suíte do Node (`tests/`): núcleo de pontuação,
faixas ideais e quedas, faixas de nota, ordem das prioridades,
validação, a ressalva de saúde nos três idiomas da CLI, gráfico
determinístico, contrato da API HTTP e i18n (mesmo conjunto de chaves
en/pt/es, seletor, `localStorage`, inglês padrão, os três READMEs se
linkando).

## Privacidade

Local e privado por desenho: o servidor escuta só em 127.0.0.1, a
página não carrega nenhum recurso externo (sem CDN, sem fontes, sem
analytics) e nada do que você digita é guardado ou enviado. O único
valor salvo é sua preferência de idioma, no `localStorage` do navegador.

## Limites honestos

- A nota raciocina só sobre os números aproximados que você digita —
  não enxerga seu corpo, sua cadeira nem sua tarefa, e corpos diferem.
- As faixas ideais são regras ergonômicas comuns, não padrão clínico;
  conforto e orientação profissional vêm antes de qualquer nota.
- Isto é suporte prático, **não é aconselhamento médico nem
  diagnóstico** e não substitui um profissional de saúde. Dor
  persistente, formigamento/dormência ou fraqueza: procure um
  profissional de saúde.
- A estação da demo é fictícia; o gráfico mostra essa demo.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
