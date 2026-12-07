# Cursors, Trails & Interactive Pointer Effects

Senior playbook for choosing and implementing custom cursors and pointer-reactive physics—from ultra-light 3KB Canvas 2D ribbons to full GPGPU Physarum & Navier-Stokes fluid simulations.

---

## Selection Matrix (Senior Decision Guide)

| Tier | Effect | Tech | GPU Cost | Best For |
|---|---|---|---|---|
| **Ultra-Light** | Curly Ribbon Trail | Canvas 2D (~3 KB) | Very Low | Editorial sites, portfolios, fast landing pages |
| **Mid-Weight** | Fireball / Gravitation / Ring Burst / Simple Particles | Canvas 2D | Low | Click feedback, playful hero sections, games |
| **Stylized WebGL** | Legendary Cursor (OGL/WebGL Ribbon + Sparkles) | `legendary-cursor` / OGL | Low–Med | Gaming, esports, bold creative agencies |
| **Three.js Ready** | Neon Cursor / Particles Cursor / Tubes Cursor | `threejs-toys` / WebGL-WebGPU | Medium | High-impact dark heroes, product launches |
| **Full GPGPU** | Physarum Slime-Mold + Fluid / WebGL Fluid + Text | Ping-Pong FBOs (GLSL) | Med–High | Experimental art sites, interactive installations |

> **Golden UX Rule**: Always pair expressive cursor canvases with `pointer-events: none; position: fixed; inset: 0;` and **disable hover-trail cursors on coarse touch pointers** (`matchMedia('(pointer: coarse)')`), switching to tap-bursts or ambient auto-orbit (`sleepRadiusX/Y`) on mobile.

---

## 1. Satisfying Curly Cursor (3 KB Vanilla JS on Canvas 2D)
*Ref: Ksenia Kondrashova (`codepen.io/ksenia-k/pen/rNoBgbV`)*

Spring-chain Verlet/damped trail rendered with quadratic Bézier smoothing and tapered stroke width. Zero dependencies, 60 FPS everywhere.

```js
// Core spring-chain physics + tapered quadratic curve rendering
const params = { pointsNumber: 40, widthFactor: 0.3, spring: 0.4, friction: 0.5 };
const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
const trail = Array.from({ length: params.pointsNumber }, () => ({ x: pointer.x, y: pointer.y, dx: 0, dy: 0 }));

function update(ctx, t, mouseMoved) {
  if (!mouseMoved) {
    // Idle figure-8 attract motion so the hero feels alive before interaction
    pointer.x = (0.5 + 0.3 * Math.cos(0.002 * t) * Math.sin(0.005 * t)) * window.innerWidth;
    pointer.y = (0.5 + 0.2 * Math.cos(0.005 * t) + 0.1 * Math.cos(0.01 * t)) * window.innerHeight;
  }
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  trail.forEach((p, i) => {
    const prev = i === 0 ? pointer : trail[i - 1];
    const spring = i === 0 ? 0.4 * params.spring : params.spring;
    p.dx += (prev.x - p.x) * spring;
    p.dy += (prev.y - p.y) * spring;
    p.dx *= params.friction;
    p.dy *= params.friction;
    p.x += p.dx;
    p.y += p.dy;
  });
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(trail[0].x, trail[0].y);
  for (let i = 1; i < trail.length - 1; i++) {
    const xc = 0.5 * (trail[i].x + trail[i + 1].x);
    const yc = 0.5 * (trail[i].y + trail[i + 1].y);
    ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
    ctx.lineWidth = params.widthFactor * (params.pointsNumber - i);
    ctx.stroke();
  }
}
```

---

