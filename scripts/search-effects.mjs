#!/usr/bin/env node
/**
 * Zero-dependency deterministic effect, art-direction & STUDIO.md persistence CLI.
 * Saves >95% tokens by querying data/catalog.json instead of reading 220+ KB of JS.
 *
 * Examples:
 *   node scripts/search-effects.mjs --sector "luxury architecture"
 *   node scripts/search-effects.mjs --sector "luxury architecture" --tier 2 --project "Atelier Nova" --persist
 *   node scripts/search-effects.mjs --preset cyber-terminal --effects voltglass-orb,venom-symbiote-btn --persist --page pricing
 *   node scripts/search-effects.mjs --query "water liquid" --mobile
 *   node scripts/search-effects.mjs --category typography --gpu ultra-low
 *   node scripts/search-effects.mjs --list-presets
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.join(__dirname, '..');
const catalogPath = path.join(skillRoot, 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

const args = process.argv.slice(2);
const getArg = (flag) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith('--') ? args[idx + 1] : null;
};
const hasFlag = (flag) => args.includes(flag);

const sector = (getArg('--sector') || '').toLowerCase();
const query = (getArg('--query') || '').toLowerCase();
const category = (getArg('--category') || '').toLowerCase();
const maxGpu = (getArg('--gpu') || '').toLowerCase();
const presetId = (getArg('--preset') || '').toLowerCase();
const mobileOnly = hasFlag('--mobile');
const listPresets = hasFlag('--list-presets');
const jsonOut = hasFlag('--json');
const showHelp = hasFlag('--help') || hasFlag('-h');

// Persistence & blueprint options
const persistFlag = hasFlag('--persist');
const persistArg = getArg('--persist');
const outputDirArg = getArg('--output-dir') || persistArg || path.join(process.cwd(), 'design-system');
const projectNameArg = getArg('--project');
const tierArg = getArg('--tier') || '2';
const stackArg = (getArg('--stack') || '').toLowerCase();
const pageArg = getArg('--page');
const effectsArg = getArg('--effects');

const GPU_RANK = { 'ultra-low': 0, low: 1, med: 2, high: 3 };
const byId = Object.fromEntries(catalog.effects.map((e) => [e.id, e]));

// Bilingual ES/EN synonym map for natural queries & sectors (zero dependencies)
const SYNONYMS = {
  // Visual / 3D / UI terms
  agua: ['water', 'liquid', 'wave', 'ripple', 'fluid', 'footer'],
  liquido: ['liquid', 'water', 'fluid', 'metal', 'ink', 'venom'],
  ola: ['wave', 'water', 'ripple', 'fluid'],
  cristal: ['glass', 'refraction', 'frosted', 'voltglass', 'condensation'],
  vidrio: ['glass', 'refraction', 'frosted', 'condensation'],
  boton: ['button', 'buttons', 'btn', 'submit', 'cta', 'venom', 'metal'],
  botones: ['button', 'buttons', 'btn', 'submit', 'cta'],
  humo: ['smoke', 'fog', 'spirit', 'dissolve', 'fbm'],
  fuego: ['fire', 'fireball', 'ember', 'sparks', 'burn'],
  particula: ['particle', 'particles', 'dispersion', 'starfield', 'nodes'],
  particulas: ['particle', 'particles', 'dispersion', 'starfield', 'nodes'],
  texto: ['text', 'typography', 'wordmark', 'ascii', 'matrix', 'kinetic'],
  tipografia: ['typography', 'text', 'wordmark', 'kinetic', 'signature'],
  letras: ['text', 'typography', 'wordmark', 'matrix'],
  galeria: ['gallery', 'slider', 'coverflow', 'parallax', 'accordion', 'folder', 'exhibition'],
  carrusel: ['gallery', 'slider', 'coverflow', 'spin'],
  carpetas: ['folder', 'folders', 'cms', 'gallery'],
  cursor: ['cursor', 'cursors', 'ribbon', 'trail', 'spider', 'tubes', 'pointer'],
  raton: ['cursor', 'cursors', 'pointer', 'trail'],
  arana: ['spider', 'cursor', 'web'],
  carga: ['preloader', 'loader', 'ring', 'orbit', 'transition'],
  cargador: ['preloader', 'loader', 'ring', 'orbit'],
  anillo: ['ring', 'preloader', 'orbit', 'fracture'],
  transicion: ['transition', 'transitions', 'dissolve', 'reveal', 'burn'],
  fondo: ['background', 'backgrounds', 'atmosphere', 'shader', 'noise', 'grid'],
  fondos: ['background', 'backgrounds', 'atmosphere', 'shader'],
  metal: ['metal', 'chrome', 'liquid', 'orbit', 'titanium'],
  cromo: ['chrome', 'metal', 'liquid', 'orbit'],
  mascota: ['mascot', '3d', 'character', 'avatar'],
  lluvia: ['rain', 'storm', 'ripples', 'water'],
  rayo: ['lightning', 'bolt', 'volt', 'plasma'],
  estrellas: ['starfield', 'hyperspace', 'cluster', 'centauri', 'constellation'],
  cuerdas: ['strings', 'elastic', 'verlet', 'cloth'],
  firma: ['signature', 'hand', 'svg', 'draw'],
  correo: ['mail', 'mailbox', 'submit', 'motion'],
  // Sectors (ES -> EN)
  arquitectura: ['architecture', 'luxury', 'editorial', 'minimal'],
  lujo: ['luxury', 'obsidian', 'editorial', 'gold', 'silk'],
  agencia: ['agency', 'studio', 'creative', 'portfolio'],
  estudio: ['studio', 'agency', 'creative', 'portfolio'],
  moda: ['fashion', 'luxury', 'editorial'],
  portafolio: ['portfolio', 'creative', 'agency'],
  ciberseguridad: ['cybersecurity', 'cyber', 'terminal', 'devtools'],
  restaurante: ['restaurant', 'warm', 'organic', 'craft'],
  belleza: ['beauty', 'salon', 'wellness', 'organic'],
  peluqueria: ['salon', 'beauty', 'wellness', 'warm'],
  salud: ['wellness', 'health', 'clean', 'saas'],
  musica: ['music', 'event', 'festival', 'brutalist'],
  evento: ['event', 'festival', 'brutalist', 'motion'],
  tienda: ['ecommerce', 'shop', 'product', 'saas'],
  ia: ['ai', 'tech', 'saas', 'devtools', 'cyber'],
  tecnologia: ['tech', 'saas', 'ai', 'devtools', 'cyber'],
};

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function tokenize(str) {
  return normalizeText(str)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

function expandTerms(rawQuery) {
  const base = tokenize(rawQuery);
  const expanded = new Map(); // term -> weight (1.0 direct, 0.72 synonym)
  for (const t of base) {
    expanded.set(t, 1.0);
    const syns = SYNONYMS[t];
    if (syns) {
      for (const s of syns) {
        if (!expanded.has(s)) expanded.set(s, 0.72);
      }
    }
  }
  return expanded;
}

/**
 * Lightweight BM25 scorer over an array of weighted field-token documents.
 * Zero dependencies; supports partial prefix matching for short/stemmed terms.
 */
