# Shaders, GPU Effects & Audio Recipes

## Catálogo Rápido de Efectos (Nombres Característicos)

- **Cursor & Partículas GPU:** `Spirit Smoke FBO` (#1) · `Plasma Ribbon Cursor (KKQaGrE)` (#11) · `Lightning Bolt Cursor` (#14) · `Chiaroscuro 3D Logo` (#9)
- **Transiciones & Revelado:** `Ink-Smoke Dissolve` (#2) · `Liquid Ink-Blot Wordmark` (#8)
- **Tipografía & UI Interactiva:** `Neon Letter Ignition` (#6) · `Spotlight Text Reveal` (#12) · `Tracking Eyes Widget` (#13)
- **Fondos & Preloaders:** `Neuro Noise Space` (#3) · `Luxury Neuro Silk` (#10) · `Polar fBm Ring Preloader` (#4) · `Storm Rain WebGL` (#15) · `Halcyon Flow Gradient` (#16)
- **Post-Proceso, Movimiento & Audio:** `Liquid Water Refraction` (#5) · `Hyperspace Warp Tunnel` (#5) · `Reactive Space Audio` (#7)

---

## 1. `Spirit Smoke FBO` — GPU Ping-Pong FBO Particle Cursor (*The Spirit* 1:1 Port)

- **Architecture**: Two `WebGLRenderTarget`s (`spiritRtA` / `spiritRtB`) swapped each frame with an orthographic simulation pass (`THREE.NoBlending`, `depthTest: false`, `depthWrite: false`).
- **Precision**: Prefer `THREE.FloatType` when `EXT_color_buffer_float` (WebGL2) or `OES_texture_float` (WebGL1) is available; fallback to `THREE.HalfFloatType`.
- **Particle Counts**: `128 × 64 = 8,192` (`8k`) on desktop, `64 × 64 = 4,096` (`4k`) on mobile.
- **Critical Physics Secret**:
  - Use **3-octave analytical 4D Simplex derivatives** (`simplexNoiseDerivatives4` + `curl4`) **WITHOUT `normalize()`**. Normalizing curl noise makes all particles move at uniform speed and destroys the billowing smoke/whipping tendril look.
  - Run the simulation in Edan Kwan's **native coordinate space** (`r = (0.5 + rand * 0.5) * 50`, `speed = 1`, `dieSpeed = 0.015`, `radius = 0.42`, `curlSize = 0.02`, `attraction = 1.0`, `sin(time * 15.0) * 0.2` breathing) and multiply positions by `WORLD_SCALE` (`~0.0046`) only in the render vertex shader.
  - Never starve curl on young particles or raise attraction too high — that turns the cloud into a round ball.
- **Rendering**:
  - Render crisp **rotated equilateral triangles** in the fragment shader via `sdEquilateralTriangle(p, 0.36)` (matches `new particle: true`).
  - Use `depthTest: false` + high `renderOrder` (e.g. `25`) so the Spirit passes cleanly in front of 3D characters, paired with a tiny pinpoint white cursor dot for precise button clicking.
  - Attach a localized `THREE.PointLight` (`distance: 4.6`, `decay: 2.0`) projected slightly in front of the 3D subject so the Spirit illuminates clothing/faces dynamically with the active theme color.

## 2. Domain-Warped Smoke-Ink Scene Transition (`SmokeTransitionCanvas`)

- **Shader**: Double domain-warped 5-octave 2D fBm (`q = fbm(p)`, `r = fbm(p + 3.1*q)`, `fbm(p + 2.6*r)`) with radial `edgeDist` bias so tendrils invade from screen edges and open from the center outward.
- **Color Palette (Dark Sites)**: Pure ink-black core (`vec3(0.0)`) + subtle dark accent volume (`midSmoke`) + brand-colored curling edge wisps (`edgeWisp`, e.g. emerald `vec3(0.063, 0.54, 0.37)`) so swirls remain vivid over dark backgrounds.
- **CRITICAL Anti-Bug Rules**:
  1. **Use monotonic `amount` (`0 → 1` at scene cut → `0` on exit)** — NEVER `0 → 0.5 → 1` wrapping back to `0`, or damped interpolation will reverse backwards through `0.5` and spawn phantom smoke in the middle of the next scene!
  2. **Asymmetric damping**: Follow `amount` **fast** when entering (`exp(-10 * dt)`) so 100% opacity is guaranteed at the exact 3D scene cut; glide **slowly** when exiting (`maxOutStep = dt * 0.55`) so the user enjoys watching the smoke peel away.
  3. **NEVER put `style={{ opacity: 0 }}` in React JSX** while mutating `container.style.opacity` in `requestAnimationFrame` — React re-renders on scroll will overwrite it back to `0`! Let WebGL `renderer.clear()` with `alpha: true` handle visibility.
  4. **Layering**: Place smoke canvas at `z-[35]` (above HUD/text overlay `z-30`, below modals/preloader `z-50`) so smoke cleanly veils both 3D and UI text.

## 3. Shared Neuro Noise GLSL Space Backdrop

- Full-screen or background plane `ShaderMaterial` using iterative rotational trigonometric domain distortion (`sin/cos` rotated by `mat2`) reactive to `uPointer` and `uColor`.
- Keep speed slow (`uTime * 0.16`) and brightness dimmed (`boost ~ 0.45`) so it enriches depth without competing with 3D foreground models or text readability.
- Reuse a single `ShaderMaterial` instance across multiple scenes for zero extra shader compilation overhead.

## 4. Preloader: Polar fBm Energy Ring (`PolarRingCanvas`)

- Render a real-time circular energy ring in GLSL whose arc/fill is driven directly by actual asset loading progress (`0% → 100%`), paired with a slow Neuro Noise backdrop.
- Trigger a 5-spark radial burst on enter click before smoothly fading out the preloader.

## 5. Water Refraction Post-Processing & Hyperspace Warp

- **Water Trail**: Screen-space `WebGLRenderTarget` post-pass with tapered cone trail (`TRAIL_COUNT = 10`), liquid dome refraction, and subtle RGB chromatic dispersion. Disable it on scenes with fine GPU particle cursors so particles stay razor sharp.
- **Hyperspace Warp (PC + Mobile)**:
  - On desktop, boost `warpWheelBoost` on `wheel` (`deltaY > 0`) at the final scene.
  - On mobile, wire `onTouchMove` (`dy = lastTouchY - t.clientY > 1.5`) to the **exact same `warpWheelBoost`** so mobile users get the full warp tunnel, FOV zoom, G-force lean, and audio surge at the bottom of the page.

## 6. Neon Letter-by-Letter Ignition (`NeonNameTitle`)

- Split title into individual `<span>` characters and animate ignition with GSAP (~3.4s staggered glow ramp) followed by randomized, independent single-letter and overlapping neon flickers.

## 7. Procedural Reactive Web Audio (`spaceAudio.ts`)

- Decode MP3 into an `AudioBuffer`, automatically trim leading/trailing silence samples, and loop seamlessly with crossfaded `BufferSource` nodes.
- **Click/Tap Whammy-Bar Pitch-Bend**: Detune `-115 cents` + wah `BiquadFilterNode` sweep ONLY on pointer click/tap. Always use `linearRampToValueAtTime` / `setTargetAtTime` on `detune` — NEVER `exponentialRampToValueAtTime` (throws errors on `0` or negative values!).
- **Scene Muffling**: Modulate low-pass filter cutoff dynamically using `airlockDarkness` / `isModalOpen` so sound feels muffled in space/smoke transitions and crisp inside interiors.

## 8. Navier-Stokes Liquid Ink-Blot Wordmark Reveal (`FluidRevealCanvas` — Proven in HomiotV3 & San Gracia)

- **Pipeline**: 5-pass WebGL Navier-Stokes solver (`Splat → Advection → Divergence → Pressure Jacobi → Gradient Subtract → Composite`) over two full-bleed textures: `uBaseTexture` (monumental offscreen-canvas brand wordmark) and `uRevealTexture` (rich brand artwork underneath).
- **Razor-Sharp `noth.in` Ink-Blot Edge**: Instead of muddy alpha fade, threshold the fluid dye with `float mask = smoothstep(0.50, 0.515, dye * 4.5); gl_FragColor = mix(baseColor, revealColor, mask);` for crisp liquid cutouts.
- **Exact Wordmark-to-Art Alignment**: Match horizontal span proportionally (`scaleX = (width * 0.918) / Math.max(rawTotalW, 1)`) so the canvas-drawn letters line up pixel-for-pixel with custom artwork underneath. Mark the canvas container `data-lenis-prevent-touch` on mobile so dragging reveals liquid without hijacking scroll.

## 9. 3D Chiaroscuro Particle Logo from a Flat PNG (`ParticleLogoCanvas` — Proven in San Gracia)

- **Baked 3D Bevel Heightmap (`computeBevelShading`)**: Compute a distance-from-edge bevel heightmap and directional studio lighting per pixel from any transparent PNG logo silhouette. Lit stroke ridges receive permanent **large bright particles** (`mix(0.28, 1.38, pow(shade, 1.2))`), while shaded undersides get **tiny fine particles**—creating crisp 3D depth with zero blurry halo (`smoothstep(0.0, 0.09, 0.5 - distance(vUv, vec2(0.5)))`).
- **Dual Interaction**: Combine a persistent `uTouch` trail canvas with direct radial cursor repulsion (`easeExpoOut` + Z pop-out) and subtle `snoise` idle breathing masked down (`calmMask = 1.0 - min(1.0, t * 2.0)`) when the user touches the logo.

## 10. Warm Luxury Neuro Silk & Golden Polar Preloader (Proven in San Gracia)

- Adapts Neuro Noise and Polar fBm for luxury wellness/editorial brands (not just dark sci-fi): use warm obsidian base (`vec3(0.051, 0.043, 0.039)`), 14-octave rotational `neuroShape` at slow tempo (`uTime * 0.12`), warm radial vignette, and a `gold / pearl / rose` palette (`vec3(0.84, 0.70, 0.49)`, `vec3(0.98, 0.94, 0.88)`, `vec3(0.79, 0.61, 0.56)`).

## 11. `threejs-toys` `Particles Cursor` (`KKQaGrE`) 1:1 GPU Port (`GPUComputationRenderer` + `psrdnoise3`)

- **Engine**: Port directly inside your existing `WebGLRenderer` using `three/examples/jsm/misc/GPUComputationRenderer.js` (`512 × 512 = 262,144` particles on PC, `192 × 192 = 36,864` on mobile) with Stefan Gustavson's exact `psrdnoise3` analytic gradient velocity shader (`vel.xyz += grad * uNoiseIntensity * pos.w`).
- **CRITICAL Camera/Scale Secret (NEVER mount inside a close-up 3D camera!)**:
  - `threejs-toys` uses a dedicated **`PerspectiveCamera(50, aspect, 0.1, 1000)` at `camera.position.z = 50`** (`wHeight = 46.6307`, `pos.z = 0.0`). Putting `particlesCursor` inside a closer scene camera (e.g. `z = 2.45` or `z = 5`) zooms the simulation 10× too close and lets `vel.z` explode particles across the entire screen!
  - **Cleanest integration**: Put the `Points` mesh in its own `pcScene` + `pcCamera` (`fov = 50, z = 50`) and render it right after your main scene/post-processing pass (`renderer.autoClear = false; renderer.clearDepth(); renderer.render(pcScene, pcCamera);`).
- **Exact `KKQaGrE` Parameters**: `coordScale: 0.5`, `noiseIntensity: 0.001`, `pointDecay: 0.0025`, `pointSize: 5.0` (exact `gl_PointSize = max(0.0, vPos.w) * (vVel.w + 0.5) * uPointSize;` WITHOUT multiplying by `pixelRatio`), `uTime = elapsed * 0.1`, and `uMouse.lerp(pcMouseTarget, 0.05)` for the signature comet whip.
- **White-Hot Core with Dynamic Theme Colors**: Use `AdditiveBlending` + hard circle discard (`if (dist > 0.5) discard;`) + a high-contrast RGB triad rotated around the active theme color (`uColorHead = activeColor`, `uColorA = hue + 0.33`, `uColorB = hue + 0.66`) so dense overlapping particles burn blazing white-hot down the spine while fanning into colorful nebula dust.

## 12. `Spotlight Text Reveal` — Unclipped Radial Glow Typography (Framer `CursorReveal` 1:1)

- **Signature Look**: Dimmed editorial headline or subtitle that lights up with a smooth lerped spotlight halo (`--x`, `--y`, `--r`) as the cursor glides over it, with zero WebGL overhead (pure CSS Mask + `requestAnimationFrame`).
- **Two-Layer + Unmasked Glow Architecture**:
  - **Base Layer**: Text rendered in `dim` color (e.g. `#3d4c63`).
  - **Unmasked Glow Wrapper** (`position: absolute; inset: 0; pointer-events: none;`): Holds `filter: drop-shadow(0 0 10px bright) drop-shadow(0 0 24px bright)` (scaled by `glowStrength`).
    - **CRITICAL Trick**: Put the glow `drop-shadow` on the **unmasked parent wrapper**, NEVER `text-shadow` on the masked text itself — otherwise the glow gets hard-clipped to the font's bounding box!
  - **Masked Bright Layer**: Identical text in `bright` color (`#eef3fb`, `#34d399`, `#f5d487`, etc.) with `mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, #000 22%, transparent 68%)`.
- **Motion Physics**: Snap `--x`/`--y` on `pointerenter` and open `--r` to `radius` (`~90–120px`), smoothly lerp `current += (target - current) * follow` (`follow = 0.20`) on `pointermove`, and collapse `--r` to `0px` on `pointerleave`.

## 13. `Tracking Eyes Widget` — Interactive Cursor-Following Eyes (Framer `eyes-ZYGv` 1:1)

- **Signature Look**: Playful pair of pill-shaped oval eyes (`24×36 px` each, `56×36 px` pair, scalable via `--eye-scale`) with oval pupils (`16×22 px`) and a crisp `3×3 px` specular catchlight glint — ideal inline inside hero headlines (`L 👀 KING GOOD`), navbars, or brand mascots.
- **Tracking Math**: Each eye computes its own independent center (`cx, cy` via `getBoundingClientRect()`), vector `(dx, dy)` to the pointer, `angle = Math.atan2(dy, dx)`, and clamps movement elliptically inside the sclera (`maxX = width * 0.17`, `maxY = height * 0.20`, scaled by `min(1, hypot(dx, dy) / (width * 1.4))`) with smooth `lerp` (`0.25`) in `requestAnimationFrame`.
- **Polish**: Add an optional organic blink every `3.2–5.8 s` (`scaleY(0.08)` for `120 ms`) and CSS variable theming (`--sclera`, `--pupil`, `--glint`) to match Classic White, Cyber Neon, or Warm Editorial palettes.

## 14. `Lightning Bolt Cursor` — Electric Arrow & Branching Bolt Trail (Canvas 2D 60fps)

- **Signature Look**: Custom cursor arrow polygon (`[(0,0),(0,18),(5,14),(9,23),(12,21),(8,12),(15,12),(0,0)]`) drawn from live crackling lightning segments, trailing a chain of branching electric bolts (`trailLength = 12`) with white-hot cores and neon glow (`#3e1ee3` electric violet, `#10b981` emerald, `#22d3ee` tesla cyan).
- **Performance Rule**: Render everything on a single DPR-scaled full-screen `<canvas>` instead of mounting dozens of React `<svg>` nodes per frame (zero DOM churn, silky 60fps).
- **Bolt Algorithm**: For each segment `(p1 -> p2)`, subdivide into `steps = max(3, ceil(dist / 5))` with perpendicular jitter `min(dist * 0.3, 10)`, spawn secondary 2-segment forked branches with `20%` probability when `dist > 15`, and stroke twice (`ctx.shadowColor = color`, outer colored glow stroke `thickness * 1.9` + inner pure `#ffffff` core `thickness`).

## 15. `Storm Rain WebGL` — Depth-Layered Raindrops, Splashes, Cursor Light & Lightning (Framer `RainEffect` 1:1)

- **Architecture**: Single pure WebGL 1.0 draw call (`gl.POINTS`) combining two particle types (`a_type = 0` raindrops, `a_type = 1` bottom-edge splashes) with per-particle depth `a_depth ∈ [0, 1]` and mouse parallax (`parallaxStrength = (1.5 - a_depth) * 0.15`).
- **Drop & Splash Shading**:
  - Raindrops rotate `gl_PointCoord` along `atan(v_velocity.y, v_velocity.x) - PI/2`, shape a tapered teardrop (`taper = smoothstep(0.4, -0.4, rotated.y)`) with fading tail + `exp(-glowDist * 6.0)` specular core.
  - When a raindrop hits `y < -1`, spawn `3..6` splash droplets into the splash pool with upward radial velocity + downward gravity (`vy -= 0.0015`, `life -= 0.03`).
- **Atmosphere**: Inverse-square cursor spotlight (`1 / (1 + d² / r²)`) illuminating nearby drops/splashes, plus a double-flicker storm lightning state machine (`0–100ms: 1.0`, `100–150ms: 0.0`, `150–200ms: 0.6`, `200–250ms: 0.0`) tinting both clearColor and droplets. Pause automatically off-screen via `IntersectionObserver`.

## 16. `Halcyon Flow Gradient` — WebGL Domain-Warped Liquid Silk Gradient (Framer `Halcyon` 1:1)

- **Signature Look**: Ultra-smooth liquid aurora / mesh gradient with subtle volumetric highlights (`col *= 0.74 + 0.40 * r.x`) and animated film grain (`(hash(gl_FragCoord.xy + fract(u_time)) - 0.5) * u_grain`), rendered on a single full-screen WebGL triangle (`[-1,-1, 3,-1, -1,3]`).
- **Shader**: Double domain-warped 5-octave 2D fBm (`q`, `r`, `f = fbm(p + u_warp * r)`) mapped smoothly across 2–5 palette stops via `smoothstep` + contrast polish `(col - 0.5) * 1.08 + 0.5`.
- **12 Curated Presets**: `Midnight Aurora`, `Acid Lime`, `Neon Magenta`, `Plasma Violet`, `Soft Bloom`, `Morning Haze`, `Mint Cloud`, `Sunset Drive`, `Vaporwave`, `Solar Flare`, `Ember`, `Arctic`. Always provide a CSS `linear-gradient` fallback and pause off-screen via `IntersectionObserver` (`rootMargin: "200px"`).
