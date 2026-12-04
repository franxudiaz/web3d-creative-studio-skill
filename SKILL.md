---
name: web3d-creative-studio
description: >-
  Senior creative web & 3D interactive development playbook combining Francisco's
  3D WebGL portfolio architecture with a curated library of WebGL/GLSL shaders,
  GPGPU cursors, CSS-only 3D/scroll galleries, kinetic typography, ring preloaders,
  audio-reactive FX, UI/art direction craft, and Awwwards benchmarks. Includes a
  self-improvement knowledge capture loop synced to GitHub. Use whenever creating,
  designing, or upgrading interactive 3D websites, landing pages, apps, Three.js
  scenes, custom shaders, scroll-driven experiences, custom cursors, galleries,
  Web Audio effects, or mobile-ready visual polish.
---

# Web 3D Creative Studio — Senior Playbook

This skill encodes battle-tested visual effects, GLSL shaders, Three.js / WebGPU architectures, CSS-only interactions, scroll choreography, audio synthesis, UI/art direction craft, and Awwwards-caliber benchmarks.

## Pre-Design Guided Discovery (Before Coding a New Site)

When starting a new website or major redesign—especially if the user has an idea in mind without technical jargon—**read [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) first** and run a short, friendly, jargon-free discovery round (skipping anything already stated):
1. **Sector & Goal**: What is the site about (local business like beauty salon/mechanic, portfolio, e-commerce, SaaS, event) and what is the #1 action visitors should take?
2. **Mood & Aesthetic**: Warm & welcoming, bright minimalist, dark luxury, futuristic/tech, or vibrant?
3. **Visual Impact Tier**:
   - *Tier 1 (Fast & Clean)*: Modern CSS (`:has()`, `animation-timeline`, smooth reveals) + instant load, 100% conversion focus.
   - *Tier 2 (Modern + "Wow" Touches)*: Tier 1 + fluid scroll, interactive galleries, subtle 3 KB Canvas cursor or targeted GLSL hero.
   - *Tier 3 (Flagship 3D World)*: Multi-scene Three.js/WebGPU, GPGPU FBO particles, rigged GLB avatars, Lenis scrollytelling, reactive Web Audio.
4. **Media & Assets Origin**: Will the user supply photos/videos/3D/logo, should AI generate them, or a mix? If user-supplied, **immediately create `public/assets/{brand,images,videos,models,audio}`** and guide them where to drop each file.
5. **Single Visual Metaphor & Mobile Priority**: Pick **one** unifying visual concept and align portrait mobile controls (`100dvh`, thumb-zone CTA) upfront.

## Senior Creative Direction & Workflow Rules

1. **Test locally first**: Always iterate visual effects, shaders, and scroll feel on `http://localhost:5173/` and get user sign-off before committing or pushing to Git.
2. **Type-check & build before deploy**: Run `npx tsc --noEmit` on local iterations and `npm run build` before any production push.
3. **Never approximate famous WebGL physics**: When porting an open-source WebGL/GPGPU effect (*The Spirit*, *Physarum*, *Navier-Stokes*), preserve its exact native coordinate space and mathematical formulation.
4. **Zero idle GPU waste**: Pause auxiliary WebGL canvases (smoke transitions, preloaders, offscreen heroes) when inactive (`0%` idle GPU).
5. **Typography & Contrast First**: Dim and slow background shaders (`uTime * 0.16`, low boost) so headlines and CTAs stay effortlessly readable.

## Awwwards-Grade Quality Gate (Before Finishing)

Before declaring a web project complete, verify:
- [ ] **60 FPS & GPU Hygiene**: Smooth on desktop, `pixelRatio <= 2`, no per-frame geometry allocation, inactive canvases paused.
- [ ] **Mobile Real-Device Ergonomics**: `100dvh`, safe-area insets, hover cursors disabled on `(pointer: coarse)`, touch hit-areas ≥ 40px.
- [ ] **Contrast & Accessibility**: ≥ 4.5:1 text contrast over shaders, `prefers-reduced-motion: reduce` respected, `focus-visible` clean.
- [ ] **SEO & Production Hygiene**: `<title>`, description, OpenGraph `1200×630`, JSON-LD, semantic `sr-only` fallback for pure SPAs, clean `public/` folder.

## Live Interactive Showcase Gallery (`showcase/`)

This skill includes a **modular, extensible live visual catalog** at `showcase/index.html` (powered by `showcase/app.js` + `showcase/effects/*.js`) served by `showcase/server.mjs` (`http://localhost:5174/`).

Whenever the user asks to **see examples** of effects (e.g. *"enséñame ejemplos de cursores"*, *"quiero ver fondos"*, *"muéstrame los efectos de la skill"*):
1. Start the showcase server outside the sandbox as a daemon (if not already running):
   `node C:\Users\franx\.gemini\config\skills\web3d-creative-studio\showcase\server.mjs`
2. Give the user the direct filtered URL so they can test every effect live and copy its exact codename:
   - All effects: `http://localhost:5174/`
   - Cursors & Particles: `http://localhost:5174/?category=cursors`
   - Backgrounds & Atmospheres: `http://localhost:5174/?category=backgrounds`
   - Transitions, Reveals & Rings: `http://localhost:5174/?category=transitions`
   - Scroll Worlds & Galleries: `http://localhost:5174/?category=scroll`
   - Typography & Widgets: `http://localhost:5174/?category=typography`
3. Whenever a **new effect** is added to `references/*.md`, also add a live playable plugin entry in the matching `showcase/effects/*.js` module (with `id`, `name`, `category`, `badge`, `source`, `desc`, `hint`, `mount(root)`) before pushing to GitHub.