function bm25Rank(docs, rawQuery, { k1 = 1.5, b = 0.75 } = {}) {
  const queryTerms = expandTerms(rawQuery);
  if (!queryTerms.size || !docs.length) return docs.map((d) => ({ item: d.item, score: 0 }));

  const N = docs.length;
  const avgdl = docs.reduce((sum, d) => sum + d.tokens.length, 0) / N || 1;

  // Document frequency per query term (counting exact or prefix match)
  const df = new Map();
  for (const qt of queryTerms.keys()) {
    let count = 0;
    for (const d of docs) {
      if (d.tokens.some((tok) => tok === qt || (qt.length >= 4 && tok.startsWith(qt)))) {
        count++;
      }
    }
    df.set(qt, count);
  }

  const normalizedRaw = normalizeText(rawQuery).trim();

  return docs.map((d) => {
    const dl = d.tokens.length || 1;
    let score = 0;

    for (const [qt, qWeight] of queryTerms.entries()) {
      let tf = 0;
      for (let i = 0; i < d.tokens.length; i++) {
        const tok = d.tokens[i];
        if (tok === qt) {
          tf += d.weights[i];
        } else if (qt.length >= 4 && (tok.startsWith(qt) || tok.includes(qt))) {
          tf += d.weights[i] * 0.65;
        }
      }
      if (tf > 0) {
        const docFreq = df.get(qt) || 0;
        const idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5));
        score += qWeight * idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (dl / avgdl))));
      }
    }

    // Exact ID or title substring boost
    if (normalizedRaw && d.exactId && d.exactId === normalizedRaw) score += 12;
    else if (normalizedRaw && d.exactName && d.exactName.includes(normalizedRaw)) score += 4;

    return { item: d.item, score };
  });
}

