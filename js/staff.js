// =====================================================================
// js/staff.js — Pentagrama SVG + Piano interactivo para MusicaLee
// Requiere course.js cargado antes (usa AudioEngine)
// =====================================================================

// ── Datos de notas (clave de Sol, octava Do4–Fa5) ──────────────────
// step: pasos diatónicos desde línea 1 (Mi4=0). Par=línea, impar=espacio.
// Negative steps: espacio/línea bajo el pentagrama
const NOTES = {
  do4:  { label:'Do',  freq:261.63, step:-2, hasLedger:true  },  // línea adicional
  re4:  { label:'Re',  freq:293.66, step:-1                  },  // espacio bajo pentag.
  mi4:  { label:'Mi',  freq:329.63, step: 0, onLine:true     },  // línea 1
  fa4:  { label:'Fa',  freq:349.23, step: 1                  },  // espacio 1
  sol4: { label:'Sol', freq:392.00, step: 2, onLine:true     },  // línea 2
  la4:  { label:'La',  freq:440.00, step: 3                  },  // espacio 2
  si4:  { label:'Si',  freq:493.88, step: 4, onLine:true     },  // línea 3
  do5:  { label:'Do',  freq:523.25, step: 5                  },  // espacio 3
  re5:  { label:'Re',  freq:587.33, step: 6, onLine:true     },  // línea 4
  mi5:  { label:'Mi',  freq:659.25, step: 7                  },  // espacio 4
  fa5:  { label:'Fa',  freq:698.46, step: 8, onLine:true     },  // línea 5
};

// Grupos por lección
const NOTE_GROUPS = {
  primeras5: ['do4','re4','mi4','fa4','sol4'],
  escala:    ['do4','re4','mi4','fa4','sol4','la4','si4','do5'],
  full:      Object.keys(NOTES),
};

// ── Configuración SVG ──────────────────────────────────────────────
const SC = {
  stepH:  9,      // px por paso diatónico
  baseY:  90,     // y de línea 1 (Mi4) en SVG
  leftX:  62,     // x de inicio de líneas (post-clave)
  noteRx: 9,      // semieje horizontal de la cabeza
  noteRy: 6.5,    // semieje vertical
  stemH:  30,     // longitud del plico
  lineW:  1.5,    // grosor de líneas del pentagrama
};

function noteY(step) { return SC.baseY - step * SC.stepH; }

