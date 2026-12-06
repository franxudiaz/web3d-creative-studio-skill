---
name: web3d-creative-studio
description: >-
  Senior creative web & 3D interactive development playbook combining 42 live
  WebGL/GLSL shaders, GPGPU cursors, CSS-only 3D/scroll galleries, kinetic
  typography, ring preloaders, audio-reactive FX, PC/Mobile GPU guards, and
  Awwwards benchmarks. Includes a 4-layer token-saving architecture and a
  self-improvement loop. Trigger whenever the user asks to create, design, or
  upgrade a website, landing page, 3D scene, shader, cursor, or animation
  ("use the web creation skill", "usa la skill de creación web"), OR asks to
  save a new effect, shader, or lesson learned ("save this effect to the skill",
  "guarda este efecto", "anota lo aprendido hoy").
---

# Web 3D Creative Studio — Layered Senior Playbook

This skill enables an agent to build **production-grade, aesthetic, 60 FPS PC & mobile websites** in a few guided user turns — without wasting tokens, GPU, or RAM.

---

## Token-Saving Layered Architecture (MANDATORY)

Never read all reference guides or full `showcase/effects/*.js` files (~220 KB) upfront. Load **strictly by layer**:

| Layer | Files | Approx Size | When to Load |
| :--- | :--- | :--- | :--- |
| **L0 — Router** | `SKILL.md` (this file) | ~5 KB | Always loaded on skill activation. |
| **L1 — Discovery & Index** | [client-discovery-and-assets.md](./references/client-discovery-and-assets.md), [catalog-index.md](./references/catalog-index.md) | 4–6 KB each | **Turn 1–2**: Interview user, pick Tier (1/2/3), and choose 1–3 effects from the 42-effect lookup table. |
| **L2 — Architecture & Guard** | [performance-and-device-guard.md](./references/performance-and-device-guard.md), [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md), [mobile-vertical-ux.md](./references/mobile-vertical-ux.md), [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) | 3–7 KB each | **Turn 3**: Load ONLY the guides needed for the chosen stack (always load `performance-and-device-guard.md` for WebGL/Canvas sites). |
| **L3 — Surgical Code** | Specific `Lstart-Lend` line ranges in `showcase/effects/*.js` OR targeted `references/*.md` | 2–8 KB per effect | **Turn 3 (Implementation)**: Use the exact line pointers in `catalog-index.md` to read ONLY the 1–3 chosen effects. |

---

## 4-Turn Studio Pipeline (Idea → Production Website)

Follow this flow when the user asks to create or redesign a website:

### Turn 1 — Guided Discovery & Asset Intake
- Read [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) and ask only what is still unknown (friendly, zero jargon):
  1. **Sector & #1 Goal** (portfolio, local business, SaaS, agency, e-commerce — main CTA).
  2. **Mood & Aesthetic** (warm/editorial, bright minimalist, dark luxury, futuristic/tech, vibrant).
  3. **Visual Impact Tier**:
     - *Tier 1 (Fast & Clean)*: Pure CSS (`:has()`, `animation-timeline`, SVG reveals), instant load, 100% conversion.
     - *Tier 2 (Modern + "Wow")*: Tier 1 + fluid scroll, 1 targeted WebGL hero or lightweight 3 KB desktop cursor.
     - *Tier 3 (Flagship 3D World)*: Three.js/WebGL FBO shaders, rigged GLB avatars, Lenis+GSAP scrollytelling, reactive Web Audio.
  4. **Media & Assets**: User-supplied vs AI-generated vs hybrid. If user-supplied, immediately scaffold `public/assets/{brand,images,videos,models,audio}`.

### Turn 2 — Visual Direction & Effect Selection
- Run `node scripts/search-effects.mjs --sector "<sector>"` (uses ~150 tokens) or read [catalog-index.md](./references/catalog-index.md) to pick **1 unifying art-direction preset** + a budget-safe combo (max **1 heavy WebGL/FBO** per viewport).
- Offer to open the **Live Interactive Showcase** (`http://localhost:5174/`) filtered by category so the user can test effects live and choose by exact codename.

### Turn 3 — Production Build (PC + Mobile + GPU/RAM Hygiene)
- Read [performance-and-device-guard.md](./references/performance-and-device-guard.md) and implement `detectDeviceProfile()` + `createLoopGuard()` from day one.
- Read [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md) for typography, 60–30–10 palettes, contrast (≥ 4.5:1), and conversion-safe layout.
- Extract **only** the exact line ranges of the chosen effects from `showcase/effects/*.js` (Layer 3). Never approximate famous WebGL physics (*The Spirit*, *Editorya 2D Wave FBO*, *Navier-Stokes*) — port their exact math.

