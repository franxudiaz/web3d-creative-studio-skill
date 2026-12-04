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

## 4. Scroll UX (Lenis + GSAP) & Mobile Polish

- **Scroll Budget**: Keep total desktop track around `~4,200 px` (`wheelMultiplier: 1.0`, `duration: 1.5`) so each scene takes ~5–6 comfortable wheel clicks and each smoke transition spans ~6 smooth steps.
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