function buildDoc(item, weightedFields, exactId = '', exactName = '') {
  const tokens = [];
  const weights = [];
  for (const [text, weight] of weightedFields) {
    for (const tok of tokenize(text)) {
      tokens.push(tok);
      weights.push(weight);
    }
  }
  return { item, tokens, weights, exactId: normalizeText(exactId), exactName: normalizeText(exactName) };
}

const TIER_PROFILES = {
  '1': {
    label: 'Tier 1 — Fast & Clean (Pure CSS)',
    maxWebGLDesktop: '0 (Pure CSS / SVG only)',
    maxWebGLMobile: '0 (Pure CSS / SVG only)',
    desktopDpr: 'N/A (CSS)',
    mobileDpr: 'N/A (CSS)',
    fboScale: 'N/A',
    summary: 'Zero WebGL overhead, instant FCP, `:has()`, `animation-timeline`, SVG reveals.',
  },
  '2': {
    label: 'Tier 2 — Modern + Targeted "Wow"',
    maxWebGLDesktop: '1 active WebGL/FBO per viewport + 1 lightweight cursor',
    maxWebGLMobile: '1 lightweight shader (auto-fallback to CSS gradient on low-RAM)',
    desktopDpr: '<= 2.0 (High) / <= 1.5 (Balanced)',
    mobileDpr: '<= 1.35 (shaders) / <= 1.5 (UI)',
    fboScale: '0.50 on mobile (particleScale: 0.45)',
    summary: 'Tier 1 layout + smooth scroll + 1 signature WebGL hero or micro-UI showcase.',
  },
  '3': {
    label: 'Tier 3 — Flagship 3D World',
    maxWebGLDesktop: '1–2 coordinated WebGL/Three.js scenes (strictly paused off-screen)',
    maxWebGLMobile: '1 scaled scene (50% FBO/particles, simplified post-processing)',
    desktopDpr: '<= 2.0 (capped)',
    mobileDpr: '<= 1.35 (capped)',
    fboScale: '0.50 on mobile (particleScale: 0.40)',
    summary: 'Three.js/WebGL2 FBO shaders, GLB/Meshopt assets, Lenis+GSAP scrollytelling, Web Audio.',
  },
};

const STACK_RULES = {
  nextjs: {
    name: 'Next.js (App Router)',
    rules: [
      'Mark all WebGL/Canvas/cursor components with `"use client"` and load heavy Three.js scenes via `dynamic(() => import(...), { ssr: false })`.',
      'Initialize renderers inside `useEffect` with a `ref` container and call `.dispose()` + `cancelAnimationFrame` in the cleanup return.',
      'Load Google Fonts via `next/font/google` in `app/layout.tsx` and expose them as CSS variables (`--font-display`, `--font-body`).',
    ],
  },
  react: {
    name: 'React + Vite',
    rules: [
      'Encapsulate each WebGL/Canvas effect in a dedicated component with `useRef` + `useEffect` cleanup calling `.dispose()` and removing listeners.',
      'Guard `React.StrictMode` double-mount by ensuring cleanup fully destroys WebGL contexts and observers before re-mounting.',
      'Lazy-load heavy Three.js/WebGL2 chunks with `React.lazy()` + `Suspense` so initial FCP stays fast.',
    ],
  },
  astro: {
    name: 'Astro',
    rules: [
      'Keep static sections zero-JS and hydrate interactive/WebGL islands with `client:visible` (never `client:load` below the fold).',
      'If using View Transitions, tear down WebGL loops and `.dispose()` resources on `astro:before-swap`.',
      'Use scoped `<style>` or global tokens in `Layout.astro` with `100dvh` and `safe-area-inset` support.',
    ],
  },
  vue: {
    name: 'Vue / Nuxt',
    rules: [
      'Wrap WebGL/Three.js components in `<ClientOnly>` (Nuxt) and initialize inside `onMounted` with a template `ref`.',
      'Always tear down `requestAnimationFrame`, `IntersectionObserver`, and GPU resources inside `onBeforeUnmount`.',
      'Store WebGL renderer/scene references outside Vue `ref()`/`reactive()` (use `shallowRef` or plain variables) to avoid Proxy overhead.',
    ],
  },
  framer: {
    name: 'Framer',
    rules: [
      'Expose colors, speeds, and labels via `addPropertyControls` and respect `RenderTarget.current() === RenderTarget.thumbnail`.',
      'Keep WebGL shaders self-contained in a single Code Component with `ResizeObserver` and unmount cleanup.',
      'Disable hover-only cursors automatically when `window.matchMedia("(pointer: coarse)").matches`.',
    ],
  },
  vanilla: {
    name: 'Vanilla HTML / JS / CSS',
    rules: [
      'Use native ES modules (`type="module"`) and an `<script type="importmap">` for Three.js if needed — zero bundler required.',
      'Return a `destroy()` function from every effect module that cancels RAF, disconnects observers, and calls `.dispose()`.',
      'Pause all render loops on `document.hidden` (`visibilitychange`) and when scrolled out of view (`IntersectionObserver`).',
    ],
  },
};

