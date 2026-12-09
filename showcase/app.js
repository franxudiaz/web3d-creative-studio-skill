import { MASCOT_3D_EFFECT } from './effects/mascot-3d.js';
import { CURSORS_EFFECTS } from './effects/cursors.js';
import { VOLTGLASS_EFFECT } from './effects/voltglass.js';
import { BACKGROUNDS_EFFECTS } from './effects/backgrounds.js';
import { TRANSITIONS_RINGS_EFFECTS } from './effects/transitions-rings.js';
import { SCROLL_GALLERIES_TEXT_EFFECTS } from './effects/scroll-galleries-text.js';
import { TEXT_FX_PRO_EFFECTS } from './effects/text-fx-pro.js';
import { GALLERIES_PRO_EFFECTS } from './effects/galleries-pro.js';
import { WATER_FOOTER_EFFECT } from './effects/water-footer.js';
import { VENOM_BUTTON_EFFECT } from './effects/venom-button.js';
import { MOTION_SUBMIT_EFFECT } from './effects/motion-submit.js';
import { BUTTONS_EFFECTS } from './effects/buttons.js';
import { BUTTONS_PRO_EFFECTS } from './effects/buttons-pro.js';

// Registro modular extensible: para añadir nuevos efectos en el futuro,
// solo añade una entrada en su pack ./effects/*.js (o importa un pack nuevo aquí).
const ALL_EFFECTS = [
  MASCOT_3D_EFFECT,
  ...CURSORS_EFFECTS,
  VOLTGLASS_EFFECT,
  ...BACKGROUNDS_EFFECTS,
  ...TRANSITIONS_RINGS_EFFECTS,
  WATER_FOOTER_EFFECT,
  ...SCROLL_GALLERIES_TEXT_EFFECTS,
  ...TEXT_FX_PRO_EFFECTS,
  ...GALLERIES_PRO_EFFECTS,
  VENOM_BUTTON_EFFECT,
  MOTION_SUBMIT_EFFECT,
  ...BUTTONS_EFFECTS,
  ...BUTTONS_PRO_EFFECTS,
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

// Categorías padre del menú vertical desplegable (Scroll & Galerías primero para mayor impacto visual)
const CATEGORIES = [
  { id: 'scroll', label: 'Scroll & Galerías' },
  { id: 'buttons', label: 'Botones & Micro-UI' },
  { id: 'cursors', label: 'Cursores & Partículas' },
  { id: 'backgrounds', label: 'Fondos & WebGL' },
  { id: 'transitions', label: 'Transiciones & Anillos' },
  { id: 'typography', label: 'Tipografía & Widgets' },
];

// Efectos híbridos que encajan en más de una categoría (aparecen en ambas)
const EXTRA_CATEGORIES = {
  'condensation-glass-webgl': ['backgrounds'],
  'water-refraction': ['backgrounds'],
  'fireball-sparks': ['backgrounds'],
  'gravitation-cursor': ['backgrounds'],
  'homiot-constellation': ['cursors'],
  'quantum-nodes': ['cursors'],
  'neon-hex-grid': ['cursors'],
  'spectral-wraith': ['cursors'],
  'homiot-liquid-reveal': ['cursors'],
  'particle-logo-3d': ['cursors'],
  'wheel-3d-image': ['transitions'],
  'stars-scroll-velocity': ['backgrounds'],
  'text-reveal-scroll': ['scroll'],
  'spotlight-text': ['cursors'],
  'metaball-gooey-text': ['cursors'],
  'elastic-strings': ['cursors'],
  'particle-dispersion-text': ['cursors'],
  'interactive-particle-text': ['cursors'],
  'animated-ascii-art': ['backgrounds', 'cursors'],
  'tracking-eyes': ['cursors'],
  'text-ring-3d': ['typography'],
  'maree-water-footer': ['cursors', 'backgrounds'],
  'spider-web-cursor': ['backgrounds'],
  'spider-orbit-matrix': ['backgrounds'],
  'scroll-ink-burn': ['transitions'],
  'mascot-3d-companion': ['typography'],
  'voltglass-orb': ['cursors'],
};

function getEffectCategories(ef) {
  const extras = EXTRA_CATEGORIES[ef.id] || [];
  const merged = [ef.category, ...extras];
  return [...new Set(merged)];
}

totalCountEl.textContent = String(ALL_EFFECTS.length);

const params = new URLSearchParams(location.search);
const initialCat = params.get('category');
let searchQuery = '';
const initialEffectId = params.get('effect');
const expandedCats = new Set();

// Al abrir la web todas las categorías empiezan plegadas (salvo que venga ?category= explícito en la URL)
if (initialCat && CATEGORIES.some((c) => c.id === initialCat)) {
  expandedCats.add(initialCat);
}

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
  const isHoverCursor = effect.category === 'cursors' && effect.id !== 'water-refraction' && effect.id !== 'condensation-glass-webgl';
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

let currentFiltered = [];

const sidebarEl = document.getElementById('sidebar');
const menuToggleBtn = document.getElementById('menuToggle');
const drawerCloseBtn = document.getElementById('drawerClose');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

function setDrawerOpen(open) {
  sidebarEl?.classList.toggle('is-open', open);
  drawerBackdrop?.classList.toggle('is-open', open);
}

menuToggleBtn?.addEventListener('click', () => setDrawerOpen(!sidebarEl?.classList.contains('is-open')));
drawerCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));

