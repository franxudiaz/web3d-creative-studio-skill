import { MASCOT_3D_EFFECT } from './effects/mascot-3d.js?v=20261210f';
import { CURSORS_EFFECTS } from './effects/cursors.js?v=20261210f';
import { VOLTGLASS_EFFECT } from './effects/voltglass.js?v=20261210f';
import { BACKGROUNDS_EFFECTS } from './effects/backgrounds.js?v=20261210f';
import { TRANSITIONS_RINGS_EFFECTS } from './effects/transitions-rings.js?v=20261210f';
import { SCROLL_GALLERIES_TEXT_EFFECTS } from './effects/scroll-galleries-text.js?v=20261210f';
import { TEXT_FX_PRO_EFFECTS } from './effects/text-fx-pro.js?v=20261210f';
import { GALLERIES_PRO_EFFECTS } from './effects/galleries-pro.js?v=20261210f';
import { WATER_FOOTER_EFFECT } from './effects/water-footer.js?v=20261210f';
import { VENOM_BUTTON_EFFECT } from './effects/venom-button.js?v=20261210f';
import { MOTION_SUBMIT_EFFECT } from './effects/motion-submit.js?v=20261210f';
import { BUTTONS_EFFECTS } from './effects/buttons.js?v=20261210f';
import { BUTTONS_PRO_EFFECTS } from './effects/buttons-pro.js?v=20261210f';
import { STUDIO_PRESETS, I18N } from './presets-data.js?v=20261210f';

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
const mixAddBtn = document.getElementById('mixAddBtn');
const listEl = document.getElementById('effectList');
const searchInput = document.getElementById('searchInput');
const totalCountEl = document.getElementById('totalCount');

const brandHomeBtn = document.getElementById('brandHomeBtn');
const modeOverviewBtn = document.getElementById('modeOverviewBtn');
const modeSandboxBtn = document.getElementById('modeSandboxBtn');
const langToggleBtn = document.getElementById('langToggleBtn');
const ovLaunchBtn = document.getElementById('ovLaunchBtn');
const ovCopyCmdBtn = document.getElementById('ovCopyCmdBtn');
const ovPresetsGrid = document.getElementById('ovPresetsGrid');
const ovCatsGrid = document.getElementById('ovCatsGrid');
const ovMiniGrid = document.getElementById('ovMiniGrid');
const ovSitesGrid = document.getElementById('ovSitesGrid');
const sfLinkSandbox = document.getElementById('sfLinkSandbox');

const mixToggleBtn = document.getElementById('mixToggleBtn');
const mixCloseBtn = document.getElementById('mixCloseBtn');
const mixDrawer = document.getElementById('mixDrawer');
const mixListEl = document.getElementById('mixList');
const mixCountEl = document.getElementById('mixCount');
const mixGpuDot = document.getElementById('mixGpuDot');
const mixGpuStatus = document.getElementById('mixGpuStatus');
const mixCopyBtn = document.getElementById('mixCopyBtn');
const mixClearBtn = document.getElementById('mixClearBtn');

const CATEGORY_ICONS = {
  scroll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M8 9h8M8 13h5M8 17h3"/></svg>',
  buttons: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="10" rx="5"/><circle cx="15" cy="12" r="2.2"/></svg>',
  cursors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4l6.5 16 2.3-5.8L19.5 12 5 4z"/></svg>',
  backgrounds: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg>',
  transitions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 6.9 12"/></svg>',
  typography: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14M12 6v13M8.5 19h7"/></svg>',
};

const CATEGORY_IDS = ['scroll', 'buttons', 'cursors', 'backgrounds', 'transitions', 'typography'];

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
  return [...new Set([ef.category, ...extras])];
}