## Self-Improvement & Knowledge Capture Loop

This skill is a **living studio playbook** versioned at `https://github.com/franxudiaz/web3d-creative-studio-skill.git`.

Whenever a session produces any of the following:
- A new reusable GLSL shader, Three.js/WebGPU technique, CSS animation, or UI pattern that worked great;
- A hard-won bug fix or performance lesson (e.g., Safari/mobile WebGL quirk, GSAP/Lenis edge case);
- A new benchmark website or creative-dev reference the user loved;

**Proactively ask the user at the end of the milestone**:
> *"Hemos dado con una solución muy buena para [X]. ¿Quieres que la documente en `web3d-creative-studio` y haga `git push` a GitHub?"*

When the user confirms:
1. Add the concise, reusable recipe or pitfall to the matching `references/*.md` file (keep `SKILL.md` lean!).
2. Commit and push directly from `C:\Users\franx\.gemini\config\skills\web3d-creative-studio` to `origin main`.

## Core Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Modern CSS (`:has()`, `animation-timeline`, `preserve-3d`)
- **3D & Shaders**: Three.js (`WebGLRenderer` / `WebGPURenderer` + TSL, custom `ShaderMaterial`, Ping-Pong GPU FBOs, `SkeletonUtils`), `threejs-toys`, `legendary-cursor`
- **Motion & Scroll**: Lenis smooth scroll + GSAP (`ScrollTrigger`, timelines, SVG stroke/neon choreography)
- **Audio**: Web Audio API (`AudioBuffer` gapless crossfade, `BiquadFilterNode`, `AnalyserNode` FFT bass/mid/high bands, `detune` pitch-bend)
- **3D Pipeline**: `gltf-transform` (WebP 2K textures + Meshopt compression without geometry decimation)

## Reference Guides (Read On Demand)

Choose only the guide(s) relevant to the current task:

- **Guided Client Discovery & Asset Intake**:
  Read [client-discovery-and-assets.md](./references/client-discovery-and-assets.md) at the start of any new website to run a jargon-free onboarding interview (sector, tone, visual tier, media origin, conversion goal), create `public/assets/{brand,images,videos,models,audio}` drop-in folders, and map business types to the right aesthetics.
- **Art Direction, Typography & UI Craft**:
  Read [art-direction-and-ui-craft.md](./references/art-direction-and-ui-craft.md) for 60–30–10 palettes, display/body font pairings, editorial grids, film grain, clean glassmorphism, magnetic buttons, and conversion-safe creative UX.
- **Core Portfolio Shaders, FBO Particles & Audio**:
  Read [shaders-and-effects.md](./references/shaders-and-effects.md) for *The Spirit* 1:1 GPU FBO cursor, domain-warped smoke transitions, Neuro Noise backdrops, Polar fBm preloaders, Water refraction, Hyperspace Warp, and procedural reactive Web Audio.
- **Cursors, Trails & Pointer Physics**:
  Read [cursors-and-interactions.md](./references/cursors-and-interactions.md) for 3 KB Canvas curly ribbons, `legendary-cursor`, `threejs-toys` Neon/Particles cursors, WebGL/WebGPU Tubes cursor, GPGPU Physarum slime-mold + fluid advection, WebGL Fluid + Text, and Canvas click bursts.
- **Preloaders, Energy Rings & Kinetic Typography**:
  Read [rings-loaders-and-text.md](./references/rings-loaders-and-text.md) for pure-CSS neon/conic/dots/fracture/3D-text rings, WebGL interactive noisy rings, SVG+GSAP hand-drawing & neon flicker, CSS-only 3D spherical tagclouds, and elastic strings text.
- **Backgrounds, Galleries, Scroll Worlds & Atmospheric Shaders**:
  Read [backgrounds-galleries-scroll-audio.md](./references/backgrounds-galleries-scroll-audio.md) for 19-octave Marble Noise GLSL, Starfall/Snowfall/Neon Hex/Quantum Core, CSS-only galleries (circular `animation-timeline`, `:has()` blur focus, accordion, infinite marquee, 3D cube/room), WebGL shader carousels, Z-depth Hyper/Void/Stars scroll, FFT music-reactive shaders, and volumetric Spectral Wraith shaders.
- **Mobile & Vertical Screen Design, Controls & 3D Framing**:
  Read [mobile-vertical-ux.md](./references/mobile-vertical-ux.md) whenever designing or tuning portrait mobile layouts (`100dvh`, safe-area insets, thumb-zone controls, portrait `aspect < 1` 3D camera framing, `touch-action: pan-y`, touch parity for scroll FX, and iOS Safari GPU budgeting).
- **3D Architecture, Rigged Avatars, Scroll UX, Mobile & SEO**:
  Read [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) for `gltf-transform` asset optimization, Mixamo `SkeletonUtils` avatars, cursor head tracking, Lenis+GSAP scroll damping/auto-complete, mobile touch ergonomics, and SEO/firewall-safe HTML fallbacks.
- **Art Direction Benchmarks & Reference Collections**:
  Read [inspiration-and-collections.md](./references/inspiration-and-collections.md) when planning visual direction, palettes, or studying flagship sites (*Lando Norris*, *Utsubo*, *Opera North/Lusion*, *Organimo*, *George El Dahr*, *Yogi Suria*), top CodePen authors (*ksenia-k*, *soju22*, *filipz*, *aleksa-rakocevic*), and WebGL hubs (*Awwwards*, *Codrops*, *FreeFrontend*, *Three.js*).
