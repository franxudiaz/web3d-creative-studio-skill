# Preloaders, Energy Rings & Kinetic Typography

Recipes for signature circular preloaders (CSS-only and WebGL GLSL) and high-impact kinetic text effects (SVG+GSAP, CSS 3D, and interactive Canvas).

---

## Part A: Ring & Circular Preloader Patterns (`Anillo efectos`)

### 1. Pure CSS Neon & Conic-Gradient Rings
*Refs: `mortezasharifinia/pen/LYrMoQe` (Glowing ring), `cosmo9x/pen/RwGRxoy` (Neon Glowing Ring-Loader), `josetxu/pen/gOEYMyQ` (Dots & Ring Loader)*

Zero-JS, GPU-composited (`transform: rotate`) loaders using `conic-gradient` + `mask` for razor-sharp glowing arcs:

```css
.neon-ring {
  --size: 120px;
  --thickness: 6px;
  --accent: #00f5d4;
  width: var(--size);
  height: var(--size);
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 20%, var(--accent) 95%, #fff 100%);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - var(--thickness)), #000 0);
  mask: radial-gradient(farthest-side, transparent calc(100% - var(--thickness)), #000 0);
  filter: drop-shadow(0 0 12px var(--accent));
  animation: spin 1.1s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
```
- **Dots & Ring variant**: Place `N` dots around a circle via `transform: rotate(calc(var(--i) * 360deg / var(--n))) translateY(calc(-0.5 * var(--size)))` with staggered `animation-delay` so a pulsing dot wave chases the rotating arc.
- **Single-Element GIF Recreation (`ZachSaucier/pen/nrZbXG`)**: Layer multiple `box-shadow`s or `conic-gradient` + `::before`/`::after` pseudo-elements with opposite rotation speeds and `mix-blend-mode: screen` for rich motion in 1 DOM node.

### 2. Fracture, Ring of Fire, Spheres & Whimsical Preloaders
*Refs: `daniel-mu-oz/pen/dPpgdPo` (Fracture Ring), `GabbeV/pen/poLrgB` (Ring of Fire), `hexagoncircle/pen/JZNVdE` (Ring and Spheres), `jkantner/pen/abEoyeK` (Skateboard-Like Preloader)*

- **Fracture Ring**: Segment a ring into 12–24 SVG `<path>` arcs or clipped CSS slices; stagger radial outward translation (`translateY(-14px)`) + slight rotation + opacity pulse so the ring shatters and reforms rhythmically.
- **Ring of Fire (Canvas 2D / Shader)**: Emit additive-blended ember particles tangentially along a circle (`x = cx + cos(a)*R`, `y = cy + sin(a)*R`, tangential velocity `(-sin(a), cos(a))` + outward curl noise) with temperature color ramp (white → yellow → orange → deep red).
- **Ring & Spheres**: Pair a CSS 3D tilted orbit (`transform: rotateX(70deg)`) with counter-rotated spheres (`rotateX(-70deg)`) so spheres stay billboarded while orbiting the ring.
- **Skateboard / Mechanical Preloader (`jkantner`)**: Use crisp SVG geometry with choreographed `cubic-bezier(0.65, 0, 0.35, 1)` keyframes and subtle squash-and-stretch for playful brand personalities.

### 3. 3D Rotating Text Ring Preloader
*Ref: Jon Kantner (`codepen.io/jkantner/pen/qBdBJxY` — Text Ring Loading Animation)*

Distribute individual character `<span>`s around a 3D cylinder using `transform-style: preserve-3d`:

```css
.text-ring {
  position: relative;
  transform-style: preserve-3d;
  animation: spin-y 6s linear infinite;
}
.text-ring span {
  position: absolute;
  /* --i: char index, --total: char count, --radius: cylinder radius */
  transform: rotateY(calc(var(--i) * 360deg / var(--total))) translateZ(var(--radius));
  backface-visibility: visible;
}
@keyframes spin-y {
  from { transform: rotateX(-12deg) rotateY(0deg); }
  to   { transform: rotateX(-12deg) rotateY(360deg); }
}
```
> **Pro Tip**: Stack two counter-rotating `.text-ring` elements (slightly offset vertically) for a hypnotic double-helix typography loader.