function detectStack(cwd) {
  if (stackArg && STACK_RULES[stackArg]) return stackArg;
  try {
    const pkgPath = path.join(cwd, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      if (deps.next) return 'nextjs';
      if (deps.astro) return 'astro';
      if (deps.nuxt || deps.vue) return 'vue';
      if (deps.react) return 'react';
    }
  } catch {
    // Ignore malformed package.json and fall back to vanilla
  }
  return 'vanilla';
}

function slugify(str) {
  return String(str || 'page')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'page';
}

function googleFontsHref(displayFont, bodyFont) {
  const encode = (f) => encodeURIComponent(f).replace(/%20/g, '+');
  const families = [displayFont, bodyFont]
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((f) => `family=${encode(f)}:wght@400;500;600;700`);
  return `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`;
}

function extractPreservedNotes(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const marker = '## Session Decisions & Handoff Notes';
    const idx = content.indexOf(marker);
    if (idx === -1) return null;
    return content.slice(idx).trim();
  } catch {
    return null;
  }
}

function buildStudioMarkdown({ projectName, preset, combo, tierKey, stackKey, preservedNotes }) {
  const tier = TIER_PROFILES[tierKey] || TIER_PROFILES['2'];
  const stack = STACK_RULES[stackKey] || STACK_RULES.vanilla;
  const dateStr = new Date().toISOString().slice(0, 10);
  const fontsUrl = googleFontsHref(preset.fonts.display, preset.fonts.body);

  const comboRows = combo
    .map((c) => {
      const mobileBadge = c.mobile === 'auto-off' ? 'Auto-OFF (touch)' : (c.mobile || 'adaptive');
      const sourceRef = c.source ? `\`${c.source}\`` : '—';
      return `| \`${c.slot}\` | **${c.name || c.id}** | \`${c.id}\` | \`${c.gpu || 'low'}\` | ${mobileBadge} | ${sourceRef} |`;
    })
    .join('\n');

  const stackBullets = stack.rules.map((r) => `- ${r}`).join('\n');

  const defaultNotes = [
    '## Session Decisions & Handoff Notes',
    '',
    '<!-- Preserved automatically when regenerating STUDIO.md. Log key decisions, asset paths, or client feedback here so new chats stay in sync. -->',
    `- ${dateStr}: Initialized \`STUDIO.md\` with preset \`${preset.id}\` (${tier.label}) on \`${stack.name}\`.`,
  ].join('\n');

  return [
    `# ${projectName} — Studio Design & 3D Blueprint`,
    '',
    '> **Single Source of Truth for AI Agents (`web3d-creative-studio`).**',
    '> Read this file FIRST at the start of any new chat or session before writing code.',
    '> If working on a specific route, also check `design-system/pages/<route>.md` (page rules override this master file).',
    '',
    '| Field | Value |',
    '| :--- | :--- |',
    `| **Project** | ${projectName} |`,
    `| **Art Direction Preset** | \`${preset.id}\` — ${preset.name} |`,
    `| **Visual Impact Tier** | ${tier.label} |`,
    `| **Target Stack** | ${stack.name} |`,
    `| **Last Updated** | ${dateStr} (catalog v${catalog.version}) |`,
    '',
    '---',
    '',
    '## 1. Art Direction Tokens (60–30–10)',
    '',
    '```css',
    ':root {',
    `  --studio-bg: ${preset.palette.bg};`,
    `  --studio-surface: ${preset.palette.surface};`,
    `  --studio-text: ${preset.palette.text};`,
    `  --studio-accent: ${preset.palette.accent};`,
    `  --font-display: "${preset.fonts.display}", serif;`,
    `  --font-body: "${preset.fonts.body}", sans-serif;`,
    '}',
    '```',
    '',
    `- **Display Font:** ${preset.fonts.display}`,
    `- **Body Font:** ${preset.fonts.body}`,
    `- **Google Fonts:** \`${fontsUrl}\``,
    '- **Contrast Rule:** Keep body text >= 4.5:1 and large display >= 3:1 against `--studio-bg` and `--studio-surface`.',
    '',
    '---',
    '',
    '## 2. Locked Effects & Surgical Source Pointers (Layer 3)',
    '',
    'Load **ONLY** these exact line ranges from the skill\'s `showcase/effects/*.js` files — never dump full effect libraries into context:',
    '',
    '| Slot | Effect | ID | GPU | Mobile Mode | Surgical Source |',
    '| :--- | :--- | :--- | :---: | :--- | :--- |',
    comboRows,
    '',
    '---',
    '',
    '## 3. PC vs Mobile GPU & RAM Guard',
    '',
    `- **Desktop WebGL Budget:** ${tier.maxWebGLDesktop}`,
    `- **Mobile WebGL Budget:** ${tier.maxWebGLMobile}`,
    `- **Pixel Ratio (\`dpr\`):** Desktop ${tier.desktopDpr} · Mobile ${tier.mobileDpr}`,
    `- **FBO / Particle Scaling:** ${tier.fboScale}`,
    '- **Zero Idle GPU:** Every `requestAnimationFrame` MUST pause on `document.hidden` (`visibilitychange`) and when off-screen (`IntersectionObserver`).',
    '- **Hover Cursors:** Strictly **Auto-OFF** on `(pointer: coarse)` (0 listeners, 0 GPU).',
    '- **Memory Hygiene:** Strict `.dispose()` on all WebGL FBOs, geometries, materials, textures, and event listeners on unmount.',
    '',
    '---',
    '',
    `## 4. Stack Integration (${stack.name})`,
    '',
    `> Full mount/dispose adapter: \`references/stack-adapters.md#${stackKey}\``,
    '',
    stackBullets,
    '',
    '---',
    '',
    '## 5. Pre-Delivery Quality Gate (Turn 4)',
    '',
    '- [ ] Build & typecheck pass with zero errors.',
    '- [ ] `detectDeviceProfile()` + `createLoopGuard()` active on every WebGL/Canvas effect.',
    '- [ ] `0%` idle GPU when tab is hidden or section is scrolled off-screen.',
    '- [ ] Mobile viewport uses `100dvh`, `safe-area-inset`, `touch-action: pan-y`, and `prefers-reduced-motion: reduce`.',
    '- [ ] Anti-AI-Slop check passed (no generic purple-slate defaults, no 3-card icon clichés, deliberate typography).',
    '- [ ] SEO metadata (`<title>`, description, OpenGraph `1200x630`, JSON-LD) present.',
    '',
    '---',
    '',
    preservedNotes || defaultNotes,
    '',
  ].join('\n');
}

