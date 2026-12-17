// pagina.ts — trilingual ergonomic station page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero: the interactive desk/chair checklist beside the station diagram.

export const DICIONARIOS = {
  en: {
    title: "Posture Support",
    subtitle: "Practical ergonomic support for your desk and chair: score each part of your workstation and fix what loses the most points first.",
    stationPill: "Ergonomic station · local only",
    checklist: "Desk & chair checklist",
    checklistHint: "Tap an item to jump to its field — yes/no items toggle and re-score instantly.",
    groupDesk: "Desk", groupChair: "Chair", groupHabits: "Habits",
    score: "Ergonomic score",
    components: "Components",
    priorities: "Fix first (most points lost)",
    noPriorities: "Nothing to fix — every component at full marks.",
    pointsLost: "pts lost",
    weight: "weight",
    weakest: "Weakest", strongest: "Strongest",
    assessTitle: "Assess your workstation",
    assessHint: "Measure roughly with a tape and your eyes; nothing leaves this machine.",
    assess: "Assess workstation",
    loadDemo: "Reload demo station",
    error: "Could not assess. Check the values and try again.",
    loading: "Loading demo station…",
    "comp_screen-distance": "Screen distance",
    "comp_elbow-angle": "Elbow angle",
    "comp_feet-support": "Feet support",
    "comp_lumbar-support": "Lumbar support",
    "comp_knee-angle": "Knee angle",
    "comp_breaks": "Breaks per hour",
    "comp_mouse-position": "Mouse position",
    "comp_screen-glare": "Screen glare",
    "ideal_screen-distance": "ideal 50–80 cm",
    "ideal_elbow-angle": "ideal 85–110°",
    "ideal_feet-support": "feet flat, supported",
    "ideal_lumbar-support": "lower back resting",
    "ideal_knee-angle": "ideal 90–110°",
    "ideal_breaks": "ideal 2+ per hour",
    "ideal_mouse-position": "close to the body",
    "ideal_screen-glare": "no reflections",
    "fix_screen-distance": "Move the screen to about an arm's length (50–80 cm).",
    "fix_elbow-angle": "Bring elbows near your body, roughly 85–110°.",
    "fix_feet-support": "Support your feet flat on the floor or a footrest.",
    "fix_lumbar-support": "Add lumbar support so your lower back rests on the chair.",
    "fix_knee-angle": "Adjust chair height so knees sit around 90–110°.",
    "fix_breaks": "Take at least two short breaks or position changes per hour.",
    "fix_mouse-position": "Bring the mouse close to your body; avoid reaching forward.",
    "fix_screen-glare": "Reduce screen glare: reposition the screen or the light source.",
    band_good: "Good", band_fair: "Fair", "band_needs-attention": "Needs attention",
    f_screen: "Screen distance (cm)", f_elbow: "Elbow angle (°)",
    f_feet: "Feet supported", f_lumbar: "Lumbar support",
    f_knee: "Knee angle (°)", f_breaks: "Breaks per hour",
    f_mouse: "Mouse close to body", f_glare: "Glare on screen",
    healthNote: "Health note: this is practical ergonomic support only. It does not replace a health professional and is not medical advice or a diagnosis. Persistent pain, tingling/numbness or weakness: see a health professional.",
    limits: "Honest limits: the score reasons only over the rough numbers you type. Bodies, chairs and tasks differ; comfort and professional guidance come before any score here, and the demo station is fictional.",
    footer: "ARA 1133 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Apoio de Postura",
    subtitle: "Suporte ergonômico prático para sua mesa e cadeira: pontue cada parte da estação e corrija primeiro o que mais perde pontos.",
    stationPill: "Estação ergonômica · só local",
    checklist: "Checklist mesa & cadeira",
    checklistHint: "Toque num item para ir ao campo dele — itens sim/não alternam e recalculam na hora.",
    groupDesk: "Mesa", groupChair: "Cadeira", groupHabits: "Hábitos",
    score: "Nota ergonômica",
    components: "Componentes",
    priorities: "Corrija primeiro (mais pontos perdidos)",
    noPriorities: "Nada a corrigir — todos os componentes com nota máxima.",
    pointsLost: "pts perdidos",
    weight: "peso",
    weakest: "Mais fraco", strongest: "Mais forte",
    assessTitle: "Avalie sua estação de trabalho",
    assessHint: "Meça aproximadamente com fita e olho; nada sai desta máquina.",
    assess: "Avaliar estação",
    loadDemo: "Recarregar estação da demo",
    error: "Não foi possível avaliar. Confira os valores e tente de novo.",
    loading: "Carregando estação da demo…",
    "comp_screen-distance": "Distância da tela",
    "comp_elbow-angle": "Ângulo do cotovelo",
    "comp_feet-support": "Apoio dos pés",
    "comp_lumbar-support": "Apoio lombar",
    "comp_knee-angle": "Ângulo dos joelhos",
    "comp_breaks": "Pausas por hora",
    "comp_mouse-position": "Posição do mouse",
    "comp_screen-glare": "Reflexo na tela",
    "ideal_screen-distance": "ideal 50–80 cm",
    "ideal_elbow-angle": "ideal 85–110°",
    "ideal_feet-support": "pés inteiros, apoiados",
    "ideal_lumbar-support": "lombar descansando",
    "ideal_knee-angle": "ideal 90–110°",
    "ideal_breaks": "ideal 2+ por hora",
    "ideal_mouse-position": "perto do corpo",
    "ideal_screen-glare": "sem reflexos",
    "fix_screen-distance": "Afaste a tela para cerca de um braço de distância (50–80 cm).",
    "fix_elbow-angle": "Traga os cotovelos para perto do corpo, cerca de 85–110°.",
    "fix_feet-support": "Apoie os pés inteiros no chão ou num apoio para pés.",
    "fix_lumbar-support": "Adicione apoio lombar para as costas descansarem na cadeira.",
    "fix_knee-angle": "Ajuste a altura da cadeira para joelhos em torno de 90–110°.",
    "fix_breaks": "Faça pelo menos duas pausas curtas ou mudanças de posição por hora.",
    "fix_mouse-position": "Traga o mouse para perto do corpo; evite alcançar para a frente.",
    "fix_screen-glare": "Reduza o reflexo: reposicione a tela ou a fonte de luz.",
    band_good: "Boa", band_fair: "Regular", "band_needs-attention": "Precisa de atenção",
    f_screen: "Distância da tela (cm)", f_elbow: "Ângulo do cotovelo (°)",
    f_feet: "Pés apoiados", f_lumbar: "Apoio lombar",
    f_knee: "Ângulo dos joelhos (°)", f_breaks: "Pausas por hora",
    f_mouse: "Mouse perto do corpo", f_glare: "Reflexo na tela",
    healthNote: "Nota de saúde: isto é só suporte ergonômico prático. Não substitui um profissional de saúde e não é aconselhamento médico nem diagnóstico. Dor persistente, formigamento/dormência ou fraqueza: procure um profissional de saúde.",
    limits: "Limites honestos: a nota raciocina só sobre os números aproximados que você digita. Corpos, cadeiras e tarefas diferem; conforto e orientação profissional vêm antes de qualquer nota aqui, e a estação da demo é fictícia.",
    footer: "ARA 1133 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Apoyo de Postura",
    subtitle: "Apoyo ergonómico práctico para tu escritorio y silla: puntúa cada parte de tu estación y corrige primero lo que más puntos pierde.",
    stationPill: "Estación ergonómica · solo local",
    checklist: "Lista escritorio y silla",
    checklistHint: "Toca un ítem para ir a su campo — los ítems sí/no alternan y recalculan al instante.",
    groupDesk: "Escritorio", groupChair: "Silla", groupHabits: "Hábitos",
    score: "Nota ergonómica",
    components: "Componentes",
    priorities: "Corrige primero (más puntos perdidos)",
    noPriorities: "Nada que corregir — todos los componentes con nota máxima.",
    pointsLost: "pts perdidos",
    weight: "peso",
    weakest: "Más débil", strongest: "Más fuerte",
    assessTitle: "Evalúa tu estación de trabajo",
    assessHint: "Mide aproximadamente con cinta y a ojo; nada sale de esta máquina.",
    assess: "Evaluar estación",
    loadDemo: "Recargar estación de la demo",
    error: "No se pudo evaluar. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando estación de la demo…",
    "comp_screen-distance": "Distancia de la pantalla",
    "comp_elbow-angle": "Ángulo del codo",
    "comp_feet-support": "Apoyo de los pies",
    "comp_lumbar-support": "Apoyo lumbar",
    "comp_knee-angle": "Ángulo de las rodillas",
    "comp_breaks": "Pausas por hora",
    "comp_mouse-position": "Posición del ratón",
    "comp_screen-glare": "Reflejo en la pantalla",
    "ideal_screen-distance": "ideal 50–80 cm",
    "ideal_elbow-angle": "ideal 85–110°",
    "ideal_feet-support": "pies completos, apoyados",
    "ideal_lumbar-support": "zona lumbar descansando",
    "ideal_knee-angle": "ideal 90–110°",
    "ideal_breaks": "ideal 2+ por hora",
    "ideal_mouse-position": "cerca del cuerpo",
    "ideal_screen-glare": "sin reflejos",
    "fix_screen-distance": "Aleja la pantalla a cerca de un brazo de distancia (50–80 cm).",
    "fix_elbow-angle": "Acerca los codos al cuerpo, alrededor de 85–110°.",
    "fix_feet-support": "Apoya los pies completos en el suelo o en un reposapiés.",
    "fix_lumbar-support": "Añade apoyo lumbar para que la espalda descanse en la silla.",
    "fix_knee-angle": "Ajusta la altura de la silla para rodillas en torno a 90–110°.",
    "fix_breaks": "Haz al menos dos pausas cortas o cambios de posición por hora.",
    "fix_mouse-position": "Acerca el ratón al cuerpo; evita alcanzar hacia adelante.",
    "fix_screen-glare": "Reduce el reflejo: reposiciona la pantalla o la fuente de luz.",
    band_good: "Buena", band_fair: "Regular", "band_needs-attention": "Necesita atención",
    f_screen: "Distancia de la pantalla (cm)", f_elbow: "Ángulo del codo (°)",
    f_feet: "Pies apoyados", f_lumbar: "Apoyo lumbar",
    f_knee: "Ángulo de las rodillas (°)", f_breaks: "Pausas por hora",
    f_mouse: "Ratón cerca del cuerpo", f_glare: "Reflejo en la pantalla",
    healthNote: "Nota de salud: esto es solo apoyo ergonómico práctico. No reemplaza a un profesional de salud y no es consejo médico ni diagnóstico. Dolor persistente, hormigueo/entumecimiento o debilidad: consulta a un profesional de salud.",
    limits: "Límites honestos: la nota razona solo sobre los números aproximados que escribes. Cuerpos, sillas y tareas difieren; la comodidad y la orientación profesional van antes que cualquier nota aquí, y la estación de la demo es ficticia.",
    footer: "ARA 1133 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1133 · Posture Support</title>
<style>
:root{--bg:#03211f;--panel:rgba(8,47,46,.72);--panel2:rgba(10,60,56,.55);--line:#155e57;--teal:#2dd4bf;--teal2:#0d9488;--lime:#a3e635;--text:#ecfeff;--muted:#8fd8cf;--amber:#fbbf24;--red:#fb7185}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 520px at 88% -10%,rgba(45,212,191,.28) 0,transparent 60%),radial-gradient(720px 440px at -12% 34%,rgba(163,230,53,.14) 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{min-width:min(100%,340px);flex:1}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--teal)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--lime);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:linear-gradient(90deg,var(--teal),var(--lime));color:#04211f}
.hero{display:grid;grid-template-columns:minmax(min(100%,460px),1.15fr) minmax(min(100%,320px),.85fr);gap:16px;margin-top:24px}
.card{background:linear-gradient(160deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:24px;padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 44px rgba(0,0,0,.35)}
h2{font-size:20px;margin:0 0 6px}.hint{color:var(--muted);font-size:13.5px;line-height:1.5;margin:0 0 14px}
.diagram{display:block;width:100%;height:auto;margin-bottom:8px}
.group{color:var(--teal);font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;margin:16px 0 8px}
.check{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;width:100%;text-align:left;background:rgba(4,33,31,.55);border:1px solid var(--line);border-radius:16px;padding:11px 14px;margin-bottom:8px;color:var(--text);cursor:pointer;font:inherit}
.check:hover,.check:focus-visible{border-color:var(--teal);outline:none;box-shadow:0 0 0 2px rgba(45,212,191,.35)}
.dot{flex:0 0 14px;height:14px;border-radius:50%;background:var(--amber);box-shadow:0 0 12px rgba(251,191,36,.7)}
.dot.good{background:var(--lime);box-shadow:0 0 12px rgba(163,230,53,.8)}
.dot.fair{background:var(--teal);box-shadow:0 0 12px rgba(45,212,191,.8)}
.check .nm{font-weight:750;flex:1 1 150px;overflow-wrap:anywhere}
.check .id{color:var(--muted);font-size:12.5px}
.check .sc{font-weight:850;font-size:18px;color:var(--teal)}
.ring{width:190px;height:190px;border-radius:50%;margin:8px auto;display:grid;place-items:center;background:conic-gradient(var(--lime) 0deg,var(--teal) 0deg,#0a3a36 0deg)}
.ring .in{width:148px;height:148px;border-radius:50%;background:#052e2b;display:grid;place-items:center;text-align:center;padding:10px}
.big{font-size:52px;font-weight:850;line-height:1}
.badge{display:inline-block;padding:4px 14px;border-radius:999px;font-size:13px;font-weight:800;border:1px solid var(--line)}
.b-good{color:var(--lime)}.b-fair{color:var(--teal)}.b-needs-attention{color:var(--amber)}
.center{text-align:center}
.meter{height:9px;border-radius:99px;background:#06302c;overflow:hidden;margin:5px 0 12px}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--teal2),var(--teal),var(--lime))}
.row{display:flex;flex-wrap:wrap;gap:4px 10px;justify-content:space-between;font-size:14px}
.row .muted{color:var(--muted);font-size:12.5px}
.prio{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:flex-start;background:rgba(4,33,31,.55);border:1px solid var(--line);border-left:5px solid var(--amber);border-radius:14px;padding:11px 14px;margin-bottom:9px;line-height:1.45}
.prio .lost{color:var(--amber);font-weight:850;white-space:nowrap}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:24px;padding:20px;margin-top:16px;backdrop-filter:blur(10px)}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input[type=number]{background:#04211f;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
input:focus{outline:2px solid rgba(45,212,191,.55)}
.toggle{flex-direction:row;align-items:center;gap:10px;background:rgba(4,33,31,.55);border:1px solid var(--line);border-radius:14px;padding:12px 14px;cursor:pointer;color:var(--text);font-size:14px}
.toggle input{width:20px;height:20px;accent-color:var(--lime);flex:0 0 auto}
.btn{background:linear-gradient(90deg,var(--teal),var(--lime));color:#04211f;border:0;border-radius:999px;padding:11px 22px;font-weight:850;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--teal);border:1px solid var(--teal2)}
.btnrow{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.note{border:1px solid rgba(251,191,36,.55);background:rgba(251,191,36,.09);border-radius:16px;padding:14px 16px;line-height:1.55;margin-top:16px}
.muted{color:var(--muted)}footer{margin-top:26px;color:var(--muted);font-size:13px;line-height:1.6}
#msg{margin-top:10px;color:var(--amber);min-height:1.2em}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand">
    <h1><span class="n">ARA 1133</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="stationPill"></span>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<div class="hero">
  <section class="card">
    <h2 data-i18n="checklist"></h2>
    <p class="hint" data-i18n="checklistHint"></p>
    <svg class="diagram" viewBox="0 0 520 250" role="img" aria-label="Ergonomic station diagram">
      <defs><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2dd4bf" stop-opacity=".55"/><stop offset="1" stop-color="#a3e635" stop-opacity=".18"/>
      </linearGradient></defs>
      <line x1="30" y1="222" x2="500" y2="222" stroke="#155e57" stroke-width="3" stroke-linecap="round"/>
      <rect x="52" y="52" width="128" height="84" rx="10" fill="url(#scr)" stroke="#2dd4bf" stroke-width="3"/>
      <line x1="116" y1="136" x2="116" y2="158" stroke="#2dd4bf" stroke-width="5"/>
      <line x1="40" y1="162" x2="330" y2="162" stroke="#a3e635" stroke-width="6" stroke-linecap="round"/>
      <line x1="66" y1="162" x2="66" y2="222" stroke="#0d9488" stroke-width="6"/>
      <ellipse cx="262" cy="152" rx="20" ry="8" fill="none" stroke="#2dd4bf" stroke-width="3"/>
      <circle cx="392" cy="62" r="24" fill="none" stroke="#ecfeff" stroke-width="5"/>
      <path d="M392 88 C 388 122, 396 140, 388 158" fill="none" stroke="#ecfeff" stroke-width="6" stroke-linecap="round"/>
      <path d="M390 112 L 338 140 L 292 148" fill="none" stroke="#2dd4bf" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M388 158 L 330 164 L 332 214" fill="none" stroke="#a3e635" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M424 84 C 442 116, 440 146, 428 166" fill="none" stroke="#0d9488" stroke-width="8" stroke-linecap="round"/>
      <line x1="356" y1="170" x2="438" y2="170" stroke="#0d9488" stroke-width="8" stroke-linecap="round"/>
      <line x1="402" y1="170" x2="402" y2="206" stroke="#0d9488" stroke-width="6"/>
      <path d="M368 218 L 402 206 L 438 218" fill="none" stroke="#0d9488" stroke-width="6" stroke-linecap="round"/>
      <line x1="180" y1="94" x2="366" y2="70" stroke="#a3e635" stroke-width="2" stroke-dasharray="6 6"/>
      <circle cx="116" cy="94" r="7" fill="#a3e635"/><circle cx="338" cy="140" r="7" fill="#2dd4bf"/>
      <circle cx="330" cy="164" r="7" fill="#a3e635"/><circle cx="332" cy="214" r="7" fill="#2dd4bf"/>
      <circle cx="428" cy="140" r="7" fill="#a3e635"/>
    </svg>
    <div id="checklist"><p class="muted" data-i18n="loading"></p></div>
  </section>

  <section class="card center">
    <h2 data-i18n="score"></h2>
    <div class="ring" id="ring"><div class="in"><div><div class="big" id="bigScore">–</div><div class="muted">/ 100</div></div></div></div>
    <span class="badge" id="bandBadge">–</span>
    <p class="muted" id="weakStrong"></p>
    <h2 style="text-align:left;margin-top:18px" data-i18n="priorities"></h2>
    <div id="priorities" style="text-align:left"></div>
  </section>
</div>

<section class="panel">
  <h2 data-i18n="components"></h2>
  <div id="components"></div>
</section>

<section class="panel">
  <h2 data-i18n="assessTitle"></h2>
  <p class="hint" data-i18n="assessHint"></p>
  <form id="form">
    <label><span data-i18n="f_screen"></span><input id="f-screen" type="number" step="any" min="20" max="200" value="42"></label>
    <label><span data-i18n="f_elbow"></span><input id="f-elbow" type="number" step="any" min="30" max="180" value="125"></label>
    <label><span data-i18n="f_knee"></span><input id="f-knee" type="number" step="any" min="30" max="180" value="78"></label>
    <label><span data-i18n="f_breaks"></span><input id="f-breaks" type="number" step="any" min="0" max="12" value="1"></label>
    <label class="toggle"><input id="f-feet" type="checkbox"><span data-i18n="f_feet"></span></label>
    <label class="toggle"><input id="f-lumbar" type="checkbox" checked><span data-i18n="f_lumbar"></span></label>
    <label class="toggle"><input id="f-mouse" type="checkbox"><span data-i18n="f_mouse"></span></label>
    <label class="toggle"><input id="f-glare" type="checkbox" checked><span data-i18n="f_glare"></span></label>
  </form>
  <div class="btnrow">
    <button class="btn" id="assessBtn" type="button" data-i18n="assess"></button>
    <button class="btn ghost" id="reload" type="button" data-i18n="loadDemo"></button>
  </div>
  <div id="msg" aria-live="polite"></div>
  <div class="note" data-i18n="healthNote"></div>
</section>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1133-lang") || "en";
if (!I18N[lang]) lang = "en";
var current = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var GROUPS = [
  ["groupDesk", ["screen-distance","elbow-angle","mouse-position","screen-glare"]],
  ["groupChair", ["feet-support","lumbar-support","knee-angle"]],
  ["groupHabits", ["breaks"]]
];
var FIELD = {"screen-distance":"f-screen","elbow-angle":"f-elbow","feet-support":"f-feet",
  "lumbar-support":"f-lumbar","knee-angle":"f-knee","breaks":"f-breaks",
  "mouse-position":"f-mouse","screen-glare":"f-glare"};
var BOOLS = {"feet-support":1,"lumbar-support":1,"mouse-position":1,"screen-glare":1};
function compBy(code){
  if (!current) return null;
  for (var i = 0; i < current.components.length; i++)
    if (current.components[i].code === code) return current.components[i];
  return null;
}
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1133 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!current) return;
  var deg = Math.round(current.score * 3.6);
  document.getElementById("ring").style.background =
    "conic-gradient(#a3e635 0deg,#2dd4bf " + deg + "deg,#0a3a36 " + deg + "deg)";
  document.getElementById("bigScore").textContent = current.score;
  var badge = document.getElementById("bandBadge");
  badge.textContent = t("band_" + current.band);
  badge.className = "badge b-" + current.band;
  document.getElementById("weakStrong").textContent =
    t("weakest") + ": " + t("comp_" + current.weakestComponent) + " · " +
    t("strongest") + ": " + t("comp_" + current.strongestComponent);
  document.getElementById("checklist").innerHTML = GROUPS.map(function(g){
    return '<div class="group">' + t(g[0]) + '</div>' + g[1].map(function(code){
      var c = compBy(code);
      return '<button type="button" class="check" data-comp="' + code + '">' +
        '<span class="dot ' + c.band + '"></span>' +
        '<span class="nm">' + t("comp_" + code) + '</span>' +
        '<span class="id">' + t("ideal_" + code) + '</span>' +
        '<span class="sc">' + c.score + '</span></button>';
    }).join("");
  }).join("");
  document.querySelectorAll("[data-comp]").forEach(function(el){
    el.addEventListener("click", function(){
      var code = el.getAttribute("data-comp");
      var field = document.getElementById(FIELD[code]);
      if (BOOLS[code]) { field.checked = !field.checked; assess(); }
      else { field.scrollIntoView({behavior:"smooth", block:"center"}); field.focus(); field.select(); }
    });
  });
  document.getElementById("components").innerHTML = current.components.map(function(c){
    return '<div class="row"><b>' + t("comp_" + c.code) + '</b><span>' + c.score + '/100' +
      ' <span class="muted">(' + t("weight") + ' ' + c.weight + ' · -' + c.pointsLost + ' ' + t("pointsLost") + ')</span></span></div>' +
      '<div class="meter"><i style="width:' + c.score + '%"></i></div>';
  }).join("");
  document.getElementById("priorities").innerHTML = current.priorities.length
    ? current.priorities.map(function(p, i){
        return '<div class="prio"><span class="lost">' + (i + 1) + '. -' + p.pointsLost + ' ' + t("pointsLost") + '</span>' +
          '<span>' + esc(t("fix_" + p.component)) + '</span></div>';
      }).join("")
    : '<p class="muted">' + t("noPriorities") + '</p>';
}
function fillForm(inp){
  document.getElementById("f-screen").value = inp.screenDistanceCm;
  document.getElementById("f-elbow").value = inp.elbowAngleDeg;
  document.getElementById("f-knee").value = inp.kneeAngleDeg;
  document.getElementById("f-breaks").value = inp.breaksPerHour;
  document.getElementById("f-feet").checked = !!inp.feetSupported;
  document.getElementById("f-lumbar").checked = !!inp.lumbarSupport;
  document.getElementById("f-mouse").checked = !!inp.mouseCloseToBody;
  document.getElementById("f-glare").checked = !!inp.screenGlare;
}
function gather(){
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  return { screenDistanceCm: num("f-screen"), elbowAngleDeg: num("f-elbow"),
    kneeAngleDeg: num("f-knee"), breaksPerHour: num("f-breaks"),
    feetSupported: document.getElementById("f-feet").checked,
    lumbarSupport: document.getElementById("f-lumbar").checked,
    mouseCloseToBody: document.getElementById("f-mouse").checked,
    screenGlare: document.getElementById("f-glare").checked };
}
function assess(){
  fetch("/api/assess", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify(gather()) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){ current = d; document.getElementById("msg").textContent = ""; render(); })
    .catch(function(){ document.getElementById("msg").textContent = t("error"); });
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); })
    .then(function(d){ current = d; fillForm(d.input); render(); })
    .catch(function(){ document.getElementById("msg").textContent = t("error"); });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1133-lang", lang); render(); });
});
document.getElementById("assessBtn").addEventListener("click", assess);
document.getElementById("reload").addEventListener("click", loadDemo);
render(); loadDemo();
</script>
</body>
</html>
`;
}
