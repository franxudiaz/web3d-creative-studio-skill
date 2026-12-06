# Contributing to Web 3D Creative Studio

Contributions are welcome! Whether you want to add a new WebGL/GLSL shader, a pure-CSS 3D interaction, or a mobile GPU optimization, please follow this checklist so the skill stays fast, token-efficient, and 60 FPS everywhere.

## Adding a New Effect

1. **Add the live playable module** to the matching file in `showcase/effects/`:
   - `cursors.js` — Cursors, trails & interactive pointer surfaces
   - `backgrounds.js` — Fullscreen shaders, particles & atmospheres
   - `transitions-rings.js` — Preloaders, progress rings & scene transitions
   - `scroll-galleries-text.js` — Scroll worlds, CSS galleries & kinetic typography
2. **Follow the GPU & RAM hygiene rules**:
   - Cap `devicePixelRatio` (`<= 2` desktop, `<= 1.35` mobile).
   - Return a complete cleanup function from `mount()` (`cancelAnimationFrame`, remove listeners, `.dispose()` Three.js resources).
   - Keep external third-party links out of the UI; credit the original creator via the `author` field.
3. **Update the Layer 1 index**:
   - Add a single row to [`references/catalog-index.md`](./references/catalog-index.md) with `id`, `name`, `Tech`, `GPU`, `Mobile` behavior, and exact `Lstart-Lend` line range.
4. **Verify locally**:
   ```bash
   node --check showcase/effects/<your-file>.js
   npm run showcase
   ```
   Test in `http://localhost:5174/` and open a Pull Request!
