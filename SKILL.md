---
name: web3d-creative-studio
description: >-
  Senior creative web & 3D interactive development playbook combining 88 live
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
| **L1 — Discovery & Index** | [client-discovery-and-assets.md](./references/client-discovery-and-assets.md), [catalog-index.md](./references/catalog-index.md) | 4–6 KB each | **Turn 1–2**: Interview user, pick Tier (1/2/3), and choose 1–3 effects from the 88-effect lookup table. |
| **L2 — Architecture & Guard** | [performance-and-device-guard.md](./references/performance-and-device-guard.md), [stack-adapters.md](./references/stack-adapters.md), [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md), [mobile-vertical-ux.md](./references/mobile-vertical-ux.md), [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) | 3–7 KB each | **Turn 3**: Load ONLY the guides needed for the chosen stack (always load `performance-and-device-guard.md` + matching `stack-adapters.md` section for WebGL/Canvas sites). |
| **L3 — Surgical Code** | Specific `Lstart-Lend` line ranges in `showcase/effects/*.js` OR targeted `references/*.md` | 2–8 KB per effect | **Turn 3 (Implementation)**: Use the exact line pointers in `catalog-index.md` to read ONLY the 1–3 chosen effects. |

---

## 4-Turn Studio Pipeline (Idea → Production Website)

### Step 0 — Cross-Chat Session Resume (MANDATORY FIRST CHECK)
Before starting Turn 1 on any project, check if `design-system/STUDIO.md` exists in the user's workspace:
- **If `design-system/STUDIO.md` exists:** Read it FIRST (and `design-system/pages/<route>.md` if editing a specific page). It is the single source of truth for palette, typography, locked effects (`file#Lstart-Lend`), GPU tier, and stack rules — skip redundant discovery questions and continue seamlessly even if the previous chat was lost.
- **If it does not exist:** Proceed to Turn 1 and persist it at the end of Turn 2 with `--persist`.

### Choose Execution Speed (Beginner-Friendly)
- **Express Mode (1-Shot V1):** If the user already states their sector/idea and wants results fast (e.g., *"build a landing page for my coffee shop"* or *"make it now"*), **skip the interview**: run `search-effects.mjs --sector "<sector>" --tier 2 --persist`, load the matching `stack-adapters.md` section + `performance-and-device-guard.md`, extract the locked Layer 3 effects, and ship a production V1 immediately. At the end, share the Live Showcase link so they can swap any effect in 1 click.
- **Guided Studio Mode (4 Turns):** If the user asks for a bespoke design, wants to explore aesthetics first, or leaves the sector/goal open, follow the 4-turn flow below.

Follow this flow for Guided Studio Mode:

### Turn 1 — Guided Discovery & Asset Intake
- Read [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) and ask only what is still unknown (friendly, zero jargon):
  1. **Sector & #1 Goal** (portfolio, local business, SaaS, agency, e-commerce — main CTA).
  2. **Mood & Aesthetic** (warm/editorial, bright minimalist, dark luxury, futuristic/tech, vibrant).
  3. **Visual Impact Tier**:
     - *Tier 1 (Fast & Clean)*: Pure CSS (`:has()`, `animation-timeline`, SVG reveals), instant load, 100% conversion.
     - *Tier 2 (Modern + "Wow")*: Tier 1 + fluid scroll, 1 targeted WebGL hero or lightweight 3 KB desktop cursor.
     - *Tier 3 (Flagship 3D World)*: Three.js/WebGL FBO shaders, rigged GLB avatars, Lenis+GSAP scrollytelling, reactive Web Audio.
  4. **Media & Assets**: User-supplied vs AI-generated vs hybrid. If user-supplied, immediately scaffold `public/assets/{brand,images,videos,models,audio}`.

### Turn 2 — Visual Direction, Effect Selection & Persistence
- Run `node scripts/search-effects.mjs --sector "<sector>"` (uses ~150 tokens) or read [catalog-index.md](./references/catalog-index.md) to pick **1 unifying art-direction preset** + a budget-safe combo (max **1 heavy WebGL/FBO** per viewport).
- Offer to open the **Live Interactive Showcase** (`http://localhost:5174/`) filtered by category so the user can test effects live and choose by exact codename.
- **Lock & Persist the Blueprint:** Once approved, generate `design-system/STUDIO.md` in the user's project so future chats never lose context:
  `node <skill-path>/scripts/search-effects.mjs --sector "<sector>" --tier <1|2|3> --project "<Name>" --persist`
  *(Optional: pass `--effects id1,id2` to lock custom showcase picks, or `--page <slug>` to create `design-system/pages/<slug>.md` overrides.)*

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
- [ ] **Cross-Chat Handoff**: Append any key architectural decisions or client preferences to `## Session Decisions & Handoff Notes` inside `design-system/STUDIO.md`.

---