### Turn 4 — Local Verification & Quality Gate
Before declaring the website done, verify:
- [ ] **Build & Types**: `npx tsc --noEmit` + `npm run build` pass with zero errors.
- [ ] **Zero Idle GPU & Zero RAM Leaks**: Every `requestAnimationFrame` pauses on `document.hidden` and off-screen (`IntersectionObserver`); all FBOs, geometries, materials, textures, and listeners `.dispose()` cleanly on unmount.
- [ ] **Desktop vs Mobile Adaptation**: `dpr <= 2` desktop / `<= 1.35–1.5` mobile; FBO/particles scaled down 50% on mobile; hover-only cursors **Auto-OFF** on `(pointer: coarse)`; `100dvh` + `safe-area-inset` + `touch-action: pan-y` on page sections; `prefers-reduced-motion: reduce` respected.
- [ ] **Zero AI Slop & Strong Art Direction**: Checked against [no-ai-slop-and-presets.md](./references/no-ai-slop-and-presets.md) (no generic purple-slate templates, no 3-card icon clichés, deliberate typography & ≥ 4.5:1 contrast).
- [ ] **SEO & Production Hygiene**: `<title>`, meta description, OpenGraph `1200×630`, JSON-LD, semantic fallback.

---

## Live Interactive Showcase Gallery (`showcase/`)

Modular catalog of **42 live playable effects** at `showcase/index.html`, served on `http://localhost:5174/`.
When the user asks to browse or test effects:
1. Start the server outside the sandbox as a daemon (if not already running):
   `node C:\Users\franx\.gemini\config\skills\web3d-creative-studio\showcase\server.mjs`
2. Share the filtered URL:
   - All: `http://localhost:5174/`
   - Cursors: `http://localhost:5174/?category=cursors`
   - Backgrounds: `http://localhost:5174/?category=backgrounds`
   - Transitions & Rings: `http://localhost:5174/?category=transitions`
   - Scroll & Galleries: `http://localhost:5174/?category=scroll`
   - Typography & Widgets: `http://localhost:5174/?category=typography`
3. Whenever adding a new effect, register it in both `showcase/effects/*.js` AND `references/catalog-index.md` (with its exact line range, GPU cost, and Mobile behavior).

---

## Self-Improvement & Knowledge Capture Loop

Whenever the user explicitly says things like **"save this effect to the skill"**, **"guarda este efecto"**, **"anota lo aprendido hoy"**, or **"save what we learned"** — OR proactively at the end of a milestone that produced a reusable shader, UI pattern, or hard-won mobile/GPU fix — save it cleanly to the installed skill folder:
1. **Lesson / Bug Fix / UI Pattern**: Append a concise, reusable recipe to the matching `references/*.md` file (keep `SKILL.md` lean!).
2. **New Visual Effect**: Add the playable entry to `showcase/effects/*.js`, register its line range in `references/catalog-index.md`, and add its metadata to `data/catalog.json`.
3. **Optional Git Sync**: Ask if the user wants to `git commit` (and `git push` if they have push access to their own repo/fork).

---

## On-Demand Reference Router (Read Only What Matches the Task)

| Topic / Need | Reference File |
| :--- | :--- |
| **All 42 effects index (IDs, GPU cost, Mobile mode, exact line ranges)** | [catalog-index.md](./references/catalog-index.md) |
| **Zero-token deterministic effect & preset CLI (`--sector`, `--query`, `--mobile`)** | [scripts/search-effects.mjs](./scripts/search-effects.mjs) |
| **Anti-"AI Slop" audit & 8 closed Art Direction Presets (palettes + fonts + combos)** | [no-ai-slop-and-presets.md](./references/no-ai-slop-and-presets.md) |
| **PC vs Mobile detection, `IntersectionObserver`/tab pause, GPU/RAM budgets, `.dispose()`** | [performance-and-device-guard.md](./references/performance-and-device-guard.md) |
| **Client discovery interview, sector→mood mapping, `public/assets/` folders** | [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) |
| **60–30–10 palettes, font pairings, glassmorphism, magnetic CTAs, conversion UX** | [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md) |
| **Mobile vertical UX (`100dvh`, thumb-zone, portrait 3D camera, iOS Safari GPU)** | [mobile-vertical-ux.md](./references/mobile-vertical-ux.md) |
| **3D GLB/Meshopt pipeline, Mixamo avatars, Lenis+GSAP scroll, SEO/JSON-LD** | [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) |
| **Core WebGL shaders (Spirit FBO, Smoke, Neuro Noise, Polar fBm, Water, Audio)** | [shaders-and-effects.md](./references/shaders-and-effects.md) |
| **Cursors & pointer physics (3KB Ribbon, Tubes, Legendary, Physarum, Fluid)** | [cursors-and-interactions.md](./references/cursors-and-interactions.md) |
| **Preloaders, energy rings, SVG calligraphy, 3D tagclouds, kinetic text** | [rings-loaders-and-text.md](./references/rings-loaders-and-text.md) |
| **Backgrounds, CSS galleries (`:has()`, `animation-timeline`), Z-scroll, volumetric** | [backgrounds-galleries-scroll-audio.md](./references/backgrounds-galleries-scroll-audio.md) |
| **Awwwards benchmarks & creative-dev references** | [inspiration-and-collections.md](./references/inspiration-and-collections.md) |
