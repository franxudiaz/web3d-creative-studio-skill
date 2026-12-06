#!/usr/bin/env node
/**
 * Zero-dependency deterministic effect & art-direction recommender.
 * Saves >95% tokens by querying data/catalog.json instead of reading 220 KB of JS.
 *
 * Examples:
 *   node scripts/search-effects.mjs --sector "luxury architecture"
 *   node scripts/search-effects.mjs --query "water liquid" --mobile
 *   node scripts/search-effects.mjs --category typography --gpu ultra-low
 *   node scripts/search-effects.mjs --preset cyber-terminal
 *   node scripts/search-effects.mjs --list-presets
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(__dirname, '..', 'data', 'catalog.json');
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

const GPU_RANK = { 'ultra-low': 0, low: 1, med: 2, high: 3 };
const byId = Object.fromEntries(catalog.effects.map((e) => [e.id, e]));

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

// 1) Preset / Sector blueprint mode
if (presetId || sector) {
  let preset = catalog.presets.find((p) => p.id === presetId);
  if (!preset && sector) {
    const terms = sector.split(/[\s,/+-]+/).filter(Boolean);
    let best = catalog.presets[0], bestScore = -1;
    for (const p of catalog.presets) {
      const hay = `${p.id} ${p.name} ${p.sectors.join(' ')}`.toLowerCase();
      const score = terms.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
      if (score > bestScore) { bestScore = score; best = p; }
    }
    preset = best;
  }

  const combo = Object.entries(preset.combo).map(([slot, id]) => {
    const ef = byId[id];
    return {
      slot,
      id,
      name: ef?.name,
      gpu: ef?.gpu,
      mobile: ef?.mobile,
      source: ef ? `${ef.file}#${ef.lines}` : '',
    };
  });

  if (jsonOut) {
    console.log(JSON.stringify({ preset, combo }, null, 2));
  } else {
    console.log(`\n🎨 PRESET: ${preset.name} (${preset.id})`);
    console.log(`   Palette : bg ${preset.palette.bg} | surface ${preset.palette.surface} | text ${preset.palette.text} | accent ${preset.palette.accent}`);
    console.log(`   Fonts   : ${preset.fonts.display} (Display) + ${preset.fonts.body} (Body)`);
    console.log(`   Combo   :`);
    for (const c of combo) {
      const mobileNote = c.mobile === 'auto-off' ? ' [Auto-OFF on mobile]' : ` [${c.mobile}]`;
      console.log(`     - ${c.slot.padEnd(8)}: ${c.name} (${c.gpu}${mobileNote}) -> ${c.source}`);
    }
    console.log('');
  }
  process.exit(0);
}

// 2) Effect search & filter mode
let results = catalog.effects.filter((e) => {
  if (category && e.category !== category) return false;
  if (maxGpu && GPU_RANK[e.gpu] > (GPU_RANK[maxGpu] ?? 3)) return false;
  if (mobileOnly && e.mobile === 'auto-off') return false;
  if (query) {
    const hay = `${e.id} ${e.name} ${e.category} ${e.tech} ${e.tags.join(' ')}`.toLowerCase();
    const terms = query.split(/[\s,/+-]+/).filter(Boolean);
    return terms.some((t) => hay.includes(t));
  }
  return true;
});

if (query) {
  const terms = query.split(/[\s,/+-]+/).filter(Boolean);
  results = results.sort((a, b) => {
    const sa = terms.reduce((n, t) => n + (`${a.id} ${a.name} ${a.tags.join(' ')}`.toLowerCase().includes(t) ? 1 : 0), 0);
    const sb = terms.reduce((n, t) => n + (`${b.id} ${b.name} ${b.tags.join(' ')}`.toLowerCase().includes(t) ? 1 : 0), 0);
    return sb - sa;
  });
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