// ── Render pentagrama estático ─────────────────────────────────────
// notes    : array de IDs ['mi4','sol4',...] (izq→dcha)
// active   : ID de la nota activa (dorada)
// showLabels: mostrar nombre dentro de la cabeza
// showStems : mostrar plicos
// solo     : si true, dibuja solo UNA nota grande centrada (para ejercicios)
// width    : ancho del viewBox (default 500)
// extraH   : altura extra al final del SVG (default 0)
function renderStaff({ notes=[], active=null, showLabels=false,
                        showStems=true, solo=false, width=500, extraH=0 } = {}) {
  const svgH   = SC.baseY + 50 + extraH;  // espacio para líneas adicionales
  const rX     = width - 20;
  const noteX0 = SC.leftX + 50;
  const gap    = solo ? 0 : Math.min(52, (rX - noteX0 - 20) / Math.max(notes.length, 1));

  let s = `<svg viewBox="0 0 ${width} ${svgH}" xmlns="http://www.w3.org/2000/svg"
    style="width:100%;height:auto;display:block;overflow:visible">`;

  // Líneas del pentagrama (steps 0,2,4,6,8 → líneas 1–5)
  [0,2,4,6,8].forEach(st => {
    s += `<line x1="${SC.leftX}" y1="${noteY(st)}" x2="${rX}" y2="${noteY(st)}"
      stroke="rgba(255,255,255,0.4)" stroke-width="${SC.lineW}"/>`;
  });

  // Clave de Sol 𝄞  — ajustado para que el círculo envuelva la línea 2 (Sol)
  s += `<text x="10" y="${SC.baseY - 2*SC.stepH + 22}"
    fill="rgba(255,255,255,0.65)" font-family="serif"
    font-size="60px" dominant-baseline="central">𝄞</text>`;

  // Notas
  notes.forEach((nId, i) => {
    const nd = NOTES[nId];
    if (!nd) return;
    const x      = solo ? width / 2 : noteX0 + i * gap;
    const y      = noteY(nd.step);
    const isAct  = nId === active;
    const fill   = isAct ? '#FFD700' : '#A78BFA';

    // Línea adicional inferior para Do4 (step=-2)
    if (nd.step <= -2) {
      s += `<line x1="${x - SC.noteRx - 4}" y1="${y}"
              x2="${x + SC.noteRx + 4}" y2="${y}"
              stroke="rgba(255,255,255,0.6)" stroke-width="${SC.lineW}"/>`;
    }

    // Resplandor cuando activa
    if (isAct) {
      s += `<ellipse cx="${x}" cy="${y}" rx="${SC.noteRx+6}" ry="${SC.noteRy+5}"
        fill="#FFD700" opacity="0.2"/>`;
    }

    // Plico
    if (showStems) {
      const up  = nd.step < 4;
      const sx  = up ? x + SC.noteRx : x - SC.noteRx;
      const sy1 = y + (up ? -SC.noteRy : SC.noteRy);
      const sy2 = y + (up ? -SC.noteRy - SC.stemH : SC.noteRy + SC.stemH);
      s += `<line x1="${sx}" y1="${sy1}" x2="${sx}" y2="${sy2}"
        stroke="${fill}" stroke-width="1.5" opacity="0.75"/>`;
    }

    // Cabeza de nota
    s += `<ellipse cx="${x}" cy="${y}" rx="${SC.noteRx}" ry="${SC.noteRy}" fill="${fill}"/>`;

    // Etiqueta dentro de la cabeza
    if (showLabels) {
      s += `<text x="${x}" y="${y+0.5}" fill="${isAct?'#222':'#fff'}"
        font-family="Nunito,sans-serif" font-size="8.5px" font-weight="800"
        text-anchor="middle" dominant-baseline="central">${nd.label}</text>`;
    }
  });

  s += `</svg>`;
  return s;
}

// ── Render pentagrama interactivo (lección 1.1) ────────────────────
// Devuelve SVG con zonas clicables (líneas y espacios)
// onLineClick / onSpaceClick: nombres de funciones JS globales que reciben el número
function renderInteractiveStaff({ width=480, onLineClick='', onSpaceClick='' } = {}) {
  const svgH = SC.baseY + 40;
  const rX   = width - 20;
  const zoneH = SC.stepH + 2;   // altura de la zona clicable

  let s = `<svg viewBox="0 0 ${width} ${svgH}" xmlns="http://www.w3.org/2000/svg"
    id="iStaff" style="width:100%;height:auto;display:block;cursor:pointer;overflow:visible">`;

  // ── Zonas clicables para LÍNEAS (steps 0,2,4,6,8 → líneas 1-5)
  [0,2,4,6,8].forEach((st, i) => {
    const y  = noteY(st);
    const fn = onLineClick ? `${onLineClick}(${i+1})` : '';
    s += `<rect id="zone-line-${i+1}" x="${SC.leftX}" y="${y - zoneH}"
      width="${rX - SC.leftX}" height="${zoneH * 2}"
      fill="rgba(139,92,246,0)" class="zone-line"
      data-num="${i+1}" data-type="line"
      style="transition:fill .2s"
      onclick="${fn}"/>`;
  });

  // ── Zonas clicables para ESPACIOS (steps 1,3,5,7 → espacios 1-4)
  [1,3,5,7].forEach((st, i) => {
    const yC = noteY(st);
    const fn = onSpaceClick ? `${onSpaceClick}(${i+1})` : '';
    s += `<rect id="zone-space-${i+1}" x="${SC.leftX}" y="${yC - SC.stepH}"
      width="${rX - SC.leftX}" height="${SC.stepH * 2}"
      fill="rgba(59,130,246,0)" class="zone-space"
      data-num="${i+1}" data-type="space"
      style="transition:fill .2s"
      onclick="${fn}"/>`;
  });

  // Líneas del pentagrama (sobre las zonas para que se vean)
  [0,2,4,6,8].forEach(st => {
    s += `<line x1="${SC.leftX}" y1="${noteY(st)}" x2="${rX}" y2="${noteY(st)}"
      stroke="rgba(255,255,255,0.45)" stroke-width="${SC.lineW}" pointer-events="none"/>`;
  });

  // Clave de Sol
  s += `<text x="10" y="${SC.baseY - 2*SC.stepH + 22}"
    fill="rgba(255,255,255,0.65)" font-family="serif"
    font-size="60px" dominant-baseline="central" pointer-events="none">𝄞</text>`;

  // Etiquetas de líneas (visibles al hover vía JS)
  [0,2,4,6,8].forEach((st, i) => {
    s += `<text id="lbl-line-${i+1}" x="${rX - 14}" y="${noteY(st)+1}"
      fill="transparent" font-family="Nunito,sans-serif"
      font-size="10px" font-weight="800" text-anchor="middle"
      dominant-baseline="central" pointer-events="none"
      style="transition:fill .2s">L${i+1}</text>`;
  });

  // Etiquetas de espacios
  [1,3,5,7].forEach((st, i) => {
    s += `<text id="lbl-space-${i+1}" x="${rX - 14}" y="${noteY(st)+1}"
      fill="transparent" font-family="Nunito,sans-serif"
      font-size="10px" font-weight="800" text-anchor="middle"
      dominant-baseline="central" pointer-events="none"
      style="transition:fill .2s">E${i+1}</text>`;
  });

  s += `</svg>`;
  return s;
}

