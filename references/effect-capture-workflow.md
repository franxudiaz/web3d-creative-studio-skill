# Effect Capture & Self-Improvement Workflow (On-Demand Spec)

Load this guide **only** when the user wants to recreate, port, or save a new visual effect from an external website URL, screenshot, video, CodePen, or Framer/React snippet into `web3d-creative-studio`.

---

## 1. Supported User Inputs (Zero Jargon Needed)

Users can trigger this flow naturally with any of these:
- **Live URL + plain description:** *"I love the floating spheres in the middle of `https://example.com` — recreate it and save it to my skill."*
- **Screenshot or short video clip:** *"Recreate this animation and add it to `web3d-creative-studio`."*
- **CodePen / Framer / React / GLSL snippet:** *"Port this 1:1 with PC/Mobile GPU guard and register it in the showcase."*
- **Lesson learned / bug fix:** *"Note what we learned today about iOS Safari WebGL context limits."*

---

## 2. 4-Step Capture & Registration Pipeline

### Step 1 — Inspect & Identify the Real Technique
- **If given a URL:** Inspect the target section (browser tool or visual inspection) to identify the exact rendering layer:
  - Pure CSS / SVG (`Ultra-Low` GPU)
  - Canvas 2D physics / particles (`Low` GPU)
  - WebGL / GLSL fragment shader (`Med` GPU)
  - Three.js / GPGPU / FBO ping-pong (`High` GPU)
- **Clean-room rule:** Recreate the math, motion curve, and visual feel cleanly from scratch — **never** copy copyrighted brand assets, proprietary fonts, or bloated third-party libraries. Use procedural/placeholder media if needed.

### Step 2 — Implement Using the Universal Studio Contract
Every showcase effect MUST export an entry following the exact zero-dependency contract:

```js
{
  id: 'kebab-case-unique-id',
  name: 'Human Readable Effect Name',
  category: 'cursors' | 'backgrounds' | 'transitions' | 'scroll' | 'typography' | 'buttons',
  catLabel: 'Short Tech Label (e.g. WebGL2 · Shader 1:1)',
  desc: 'Concise 1-2 sentence description of the visual physics and interaction.',
  mount({ stage, extraControls, createFullCanvas, compileQuadGL, hexToRgb }) {
    // 1. Cap DPR: Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 2)
    // 2. Respect prefers-reduced-motion & (pointer: coarse) for hover-only cursors
    // 3. Pause RAF on document.hidden or off-screen
    // 4. Return synchronous cleanup that cancels RAF, removes listeners, and calls .dispose()
    return () => { /* strict cleanup */ };
  }
}
```

### Step 3 — Register in All 4 Places & Auto-Sync
1. **Effect code:** Add to an existing pack in `showcase/effects/*.js` OR create a dedicated file `showcase/effects/<name>.js` and import/register it in `showcase/app.js` (`ALL_EFFECTS`).
2. **Catalog metadata (`data/catalog.json`):** Add the entry with exact `id`, `name`, `category`, `tech`, `gpu` (`ultra-low | low | med | high`), `mobile` (`auto-off | native | touch-ready | touch-lite | lite`), `tags` (include English + Spanish keywords for BM25!), `file`, and exact `lines` (`Lstart-Lend`).
3. **Layer 1 index (`references/catalog-index.md`):** Add the matching row with its exact line pointer.
4. **Validate & sync counts automatically:**
   ```bash
   npm run sync-docs
   node --check showcase/app.js
   ```
   This validates zero duplicate IDs, zero broken files/presets, and automatically increments the total effect count across `SKILL.md`, `README.md`, `package.json`, `catalog-index.md`, and the install scripts!

### Step 4 — Preview & Optional Git Sync
- Share the direct preview link so the user can test it live immediately:
  `http://localhost:5174/?effect=<new-id>`
- Ask if the user wants to `git commit` (and `git push` to their repo/fork) to keep the new effect permanently.
