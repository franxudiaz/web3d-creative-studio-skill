# Backgrounds, Galleries, Scroll Storytelling & Atmospheric Shaders

Production recipes covering generative shader backdrops, CSS-only & WebGL galleries, Awwwards-grade scroll choreography, audio-reactive shaders, and volumetric atmosphere.

---

## Part A: Generative Backgrounds (`Fondos efectos`)

### 1. Marble Noise 19-Octave Texture-Interpolated Shader
*Ref: `domenicobrz.github.io/webgl/projects/Marble%20noise%20experiment/`*

Creates rich veined marble / liquid agate surfaces at 60 FPS by summing 18–19 octaves sampled from a single pre-generated `256×256` random noise texture (`randNoise`):
- For each octave `i = 1..18`:
  - `amplitude = basicAmplitude / float(i) * ampMult`
  - `scale = 64.0 / (float(i) * scaleMult + scaleAdd)`
  - Bilinearly sample 4 neighboring texels (`t00, t10, t01, t11`) with Hermite smoothing `cx = cx * cx * (3.0 * timeCrack - 2.0 * cx)` (tweaking `timeCrack` away from `1.0` creates crisp marble fault cracks!).
- Warp final UV lookup with sine waves (`sin(muv * finalSinMult + accumulatedNoise)`) and contrast-shape via `pow(val, powMult)` for razor-sharp mineral veins.

### 2. Starfall, Snowfall, Neon Hex & Quantum Core
*Refs: `shubniggurath/pen/QVrJjM` (Starfall), `loktar00/pen/njPvwM` (Its snowing!), `thebabydino/pen/zGmdep` (neon hex), `Justin-Ross-Rythorian/pen/MYegaEO` (QUANTUM CORE), `ksenia-k/pen/vYwgrWv` (Neuro Noise — see `shaders-and-effects.md`)*

- **Starfall / Snowfall (Canvas 2D)**: Depth-layered parallax particles (`z ∈ [0.2, 1.0]`); multiply speed, radius, and alpha by `z`. For Starfall, draw short velocity-aligned glowing streaks (`lineTo(x - vx * trail, y - vy * trail)`); for Snowfall, add gentle sinusoidal wind drift `x += sin(t + seed) * 0.5`.
- **Neon Hex (Pure CSS / SVG)**: Tile interlocking hexagons via CSS variables & `clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)`, animating `filter: hue-rotate()` or staggered glow borders for a cyber-grid backdrop with near-zero CPU cost.
- **Quantum Core / Optical Engine**: Combine concentric rotating HUD rings, chromatic-aberration glow layers, and radial energy beams reacting to cursor parallax for sci-fi / AI product hero backdrops.
- **Minimal Interactive WebGL Backdrop (`noth.in`)**: Keep interactive backgrounds restrained—transparent `WebGLRenderer({ alpha: true })` fixed at `z-index: -1; pointer-events: none;`, subtle cursor parallax, high text contrast, and low visual noise so typography remains the hero.

---

## Part B: Galleries & Carousels (`Galeria efectos`)

### 3. Modern CSS Scroll-Driven Circular Gallery (`animation-timeline`)
*Ref: Chris Bolson (`codepen.io/cbolson/pen/MYebgqj`)*

Zero-JavaScript scroll-linked rotation using native CSS Scroll-Driven Animations (progressive enhancement with `@supports (animation-timeline: scroll())`):

```css
@supports (animation-timeline: scroll()) {
  .circular-wheel {
    animation: rotate-wheel linear both;
    animation-timeline: scroll(root block);
  }
  @keyframes rotate-wheel {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
}
```
Place cards around the perimeter with `rotate(calc(var(--i) * 360deg / var(--n))) translateY(calc(-1 * var(--r)))` and counter-rotate images if needed. Provide a GSAP `ScrollTrigger` fallback for non-Chromium browsers.

### 4. High-Craft Pure CSS Galleries (Zero JS)
*Refs: `bbx/pen/Jxoqdg` (Accordion zoom), `thebabydino/pen/XJrYqGb` (Infinite scroll), `pvbBRry` (Gallery Blur Effect), `wBozNmE` (Image animation), `NiklasKnaack/pen/VYPbjrG` (Cube Grid), `ivorjetski/pen/gOPOvdB` (3D First-Person Art Gallery)*

- **Accordion Zoom Gallery**: Flex row where every card has `flex: 1; transition: flex 0.55s cubic-bezier(0.22, 1, 0.36, 1);` and `.card:hover { flex: 4; }` with `object-fit: cover` image zoom (`scale(1.06)`).
- **Gallery Blur Focus (`thebabydino`)**: Use `:has()` to dim/blur sibling items when one card is hovered:
  ```css
  .gallery:has(.item:hover) .item:not(:hover) {
    filter: blur(4px) brightness(0.65) saturate(0.7);
    transform: scale(0.96);
  }
  ```
- **CSS Infinite Marquee Gallery**: Duplicate track items (`aria-hidden="true"` on clone) and animate `translateX(0) → translateX(-50%)` seamlessly; pause on `:hover` and respect `prefers-reduced-motion: reduce`.
- **CSS 3D Cube Grid / First-Person 3D Room**: Use `perspective` + `transform-style: preserve-3d` with 6-face cubes or CSS `:checked` radio states to transition camera `translate3d` / `rotateY` between gallery walls without JS.

