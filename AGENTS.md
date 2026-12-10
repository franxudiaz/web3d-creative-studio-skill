# AGENTS.md — Web 3D Creative Studio

Read [`SKILL.md`](./SKILL.md) first (Layer 0 router). Follow its 4-layer token-saving & persistence rules:
1. **Cross-Chat Resume**: Check for `design-system/STUDIO.md` (and `design-system/pages/<route>.md`) in the target project before asking discovery questions.
2. Run `node scripts/search-effects.mjs --sector "<sector>" --persist` (or read [`references/catalog-index.md`](./references/catalog-index.md)) instead of loading full `showcase/effects/*.js` files.
3. Always apply [`references/performance-and-device-guard.md`](./references/performance-and-device-guard.md) (PC vs Mobile, `0%` idle GPU, `.dispose()`).
4. Run the anti-AI-slop check in [`references/no-ai-slop-and-presets.md`](./references/no-ai-slop-and-presets.md) before finishing any UI.