function buildPageOverrideMarkdown({ projectName, pageSlug, preset, customEffects }) {
  const dateStr = new Date().toISOString().slice(0, 10);
  const effectRows = customEffects.length
    ? customEffects
        .map((c) => {
          const mobileBadge = c.mobile === 'auto-off' ? 'Auto-OFF (touch)' : (c.mobile || 'adaptive');
          return `| \`${c.slot}\` | **${c.name || c.id}** | \`${c.id}\` | \`${c.gpu || 'low'}\` | ${mobileBadge} | \`${c.source}\` |`;
        })
        .join('\n')
    : '| `—` | *(Inherits all effects from `../STUDIO.md`)* | — | — | — | — |';

  return [
    `# Page Override: \`/${pageSlug}\` (${projectName})`,
    '',
    `> **Extends:** \`../STUDIO.md\` (Preset: \`${preset.id}\`).`,
    '> Only rules listed here override the master blueprint for this route. Everything else inherits from `STUDIO.md`.',
    `> Updated: ${dateStr}`,
    '',
    '## Page-Specific Effects (Layer 3)',
    '',
    '| Slot | Effect | ID | GPU | Mobile Mode | Surgical Source |',
    '| :--- | :--- | :--- | :---: | :--- | :--- |',
    effectRows,
    '',
    '## Page Layout & Conversion Notes',
    '',
    `- **Primary Goal / CTA:** *(Fill in main action for \`/${pageSlug}\`)*`,
    '- **GPU Budget Reminder:** Max 1 heavy WebGL/FBO active per viewport; pause all loops off-screen.',
    '',
  ].join('\n');
}

