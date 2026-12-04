# Art Direction Benchmarks & Reference Collections

Curated directory of award-winning showcase websites, top creative-coding authors, and inspiration hubs—organized by what to study and when to reference them.

---

## 1. Benchmark Showcase Websites (`WebS personales`)

Study these as **art direction, pacing, and UX benchmarks** when designing flagship sites:

| Site | URL | Signature Craft & Stack | Key Senior Takeaway |
|---|---|---|---|
| **Lando Norris (OFF+BRAND)** | `landonorris.com` | Interactive 3D helmet showcase, speed-inspired GSAP scroll choreography, organic blob masks, Rive vector motion, `#D2FF00` lime accent on dark, WebGL + Three.js | Every 3D & motion beat serves brand energy (racing speed); bold neon accent against dark neutral base creates instant visual identity. |
| **Utsubo Studio** | `utsubo.com` | Bleeding-edge **WebGPU + Three.js (`WebGPURenderer`)**, TSL (Three.js Shading Language) node materials, compute-shader boids/particles, Gaussian splats, Draco/OffscreenCanvas optimization | Cinematic game-like pacing paired with strict Core Web Vitals budgeting—always build WebGL2 fallbacks alongside WebGPU. |
| **Opera North — Turn of the Screw (Lusion)** | `operanorth.co.uk/turn-of-the-screw-immersive-trailer/#dusk` | Point-cloud WebGL 3D landscape (Houdini FX + custom WebGL by Edan Kwan / Lusion), 4 time-of-day chapters (*Dawn, Day, Dusk, Night*), **binaural spatial audio** reactive to mouse look | Sound + 3D space multiplies emotional immersion; chapter-based lighting palettes keep long experiences fresh. |
| **Organimo** | `organimo.com` | Surreal 3D scroll-driven product storytelling, moody wellness palette (`#2d2f36` charcoal + `#e7e6f0` soft accents), seamless e-commerce conversion overlays (Awwwards SOTD) | Proves heavy WebGL storytelling can still convert in e-commerce when CTAs, modals, and product info stay frictionless. |
| **George El Dahr** | `georgedo.com` | Space & dreamlike narrative—single point of light gliding through a nebula across scroll chapters, cohesive art direction + copywriting + WebGL motion (Awwwards Nominee) | Strong single visual metaphor (a guiding light) ties disparate portfolio sections into one memorable story. |
| **Yogi Suria** | `ysuriadesign.co` | Clean design-engineer craft for AI/Web3 founders: crisp UI/UX hierarchy, Spline/Blender 3D accents, Framer/React motion, high-converting product storytelling | Balance expressive 3D with razor-sharp typography, scannable case studies, and immediate clarity of value proposition. |

---

## 2. Creative Coding Authors to Study (`Codepens Colecciones`)

When prototyping a specific class of effect, consult these creators' CodePen archives:

- **Ksenia Kondrashova (`codepen.io/ksenia-k`)**
  - *Specialty*: Lightweight, ultra-polished WebGL shaders (Neuro Noise, interactive noisy rings, fluid text), 3KB Canvas 2D spring cursors, and tiny SVG+GSAP animations (hand-drawing, neon lights).
  - *Best for*: Clean, minimal-dependency math that drops smoothly into production sites without bloating bundles.
- **Kevin Levron (`codepen.io/soju22`)**
  - *Specialty*: Interactive Three.js & WebGPU toys (`threejs-toys`, `threejs-components`), GPGPU particle cursors, neon/tubes trails, 3D image wheel transitions, TroisJS (Vue+Three).
  - *Best for*: High-impact interactive hero backgrounds and cursor toys with built-in idle "sleep" orbit animations.
- **Filip Zrnzevic (`codepen.io/filipz`)**
  - *Specialty*: Atmospheric Three.js shaders, audio-reactive FFT visualizers, volumetric glowing characters/FX (Spectral Wraith), and moody lighting setups.
  - *Best for*: Music/audio experiences, glowing organic/ethereal 3D hero focal points, and post-processing bloom recipes.
- **Aleksa Rakocevic (`codepen.io/aleksa-rakocevic`)**
  - *Specialty*: Awwwards-style immersive scroll mechanics (`Hyper Scroll`, `Void Velocity`, `Stars scroll effect`, `Beyond Reality`).
  - *Best for*: High-momentum Z-depth scroll worlds, kinetic typography, and velocity-driven camera transitions.

---

## 3. WebGL & Creative Dev Hubs (`Colecciones webgl threejs etc`)

- **Awwwards WebGL (`awwwards.com/websites/webgl/`)**: Benchmark current-year trends in color palettes, typography pairings, scroll pacing, and micro-interactions across SOTD/Developer Award winners.
- **Codrops Demos Hub (`tympanus.net/codrops/demos/`)**: Best source for deep-dive tutorials + open-source MIT repos on WebGL image transitions, OGL/Three.js shaders, kinetic typography, and scroll galleries.
- **FreeFrontend Three.js (`freefrontend.com/three-js/`)**: 160+ categorized Three.js CodePen examples—great for quick visual pattern discovery (particles, backgrounds, terrains, loaders).
- **Three.js Official (`threejs.org`)**: Authoritative docs, official `examples/` (WebGL2 + `WebGPURenderer` + TSL nodes, post-processing, `SkeletonUtils`, GPGPU `GPUComputationRenderer`).
