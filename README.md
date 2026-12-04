# Web 3D Creative Studio — Agent Skill

Public senior creative web & 3D interactive development playbook for AI coding agents (**Antigravity**, Gemini, Cursor, Claude Code, etc.).

Combines battle-tested Three.js / WebGL / GLSL production architectures with a curated library of GPGPU cursors, CSS-only 3D & scroll galleries, kinetic typography, circular preloaders, audio-reactive shaders, portrait mobile UX/controls, UI art direction craft, and Awwwards benchmarks.

## What's Inside

- [`SKILL.md`](./SKILL.md) — Core playbook, guided client discovery, Awwwards quality gate, self-improvement GitHub loop, and on-demand reference index.
- [`references/client-discovery-and-assets.md`](./references/client-discovery-and-assets.md) — Jargon-free onboarding interview for any user (sector, mood, impact level, media origin), automatic `public/assets/` drop-in folder setup, and sector-to-design translation matrix.
- [`references/art-direction-and-ui-craft.md`](./references/art-direction-and-ui-craft.md) — 60–30–10 palettes, typography pairings, editorial grids, film grain, clean glassmorphism, and conversion-safe creative UX.
- [`references/mobile-vertical-ux.md`](./references/mobile-vertical-ux.md) — Portrait/vertical mobile ergonomics (`100dvh`, safe areas, thumb-zone controls), portrait 3D camera framing (`aspect < 1`), touch gesture parity, and iOS Safari GPU budgeting.
- [`references/shaders-and-effects.md`](./references/shaders-and-effects.md) — *The Spirit* 1:1 GPU FBO cursor, domain-warped smoke transitions, Neuro Noise backdrops, Polar fBm preloaders, Hyperspace Warp, and procedural Web Audio.
- [`references/cursors-and-interactions.md`](./references/cursors-and-interactions.md) — 3 KB Canvas curly cursor, `legendary-cursor`, `threejs-toys` Neon/Particles cursors, WebGL/WebGPU Tubes cursor, GPGPU Physarum + Fluid advection, and WebGL Fluid + Text.
- [`references/rings-loaders-and-text.md`](./references/rings-loaders-and-text.md) — Pure-CSS neon/conic/dots/fracture/3D-text rings, WebGL noisy ring, SVG+GSAP hand-drawing & neon flicker, CSS-only 3D spherical tagcloud, and elastic strings.
- [`references/backgrounds-galleries-scroll-audio.md`](./references/backgrounds-galleries-scroll-audio.md) — 19-octave Marble Noise GLSL, Starfall/Snowfall/Neon Hex/Quantum Core, CSS-only galleries (`animation-timeline`, `:has()` blur focus, accordion, 3D cube/room), WebGL shader carousels, Z-depth scroll worlds, FFT music-reactive shaders, and volumetric Spectral Wraith.
- [`references/architecture-mobile-seo.md`](./references/architecture-mobile-seo.md) — `gltf-transform` 3D optimization, Mixamo `SkeletonUtils` avatars, Lenis+GSAP scroll UX, mobile touch ergonomics, and SEO/firewall-safe HTML fallbacks.
- [`references/inspiration-and-collections.md`](./references/inspiration-and-collections.md) — Curated art direction benchmarks (*Lando Norris*, *Utsubo*, *Opera North / Lusion*, *Organimo*, *George El Dahr*, *Yogi Suria*), top CodePen creators, and WebGL hubs.

---

## How to Install & Use in Antigravity

### Option 1: Global Install (recommended — works across all your projects)

**Windows (PowerShell):**
```powershell
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git "$env:USERPROFILE\.gemini\config\skills\web3d-creative-studio"
```

**macOS / Linux:**
```bash
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git ~/.gemini/config/skills/web3d-creative-studio
```

### Option 2: Single-Project Install (workspace only)

Clone inside your project's `.agents/skills/` folder:
```bash
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git .agents/skills/web3d-creative-studio
```

### Option 3: Ask Antigravity Directly

Open any Antigravity chat and tell the agent:
> *"Install the skill from https://github.com/franxudiaz/web3d-creative-studio-skill.git into my global skills folder."*

### How to Keep It Updated

```bash
cd ~/.gemini/config/skills/web3d-creative-studio
git pull
```