if (showHelp) {
  console.log(`
Web 3D Creative Studio — Effect Search & Blueprint Persistence CLI

Usage:
  node scripts/search-effects.mjs [options]

Search & Discovery:
  --sector "<text>"       Match best art-direction preset & combo for a sector
  --preset <id>           Select a specific preset by ID
  --query "<text>"        Search across ${catalog.effects.length} effects by keyword
  --category <cat>        Filter by category (cursors, backgrounds, transitions, scroll, typography, buttons)
  --gpu <level>           Max GPU cost (ultra-low, low, med, high)
  --mobile                Exclude desktop-only hover effects (auto-off)
  --list-presets          List all ${catalog.presets.length} art-direction presets
  --json                  Output raw JSON

Persistence (Cross-Chat Memory):
  --persist [dir]         Write persistent STUDIO.md blueprint (default: ./design-system)
  --output-dir <dir>      Explicit output directory for --persist
  --project "<Name>"      Project title for STUDIO.md (defaults to folder name)
  --tier <1|2|3>          Visual impact tier (default: 2)
  --stack <name>          Target stack (nextjs, react, astro, vue, framer, vanilla; auto-detected from package.json)
  --effects <id1,id2>     Custom effect IDs to add/override in the blueprint
  --page <slug>           Write a page override at design-system/pages/<slug>.md
`);
  process.exit(0);
}

if (listPresets) {
  const out = catalog.presets.map((p) => ({
    id: p.id,
    name: p.name,
    sectors: p.sectors.join(', '),
    fonts: `${p.fonts.display} + ${p.fonts.body}`,
    palette: p.palette,
  }));
  console.log(jsonOut ? JSON.stringify(out, null, 2) : out.map((p) =>
    `• ${p.id} (${p.name}) — ${p.fonts} | bg:${p.palette.bg} accent:${p.palette.accent} | sectors: ${p.sectors}`
  ).join('\n'));
  process.exit(0);
}