// Language state (autodetected, persisted)
const savedLang = (() => {
  try { return localStorage.getItem('web3d_studio_lang'); } catch { return null; }
})();
let lang = savedLang === 'es' || savedLang === 'en'
  ? savedLang
  : (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';

const t = () => I18N[lang];

const params = new URLSearchParams(location.search);
const initialCat = params.get('category');
const initialEffectId = params.get('effect');
const initialViewParam = params.get('view');
const initialPresetParam = params.get('preset');
const isEmbedMode = params.get('embed') === '1';
let searchQuery = '';
const expandedCats = new Set();

if (isEmbedMode) {
  document.body.classList.add('is-embed');
}

if (initialCat && CATEGORY_IDS.includes(initialCat)) {
  expandedCats.add(initialCat);
}

let viewMode = (isEmbedMode || initialCat || initialEffectId || initialViewParam === 'sandbox') ? 'sandbox' : 'overview';
let activeCleanup = null;
let currentEffect = null;
let currentFiltered = [];
const mixIds = [];
let activeMiniCard = null;

totalCountEl.textContent = String(ALL_EFFECTS.length);
const ovLaunchCount = document.getElementById('ovLaunchCount');
const ovStatEffects = document.getElementById('ovStatEffects');
if (ovLaunchCount) ovLaunchCount.textContent = String(ALL_EFFECTS.length);
if (ovStatEffects) ovStatEffects.textContent = String(ALL_EFFECTS.length);

export const studioHelpers = {
  stage,
  extraControls,
  activePreset: initialPresetParam ? STUDIO_PRESETS.find((p) => p.id === initialPresetParam) || null : null,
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
  const isHoverCursor =
    effect.category === 'cursors' &&
    effect.id !== 'water-refraction' &&
    effect.id !== 'condensation-glass-webgl' &&
    effect.id !== 'spider-web-cursor';

  let gpuKey = 'low';
  if (lbl.includes('css') || lbl.includes('svg') || lbl.includes('widget') || lbl.includes('descifrado')) {
    gpuKey = 'ultra-low';
  } else if (
    lbl.includes('fbo') ||
    lbl.includes('gpgpu') ||
    lbl.includes('volum') ||
    lbl.includes('navier') ||
    effect.id === 'tubes-3d-cursor' ||
    effect.id === 'legendary-cursor'
  ) {
    gpuKey = 'high';
  } else if (lbl.includes('webgl') || lbl.includes('mármol') || effect.id === 'hyper-z-scroll') {
    gpuKey = 'med';
  }

  const mobileKey = isHoverCursor ? 'auto-off' : gpuKey === 'ultra-low' ? 'native' : 'touch';
  return {
    gpuKey,
    mobileKey,
    gpu: t().gpuLabels[gpuKey],
    mobile: t().mobileLabels[mobileKey],
  };
}

function teardownActiveEffect() {
  if (activeCleanup) {
    try { activeCleanup(); } catch {}
    activeCleanup = null;
  }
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

function updateMixAddButton() {
  if (!mixAddBtn || !currentEffect) return;
  const active = mixIds.includes(currentEffect.id);
  mixAddBtn.classList.toggle('is-added', active);
  mixAddBtn.textContent = active ? t().inMix : t().addToMix;
}

function renderInspector(effect) {
  if (!effect) return;
  infoTitle.textContent = effect.name;
  infoDesc.textContent = effect.desc;
  const { gpuKey, gpu, mobile } = getEffectRuntimeMeta(effect);
  const badgeClass =
    gpuKey === 'high' ? 'meta-badge is-high' : gpuKey === 'med' ? 'meta-badge is-med' : 'meta-badge is-low';

  const metaParts = [
    `<span class="meta-badge">${effect.catLabel}</span>`,
    `<span class="${badgeClass}">${gpu}</span>`,
    `<span class="meta-badge">${mobile}</span>`,
  ];
  if (effect.author) {
    metaParts.push(`<span class="meta-text">${t().authorLabel}: ${effect.author}</span>`);
  }
  if (effect.source) {
    const label = effect.source.replace(/^https?:\/\//, '').replace(/\/+$/, '');
    metaParts.push(`<a href="${effect.source}" target="_blank" rel="noreferrer">${label} ↗</a>`);
  }
  infoMeta.innerHTML = metaParts.join(' ');
  copyBtn.textContent = t().copyPrompt;
  updateMixAddButton();
}

function selectEffect(effect) {
  teardownActiveEffect();
  currentEffect = effect;
  renderInspector(effect);
  listEl.querySelectorAll('.item').forEach((el) => {
    el.classList.toggle('active', el.dataset.id === effect.id);
  });
  listEl.querySelectorAll('.cat-group').forEach((g) => {
    g.classList.toggle('has-active', g.dataset.cat === effect.category);
  });
  if (viewMode === 'sandbox' && !document.hidden) {
    activeCleanup = effect.mount(studioHelpers);
  }
}

function stopActiveMiniDemo() {
  if (!activeMiniCard) return;
  const vp = activeMiniCard.querySelector('.mini-viewport');
  const iframe = vp?.querySelector('iframe');
  if (iframe) iframe.remove();
  activeMiniCard.classList.remove('is-playing');
  const btn = activeMiniCard.querySelector('.mini-toggle-btn');
  if (btn) btn.textContent = t().miniPlay;
  activeMiniCard = null;
}

function setViewMode(mode, { categoryToOpen = null, effectIdToOpen = null, presetContext = null } = {}) {
  if (presetContext !== null || !initialPresetParam) {
    studioHelpers.activePreset = presetContext || (initialPresetParam ? STUDIO_PRESETS.find((p) => p.id === initialPresetParam) || null : null);
  }
  viewMode = mode;
  document.body.classList.toggle('view-overview', mode === 'overview');
  document.body.classList.toggle('view-sandbox', mode === 'sandbox');
  modeOverviewBtn?.classList.toggle('is-active', mode === 'overview');
  modeSandboxBtn?.classList.toggle('is-active', mode === 'sandbox');
  modeOverviewBtn?.setAttribute('aria-selected', String(mode === 'overview'));
  modeSandboxBtn?.setAttribute('aria-selected', String(mode === 'sandbox'));

  if (mode === 'overview') {
    // 0% idle GPU while reading the editorial overview
    teardownActiveEffect();
    setDrawerOpen(false);
    return;
  }

  stopActiveMiniDemo();

  if (categoryToOpen && CATEGORY_IDS.includes(categoryToOpen)) {
    expandedCats.clear();
    expandedCats.add(categoryToOpen);
    renderList(false);
    const firstInCat = ALL_EFFECTS.find((e) => getEffectCategories(e).includes(categoryToOpen));
    if (firstInCat) {
      selectEffect(firstInCat);
      return;
    }
  }

  if (effectIdToOpen) {
    const found = ALL_EFFECTS.find((e) => e.id === effectIdToOpen);
    if (found) {
      expandedCats.clear();
      expandedCats.add(found.category);
      renderList(false);
      selectEffect(found);
      return;
    }
  }

  if (currentEffect) {
    selectEffect(currentEffect);
  } else {
    const fallback = ALL_EFFECTS.find((e) => e.id === 'parallax-gallery-pro') || ALL_EFFECTS[0];
    if (fallback) selectEffect(fallback);
  }
}

// 0% GPU ociosa cuando la pestaña queda en segundo plano
document.addEventListener('visibilitychange', () => {
  if (viewMode !== 'sandbox' || !currentEffect) return;
  if (document.hidden) {
    teardownActiveEffect();
  } else if (!activeCleanup) {
    selectEffect(currentEffect);
  }
});

// Mix Cart logic (GPU traffic-light + copy full mix prompt)
function renderMixDrawer() {
  const dict = t();
  const items = mixIds.map((id) => ALL_EFFECTS.find((e) => e.id === id)).filter(Boolean);
  mixCountEl.textContent = String(items.length);

  let heavyCount = 0;
  for (const ef of items) {
    const { gpuKey } = getEffectRuntimeMeta(ef);
    if (gpuKey === 'high' || gpuKey === 'med') heavyCount++;
  }

  mixGpuDot.className = 'gpu-dot ' + (heavyCount >= 2 ? 'is-warn' : heavyCount === 1 ? 'is-mid' : 'is-ok');
  mixGpuStatus.textContent = heavyCount >= 2 ? dict.gpuHeavy : heavyCount === 1 ? dict.gpuBalanced : dict.gpuOptimal;
  mixGpuStatus.className = 'mix-gpu-status ' + (heavyCount >= 2 ? 'is-warn' : heavyCount === 1 ? 'is-mid' : 'is-ok');

  if (!items.length) {
    mixListEl.innerHTML = `<p class="mix-empty">${dict.mixEmpty}</p>`;
    mixCopyBtn.disabled = true;
    mixClearBtn.disabled = true;
  } else {
    mixCopyBtn.disabled = false;
    mixClearBtn.disabled = false;
    mixListEl.innerHTML = '';
    items.forEach((ef) => {
      const { gpu } = getEffectRuntimeMeta(ef);
      const row = document.createElement('div');
      row.className = 'mix-item';
      row.innerHTML = `
        <button class="mix-item-jump" type="button">
          <strong>${ef.name}</strong>
          <span>${gpu}</span>
        </button>
        <button class="mix-item-remove" type="button" aria-label="Remove">✕</button>
      `;
      row.querySelector('.mix-item-jump').onclick = () => {
        setViewMode('sandbox', { effectIdToOpen: ef.id });
        mixDrawer.classList.remove('is-open');
      };
      row.querySelector('.mix-item-remove').onclick = () => {
        const idx = mixIds.indexOf(ef.id);
        if (idx !== -1) mixIds.splice(idx, 1);
        renderMixDrawer();
        updateMixAddButton();
      };
      mixListEl.appendChild(row);
    });
  }
}

function toggleMixEffect(effect) {
  if (!effect) return;
  const idx = mixIds.indexOf(effect.id);
  if (idx !== -1) {
    mixIds.splice(idx, 1);
  } else {
    if (mixIds.length >= 4) mixIds.shift();
    mixIds.push(effect.id);
  }
  renderMixDrawer();
  updateMixAddButton();
}

mixAddBtn?.addEventListener('click', () => toggleMixEffect(currentEffect));
mixToggleBtn?.addEventListener('click', () => mixDrawer?.classList.toggle('is-open'));
mixCloseBtn?.addEventListener('click', () => mixDrawer?.classList.remove('is-open'));
mixClearBtn?.addEventListener('click', () => {
  mixIds.length = 0;
  renderMixDrawer();
  updateMixAddButton();
});
mixCopyBtn?.addEventListener('click', () => {
  const items = mixIds.map((id) => ALL_EFFECTS.find((e) => e.id === id)).filter(Boolean);
  if (!items.length) return;
  navigator.clipboard?.writeText(t().buildMixPrompt(items));
  mixCopyBtn.textContent = t().mixCopied;
  setTimeout(() => { mixCopyBtn.textContent = t().mixCopyBtn; }, 1600);
});

// Overview rendering (8 Presets + 6 Category cards)
function renderOverview() {
  const dict = t();
  document.documentElement.lang = lang;
  langToggleBtn.textContent = lang.toUpperCase();

  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setTxt('modeOverviewBtn', dict.navOverview);
  setTxt('modeSandboxBtn', dict.navSandbox);
  setTxt('menuToggle', dict.menuEffects);
  setTxt('sidebarMobileTitle', dict.catalogTitle);
  if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
  setTxt('mixDrawerTitle', dict.mixTitle);
  setTxt('mixCopyBtn', dict.mixCopyBtn);
  setTxt('mixClearBtn', dict.mixClearBtn);

  setTxt('ovEyebrow', dict.heroEyebrow);
  const ovTitleEl = document.getElementById('ovTitle');
  if (ovTitleEl) ovTitleEl.innerHTML = dict.heroTitleHtml;
  setTxt('ovSub', dict.heroSub);
  setTxt('ovLaunchText', dict.ctaLaunch);
  setTxt('ovPresetsBtn', dict.ctaPresets);
  setTxt('ovInstallLabel', dict.installLabel);
  setTxt('ovCopyCmdBtn', dict.copyCmd);
  setTxt('ovStatEffectsLbl', dict.statEffects);
  setTxt('ovStatPresetsLbl', dict.statPresets);
  setTxt('ovStatStacksLbl', dict.statStacks);
  setTxt('ovStatGpuLbl', dict.statIdleGpu);
  setTxt('ovStatDepsLbl', dict.statDeps);
  const ovMiniHead = document.getElementById('ovMiniHeading');
  if (ovMiniHead) ovMiniHead.innerHTML = dict.miniHeadingHtml;
  setTxt('ovMiniSub', dict.miniSub);
  const ovPresetsHead = document.getElementById('ovPresetsHeading');
  if (ovPresetsHead) ovPresetsHead.innerHTML = dict.presetsHeadingHtml;
  setTxt('ovPresetsSub', dict.presetsSub);
  const ovCatsHead = document.getElementById('ovCatsHeading');
  if (ovCatsHead) ovCatsHead.innerHTML = dict.catsHeadingHtml;
  setTxt('ovCatsSub', dict.catsSub);
  const ovSitesHead = document.getElementById('ovSitesHeading');
  if (ovSitesHead) ovSitesHead.innerHTML = dict.sitesHeadingHtml;
  setTxt('ovSitesSub', dict.sitesSub);
  setTxt('ovWorksWith', dict.worksWith);
  setTxt('ovAdaptersFor', dict.adaptersFor);
  setTxt('sfTagline', dict.sfTagline);
  setTxt('sfColExplore', dict.sfColExplore);
  setTxt('sfColDocs', dict.sfColDocs);
  setTxt('sfColCreator', dict.sfColCreator);
  setTxt('sfLinkPresets', dict.sfLinkPresets);
  setTxt('sfLinkCats', dict.sfLinkCats);
  setTxt('sfLinkSites', dict.sfLinkSites);
  setTxt('sfLinkSandbox', dict.sfLinkSandbox);
  setTxt('sfCopy', dict.sfCopy);

  // Render 4 Click-to-Play Flagship Mini-Demos (strictly max 1 active, 0% idle GPU)
  if (ovMiniGrid && !isEmbedMode) {
    stopActiveMiniDemo();
    ovMiniGrid.innerHTML = '';
    (dict.miniDemos || []).forEach((demo) => {
      const card = document.createElement('article');
      card.className = 'mini-demo-card';
      const embedUrl = `./index.html?effect=${encodeURIComponent(demo.id)}&embed=1${demo.presetId ? `&preset=${encodeURIComponent(demo.presetId)}` : ''}`;
      card.innerHTML = `
        <div class="site-browser-bar">
          <div class="site-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <span class="mini-tag">${demo.tag}</span>
        </div>
        <div class="mini-viewport">
          <img class="mini-poster" src="${demo.poster}" alt="${demo.name}" loading="lazy" />
          <button class="mini-play-overlay" type="button">${dict.miniPlay}</button>
        </div>
        <div class="mini-card-foot">
          <h3>${demo.name}</h3>
          <div class="mini-card-actions">
            <button class="preset-copy-btn mini-toggle-btn" type="button">${dict.miniPlay}</button>
            <button class="preset-preview-btn mini-open-btn" type="button">${dict.miniOpen}</button>
          </div>
        </div>
      `;

      const togglePlay = () => {
        const wasPlaying = activeMiniCard === card;
        stopActiveMiniDemo();
        if (wasPlaying) return;
        const vp = card.querySelector('.mini-viewport');
        const iframe = document.createElement('iframe');
        iframe.src = embedUrl;
        iframe.title = demo.name;
        iframe.allow = 'autoplay';
        vp.appendChild(iframe);
        card.classList.add('is-playing');
        card.querySelector('.mini-toggle-btn').textContent = dict.miniStop;
        activeMiniCard = card;
      };

      card.querySelector('.mini-play-overlay').onclick = togglePlay;
      card.querySelector('.mini-toggle-btn').onclick = togglePlay;
      card.querySelector('.mini-open-btn').onclick = () => {
        const pObj = demo.presetId ? STUDIO_PRESETS.find((p) => p.id === demo.presetId) || null : null;
        setViewMode('sandbox', { effectIdToOpen: demo.id, presetContext: pObj });
      };

      ovMiniGrid.appendChild(card);
    });
  }

  // Render 8 Presets
  ovPresetsGrid.innerHTML = '';
  STUDIO_PRESETS.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'preset-card';
    const sectorTags = (p.sectors[lang] || p.sectors.en).map((s) => `<span>${s}</span>`).join('');
    const heroEf = ALL_EFFECTS.find((e) => e.id === p.combo.hero);

    card.innerHTML = `
      <div class="preset-swatches">
        <span style="background:${p.palette.bg}" title="bg ${p.palette.bg}"><em>bg</em></span>
        <span style="background:${p.palette.surface}" title="surface ${p.palette.surface}"><em>surface</em></span>
        <span style="background:${p.palette.text}" title="text ${p.palette.text}"><em>text</em></span>
        <span style="background:${p.palette.accent}" title="accent ${p.palette.accent}"><em>accent</em></span>
      </div>
      <div class="preset-body">
        <div class="preset-head">
          <h3>${p.name}</h3>
          <code>${p.id}</code>
        </div>
        <p class="preset-palette-note">${dict.paletteLegend}</p>
        <p class="preset-fonts">${p.fonts.display} + ${p.fonts.body}</p>
        <div class="preset-tags">${sectorTags}</div>
        <div class="preset-hero-ref">Hero: <strong>${heroEf ? heroEf.name : p.combo.hero}</strong></div>
        <div class="preset-actions">
          <button class="preset-copy-btn" type="button">${dict.presetCopyPrompt}</button>
          <button class="preset-preview-btn" type="button">${dict.presetPreview}</button>
        </div>
      </div>
    `;

    const copyPresetBtn = card.querySelector('.preset-copy-btn');
    copyPresetBtn.onclick = () => {
      navigator.clipboard?.writeText(dict.buildPresetPrompt(p));
      copyPresetBtn.textContent = dict.copiedPrompt;
      setTimeout(() => { copyPresetBtn.textContent = dict.presetCopyPrompt; }, 1600);
    };

    card.querySelector('.preset-preview-btn').onclick = () => {
      setViewMode('sandbox', { effectIdToOpen: p.combo.hero, presetContext: p });
    };

    ovPresetsGrid.appendChild(card);
  });

  // Render 6 Categories
  ovCatsGrid.innerHTML = '';
  CATEGORY_IDS.forEach((catId, idx) => {
    const meta = dict.categories[catId];
    const count = ALL_EFFECTS.filter((e) => getEffectCategories(e).includes(catId)).length;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'cat-card';
    const icoTone = idx % 2 === 0 ? 'is-cyan' : 'is-lime';
    card.innerHTML = `
      <div class="cat-card-top">
        <div class="cat-card-head">
          <span class="cat-card-ico ${icoTone}" aria-hidden="true">${CATEGORY_ICONS[catId] || ''}</span>
          <h3>${meta.label}</h3>
        </div>
        <span class="count-pill">${count}</span>
      </div>
      <p>${meta.desc}</p>
      <span class="cat-card-link">${dict.catOpen}</span>
    `;
    card.onclick = () => setViewMode('sandbox', { categoryToOpen: catId });
    ovCatsGrid.appendChild(card);
  });

  // Render Live Production Websites (CMS Website Mockups showcase)
  if (ovSitesGrid) {
    ovSitesGrid.innerHTML = '';
    (dict.liveSites || []).forEach((site) => {
      const card = document.createElement('article');
      card.className = 'site-mockup-card';
      const tagsHtml = site.tags.map((tg) => `<span>${tg}</span>`).join('');
      card.innerHTML = `
        <div class="site-browser-bar">
          <div class="site-dots" aria-hidden="true">
            <span></span><span></span><span></span>
          </div>
          <a class="site-url-pill" href="${site.url}" target="_blank" rel="noreferrer">
            <i class="site-live-dot"></i>
            <span>${site.domain}</span>
          </a>
        </div>
        <div class="site-viewport">
          <iframe src="${site.url}" title="${site.title}" loading="lazy" referrerpolicy="no-referrer"></iframe>
        </div>
        <div class="site-card-body">
          <h3>${site.title}</h3>
          <p>${site.desc}</p>
          <div class="site-tags">${tagsHtml}</div>
          <div class="site-actions">
            <a class="preset-copy-btn site-visit-link" href="${site.url}" target="_blank" rel="noreferrer">${dict.siteVisit}</a>
            <button class="preset-preview-btn site-mockup-btn" type="button">${dict.siteMockup}</button>
          </div>
        </div>
      `;
      card.querySelector('.site-mockup-btn').onclick = () => {
        setViewMode('sandbox', { effectIdToOpen: 'cms-website-mockups' });
      };
      ovSitesGrid.appendChild(card);
    });
  }

  renderMixDrawer();
  if (currentEffect) renderInspector(currentEffect);
}

// Sidebar & drawer
const sidebarEl = document.getElementById('sidebar');
const menuToggleBtn = document.getElementById('menuToggle');
const drawerCloseBtn = document.getElementById('drawerClose');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const inspectorEl = document.getElementById('inspector');
const inspectorToggleBtn = document.getElementById('inspectorToggleBtn');

// Inspector minimize / maximize (auto-minimized on mobile so effects stay 100% visible)
let inspectorCollapsed = window.innerWidth <= 860;
function applyInspectorCollapsed() {
  inspectorEl?.classList.toggle('is-collapsed', inspectorCollapsed);
  if (inspectorToggleBtn) {
    inspectorToggleBtn.textContent = inspectorCollapsed ? '▴' : '▾';
    inspectorToggleBtn.setAttribute('aria-expanded', String(!inspectorCollapsed));
  }
}
inspectorToggleBtn?.addEventListener('click', () => {
  inspectorCollapsed = !inspectorCollapsed;
  applyInspectorCollapsed();
});
applyInspectorCollapsed();

function setDrawerOpen(open) {
  sidebarEl?.classList.toggle('is-open', open);
  drawerBackdrop?.classList.toggle('is-open', open);
}

menuToggleBtn?.addEventListener('click', () => {
  if (viewMode === 'overview') setViewMode('sandbox');
  setDrawerOpen(!sidebarEl?.classList.contains('is-open'));
});
drawerCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));

