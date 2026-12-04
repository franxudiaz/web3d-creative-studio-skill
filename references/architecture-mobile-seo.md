# 3D Architecture, Rigged Avatars, Scroll UX, Mobile & SEO

## 1. 3D Asset Optimization Pipeline (`546 MB → ~65 MB`)

- Always back up raw `.glb` models to a gitignored folder (e.g. `models_backup_orig/`) before compressing.
- Re-encode with `@gltf-transform/cli`:
  - **Textures**: Convert to **2K WebP** (`--texture-compress webp --texture-size 2048`) — massive size reduction with crisp Retina detail.
  - **Geometry**: Use **Meshopt** (`--compress meshopt --simplify false`) to keep 100% original mesh fidelity without artifacts.
- **Renderer Sharpness**: Keep `antialias: true`, `pixelRatio <= 2`, `renderTarget dpr <= 1.75`, and `UnsignedByteType` on mobile so Retina displays never look blurry.

## 2. Rigged Mixamo Avatars in Multi-Scene Three.js

- **Cloning**: ALWAYS use `SkeletonUtils.clone(gltf.scene)` (never `.clone()` on skinned meshes!).
- **Sizing (`fitRiggedAvatar`)**: NEVER trust `Box3.setFromObject()` on Meshopt-quantized `SkinnedMesh` clones (can miscompute giant/tiny bounds). Measure actual bone world positions (`Head` to `LeftFoot`/`RightFoot`) to normalize avatar height reliably.
- **Materials**: For realistic matte civilian fabric/skin, set `roughness: 0.92`, `metalness: 0`, and clear `roughnessMap = null`, `metalnessMap = null` to eliminate plastic shine.
- **Cursor Head Tracking**: Project cursor ray onto the avatar's head plane (`atan2` yaw/pitch), clamp angles naturally (`±50°–60°`), and apply incremental `Quaternion.setFromAxisAngle()` rotations to neck/head bones. Smoothly return gaze to camera on click/touch release.
- **Zero-G Inertia**: Never bind avatar position/rotation directly to raw scroll progress `p` — Lenis wheel bursts will cause visible jerks on every notch. Always damp flight progress (`smoothedFlightT += (target - smoothedFlightT) * (1 - exp(-2.3 * dt))`) and spread 180° turns over at least 5–6 wheel clicks.

## 3. Performance Pitfalls to Never Repeat

- **NEVER run `THREE.Raycaster` loops over high-poly GLBs during scene init** (68 raycasts on a 200K-triangle mesh froze the main thread for 20 seconds!). Pre-position LEDs/decals using local coordinates (`0 ms` CPU).
- Keep all 5 scenes inside a single WebGL context (`exteriorGroup`, `interiorGroup`, etc.) toggled via `.visible = sceneIdx === N` for instant zero-hitch scene swaps.
- **Pre-compile ALL GPU Shaders & Textures During Preloader (`92% → 100%`)**: Before hiding the preloader, temporarily set all scene groups `.visible = true`, call `renderer.compile(scene, camera)`, warm up GPGPU passes (`pcGpu.compute()`) + post-processing + `SmokeTransitionCanvas` (`renderer.compile` + `renderer.clear()`), then restore visibility. Eliminates first-entry shader compilation stutters.
- **Disable Heavy Full-Screen Neuro Noise Shaders on Mobile**: Hide `NeuroNoiseCanvas` and background `neuro` planes when `isMobileDevice` is true (and skip their uniform updates) to prevent mobile pixelation and frame drops while keeping them 100% crisp on PC.

## 4. Scroll UX (Lenis + GSAP) & Mobile Polish