### 4. WebGL Interactive Noisy Ring
*Ref: Ksenia Kondrashova (`codepen.io/ksenia-k/pen/zYyqRWE`)*

- Render a full-screen quad fragment shader computing polar distance `r = length(uv)` and angle `a = atan(uv.y, uv.x)`.
- Perturb the ring radius with 2D/3D Simplex noise sampled along `(cos(a), sin(a), uTime)` (seamlessly periodic around `2π`!) plus cursor proximity attraction (`smoothstep(0.4, 0.0, length(uv - uPointer))`).
- Compute glowing ring alpha via inverse distance `glow = thickness / abs(r - distortedRadius)` and map through a cosine color palette for liquid plasma energy.

---

## Part B: Kinetic Typography & Text Effects (`Texto efectos`)

### 5. Hand-Drawing SVG Signature / Lettering (SVG + GSAP)
*Ref: Ksenia Kondrashova (`codepen.io/ksenia-k/pen/roOVmm`)*

Animate calligraphic or hand-drawn SVG `<path>` strokes cleanly without paid plugins using `getTotalLength()`:

```js
import gsap from 'gsap';

const paths = document.querySelectorAll('.hand-draw path');
const tl = gsap.timeline({ defaults: { ease: 'power1.inOut' } });

paths.forEach((path) => {
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
  // Scale duration proportionally to path length for natural pen speed
  tl.to(path, { strokeDashoffset: 0, duration: Math.max(0.25, len / 420) }, '-=0.05');
});
```
> **Senior Polish**: Keep `stroke-linecap="round"` and `stroke-linejoin="round"`. For variable-width calligraphy, animate a stroke `<mask>` over the filled letterform.

### 6. Lightweight Neon Lights Animation (SVG + GSAP, ~45 KB)
*Ref: Ksenia Kondrashova (`codepen.io/ksenia-k/pen/qJdVqN`)*

- Structure each neon letter/tube in SVG with 3 stacked layers:
  1. **Dark unlit glass tube** (`stroke: #222`, always visible)
  2. **Outer glow tube** (`filter: url(#neon-blur)` using `<feGaussianBlur>` + `<feMerge>`)
  3. **Hot white-tinted core** (`stroke: #fff`, thinner width)
- Drive realistic electrical ignition with a GSAP `keyframes` flicker (`opacity: [0, 1, 0.15, 1, 0.4, 1]` over `0.6s`) followed by subtle randomized hum flickers on individual letters.

### 7. CSS-Only 3D Spherical Tagcloud
*Ref: Niklas Knaack (`codepen.io/NiklasKnaack/pen/RwOvxKa` — CSS Only 3D Tagcloud V2)*

- Place `N` tags on a Fibonacci sphere using CSS custom properties `--theta` and `--phi` (precomputed once at build/render):
  `transform: rotateY(var(--theta)) rotateX(var(--phi)) translateZ(var(--radius)) rotateX(calc(-1 * var(--phi))) rotateY(calc(-1 * var(--theta)));`
- Rotate the parent container with `transform-style: preserve-3d` and pause on `:hover` (`animation-play-state: paused`) so users can click any tag cleanly.
- Zero WebGL overhead — ideal for skill clouds, tech stacks, or interactive category selectors.

### 8. Interactive Elastic Strings Typography
*Ref: Liam Egan / `shubniggurath` (`codepen.io/shubniggurath/pen/ZYpjorm`)*

- Model horizontal or letter-contour strings as damped harmonic oscillators (quadratic Bézier curves whose control point is pulled by pointer proximity and snaps back with spring physics `ay = -k * (y - restY) - damping * vy`).
- Optional audio polish: pluck a Web Audio Karplus-Strong or sine-decay tone when the pointer crosses a string!
