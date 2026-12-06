import { CURSORS_EFFECTS } from './effects/cursors.js';
import { BACKGROUNDS_EFFECTS } from './effects/backgrounds.js';
import { TRANSITIONS_RINGS_EFFECTS } from './effects/transitions-rings.js';
import { SCROLL_GALLERIES_TEXT_EFFECTS } from './effects/scroll-galleries-text.js';

// Registro modular extensible: para añadir nuevos efectos en el futuro,
// solo añade una entrada en su pack ./effects/*.js (o importa un pack nuevo aquí).
const ALL_EFFECTS = [
  ...CURSORS_EFFECTS,
  ...BACKGROUNDS_EFFECTS,
  ...TRANSITIONS_RINGS_EFFECTS,
  ...SCROLL_GALLERIES_TEXT_EFFECTS,
];

const stage = document.getElementById('stage');
const extraControls = document.getElementById('extraControls');
const infoTitle = document.getElementById('infoTitle');
const infoDesc = document.getElementById('infoDesc');
const infoMeta = document.getElementById('infoMeta');
const copyBtn = document.getElementById('copyBtn');
const listEl = document.getElementById('effectList');
const searchInput = document.getElementById('searchInput');
const totalCountEl = document.getElementById('totalCount');
const tabs = Array.from(document.querySelectorAll('#catTabs .tab'));

totalCountEl.textContent = String(ALL_EFFECTS.length);

const params = new URLSearchParams(location.search);
let activeCat = params.get('category') || 'all';
let searchQuery = '';
const initialEffectId = params.get('effect');

let activeCleanup = null;
let currentEffect = null;

export const studioHelpers = {
  stage,
  extraControls,
  createFullCanvas(id) {
    const c = document.createElement('canvas');
    if (id) c.id = id;
    c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    stage.appendChild(c);
    return c;
  },
  hexToRgb(hex) {
    const h = hex.replace('#', '');
    return [
      parseInt(h.slice(0, 2), 16) / 255,
      parseInt(h.slice(2, 4), 16) / 255,
      parseInt(h.slice(4, 6), 16) / 255,
    ];
  },
  compileQuadGL(gl, vsSrc, fsSrc) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    return prog;
  },
};

function getEffectRuntimeMeta(effect) {
  const lbl = (effect.catLabel || '').toLowerCase();
  const isHoverCursor = effect.category === 'cursors' && effect.id !== 'water-refraction';
  let gpu = 'GPU: Bajo';
  if (lbl.includes('css') || lbl.includes('svg') || lbl.includes('widget') || lbl.includes('descifrado')) {
    gpu = 'GPU: Ultra-Bajo';
  } else if (lbl.includes('fbo') || lbl.includes('gpgpu') || lbl.includes('volum') || lbl.includes('navier') || effect.id === 'tubes-3d-cursor' || effect.id === 'legendary-cursor') {
    gpu = 'GPU: Alto (FBO/3D)';
  } else if (lbl.includes('webgl') || lbl.includes('mármol') || effect.id === 'hyper-z-scroll') {
    gpu = 'GPU: Medio (WebGL)';
  }
  const mobile = isHoverCursor
    ? 'Móvil: Auto-OFF (solo PC)'
    : gpu.includes('Ultra-Bajo')
      ? 'Móvil: 1:1 Nativo'
      : 'Móvil: Touch / Lite';
  return { gpu, mobile };
}

function teardownActiveEffect() {
  if (activeCleanup) {
    try { activeCleanup(); } catch {}
    activeCleanup = null;
  }
  // Liberar cualquier contexto WebGL huérfano para evitar fugas de VRAM en sesiones largas
  stage.querySelectorAll('canvas').forEach((cv) => {
    try {
      const gl = cv.getContext('webgl2') || cv.getContext('webgl');
      const ext = gl && gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
    } catch {}
  });
  stage.innerHTML = '';
  extraControls.innerHTML = '';
}

function selectEffect(effect) {
  teardownActiveEffect();
  currentEffect = effect;
  infoTitle.textContent = effect.name;
  infoDesc.textContent = effect.desc;
  const { gpu, mobile } = getEffectRuntimeMeta(effect);
  const metaParts = [
    `<span>${effect.catLabel}</span>`,
    `<span>${gpu}</span>`,
    `<span>${mobile}</span>`,
  ];
  if (effect.author) {
    metaParts.push(`<span>Autor: ${effect.author}</span>`);
  }
  if (effect.source) {
    const label = effect.source.replace(/^https?:\/\//, '').replace(/\/+$/, '');
    metaParts.push(`<a href="${effect.source}" target="_blank" rel="noreferrer">${label} ↗</a>`);
  }
  infoMeta.innerHTML = metaParts.join(' · ');
  copyBtn.textContent = 'Copiar nombre';
  listEl.querySelectorAll('.item').forEach((el) => {
    el.classList.toggle('active', el.dataset.id === effect.id);
  });
  if (!document.hidden) {
    activeCleanup = effect.mount(studioHelpers);
  }
}

// 0% GPU ociosa cuando la pestaña queda en segundo plano
document.addEventListener('visibilitychange', () => {
  if (!currentEffect) return;
  if (document.hidden) {
    teardownActiveEffect();
  } else if (!activeCleanup) {
    selectEffect(currentEffect);
  }
});

function renderList(autoSelect = false) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = ALL_EFFECTS.filter((e) => {
    const catOk = activeCat === 'all' || e.category === activeCat;
    const qOk = !q || e.name.toLowerCase().includes(q) || e.catLabel.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q);
    return catOk && qOk;
  });

  listEl.innerHTML = '';
  filtered.forEach((ef) => {
    const btn = document.createElement('button');
    btn.className = 'item' + (currentEffect && currentEffect.id === ef.id ? ' active' : '');
    btn.dataset.id = ef.id;
    btn.innerHTML = `<span class="item-name">${ef.name}</span><span class="item-cat">${ef.catLabel}</span>`;
    btn.onclick = () => selectEffect(ef);
    listEl.appendChild(btn);
  });

  if (autoSelect && filtered.length > 0) {
    const match = initialEffectId ? filtered.find((e) => e.id === initialEffectId) : null;
    selectEffect(match || filtered[0]);
  }
}

tabs.forEach((tab) => {
  tab.classList.toggle('active', tab.dataset.cat === activeCat);
  tab.onclick = () => {
    activeCat = tab.dataset.cat;
    tabs.forEach((t) => t.classList.toggle('active', t === tab));
    renderList(true);
  };
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  renderList(false);
});

copyBtn.onclick = () => {
  if (!currentEffect) return;
  navigator.clipboard?.writeText(currentEffect.name);
  copyBtn.textContent = '¡Copiado!';
  setTimeout(() => { copyBtn.textContent = 'Copiar nombre'; }, 1400);
};

renderList(true);
