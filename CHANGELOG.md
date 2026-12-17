# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1133 Posture Support (Apoio de Postura), family
  11xx Pessoas, Cuidado & Bem-Estar.
- Ergonomic workstation assessment: 8 components (screen distance,
  elbow angle, feet support, lumbar support, knee angle, breaks per
  hour, mouse position, screen glare), each 0–100, weighted overall
  score, band (good / fair / needs attention) and priorities ordered
  by weighted points lost with translatable codes.
- CLI: `demo`, `assess <workstation.json>`, `grafico`, `serve`,
  `--version`, with `--lang en|pt|es` for text reports.
- Local API on 127.0.0.1:11330 (`/api/health`, `/api/demo`,
  `POST /api/assess`) and a trilingual ergonomic station page (EN
  default, PT, ES) with an interactive desk/chair checklist and a
  saved language preference.
- Explicit health disclaimer: practical support only, not medical
  advice or a diagnosis; persistent pain, tingling/numbness or
  weakness means seeing a health professional.
- Deterministic demo (fictional workstation, 2026-12-17) and chart.