## Live Interactive Showcase Gallery (`showcase/`)

Modular catalog of **88 live playable effects** at `showcase/index.html`, hosted online at **`https://franxudiaz.github.io/web3d-creative-studio-skill/`** (zero setup) and also runnable locally on `http://localhost:5174/`.
When the user asks to browse or test effects:
1. **Online first (zero friction):** Share the live hosted URL filtered by category — works on any OS without starting a local server:
   - All: `https://franxudiaz.github.io/web3d-creative-studio-skill/`
   - Scroll & Galleries: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=scroll`
   - Buttons & Micro-UI: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=buttons`
   - Cursors: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=cursors`
   - Backgrounds: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=backgrounds`
   - Transitions & Rings: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=transitions`
   - Typography & Widgets: `https://franxudiaz.github.io/web3d-creative-studio-skill/?category=typography`
2. **Local / Offline option:** If the user explicitly asks to run locally (or is editing new effects), start the server from the installed skill directory:
   `node <skill-dir>/showcase/server.mjs` → `http://localhost:5174/?category=<cat>`
3. Whenever adding a new effect, register it in `showcase/effects/*.js`, `references/catalog-index.md`, and `data/catalog.json`, then run `npm run sync-docs`.

---

## Self-Improvement & Effect Capture Loop (Grow Your Skill)

Whenever the user asks to **capture/recreate an effect from any website URL, screenshot, video, or snippet** — OR says **"save this effect to the skill"**, **"guarda este efecto"**, **"anota lo aprendido hoy"** — load [effect-capture-workflow.md](./references/effect-capture-workflow.md) and follow its 4-step pipeline:
1. **Lesson / Bug Fix / UI Pattern**: Append a concise, reusable recipe to the matching `references/*.md` file (keep `SKILL.md` lean!).
2. **New Visual Effect (from URL, screenshot, video, or code)**: Recreate cleanly with `0%` idle GPU + `.dispose()`, register in `showcase/effects/*.js` + `showcase/app.js` + `data/catalog.json` + `references/catalog-index.md`, and run `npm run sync-docs` to auto-validate and update counts.
3. **Preview & Optional Git Sync**: Open `http://localhost:5174/?effect=<id>` to verify live, then ask if the user wants to commit/push.

---

## On-Demand Reference Router (Read Only What Matches the Task)

| Topic / Need | Reference File |
| :--- | :--- |
| **All 88 effects index (IDs, GPU cost, Mobile mode, exact line ranges)** | [catalog-index.md](./references/catalog-index.md) |
| **Zero-token deterministic effect & preset CLI (`--sector`, `--query`, `--mobile`)** | [scripts/search-effects.mjs](./scripts/search-effects.mjs) |
| **Anti-"AI Slop" audit & 8 closed Art Direction Presets (palettes + fonts + combos)** | [no-ai-slop-and-presets.md](./references/no-ai-slop-and-presets.md) |
| **PC vs Mobile detection, `IntersectionObserver`/tab pause, GPU/RAM budgets, `.dispose()`** | [performance-and-device-guard.md](./references/performance-and-device-guard.md) |
| **Framework mount/dispose adapters (Next.js, React+Vite, Astro, Vue/Nuxt, Framer, Vanilla)** | [stack-adapters.md](./references/stack-adapters.md) |
| **Client discovery interview, sector→mood mapping, `public/assets/` folders** | [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) |
| **60–30–10 palettes, font pairings, glassmorphism, magnetic CTAs, conversion UX** | [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md) |
| **Mobile vertical UX (`100dvh`, thumb-zone, portrait 3D camera, iOS Safari GPU)** | [mobile-vertical-ux.md](./references/mobile-vertical-ux.md) |
| **3D GLB/Meshopt pipeline, Mixamo avatars, Lenis+GSAP scroll, SEO/JSON-LD** | [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) |
| **Core WebGL shaders (Spirit FBO, Smoke, Neuro Noise, Polar fBm, Water, Audio)** | [shaders-and-effects.md](./references/shaders-and-effects.md) |
| **Cursors & pointer physics (3KB Ribbon, Tubes, Legendary, Physarum, Fluid)** | [cursors-and-interactions.md](./references/cursors-and-interactions.md) |
| **Preloaders, energy rings, SVG calligraphy, 3D tagclouds, kinetic text** | [rings-loaders-and-text.md](./references/rings-loaders-and-text.md) |
| **Backgrounds, CSS galleries (`:has()`, `animation-timeline`), Z-scroll, volumetric** | [backgrounds-galleries-scroll-audio.md](./references/backgrounds-galleries-scroll-audio.md) |
| **Capture & save new effects from any URL, screenshot, video, or snippet** | [effect-capture-workflow.md](./references/effect-capture-workflow.md) |
| **Awwwards benchmarks & creative-dev references** | [inspiration-and-collections.md](./references/inspiration-and-collections.md) |
