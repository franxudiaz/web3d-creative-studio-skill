---
name: web3d-creative-studio
description: >-
  Senior creative web & 3D interactive development playbook combining Francisco's
  3D WebGL portfolio architecture with a curated library of WebGL/GLSL shaders,
  GPGPU cursors, CSS-only 3D/scroll galleries, kinetic typography, ring preloaders,
  audio-reactive FX, and Awwwards-grade art direction benchmarks. Use whenever
  creating, designing, or upgrading interactive 3D websites, landing pages, apps,
  Three.js scenes, custom shaders, scroll-driven experiences, custom cursors,
  galleries, Web Audio effects, or mobile-ready visual polish.
---

# Web 3D Creative Studio — Senior Playbook

This skill encodes battle-tested visual effects, GLSL shaders, Three.js / WebGPU architectures, CSS-only interactions, scroll choreography, audio synthesis, and Awwwards-caliber art direction principles.

## Senior Creative Direction Principles

1. **Purposeful Motion (Never Gimmicks)**: Pick **one signature visual metaphor** per site (e.g., *a guiding light*, *racing velocity*, *liquid ink*, *deep-space airlock*). Every shader, cursor, and scroll transition must reinforce that metaphor—never stack competing loud effects in the same viewport.
2. **Right-Sized Tech Tier (Progressive Complexity)**:
   - **Pure CSS first** for galleries (`:has()` blur focus, accordion flex zoom, `animation-timeline: scroll()`, 3D tagclouds) and lightweight ring loaders (`conic-gradient` + `mask`).
   - **Canvas 2D (~3 KB)** for spring-chain curly cursors, snow/starfall parallax, and click bursts.
   - **SVG + GSAP** for calligraphic hand-drawing signatures and lightweight neon-tube ignitions.
   - **Three.js / GLSL / GPGPU** when real-time lighting, 3D geometry, fluid/Physarum physics, audio-reactive shaders, or volumetric atmosphere is the centerpiece.
3. **Typography & Contrast First**: Dim and slow background shaders (`uTime * 0.16`, low boost) so headlines and CTAs stay effortlessly readable.
4. **Mobile & Battery Respect**:
   - Disable hover-trail cursors on coarse touch pointers (`matchMedia('(pointer: coarse)')`), swapping to tap bursts or idle auto-orbit.
   - Halve GPGPU particle counts on mobile (`4k` vs `8k`), cap `pixelRatio <= 2`, and pause inactive WebGL canvases (`0%` idle GPU).
   - Respect `prefers-reduced-motion: reduce` on scroll/marquee animations.

## Workflow Rules

1. **Test locally first**: Always iterate visual effects, shaders, and scroll feel on `http://localhost:5173/` and get user sign-off before committing or pushing to Git.
2. **Type-check & build before deploy**: Run `npx tsc --noEmit` on local iterations and `npm run build` before any production push.
3. **Never approximate famous WebGL physics**: When porting an open-source WebGL/GPGPU effect (*The Spirit*, *Physarum*, *Navier-Stokes*), preserve its exact native coordinate space and mathematical formulation.
4. **Zero idle GPU waste**: Pause auxiliary WebGL canvases (smoke transitions, preloaders, offscreen heroes) when inactive.

## Core Stack

- **Frontend**: React + TypeScript + Vite + Tailwind CSS + Modern CSS (`:has()`, `animation-timeline`, `preserve-3d`)
- **3D & Shaders**: Three.js (`WebGLRenderer` / `WebGPURenderer` + TSL, custom `ShaderMaterial`, Ping-Pong GPU FBOs, `SkeletonUtils`), `threejs-toys`, `legendary-cursor`
- **Motion & Scroll**: Lenis smooth scroll + GSAP (`ScrollTrigger`, timelines, SVG stroke/neon choreography)
- **Audio**: Web Audio API (`AudioBuffer` gapless crossfade, `BiquadFilterNode`, `AnalyserNode` FFT bass/mid/high bands, `detune` pitch-bend)
- **3D Pipeline**: `gltf-transform` (WebP 2K textures + Meshopt compression without geometry decimation)

## Reference Guides (Read On Demand)

Choose only the guide(s) relevant to the current task:

- **Core Portfolio Shaders, FBO Particles & Audio**:
  Read [shaders-and-effects.md](./references/shaders-and-effects.md) for *The Spirit* 1:1 GPU FBO cursor, domain-warped smoke transitions, Neuro Noise backdrops, Polar fBm preloaders, Water refraction, Hyperspace Warp, and procedural reactive Web Audio.
- **Cursors, Trails & Pointer Physics**:
  Read [cursors-and-interactions.md](./references/cursors-and-interactions.md) for 3 KB Canvas curly ribbons, `legendary-cursor`, `threejs-toys` Neon/Particles cursors, WebGL/WebGPU Tubes cursor, GPGPU Physarum slime-mold + fluid advection, WebGL Fluid + Text, and Canvas click bursts.
- **Preloaders, Energy Rings & Kinetic Typography**:
  Read [rings-loaders-and-text.md](./references/rings-loaders-and-text.md) for pure-CSS neon/conic/dots/fracture/3D-text rings, WebGL interactive noisy rings, SVG+GSAP hand-drawing & neon flicker, CSS-only 3D spherical tagclouds, and elastic strings text.
- **Backgrounds, Galleries, Scroll Worlds & Atmospheric Shaders**:
  Read [backgrounds-galleries-scroll-audio.md](./references/backgrounds-galleries-scroll-audio.md) for 19-octave Marble Noise GLSL, Starfall/Snowfall/Neon Hex/Quantum Core, CSS-only galleries (circular `animation-timeline`, `:has()` blur focus, accordion, infinite marquee, 3D cube/room), WebGL shader carousels, Z-depth Hyper/Void/Stars scroll, FFT music-reactive shaders, and volumetric Spectral Wraith shaders.
- **3D Architecture, Rigged Avatars, Scroll UX, Mobile & SEO**:
  Read [architecture-mobile-seo.md](./references/architecture-mobile-seo.md) for `gltf-transform` asset optimization, Mixamo `SkeletonUtils` avatars, cursor head tracking, Lenis+GSAP scroll damping/auto-complete, mobile touch ergonomics, and SEO/firewall-safe HTML fallbacks.
- **Art Direction Benchmarks & Reference Collections**:
  Read [inspiration-and-collections.md](./references/inspiration-and-collections.md) when planning visual direction, palettes, or studying flagship sites (*Lando Norris*, *Utsubo*, *Opera North/Lusion*, *Organimo*, *George El Dahr*, *Yogi Suria*), top CodePen authors (*ksenia-k*, *soju22*, *filipz*, *aleksa-rakocevic*), and WebGL hubs (*Awwwards*, *Codrops*, *FreeFrontend*, *Three.js*).
