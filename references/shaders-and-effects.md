# Shaders, GPU Effects & Audio Recipes

## 1. GPU Ping-Pong FBO Particle Cursor (*The Spirit* 1:1 Port)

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