// 1) Preset / Sector / Persist blueprint mode
if (presetId || sector || persistFlag) {
  let preset = catalog.presets.find((p) => p.id === presetId);
  if (!preset && sector) {
    const presetDocs = catalog.presets.map((p) =>
      buildDoc(
        p,
        [
          [p.id, 3.0],
          [p.name, 2.5],
          [p.sectors.join(' '), 3.0],
        ],
        p.id,
        p.name
      )
    );
    const ranked = bm25Rank(presetDocs, sector).sort((a, b) => b.score - a.score);
    preset = ranked[0]?.item || catalog.presets[0];
  }
  if (!preset) preset = catalog.presets[0];

  const combo = Object.entries(preset.combo).map(([slot, id]) => {
    const ef = byId[id];
    return {
      slot,
      id,
      name: ef?.name || id,
      gpu: ef?.gpu || 'low',
      mobile: ef?.mobile || 'adaptive',
      source: ef ? `${ef.file}#${ef.lines}` : '',
    };
  });

  // Merge custom --effects overrides/additions
  const customEffectEntries = [];
  if (effectsArg) {
    const ids = effectsArg.split(',').map((s) => s.trim()).filter(Boolean);
    for (const id of ids) {
      const ef = byId[id];
      if (!ef) {
        console.error(`⚠️  Unknown effect ID "${id}" skipped. Run --query "${id}" to find exact IDs.`);
        continue;
      }
      const entry = {
        slot: ef.category || 'custom',
        id: ef.id,
        name: ef.name,
        gpu: ef.gpu,
        mobile: ef.mobile,
        source: `${ef.file}#${ef.lines}`,
      };
      customEffectEntries.push(entry);
      if (!combo.some((c) => c.id === ef.id)) {
        combo.push(entry);
      }
    }
  }

  const tierKey = TIER_PROFILES[tierArg] ? tierArg : '2';
  const stackKey = detectStack(process.cwd());
  const projectName = projectNameArg || path.basename(process.cwd()) || preset.name;

  let persistedFiles = [];
  if (persistFlag) {
    const outDir = path.resolve(outputDirArg);
    fs.mkdirSync(outDir, { recursive: true });

    const studioPath = path.join(outDir, 'STUDIO.md');
    if (!pageArg || !fs.existsSync(studioPath)) {
      const preservedNotes = extractPreservedNotes(studioPath);
      const md = buildStudioMarkdown({ projectName, preset, combo, tierKey, stackKey, preservedNotes });
      fs.writeFileSync(studioPath, md, 'utf8');
      persistedFiles.push(studioPath);
    }

    if (pageArg) {
      const pageSlug = slugify(pageArg);
      const pagesDir = path.join(outDir, 'pages');
      fs.mkdirSync(pagesDir, { recursive: true });
      const pagePath = path.join(pagesDir, `${pageSlug}.md`);
      const pageMd = buildPageOverrideMarkdown({
        projectName,
        pageSlug,
        preset,
        customEffects: customEffectEntries,
      });
      fs.writeFileSync(pagePath, pageMd, 'utf8');
      persistedFiles.push(pagePath);
    }
  }

  if (jsonOut) {
    console.log(JSON.stringify({ projectName, tier: tierKey, stack: stackKey, preset, combo, persistedFiles }, null, 2));
  } else {
    console.log(`\n🎨 PRESET: ${preset.name} (${preset.id}) | Tier ${tierKey} | Stack: ${STACK_RULES[stackKey].name}`);
    console.log(`   Palette : bg ${preset.palette.bg} | surface ${preset.palette.surface} | text ${preset.palette.text} | accent ${preset.palette.accent}`);
    console.log(`   Fonts   : ${preset.fonts.display} (Display) + ${preset.fonts.body} (Body)`);
    console.log(`   Combo   :`);
    for (const c of combo) {
      const mobileNote = c.mobile === 'auto-off' ? ' [Auto-OFF on mobile]' : ` [${c.mobile}]`;
      console.log(`     - ${c.slot.padEnd(11)}: ${c.name} (${c.gpu}${mobileNote}) -> ${c.source}`);
    }
    if (persistedFiles.length) {
      console.log(`\n💾 PERSISTED BLUEPRINT:`);
      for (const f of persistedFiles) {
        console.log(`   ✔ ${f}`);
      }
    }
    console.log('');
  }
  process.exit(0);
}

// 2) Effect search & filter mode (BM25 + ES/EN synonyms)
let results = catalog.effects.filter((e) => {
  if (category && e.category !== category) return false;
  if (maxGpu && GPU_RANK[e.gpu] > (GPU_RANK[maxGpu] ?? 3)) return false;
  if (mobileOnly && e.mobile === 'auto-off') return false;
  return true;
});

if (query) {
  const effectDocs = results.map((e) =>
    buildDoc(
      e,
      [
        [e.id, 3.0],
        [e.name, 2.8],
        [(e.tags || []).join(' '), 2.0],
        [e.category, 1.4],
        [e.tech, 1.2],
      ],
      e.id,
      e.name
    )
  );
  results = bm25Rank(effectDocs, query)
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.item);
}

if (jsonOut) {
  console.log(JSON.stringify(results, null, 2));
} else if (!results.length) {
  console.log('No matching effects found. Try --list-presets or broaden --query.');
} else {
  console.log(`Found ${results.length} effect(s):`);
  for (const e of results) {
    console.log(`• [${e.category}] ${e.name} (${e.id}) | GPU:${e.gpu} | Mobile:${e.mobile} -> ${e.file}#${e.lines}`);
  }
}