// ── Piano interactivo HTML ─────────────────────────────────────────
// activeNote : nota resaltada
// range      : 'partial' (Do4–Sol4) | 'full' (Do4–Do5)
// onKey      : nombre de función global que recibe el noteId
function renderPiano({ active=null, range='full', onKey='onPianoKey' } = {}) {
  const allWhites = [
    { id:'do4',  label:'Do'  },
    { id:'re4',  label:'Re'  },
    { id:'mi4',  label:'Mi'  },
    { id:'fa4',  label:'Fa'  },
    { id:'sol4', label:'Sol' },
    { id:'la4',  label:'La'  },
    { id:'si4',  label:'Si'  },
    { id:'do5',  label:'Do'  },
  ];
  // Teclas negras: índice de la tecla blanca a su izquierda (0-based)
  // Do#=0, Re#=1, Fa#=3, Sol#=4, La#=5
  const blacks = [0,1,3,4,5];

  const whites = range === 'partial'
    ? allWhites.slice(0, 5)   // Do4–Sol4
    : allWhites;

  const visibleBlacks = range === 'partial'
    ? blacks.filter(b => b < 4)  // Do#, Re# (Fa# no en 5 teclas)
    : blacks;

  let html = `<div class="piano-wrap">`;
  html += `<div class="piano-keys">`;

  whites.forEach(k => {
    const act = k.id === active;
    html += `<button class="white-key${act?' white-key--active':''}"
      id="pk-${k.id}" data-note="${k.id}"
      onclick="${onKey}('${k.id}')"
      aria-label="Nota ${k.label}">
      <span class="key-label">${k.label}</span>
    </button>`;
  });

  html += `</div>`;  // piano-keys

  // Teclas negras (decorativas — las alteraciones llegan en nivel 4)
  visibleBlacks.forEach(idx => {
    if (idx >= whites.length - 1) return; // evitar salir del rango
    const pct = ((idx + 1) / whites.length) * 100;
    html += `<div class="black-key" style="left:${pct}%" aria-hidden="true"></div>`;
  });

  html += `</div>`;  // piano-wrap
  return html;
}

// ── Tocar nota por ID ──────────────────────────────────────────────
function playNoteId(id, dur = 0.7) {
  const nd = NOTES[id];
  if (!nd) return;
  AudioEngine.tone(nd.freq, dur, 'sine', 0.45);
}

// ── Actualizar piano: resaltar tecla ──────────────────────────────
function highlightPianoKey(id, cls = 'white-key--active') {
  document.querySelectorAll('.white-key').forEach(k => {
    k.classList.remove('white-key--active','white-key--correct','white-key--wrong');
  });
  const el = document.getElementById('pk-' + id);
  if (el) el.classList.add(cls);
}