## 2. Legendary Cursor (Stylized WebGL Ribbon + Sparkles)
*Ref: `github.com/Domenicobrz/legendary-cursor` (inspired by Nathan Gordon's Codrops OGL mouse trails)*

Drop-in NPM package (`npm i legendary-cursor`) that extrudes a velocity-reactive ribbon mesh with hover/click textures and orbiting sparkles:

```js
import LegendaryCursor from 'legendary-cursor';

window.addEventListener('load', () => {
  LegendaryCursor.init({
    lineSize: 0.15,
    opacityDecrement: 0.55,
    speedExpFactor: 0.8,
    lineExpFactor: 0.6,
    sparklesCount: 65,
    maxOpacity: 0.99,
    // texture1: '/hover-ribbon.png',
    // texture2: '/click-ribbon.png',
    // texture3: '/sparkle.png',
  });
});
```

---

## 3. ThreeJS Toys & Tubes Cursor (`soju22` / Kevin Levron)
*Refs: `codepen.io/soju22/pen/wvyBorP` (Neon Cursor), `KKQaGrE` (Particles Cursor), `qEbdVjK` (Tubes Cursor WebGL/WebGPU), `YzpejwN` (TroisJS Vue+Three)*

`npm install three threejs-toys` (note: `threejs-toys` is archived; the newer WebGL/WebGPU `threejs-components` including **Tubes Cursor** is sponsor-only, or build custom `TubeGeometry` along a damped `CatmullRomCurve3` with `MeshPhysicalMaterial` + Bloom).

### Neon Cursor (Glowing Shader Ribbon)
```js
import { neonCursor } from 'threejs-toys';

neonCursor({
  el: document.getElementById('app'),
  shaderPoints: 16,
  curvePoints: 80,
  curveLerp: 0.5,
  radius1: 5,
  radius2: 30,
  velocityTreshold: 10,
  sleepRadiusX: 100,
  sleepRadiusY: 100,
  sleepTimeCoefX: 0.0025,
  sleepTimeCoefY: 0.0025,
});
```

### GPGPU Particles Cursor
```js
import { particlesCursor } from 'threejs-toys';

particlesCursor({
  el: document.getElementById('app'),
  gpgpuSize: 256, // 256x256 = 65k particles (use 128 on mobile)
  colors: [0x00ff00, 0x0000ff],
  color: 0xff0000,
  coordScale: 1.5,
  noiseIntensity: 0.001,
  noiseTimeCoef: 0.0001,
  pointSize: 5,
  pointDecay: 0.005,
  sleepRadiusX: 250,
  sleepRadiusY: 250,
  sleepTimeCoefX: 0.001,
  sleepTimeCoefY: 0.002,
});
```

### Custom Tubes Cursor Pattern (Three.js / WebGPU)
- Maintain 3–5 independent damped pointer trails (`CatmullRomCurve3` of 24–40 control points with staggered lerp factors `0.12–0.28`).
- Extrude cylindrical tubes (or update vertex buffer ring cross-sections along Frenet/parallel-transport frames in a vertex shader to avoid per-frame geometry allocation).
- Shade with iridescent Fresnel rim + `emissiveIntensity` + subtle `UnrealBloomPass`.

---

## 4. Physarum Slime-Mold + Fluid Advection (GPGPU Three.js)
*Ref: `domenicobrz.github.io/webgl/projects/Physarum-fluid-2/`*

Couples a **3-sensor Physarum agent simulation** with a **2D Navier-Stokes fluid velocity field** driven by click-and-drag:

1. **Ping-Pong Agent FBO (`uParticlesPosDir`)**: Each texel stores `vec4(pos.xy, dir.xy)`.
2. **3-Sensor Steering (Fragment Shader)**:
   - Sample `uTrailMap` ahead along `cDir`, `rotate(cDir, +senseAngle)`, and `rotate(cDir, -senseAngle)` at distance `senseLength` (`3.2 + sin(idx * 0.757) * 2.35`).
   - Steer toward the highest pheromone density; break ties with a deterministic hash (`fract(idx * 0.3242 + uTime) > 0.5`).
   - Speed up in dense trails (`moveStep += highestValue * 0.15`), add subtle organic wobble (`rotate(newDir, sin(uTime + idx) * 0.2)`), and inject pointer fluid velocity (`newDir += fluidVel * 0.0088`).
   - Wrap sensor & particle coordinates toroidally (`clampSensorPosition`).
3. **Deposit Pass**: Render particles as `GL_POINTS` (`gl_PointSize = 1.0`, additive blending) into `uTrailMap`.
4. **Blur & Fluid-Modulated Decay Pass**: 3×3 box filter over `uTrailMap` with toroidal UV wrapping, multiplied by `decay = clamp(0.0, 0.8, 1.0 - exp(-length(fluidDye) * 30.1))` so trails persist vividly where the user injects fluid dye and fade cleanly elsewhere.

---

## 5. WebGL Fluid Simulation With Interactive Text
*Ref: Ksenia Kondrashova (`codepen.io/ksenia-k/pen/MWMObrY`)*

- **Architecture**: Standard multi-pass WebGL Navier-Stokes solver (Velocity advection → Curl → Vorticity confinement → Divergence → Pressure Jacobi iterations × 20 → Gradient subtraction → Dye advection).
- **Text Integration**: Render user-editable typography onto an offscreen 2D `<canvas>` texture (`textTexture`) and sample it in the display/splat pass so moving the pointer smears, warps, and dissolves the letters like ink in liquid.
- **UX Tip**: Expose a clean text input or hero headline that automatically re-rasterizes the offscreen canvas on resize/font-load (`document.fonts.ready`).

---

## 6. Canvas 2D Particle Bursts & Micro-Interactions
*Refs: GabbeV (`gOrzzp` Fireball Shooter, `DMRPox` Gravitation Explosion, `kXQvgq` Simple Particles), Nate Wiley (`GgQYyv` Ring Things)*

- **Gravitation Explosion / Fireball**: Pool 150–400 particles with `{ x, y, vx, vy, radius, alpha, color, drag }`; apply radial impulse on click (`vx = cos(angle) * speed`, `vy = sin(angle) * speed`), `globalCompositeOperation = 'lighter'` for fiery additive glow, and exponential velocity drag (`vx *= 0.96`).
- **Ring Things**: Spawn expanding concentric rings on pointer move (`r += speed`, `alpha *= 0.93`) with HSL hue cycling (`hsl(${hue}, 90%, 60%)`) and semi-transparent fill fade (`rgba(0,0,0,0.12)`) for persistence trails.


---

## 9. Hybrid Dry-Brush 11-Bristle Cursor (Hero-Aware Pause)
- **Pattern**: Combine a 40-point spring-damper curly trail (`spring = 0.4`, `friction = 0.5`) with **11 staggered brush bristles** (`offset -1.02..+1.02`, pre-allocated perpendicular normals for zero per-frame GC) that widen dynamically on fast swings and fade out smoothly when stationary.
- **Hero Exclusion Rule (`0% CPU` inside Hero)**: When a page has an interactive WebGL Hero (e.g., Navier-Stokes reveal or Water Refraction), pass `enabled={!heroInView}` from an `IntersectionObserver` so the secondary brush cursor clears its canvas and pauses completely while the user is inside the Hero — avoiding competing pointer effects.

## 10. 3D Sculpted Chiaroscuro Particle Logo from Any Transparent PNG
- **Requirement**: Input **must be a transparent PNG (no background)** (`alpha > 42`). Warn the user if opaque ratio `> 92%`.
- **Pipeline** (see `showcase/effects/transitions-rings.js#L705-L1089`):
  1. Run a **2-pass Chamfer Distance Transform** over the alpha channel to compute exact pixel distance to stroke edges.
  2. Convert normalized distance into a **quarter-circle 3D dome heightmap** (`sqrt(1 - (1 - norm)^2)`), bake into `offset.z`, and compute directional Blinn-Phong studio lighting (`shade` attribute) so lit ridges render as crisp large white dots and shaded undersides as fine dim dots.
  3. Render via `THREE.InstancedBufferGeometry` + `RawShaderMaterial` with radial cursor repulsion, Z pop-out, `uTouch` trail canvas, and `IntersectionObserver` off-screen pause (`0%` idle GPU).
