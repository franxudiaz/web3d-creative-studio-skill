<div align="center">

<img src="./showcase/assets/logo.svg" alt="Web 3D Creative Studio Logo" width="84" height="84" />

# Web 3D Creative Studio — Agent Skill

**Turn any AI coding agent into a Senior Creative Web & 3D Studio.**
**88 live WebGL / GLSL / Three.js / CSS 3D effects** · **4-Layer Token-Safe Architecture (>95% fewer tokens)** · **Built-in PC vs Mobile GPU & RAM Guard** · **Zero-dependency Local Showcase**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Try_88_Effects-ec4899?style=for-the-badge)](https://franxudiaz.github.io/web3d-creative-studio-skill/)
[![Agent Skill Standard](https://img.shields.io/badge/Agent_Skill-SKILL.md-10b981?style=for-the-badge)](./SKILL.md)
[![Zero Dependencies](https://img.shields.io/badge/Showcase_Deps-0_npm_packages-f59e0b?style=for-the-badge)](#live-interactive-showcase-0-dependencies)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-0ea5e9?style=for-the-badge)](./LICENSE)

**Works out of the box with:**
`Antigravity` · `Claude Code` · `Cursor` · `OpenAI Codex` · `Gemini CLI` · `GitHub Copilot`

[Quick Install](#-quick-install-choose-your-agent) · [Live Local Showcase](#-live-interactive-showcase-0-dependencies) · [4-Layer Architecture](#-4-layer-token-saving-architecture) · [88 Effects Catalog](#-88-live-effects-overview) · [PC & Mobile GPU Guard](#-pc-vs-mobile--gpuram-guard) · [Example Prompts](#-example-prompts-idea--production-site-in-4-turns)

<br/>

<img src="./docs/screenshots/showcase-overview.jpg" alt="Web 3D Creative Studio — Editorial Overview Landing & 88-Effect Live Showcase" width="100%" />

</div>

---

## Why This Skill Exists

Most AI-generated "creative websites" fail in three predictable ways:
1. **Broken or fake WebGL approximations** — LLMs hallucinate buggy shaders instead of real 2D wave equations, Navier-Stokes fluid, or GPGPU FBO physics.
2. **Massive token burn** — Dumping huge codebases into context wastes tens of thousands of tokens before writing a single line.
3. **Melting laptops & frozen phones** — Uncapped 3x Retina DPR, unpaused off-screen `requestAnimationFrame` loops, hover cursors running on touchscreens, and leaked WebGL FBOs.

**Web 3D Creative Studio** solves all three:
- **88 battle-tested, 1:1 live playable effects** you can preview locally in your browser before picking a single one.
- **Strict 4-Layer Progressive Disclosure (`L0 → L1 → L2 → L3`)** so your agent reads **~8 KB** instead of **220 KB** (>95% token reduction).
- **Production PC vs Mobile & GPU/RAM Guard** (`detectDeviceProfile()`, `createLoopGuard()`, `0%` idle GPU on hidden tabs/off-screen, automatic `Auto-OFF` hover cursors on touchscreens, strict `.dispose()`).
- **4-Turn Guided Website Pipeline** that takes any user (technical or non-technical) from a rough idea to a responsive, accessible, SEO-ready website.

---

## Live Interactive Showcase (0 Dependencies)

**[🚀 Try the Live Online Demo](https://franxudiaz.github.io/web3d-creative-studio-skill/)** — or run it locally with **zero `npm install`** (pure Node.js built-ins):

```bash
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git
cd web3d-creative-studio-skill
npm run showcase
```

Open **`http://localhost:5174/`** (or jump straight to a category):
- All 88 effects: `http://localhost:5174/`
- Cursors & Interactive Surfaces: `http://localhost:5174/?category=cursors`
- Backgrounds & Atmospheres: `http://localhost:5174/?category=backgrounds`
- Transitions, Reveals & Preloaders: `http://localhost:5174/?category=transitions`
- Scroll Worlds & Galleries: `http://localhost:5174/?category=scroll`
- Typography & Widgets: `http://localhost:5174/?category=typography`

> **Zero idle GPU built-in:** Switching away from the showcase tab automatically pauses/unmounts active WebGL contexts (`0%` background GPU) and restores them when you return.

### Showcase Preview Gallery

| VoltGlass Plasma Orb *(Interactive Glass + Lightning)* | Venom Symbiote Button *(WebGL2 Tendrils)* |
| :---: | :---: |
| ![VoltGlass Plasma Orb](./docs/screenshots/showcase-voltglass.jpg) | ![Venom Symbiote Button](./docs/screenshots/showcase-venom.jpg) |
| **Spectral Wraith Volumetric** *(GLSL Volumetric + 3D Text)* | **Parallax Gallery Pro** *(Z-Depth Floating Nodes)* |
| ![Spectral Wraith Volumetric](./docs/screenshots/showcase-spectral-wraith.jpg) | ![Parallax Gallery Pro](./docs/screenshots/showcase-parallax-gallery.jpg) |

---

## Quick Install (Choose Your Agent)

### Universal 1-Line CLI (`npx skills`)
```bash
npx skills add franxudiaz/web3d-creative-studio-skill
```

### Automatic Installer Script (Antigravity, Claude Code, Cursor, Codex, Gemini CLI)
**Windows (PowerShell):**
```powershell
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git
.\web3d-creative-studio-skill\scripts\install.ps1 -Agent antigravity   # or claude | cursor | codex | gemini | all
```
**macOS / Linux:**
```bash
git clone https://github.com/franxudiaz/web3d-creative-studio-skill.git
./web3d-creative-studio-skill/scripts/install.sh --antigravity         # or --claude | --cursor | --codex | --gemini | --all
```

### Direct Manual Paths
| Agent | Target Path |
| :--- | :--- |
| **Antigravity** | `~/.gemini/config/skills/web3d-creative-studio` |
| **Claude Code** | `~/.claude/skills/web3d-creative-studio` |
| **Cursor / Workspace** | `.agents/skills/web3d-creative-studio` |
| **Codex / Gemini CLI** | `~/.codex/skills/web3d-creative-studio` / `~/.gemini/skills/web3d-creative-studio` |

---

## 4-Layer Token-Saving Architecture

Instead of loading 220+ KB of JavaScript shaders into the LLM context window, the skill enforces strict progressive disclosure:

```mermaid
flowchart LR
    L0["L0: SKILL.md\n(~8 KB Router)\nAlways loaded"] --> L1["L1: Discovery & Index\ncatalog-index.md (~7 KB)\n88 effects + exact line pointers"]
    L1 --> L2["L2: Architecture & Guard\nperformance-and-device-guard.md\nart-direction + mobile-vertical-ux"]
    L2 --> L3["L3: Surgical Extraction\nRead ONLY Lstart-Lend\nof the 1-3 chosen effects"]
```

| Layer | File(s) | Size | Purpose |
| :--- | :--- | :--- | :--- |
| **L0** | [`SKILL.md`](./SKILL.md) | ~8 KB | 4-turn workflow, quality gate & on-demand router |
| **L1** | [`references/catalog-index.md`](./references/catalog-index.md), [`references/client-discovery-and-assets.md`](./references/client-discovery-and-assets.md) | 6–7 KB | 88-effect lookup table (GPU cost, Mobile mode, exact line ranges) + client discovery |
| **L2** | [`references/performance-and-device-guard.md`](./references/performance-and-device-guard.md), [`references/stack-adapters.md`](./references/stack-adapters.md), [`references/art-direction-and-ui-craft.md`](./references/art-direction-and-ui-craft.md), [`references/mobile-vertical-ux.md`](./references/mobile-vertical-ux.md) | 3–7 KB | `detectDeviceProfile()`, `createLoopGuard()`, Next.js/React/Astro/Vue/Framer adapters, typography & mobile UX |
| **L3** | `showcase/effects/*.js` *(surgical ranges only)* | 2–8 KB / effect | Exact 1:1 WebGL/Three.js/CSS implementation of only the 1–3 chosen effects |

**Instant Zero-Dependency CLI Lookup & Cross-Chat Persistence (~150 tokens):**
```bash
node scripts/search-effects.mjs --sector "luxury architecture"
node scripts/search-effects.mjs --sector "luxury architecture" --tier 2 --project "Atelier Nova" --persist
node scripts/search-effects.mjs --preset cyber-terminal --effects voltglass-orb,venom-symbiote-btn --persist --page pricing
node scripts/search-effects.mjs --query "water liquid" --mobile
node scripts/search-effects.mjs --list-presets
```

> **Cross-chat memory (`--persist`):** Generates `design-system/STUDIO.md` (and optional `design-system/pages/<route>.md` overrides) with your locked palette, typography, surgical `file#Lstart-Lend` effect pointers, GPU/Mobile budget, and auto-detected stack rules (`Next.js`, `React`, `Astro`, `Vue`, `Framer`, `Vanilla`). Even if you lose a chat or switch agents, the next session reads `STUDIO.md` and continues seamlessly while preserving your `Session Decisions & Handoff Notes`.

---

## 88 Live Effects Overview

See the full table with exact line numbers, GPU ratings, mobile modes, and curated site combos in [`references/catalog-index.md`](./references/catalog-index.md).

| Category | Count | Highlights |
| :--- | :---: | :--- |
| **Cursors & Interactive Surfaces** | 14 | `Condensation Glass (Wipe & Drops)`, `Spirit Smoke FBO` (GPGPU 1:1), `Liquid Water Refraction` *(2 modes + Editorya Wave FBO)*, `Plasma Ribbon GPGPU`, `Tubes 3D Iridescent`, `Legendary Cursor`, `Curly Ribbon (3 KB)`, `Ember Bokeh`, `Gravitation 3D Rings` |
| **Backgrounds & Atmospheres** | 15 | `DepthFX 3D Parallax`, `Background Pattern Studio`, `Hyperspace Starfield 2D`, `Spectral Wraith Volumetric`, `Marble Noise 19-Octave`, `Storm Rain WebGL` + `Neon Ripples`, `Homiot Constellation Grid`, `Quantum Nodes`, `Omega Centauri 3D Cluster`, `Neon Hex Cyber Grid`, `Luxury Neuro Silk` |
| **Transitions, Reveals & Preloaders** | 8 | `3D Bevel Particle Logo (PNG)` *(upload any transparent PNG)*, `Polar fBm Ring Preloader` (seamless 8-octave smoke), `Ink-Smoke Dissolve` (scroll-scrubbable), `Liquid Ink-Blot Wordmark` (2D Navier-Stokes fluid), `Skateboard Hop Preloader`, `3D Rotating Text Ring`, `Fracture Ring`, `Dots Orbit` |
| **Scroll Worlds & Galleries** | 20 | `Infinite 3D Exhibition Hall` *(Three.js museum)*, `Nav in Motion (Curved Sheet WebGL)`, `CMS Folder Gallery (3D Folders)`, `CMS Website Mockups (4 Devices)`, `Coverflow 3D Gallery`, `Parallax Gallery Pro`, `Before / After Slider`, `CMS Spin Gallery`, `Arc Project Showcase`, `Exhibit Gallery`, `Alloy Accordion`, `Accordion Gallery Pro`, `Testimonial Reveal Slider`, `Featured Works Gallery`, `Hyper Z-Depth Scroll Tunnel` |
| **Typography & Widgets** | 16 | `Text Motion Pack (10 Presets)`, `Text Reveal Scroll`, `Metaball Gooey Text (SVG)`, `Particle Dispersion Text`, `Interactive Particle Text Pro`, `Animated ASCII Art`, `Titanium Glow Text (SVG Filter)`, `Hand-Drawing SVG Signature`, `Elastic Strings Interactive`, `Matrix Decrypting Text`, `Cinematic 3D Intro Text`, `3D Spherical Tagcloud` |
| **Buttons & Micro-UI** | 15 | `Venom Symbiote Button (WebGL2)`, `Liquid Metal Orbit (Obsidian + Pearl)`, `Optical Liquid Glass Buttons`, `Motion Submit Mailbox`, `Framer 1:1 Button Pack (14 modules)` |

---

## PC vs Mobile & GPU/RAM Guard

Every website built with this skill ships with production safeguards from [`references/performance-and-device-guard.md`](./references/performance-and-device-guard.md):

| Safeguard | Desktop | Mobile / Touch |
| :--- | :--- | :--- |
| **Hover Cursors** (`Spirit Smoke`, `Tubes`, `Ember`, etc.) | Enabled (`allowCustomCursor: true`) | **Auto-OFF** on `(pointer: coarse)` (0 listeners, 0 GPU) |
| **Max Active Heavy WebGL / FBOs** | 1–2 per viewport | **Max 1** (auto-fallback to CSS gradient on low-memory devices) |
| **Pixel Ratio (`dpr`)** | `<= 2.0` (High) / `<= 1.5` (Balanced) | `<= 1.35` (shaders) / `<= 1.5` (UI) |
| **FBO & Particle Density** | 100% | **45–50%** (`fboScale: 0.5`, `particleScale: 0.45`) |
| **Off-Screen & Hidden Tab** | **0% idle GPU** (`IntersectionObserver` + `visibilitychange`) | **0% idle GPU** |
| **Memory Hygiene** | Strict `.dispose()` on FBOs, geometries, materials & textures | Strict `.dispose()` + zero per-frame allocations |
| **Accessibility** | `prefers-reduced-motion: reduce` + ≥ 4.5:1 contrast | `100dvh`, `safe-area-inset`, `touch-action: pan-y` |

---

## Example Prompts (Idea → Production Site in 4 Turns)

Just talk naturally to your agent — no shader jargon needed:

```text
"Use web3d-creative-studio to build a landing page for my architecture studio.
Ask me the discovery questions first, then open the local showcase so I can pick the hero effect."
```

```text
"Open the web3d-creative-studio showcase filtered by cursors so I can test them live."
```

```text
"Add Editorya Liquid Ripple (Wave FBO) to our Hero section with full PC/Mobile GPU guard
and zero idle GPU when scrolled out of view."
```

```text
"I love the floating spheres effect in the middle of https://example.com —
recreate it with 0% idle GPU and save it to web3d-creative-studio."
```

```text
"Save this effect to web3d-creative-studio"  /  "Note what we learned today in the skill"
```

---

## Contributing & License

- Want to add a new shader, CSS 3D gallery, or mobile optimization? Check [`CONTRIBUTING.md`](./CONTRIBUTING.md).
- Released under the [Apache License 2.0](./LICENSE) (see [NOTICE](./NOTICE) for required attribution). Built & maintained by **[Franxu Diaz](https://franxudiaz.es/)**.
- If this skill saves you hours of WebGL debugging or helps you ship a standout site, **consider giving it a Star!**