function renderList(autoSelect = false) {
  const q = searchQuery.trim().toLowerCase();
  const matchesQuery = (e) =>
    !q ||
    e.name.toLowerCase().includes(q) ||
    e.catLabel.toLowerCase().includes(q) ||
    e.desc.toLowerCase().includes(q);

  const uniqueFiltered = ALL_EFFECTS.filter(matchesQuery);
  currentFiltered = uniqueFiltered;

  listEl.innerHTML = '';
  CATEGORIES.forEach((cat) => {
    const items = uniqueFiltered.filter((e) => getEffectCategories(e).includes(cat.id));
    if (cat.id === 'scroll') {
      const pIdx = items.findIndex((e) => e.id === 'parallax-gallery-pro');
      if (pIdx > 0) items.unshift(...items.splice(pIdx, 1));
    }
    if (q && items.length === 0) return;

    const isOpen = q ? true : expandedCats.has(cat.id);
    const hasActive = currentEffect && items.some((e) => e.id === currentEffect.id);

    const group = document.createElement('div');
    group.className = 'cat-group' + (isOpen ? ' is-open' : '') + (hasActive ? ' has-active' : '');

    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'cat-group-btn';
    head.setAttribute('aria-expanded', String(isOpen));
    head.innerHTML = `
      <span class="cat-group-chevron" aria-hidden="true">▸</span>
      <span class="cat-group-label">${cat.label}</span>
      <span class="cat-group-count">${items.length}</span>
    `;
    head.onclick = () => {
      const wasOpen = expandedCats.has(cat.id);
      expandedCats.clear();
      if (!wasOpen) expandedCats.add(cat.id);
      renderList(false);
    };

    const body = document.createElement('div');
    body.className = 'cat-group-items';

    if (isOpen) {
      items.forEach((ef) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'item' + (currentEffect && currentEffect.id === ef.id ? ' active' : '');
        btn.dataset.id = ef.id;
        btn.innerHTML = `<span class="item-name">${ef.name}</span><span class="item-cat">${ef.catLabel}</span>`;
        btn.onclick = () => {
          selectEffect(ef);
          // Actualizar indicador has-active en las categorías padre
          listEl.querySelectorAll('.cat-group').forEach((g) => {
            g.classList.toggle('has-active', !!g.querySelector(`.item[data-id="${ef.id}"]`));
          });
          setDrawerOpen(false);
        };
        body.appendChild(btn);
      });
    }

    group.append(head, body);
    listEl.appendChild(group);
  });

  if (autoSelect && uniqueFiltered.length > 0) {
    let pick = initialEffectId ? uniqueFiltered.find((e) => e.id === initialEffectId) : null;
    if (!pick && initialCat && CATEGORIES.some((c) => c.id === initialCat)) {
      pick = uniqueFiltered.find((e) => getEffectCategories(e).includes(initialCat));
    }
    if (!pick) {
      pick = uniqueFiltered.find((e) => e.id === 'parallax-gallery-pro') || uniqueFiltered[0];
    }
    selectEffect(pick);
    // Sincronizar marca has-active tras la selección inicial
    listEl.querySelectorAll('.cat-group').forEach((g) => {
      g.classList.toggle('has-active', !!g.querySelector(`.item[data-id="${pick.id}"]`));
    });
  }
}

function stepEffect(delta) {
  if (!currentFiltered.length) return;
  const idx = currentFiltered.findIndex((e) => currentEffect && e.id === currentEffect.id);
  const nextIdx = ((idx === -1 ? 0 : idx) + delta + currentFiltered.length) % currentFiltered.length;
  selectEffect(currentFiltered[nextIdx]);
}
prevBtn?.addEventListener('click', () => stepEffect(-1));
nextBtn?.addEventListener('click', () => stepEffect(1));

// Puente táctil para móvil: permite probar cursores, fluidos y ondas arrastrando el dedo sobre #stage
const dispatchSyntheticMouse = (type, touch) => {
  if (!touch) return;
  const ev = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientX: touch.clientX,
    clientY: touch.clientY,
    screenX: touch.screenX,
    screenY: touch.screenY,
  });
  window.dispatchEvent(ev);
};
stage.addEventListener('touchstart', (e) => {
  const t = e.touches[0];
  dispatchSyntheticMouse('mousemove', t);
  dispatchSyntheticMouse('mousedown', t);
}, { passive: true });
stage.addEventListener('touchmove', (e) => {
  dispatchSyntheticMouse('mousemove', e.touches[0]);
}, { passive: true });
stage.addEventListener('touchend', (e) => {
  dispatchSyntheticMouse('mouseup', e.changedTouches[0]);
}, { passive: true });

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  renderList(false);
});

copyBtn.onclick = () => {
  if (!currentEffect) return;
  navigator.clipboard?.writeText(currentEffect.name);
  copyBtn.textContent = '¡Copiado!';
  setTimeout(() => { copyBtn.textContent = 'Copiar'; }, 1400);
};

renderList(true);
