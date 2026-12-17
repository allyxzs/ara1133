# ARA 1133 · Apoyo de Postura

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo de ARA 1133 Apoyo de Postura](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo de ARA 1133" width="96" align="left">

**Apoyo ergonómico práctico para tu escritorio y silla — puntúa cada
parte de tu estación y corrige primero lo que más puntos pierde.**

ARA 1133 (Posture Support, familia 11xx) evalúa una estación de trabajo
que describes — distancia de la pantalla, ángulo del codo, apoyo de los
pies, apoyo lumbar, ángulo de las rodillas, pausas por hora, posición
del ratón y reflejo en la pantalla — y devuelve nota por componente
(0–100), nota general ponderada con banda (buena / regular / necesita
atención) y prioridades ordenadas por puntos ponderados perdidos, cada
una con un código estable traducible. Todo funciona en tu máquina: sin
cuenta, sin telemetría, sin red externa, cero dependencias (solo la
biblioteca estándar de Node 22+).

> **Nota de salud:** esto es solo apoyo ergonómico práctico. No reemplaza
> a un profesional de salud y no es consejo médico ni diagnóstico. Dolor
> persistente, hormigueo/entumecimiento o debilidad: consulta a un
> profesional de salud.

<br clear="left">

![Página de la estación ergonómica con la lista escritorio y silla](assets/print.png)

## Qué hace

- **Nota por componente (0–100 cada uno)** — distancia de la pantalla
  (ideal 50–80 cm, peso 18), ángulo del codo (85–110°, 16), apoyo de los
  pies (10), apoyo lumbar (14), ángulo de las rodillas (90–110°, 12),
  pausas por hora (2+ alcanza la nota máxima, 14), posición del ratón
  (8) y reflejo en la pantalla (8). Los pesos suman 100; los rangos
  ideales valen 100 con caída lineal fuera de ellos.
- **Nota general y banda** — ponderada de 0–100, clasificada como buena
  (≥80), regular (≥60) o necesita atención (<60), con componente más
  débil y más fuerte.
- **Prioridades por puntos perdidos** — todo componente bajo la nota
  máxima, ordenado por puntos ponderados perdidos, con códigos como
  `fix-feet-support` que la página y la CLI traducen a orientación clara.
- **Página de estación ergonómica trilingüe** — interfaz completa en
  inglés (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es la lista
  interactiva escritorio y silla junto al diagrama de la estación: toca
  un ítem para ir a su campo; los ítems sí/no alternan y recalculan al
  instante mediante la API local.

![Notas por componente de la estación de la demo, generadas por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1133 demo --lang es
ARA 1133 Apoyo de Postura — demo (estación ficticia) (2026-12-17)
Nota ergonómica: 61.28/100 (regular)

Componentes (nota / peso / puntos perdidos):
  Distancia de la pantalla     76/100  peso=18  -4.32  regular
  Ángulo del codo          62.5/100  peso=16  -6  regular
  Apoyo de los pies          20/100  peso=10  -8  necesita atención
  Apoyo lumbar              100/100  peso=14  -0  buena
  Ángulo de las rodillas     70/100  peso=12  -3.6  regular
  Pausas por hora            60/100  peso=14  -5.6  regular
  Posición del ratón         30/100  peso=8  -5.6  necesita atención
  Reflejo en la pantalla     30/100  peso=8  -5.6  necesita atención

Prioridades (más puntos perdidos primero):
  1. [fix-feet-support] -8 pts perdidos — Apoya los pies completos en el suelo o en un reposapiés.
  2. [fix-elbow-angle] -6 pts perdidos — Acerca los codos al cuerpo, alrededor de 85–110°.
  3. [fix-breaks] -5.6 pts perdidos — Haz al menos dos pausas cortas o cambios de posición por hora.
  4. [fix-mouse-position] -5.6 pts perdidos — Acerca el ratón al cuerpo; evita alcanzar hacia adelante.
  5. [fix-screen-glare] -5.6 pts perdidos — Reduce el reflejo: reposiciona la pantalla o la fuente de luz.
  6. [fix-screen-distance] -4.32 pts perdidos — Aleja la pantalla a cerca de un brazo de distancia (50–80 cm).
  7. [fix-knee-angle] -3.6 pts perdidos — Ajusta la altura de la silla para rodillas en torno a 90–110°.
```

La estación de la demo es ficticia y la fecha es fija (2026-12-17), así
que la salida anterior es reproducible byte a byte. El informe completo
termina con la nota de salud citada al inicio de este README.

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin instalación.

```console
./bin/ara1133 demo                              # demo sin conexión
./bin/ara1133 demo --json                       # demo en JSON
./bin/ara1133 demo --lang es                    # informe en español (en|pt|es)
./bin/ara1133 assess exemplo/workstation.json   # evalúa tu estación
./bin/ara1133 assess archivo.json --json        # evaluación completa en JSON
./bin/ara1133 grafico                           # imprime assets/grafico.svg
./bin/ara1133 serve                             # página en http://127.0.0.1:11330/
./bin/ara1133 --version
make test                                       # node --test tests/*.test.ts
make check                                      # pruebas + diff del gráfico + demo + ejemplo
```

El JSON de entrada es un objeto (o `{"workstation": {...}}`) con
`screenDistanceCm` (20–200), `elbowAngleDeg` (30–180), `feetSupported`
(bool), `lumbarSupport` (bool), `kneeAngleDeg` (30–180),
`breaksPerHour` (0–12), `mouseCloseToBody` (bool), `screenGlare`
(bool) y, opcionalmente, `name`. Mira
[`exemplo/workstation.json`](exemplo/workstation.json): ese ejemplo
obtiene 90.2 (buena), con el apoyo lumbar como única prioridad.

## API local

El servidor escucha **solo en 127.0.0.1:11330**.

| Ruta | Qué devuelve |
| --- | --- |
| `GET /` | Página de la estación ergonómica trilingüe (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1133","porta":11330}` |
| `GET /api/demo` | Evaluación de la estación ficticia de la demo |
| `POST /api/assess` | Evaluación del JSON de estación que envíes |

JSON inválido o campos fuera de rango devuelven HTTP 400 nombrando el campo.

## Pruebas

`make test` ejecuta la suite de Node (`tests/`): núcleo de puntuación,
rangos ideales y caídas, bandas de nota, orden de prioridades,
validación, la advertencia de salud en los tres idiomas de la CLI,
gráfico determinístico, contrato de la API HTTP e i18n (mismo conjunto
de claves en/pt/es, selector, `localStorage`, inglés predeterminado,
los tres README enlazándose).

## Privacidad

Local y privado por diseño: el servidor escucha solo en 127.0.0.1, la
página no carga ningún recurso externo (sin CDN, sin fuentes, sin
analítica) y nada de lo que escribes se guarda ni se envía. El único
valor guardado es tu preferencia de idioma, en el `localStorage` del
navegador.

## Límites honestos

- La nota razona solo sobre los números aproximados que escribes: no ve
  tu cuerpo, tu silla ni tu tarea, y los cuerpos difieren.
- Los rangos ideales son reglas ergonómicas comunes, no un estándar
  clínico; la comodidad y la orientación profesional van antes que
  cualquier nota.
- Esto es apoyo práctico, **no es consejo médico ni diagnóstico** y no
  reemplaza a un profesional de salud. Dolor persistente,
  hormigueo/entumecimiento o debilidad: consulta a un profesional de
  salud.
- La estación de la demo es ficticia; el gráfico muestra esa demo.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Mira [LICENSE](LICENSE).
