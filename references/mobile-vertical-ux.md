# Mobile & Vertical Screen Design, Controls & 3D Framing

Dedicated senior playbook for designing, adapting, and controlling interactive 2D/3D websites on **portrait / vertical mobile screens** (`aspect < 1`, iOS Safari & Android Chrome).

---

## 1. Vertical Viewport & Safe-Area Hygiene

- **Never use `100vh` for full-screen heroes or 3D canvases**: iOS Safari and Android Chrome dynamically hide/show URL bars, causing jarring layout jumps. Always use **`100dvh`** (dynamic) or **`100svh`** (stable small viewport) for fixed heroes.
- **Safe Areas (Notch & Home Indicator)**:
  - Include `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
  - Pad bottom HUDs, floating navs, and CTAs with `pb-[max(1rem,env(safe-area-inset-bottom))]` and top headers with `pt-[max(0.75rem,env(safe-area-inset-top))]`.
- **Prevent Accidental Rubber-Band Bounce**: On full-screen interactive 3D worlds or canvas apps, apply `overscroll-behavior: none;` on `html, body` so swiping doesn't trigger pull-to-refresh or white bounce bars.

## 2. Thumb-Zone Ergonomics & Vertical Layouts

- **Bottom-Anchored Primary Controls**: On tall vertical screens (`390×844`, `430×932`), place primary CTAs, audio toggles, chapter dots, and drawer triggers in the **lower 35% thumb zone**, keeping the top bar minimal (logo + menu).
- **Generous Tap Targets**: Every interactive button, dot, or close icon must have a minimum hit area of **`44×44 px`** (even if the visible dot is `8px`, wrap it with `p-3` / `min-w-[44px] min-h-[44px]`).
- **Vertical Media Ratios**: Swap landscape `16:9` cards for **`4:5` or `9:16`** vertical frames on mobile (`< 768px`) so galleries and videos feel native rather than tiny letterboxed strips.
- **No Hover-Only Information**: Never hide captions, project titles, or CTAs behind `:hover` on touch devices. Use `@media (hover: hover)` for hover-only effects and show essential labels cleanly on touch screens.

## 3. Portrait 3D Camera Framing (`aspect < 1`)

A Three.js scene framed for `16:9` desktop will crop the left and right sides of 3D subjects on `9:19.5` phones unless you adapt the camera!

```ts
function updateResponsiveCamera(camera: THREE.PerspectiveCamera, width: number, height: number) {
  const aspect = width / height;
  camera.aspect = aspect;

  if (aspect < 0.85) {
    // Portrait phone: widen FOV or pull camera back so 3D subject fits comfortably
    camera.fov = 58;
    camera.position.z = BASE_Z * (0.85 / Math.max(aspect, 0.45));
  } else {
    camera.fov = 45;
    camera.position.z = BASE_Z;
  }
  camera.updateProjectionMatrix();
}
```
- **Vertical Composition Split**: On portrait screens, offset the 3D subject slightly **upward** (`group.position.y = +0.35`) when the headline and CTA sit in the lower third, or **downward** if the headline sits at the top—never let text collide with the focal point.

## 4. Touch Controls, Gestures & Scroll Parity

- **Never Trap Page Scroll**:
  - Background/hero WebGL canvases must use `pointer-events: none` (listen to `window` pointer/touch events instead) OR `touch-action: pan-y` on interactive 3D canvases so vertical swipes still scroll the page smoothly.
- **Touch Parity for Desktop Wheel FX**:
  - Any effect driven by desktop `wheel` (`deltaY`), such as Hyperspace Warp, 3D image transitions, or Z-depth tunnels, must wire `touchstart` / `touchmove` (`dy = lastTouchY - touch.clientY`) into the **same damped velocity variable**.
- **Pointer-Coarse Cursor Strategy**:
  - Detect touch devices with `window.matchMedia('(pointer: coarse)').matches`.
  - Disable continuous hover-trail cursors on touch; instead trigger **tap-bursts** on `pointerdown` or run a gentle **ambient idle orbit** (`sleepRadiusX/Y`) so the scene still feels alive.
- **Pinch/Drag Safeguards**: Only enable `OrbitControls` rotate/zoom inside dedicated inspect modals (where page scroll is locked), never inline on a scrolling landing page.

## 5. Mobile GPU, Thermal & iOS Safari Reliability

- **Pixel Ratio Cap**: `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))` on mobile (crisp on Retina without 3× pixel fill-rate meltdown).
- **Particle & Pass Scaling**:
  - Halve GPGPU FBO counts on mobile (`64×64 = 4k` instead of `128×64 = 8k` or `256×256`).
  - Disable heavy multi-pass screen-space refraction or reduce Jacobi fluid iterations (`12` instead of `20`) on mobile.
  - Prefer `THREE.HalfFloatType` (with `UnsignedByteType` fallback) on iOS Safari when `EXT_color_buffer_float` is unsupported.
- **Handle `webglcontextlost`**: Listen to `canvas.addEventListener('webglcontextlost', e => e.preventDefault())` and restore cleanly if iOS suspends the tab in background.
- **Real-Device Testing**: Test portrait layouts not just in Chrome DevTools (`390×844` / `360×800`), but on a real phone over local Wi-Fi using `npm run dev -- --host`.

---

## 6. Controlled Step-by-Step Mobile Touch Scroll (`useMobileStepScroll` — Proven in HomiotV3)

On portrait mobile, native momentum flicks easily blast past an entire pinned sticky 3D sequence in one swipe. Use a **1-swipe = 1-scene** step controller when `window.innerWidth <= 768 || matchMedia('(pointer: coarse)')`:

- **Escape Hatch for Interactive Canvases**: Ignore touch gestures starting inside `[data-lenis-prevent-touch]` (e.g., interactive fluid reveals or 3D inspect zones) so users can draw/drag freely without triggering a page jump.
- **Vertical Swipe Guard**: Only intercept single-finger predominantly vertical swipes (`Math.abs(dy) > 8 && Math.abs(dy) > dx`), committing a step once `Math.abs(dy) >= 58 && Math.abs(dy) > dx * 1.25`.
- **Safe Sticky Clamping**: Compute `maxPinnedY = Math.max(baseTop, baseTop + h - vh - 2)` so sticky stops never overshoot and leak the section underneath.
- **Cinematic Easing**: Glide between stops with `easeInOutCubic` (`820ms` standard, `1250ms` for multi-frame hero opening sequences) and lock new gestures briefly (`120ms`) on settle.

## 7. Hybrid Sticky + Normal-DOM `SectionRail` (Proven in HomiotV3 & San Gracia)

For sites that combine a tall pinned sticky scrollytelling container with normal-flow sections below:
- Place a fixed right-edge vertical rail (`fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-[70]`), rendering a glowing vertical pill (`w-[4px] h-7`) for the active section and subtle dots (`w-2 h-2`) for inactive ones, each wrapped in a `p-2` button with `focus-visible:ring-1`.
- Track active state via a single `requestAnimationFrame`-throttled scroll listener: check normal-flow DOM sections below (`getBoundingClientRect().top <= vh * 0.5`) first, then fall back to `scrollY / stickyEl.offsetHeight` progress bands inside the sticky container.
- Jump smoothly to sticky chapters via `window.scrollTo({ top: stickyEl.offsetTop + stickyEl.offsetHeight * stickyProgress, behavior: 'smooth' })` and to normal sections via `scrollIntoView({ behavior: 'smooth' })`.