### 5. WebGL Responsive Shader Carousel
*Ref: Matthias Hurrle / `atzedent` (`codepen.io/atzedent/pen/wvOrYMj`)*

- Render slides as textured quads (or a single full-bleed plane with `uTexCurrent`, `uTexNext`, `uProgress`, `uVelocity`).
- **Velocity Skew / Liquid Bend**: Pass damped drag/scroll velocity `uVelo` into the vertex shader to curve the quad along a sine arch (`pos.z += sin(uv.x * PI) * uVelo * 0.25`) and apply RGB channel shift (`texture2D(tex, uv + vec2(uVelo * 0.015, 0.0)).r`) in the fragment shader.
- Always compute proper `object-fit: cover` UV aspect correction (`uImageAspect / uPlaneAspect`) so images never stretch on resize.

---

## Part C: Scroll-Driven Experiences (`Scroll efectos`)

### 6. 3D Image Transition on Mouse Wheel
*Ref: Kevin Levron (`codepen.io/soju22/pen/zYqNEKp`)*

- Subdivide a Three.js `PlaneGeometry(w, h, 40, 40)` or use instanced tiles.
- On wheel/swipe delta, drive `uProgress` (`0 → 1`) with GSAP to displace vertices outward along a curl/spiral/wave curve (`mix(posA, posB, ease)`) while crossfading `uTexture1` → `uTexture2`.

### 7. High-Velocity Z-Depth Scroll Worlds (`aleksa-rakocevic` & `yudizsolutions`)
*Refs: `aleksa-rakocevic/pen/pvbboZx` (Hyper Scroll), `bNeeGMa` (Void Velocity), `QwEEWam` (Stars scroll effect), `019f75f0-...` (Beyond Reality), `yudizsolutions/pen/RNbXKNe` (Image Gallery Animation)*

- **Z-Axis Tunnel / Hyper Scroll**: Position cards or typography planes at staggered `z` depths (`z = -i * spacing`). Drive camera `z` (or CSS `perspective` + `translateZ`) from Lenis scroll progress; modulate `camera.fov` (`baseFov + abs(scrollVelocity) * 0.35`) and subtle motion-blur/chromatic aberration proportional to velocity.
- **Void Velocity / Stars Scroll**: Stretch starfield/particle streaks along the Z-axis (`scaleZ = 1.0 + scrollSpeed * 12.0`) as the user scrolls fast, snapping back to crisp points when idle.
- **Beyond Reality (Awwwards-style Scrollytelling)**: Combine Lenis smooth scroll + pinned GSAP `ScrollTrigger` chapters + synchronized Three.js camera spline (`CatmullRomCurve3.getPointAt(progress)`) + masked headline reveals (`clip-path: inset(0 0 100% 0) → inset(0)`).

---

## Part D: Audio-Reactive & Volumetric Shaders (`Musica` & `Halloween`)

### 8. Music-Reactive Three.js Shader V3
*Ref: Filip Zrnzevic (`codepen.io/filipz/pen/dPygJGM`)*

Connect Web Audio `AnalyserNode` (`fftSize = 256` or `512`, `smoothingTimeConstant = 0.82`) to Three.js shader uniforms:

```js
// Split FFT bins into 3 perceptual bands each frame
const data = new Uint8Array(analyser.frequencyBinCount);
analyser.getByteFrequencyData(data);
const avg = (start, end) => {
  let sum = 0;
  for (let i = start; i < end; i++) sum += data[i];
  return sum / ((end - start) * 255);
};
uniforms.uBass.value = THREE.MathUtils.lerp(uniforms.uBass.value, avg(0, 8), 0.25);
uniforms.uMid.value  = THREE.MathUtils.lerp(uniforms.uMid.value,  avg(8, 36), 0.2);
uniforms.uHigh.value = THREE.MathUtils.lerp(uniforms.uHigh.value, avg(36, 96), 0.2);
```
- **Visual Mapping**: Drive radial vertex displacement & pulse scale with `uBass`, surface domain-warping speed with `uMid`, and Fresnel edge shimmer / bloom intensity with `uHigh`.
- Always require a user gesture (`click` / `pointerdown`) to resume `AudioContext` and offer a subtle mute/audio toggle.

### 9. Volumetric Spectral / Ghost Atmospheric Shader
*Ref: Filip Zrnzevic (`codepen.io/editor/filipz/pen/01a11819-b2c2-77e9-b313-9e65a0108d36` — Spectral Wraith)*

- **Technique**: High-subdivision mesh (or raymarched SDF) with animated 3D Simplex vertex wave displacement (stronger toward the lower hem `smoothstep(0.5, -0.8, position.y)` for flowing cloth/ectoplasm).
- **Fragment**: `pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.6)` Fresnel rim glow + scrolling vertical fBm alpha dissolve + `AdditiveBlending` / `depthWrite: false` + `UnrealBloomPass` + floating ember particles.
- Useful far beyond Halloween: energy spirits, holographic AI avatars, ethereal product reveals, and sci-fi forcefields.