function renderList(autoSelect = false) {
  const q = searchQuery.trim().toLowerCase();
  const matchesQuery = (e) =>
    !q ||
    e.name.toLowerCase().includes(q) ||
    e.id.toLowerCase().includes(q) ||
    e.catLabel.toLowerCase().includes(q) ||
    e.desc.toLowerCase().includes(q);

  const uniqueFiltered = ALL_EFFECTS.filter(matchesQuery);
  currentFiltered = uniqueFiltered;

  listEl.innerHTML = '';
  CATEGORY_IDS.forEach((catId) => {
    const items = uniqueFiltered.filter((e) => getEffectCategories(e).includes(catId));
    if (catId === 'scroll') {
      const pIdx = items.findIndex((e) => e.id === 'parallax-gallery-pro');
      if (pIdx > 0) items.unshift(...items.splice(pIdx, 1));
    }
    if (q && items.length === 0) return;

    const isOpen = q ? true : expandedCats.has(catId);
    const hasActive = Boolean(currentEffect && currentEffect.category === catId);

    const group = document.createElement('div');
    group.className = 'cat-group' + (isOpen ? ' is-open' : '') + (hasActive ? ' has-active' : '');
    group.dataset.cat = catId;

    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'cat-group-btn';
    head.setAttribute('aria-expanded', String(isOpen));
    head.innerHTML = `
      <span class="cat-group-chevron" aria-hidden="true">▸</span>
      <span class="cat-group-label">${t().categories[catId].label}</span>
      <span class="cat-group-count">${items.length}</span>
    `;
    head.onclick = () => {
      const wasOpen = expandedCats.has(catId);
      expandedCats.clear();
      if (!wasOpen) expandedCats.add(catId);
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
          listEl.querySelectorAll('.cat-group').forEach((g) => {
            g.classList.toggle('has-active', g.dataset.cat === ef.category);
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
    if (!pick && initialCat && CATEGORY_IDS.includes(initialCat)) {
      pick = uniqueFiltered.find((e) => getEffectCategories(e).includes(initialCat));
    }
    if (!pick) {
      pick = uniqueFiltered.find((e) => e.id === 'parallax-gallery-pro') || uniqueFiltered[0];
    }
    selectEffect(pick);
    listEl.querySelectorAll('.cat-group').forEach((g) => {
      g.classList.toggle('has-active', g.dataset.cat === pick.category);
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

// Puente táctil universal para móvil: cursores/fluidos + touch-to-wheel para galerías y transiciones scroll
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

function hasNativeVerticalScroll(el) {
  let node = el;
  while (node && node !== stage && node !== document.body) {
    const ov = getComputedStyle(node).overflowY;
    if ((ov === 'auto' || ov === 'scroll') && node.scrollHeight > node.clientHeight + 8) {
      return true;
    }
    node = node.parentElement;
  }
  return false;
}

let lastStageTouchX = null;
let lastStageTouchY = null;
let stageTouchNativeScroll = false;

stage.addEventListener('touchstart', (e) => {
  const t0 = e.touches[0];
  if (!t0) return;
  lastStageTouchX = t0.clientX;
  lastStageTouchY = t0.clientY;
  stageTouchNativeScroll = hasNativeVerticalScroll(e.target);
  dispatchSyntheticMouse('mousemove', t0);
  dispatchSyntheticMouse('mousedown', t0);
}, { passive: true });

stage.addEventListener('touchmove', (e) => {
  const t0 = e.touches[0];
  if (!t0) return;
  dispatchSyntheticMouse('mousemove', t0);
  if (!stageTouchNativeScroll && lastStageTouchX !== null && lastStageTouchY !== null) {
    const dx = lastStageTouchX - t0.clientX;
    const dy = lastStageTouchY - t0.clientY;
    lastStageTouchX = t0.clientX;
    lastStageTouchY = t0.clientY;
    if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
      const targetEl = (e.target && e.target.nodeType === 1) ? e.target : stage;
      targetEl.dispatchEvent(new WheelEvent('wheel', {
        bubbles: true,
        cancelable: true,
        deltaX: dx * 2.4,
        deltaY: dy * 2.4,
        clientX: t0.clientX,
        clientY: t0.clientY,
      }));
    }
  }
}, { passive: true });

stage.addEventListener('touchend', (e) => {
  lastStageTouchX = null;
  lastStageTouchY = null;
  stageTouchNativeScroll = false;
  dispatchSyntheticMouse('mouseup', e.changedTouches[0]);
}, { passive: true });

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  renderList(false);
});

copyBtn.onclick = () => {
  if (!currentEffect) return;
  navigator.clipboard?.writeText(t().buildEffectPrompt(currentEffect));
  copyBtn.textContent = t().copiedPrompt;
  setTimeout(() => { copyBtn.textContent = t().copyPrompt; }, 1600);
};

// Navigation & Language events
brandHomeBtn?.addEventListener('click', () => setViewMode('overview'));
modeOverviewBtn?.addEventListener('click', () => setViewMode('overview'));
modeSandboxBtn?.addEventListener('click', () => setViewMode('sandbox'));
ovLaunchBtn?.addEventListener('click', () => setViewMode('sandbox'));
sfLinkSandbox?.addEventListener('click', () => setViewMode('sandbox'));

ovCopyCmdBtn?.addEventListener('click', () => {
  navigator.clipboard?.writeText('npx skills add franxudiaz/web3d-creative-studio-skill');
  ovCopyCmdBtn.textContent = t().copiedCmd;
  setTimeout(() => { ovCopyCmdBtn.textContent = t().copyCmd; }, 1500);
});

langToggleBtn?.addEventListener('click', () => {
  lang = lang === 'en' ? 'es' : 'en';
  try { localStorage.setItem('web3d_studio_lang', lang); } catch {}
  renderOverview();
  renderList(false);
});

// Pause active mini-demo when scrolled out of view (0% idle GPU)
const miniSectionEl = document.getElementById('ovMiniDemos');
if (miniSectionEl && typeof IntersectionObserver !== 'undefined' && !isEmbedMode) {
  const miniObs = new IntersectionObserver(
    (entries) => {
      if (entries[0] && !entries[0].isIntersecting && activeMiniCard) {
        stopActiveMiniDemo();
      }
    },
    { threshold: 0.05 }
  );
  miniObs.observe(miniSectionEl);
}

// Boot
if (!isEmbedMode) renderOverview();
renderList(true);
setViewMode(viewMode);
