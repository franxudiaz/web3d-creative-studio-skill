#!/usr/bin/env node
/**
 * Zero-dependency catalog validator & documentation synchronizer.
 * Uses data/catalog.json as the Single Source of Truth to keep effect counts,
 * category counts, and preset integrity synchronized across SKILL.md, README.md,
 * package.json, and references/catalog-index.md.
 *
 * Usage:
 *   node scripts/sync-docs.mjs          # Validate & update docs in place
 *   node scripts/sync-docs.mjs --check  # Validate & fail if any doc is out of sync (CI mode)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const checkOnly = process.argv.includes('--check');

const catalogPath = path.join(root, 'data', 'catalog.json');
const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

const total = catalog.effects.length;
const presetCount = catalog.presets.length;
const counts = {};
const seenIds = new Set();
const errors = [];

// 1. Validate catalog integrity
for (const ef of catalog.effects) {
  if (seenIds.has(ef.id)) {
    errors.push(`Duplicate effect ID in data/catalog.json: "${ef.id}"`);
  }
  seenIds.add(ef.id);
  counts[ef.category] = (counts[ef.category] || 0) + 1;

  if (ef.file) {
    const absFile = path.join(root, ef.file);
    if (!fs.existsSync(absFile)) {
      errors.push(`Missing source file for "${ef.id}": ${ef.file}`);
    }
  }
}

for (const preset of catalog.presets) {
  for (const [slot, id] of Object.entries(preset.combo || {})) {
    if (!seenIds.has(id)) {
      errors.push(`Broken preset combo: ${preset.id}.${slot} -> "${id}" (not found in catalog.effects)`);
    }
  }
}

if (errors.length) {
  console.error('❌ Catalog integrity errors found:');
  for (const err of errors) console.error(`   - ${err}`);
  process.exit(1);
}

console.log(`✔ Catalog integrity OK: ${total} effects across ${Object.keys(counts).length} categories, ${presetCount} presets.`);
console.log(`  Counts: ${Object.entries(counts).map(([k, v]) => `${k}=${v}`).join(' · ')}`);

// 2. Sync target files
function syncFile(relPath, transformFn) {
  const fullPath = path.join(root, relPath);
  if (!fs.existsSync(fullPath)) return false;
  const before = fs.readFileSync(fullPath, 'utf8');
  const after = transformFn(before);
  if (before === after) {
    console.log(`  = ${relPath} (already in sync)`);
    return false;
  }
  if (checkOnly) {
    console.error(`  ✖ ${relPath} is out of sync! Run "npm run sync-docs" to update.`);
    return true;
  }
  fs.writeFileSync(fullPath, after, 'utf8');
  console.log(`  ✔ ${relPath} updated`);
  return false;
}

let outOfSync = false;

// SKILL.md
outOfSync = syncFile('SKILL.md', (s) =>
  s
    .replace(/combining \d+ live/g, `combining ${total} live`)
    .replace(/\b\d+-effect lookup table/g, `${total}-effect lookup table`)
    .replace(/\*\*\d+ live playable effects\*\*/g, `**${total} live playable effects**`)
    .replace(/All \d+ effects index/g, `All ${total} effects index`)
    .replace(/\b\d+ closed Art Direction Presets/g, `${presetCount} closed Art Direction Presets`)
) || outOfSync;

// README.md
outOfSync = syncFile('README.md', (s) => {
  let out = s
    .replace(/\*\*\d+ live WebGL/g, `**${total} live WebGL`)
    .replace(/Try_\d+_Effects/g, `Try_${total}_Effects`)
    .replace(/\[\d+ Effects Catalog\]\(#-\d+-live-effects-overview\)/g, `[${total} Effects Catalog](#-${total}-live-effects-overview)`)
    .replace(/\*\*\d+ battle-tested/g, `**${total} battle-tested`)
    .replace(/All \d+ effects:/g, `All ${total} effects:`)
    .replace(/\d+ effects \+ exact line pointers/g, `${total} effects + exact line pointers`)
    .replace(/\b\d+-effect lookup table/g, `${total}-effect lookup table`)
    .replace(/## \d+ Live Effects Overview/g, `## ${total} Live Effects Overview`)
    .replace(/(\|\s*\*\*Cursors & Interactive Surfaces\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.cursors || 0}$2`)
    .replace(/(\|\s*\*\*Backgrounds & Atmospheres\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.backgrounds || 0}$2`)
    .replace(/(\|\s*\*\*Transitions, Reveals & Preloaders\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.transitions || 0}$2`)
    .replace(/(\|\s*\*\*Scroll Worlds & Galleries\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.scroll || 0}$2`)
    .replace(/(\|\s*\*\*Typography & Widgets\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.typography || 0}$2`);

  if (/(\|\s*\*\*Buttons & Micro-UI\*\*\s*\|\s*)\d+(\s*\|)/.test(out)) {
    out = out.replace(/(\|\s*\*\*Buttons & Micro-UI\*\*\s*\|\s*)\d+(\s*\|)/g, `$1${counts.buttons || 0}$2`);
  } else if (counts.buttons) {
    out = out.replace(
      /(\|\s*\*\*Typography & Widgets\*\*[^\n]*\n)/,
      `$1| **Buttons & Micro-UI** | ${counts.buttons} | \`Venom Symbiote Button (WebGL2)\`, \`Liquid Metal Orbit (Obsidian + Pearl)\`, \`Optical Liquid Glass Buttons\`, \`Motion Submit Mailbox\`, \`Framer 1:1 Button Pack (14 modules)\` |\n`
    );
  }
  return out;
}) || outOfSync;

// package.json
outOfSync = syncFile('package.json', (s) =>
  s.replace(/with \d+ live WebGL\/GLSL\/Three\.js\/CSS effects/g, `with ${total} live WebGL/GLSL/Three.js/CSS effects`)
) || outOfSync;

// references/catalog-index.md
outOfSync = syncFile('references/catalog-index.md', (s) =>
  s.replace(/# Live Showcase Catalog Index \(\d+ Effects/g, `# Live Showcase Catalog Index (${total} Effects`)
) || outOfSync;

// scripts/install.ps1 & scripts/install.sh
for (const inst of ['scripts/install.ps1', 'scripts/install.sh']) {
  outOfSync = syncFile(inst, (s) =>
    s.replace(/\b\d+-effect Live Showcase/g, `${total}-effect Live Showcase`)
  ) || outOfSync;
}

if (checkOnly && outOfSync) {
  process.exit(1);
}