- **Scroll Budget**: Keep total desktop track around `~4,200 px` (`wheelMultiplier: 1.0`, `duration: 1.5`) so each scene takes ~5–6 comfortable wheel clicks and each smoke transition spans ~6 smooth steps.
- **Mobile 1-Scene Flick Clamp (`syncTouch: true`)**: Lenis defaults to `syncTouch: false`, allowing native OS touch momentum to ignore `lenis.scrollTo()` locks and skip 3–4 scenes in one finger flick. On touch mobile, enable `syncTouch: true`, `syncTouchLerp: 0.085`, `touchInertiaExponent: 1.15`, `touchMultiplier: 1.0`, track `touchStartSceneIdx` on `touchstart`, and brake with `lenis.scrollTo(target, { duration: 0.45, lock: true, force: true })` so a single flick can advance/rewind **at most 1 scene**.
- **Gentle Idle Auto-Complete (NEVER Instant Hijack)**:
  - Only auto-complete a scene transition if the user **stops scrolling for `~480 ms`** while resting inside the dense central smoke band (`cut ± 0.042`), gliding smoothly over `~1.8–1.9 s`.
  - Never trigger auto-complete at `< 250 ms` or on the outer transition edge — that hijacks consecutive wheel clicks.
- **Modal Scroll Lock**: Call `lenis.stop()` + `document.body.style.overflow = 'hidden'` whenever a detail modal or preloader is open.
- **Mobile Viewport**: Use `h-[100dvh]` + `pb-[max(1rem,env(safe-area-inset-bottom))]`, generous touch hit-areas (`p-2.5`) on compact navigation dots, and `focus:outline-none focus-visible:ring-1` so mouse clicks never leave white focus boxes.

## 5. SEO & Enterprise Firewall Categorization (Palo Alto `insufficient-content`)

- Pure SPA shells (`<div id="root"></div>`) get flagged as `insufficient-content` by enterprise firewalls (like Palo Alto) and rank poorly.
- Always include in `index.html`:
  - Descriptive `<title>`, `<meta name="description">`, OpenGraph + Twitter Card tags with a `1200×630` `og-preview.jpg`, and Schema.org `Person`/`WebSite` JSON-LD.
  - ~250 words of real semantic HTML (`<main><h1>...`) inside `<div id="root">` with **inline `sr-only` styles** (`position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0);`) so crawlers read 100% of the content while humans see **zero white-text flash** on page reload!

## 6. Git & Vercel Deployment Hygiene

- Ensure local `git config user.name` and `user.email` match the GitHub account owner so Vercel Hobby auto-deploys are never blocked.
- Keep `public/` clean of unused backups or test audio files before committing.

## 7. Proven Product Storytelling & Interactive Widget Patterns (HomiotV3 & San Gracia)

- **Priority-Loaded 40-Frame Scroll Image Sequence (`Hero.tsx` — HomiotV3)**:
  - Load frame `01.png` immediately with `decoding="async"` so the hero emerges with instant First Paint; wait `120ms` and silently preload frames `02..40` + reveal artwork in the background.
  - Map scroll progress (`[0, 0.12] → [0, 39]`) with a deliberate ~3-step hold (`0.12 → 0.15`) before scaling out into a 3D logo—and only mount/activate the `Logo3D` WebGL loop while `p ∈ [0.08, 0.30]` (`0%` GPU outside its window).
- **Organimo-Style 3D Centerpiece Journey + Live Lighting Switcher (`TableJourneySection.tsx` — San Gracia)**:
  - Structure 5 full-viewport `100dvh` chapters orbiting a single 3D GLB centerpiece (`pointer-events-none` stage with alternating left/right `pointer-events-auto` glassmorphic editorial cards).
  - End with a **360° Free-Inspect Sanctuary** featuring an open central drag zone and a 3-preset **Lighting Mood Switcher** (*Ámbar / Zen / Estudio*). Tag every UI overlay inside the 360° section with `data-no-orbit` so clicking buttons never rotates the 3D scene.
- **Autonomous-Yet-Interactive Product Widgets (`ClimateWidgetHA.tsx` — HomiotV3)**:
  - For SaaS/IoT/hardware showcases, build a real interactive SVG widget (e.g., 260° Home Assistant thermostat arc via `describeArc` + `polarToCartesian`) that runs an autonomous realistic demo choreography (switching modes, lerping temperature, flashing pressed buttons) when visible, and immediately pauses choreography (`manualPauseUntil`) whenever a real visitor interacts with it.
