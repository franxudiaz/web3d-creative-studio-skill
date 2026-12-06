# Performance, Device Tiering & GPU/RAM Guard (Layer 2 Production Spec)

Use this guide whenever building or optimizing a real website with WebGL, Three.js, Canvas 2D, or heavy CSS 3D so the site feels **effortless 60 FPS on PC and mobile** with **0% idle GPU/RAM leaks**.

---

## 1. Automatic Device & Capability Profiler (`src/lib/deviceTier.ts`)

Always detect the device tier **once at startup** and pass it into every visual effect component. Never guess based only on `innerWidth`.

```ts
export type DeviceTier = 'desktop-high' | 'desktop-balanced' | 'mobile-touch' | 'reduced-motion';

export interface DeviceProfile {
  tier: DeviceTier;
  isTouch: boolean;
  isMobileViewport: boolean;
  reducedMotion: boolean;
  maxDpr: number;
  particleScale: number; // 1.0 desktop, 0.45 mobile
  fboScale: number;      // 1.0 desktop, 0.5 mobile
  allowCustomCursor: boolean;
  allowHeavyWebGL: boolean;
}

export function detectDeviceProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return {
      tier: 'desktop-balanced', isTouch: false, isMobileViewport: false,
      reducedMotion: false, maxDpr: 1.5, particleScale: 0.75, fboScale: 0.75,
      allowCustomCursor: false, allowHeavyWebGL: false,
    };
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const isMobileViewport = window.innerWidth < 768;
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  if (reducedMotion) {
    return {
      tier: 'reduced-motion', isTouch, isMobileViewport, reducedMotion: true,
      maxDpr: 1, particleScale: 0, fboScale: 0,
      allowCustomCursor: false, allowHeavyWebGL: false,
    };
  }

  if (isTouch || isMobileViewport || mem <= 4 || cores <= 4) {
    return {
      tier: 'mobile-touch', isTouch, isMobileViewport, reducedMotion: false,
      maxDpr: Math.min(window.devicePixelRatio || 1, 1.35),
      particleScale: 0.45,
      fboScale: 0.5,
      allowCustomCursor: !isTouch && !isMobileViewport,
      allowHeavyWebGL: mem >= 4 && cores >= 4,
    };
  }

  const isHigh = mem >= 8 && cores >= 8;
  return {
    tier: isHigh ? 'desktop-high' : 'desktop-balanced',
    isTouch: false, isMobileViewport: false, reducedMotion: false,
    maxDpr: Math.min(window.devicePixelRatio || 1, isHigh ? 2 : 1.5),
    particleScale: isHigh ? 1.0 : 0.75,
    fboScale: isHigh ? 1.0 : 0.75,
    allowCustomCursor: true,
    allowHeavyWebGL: true,
  };
}
```

---

## 2. Zero Idle GPU Rule (`Visibility + IntersectionObserver` Guard)

Every `requestAnimationFrame` loop (WebGL, Three.js, Canvas 2D) **MUST** pause automatically when:
1. The browser tab is hidden (`document.hidden === true`).
2. The canvas container is scrolled out of view (`IntersectionObserver` `isIntersecting === false`).

```ts
export function createLoopGuard(
  element: Element,
  onFrame: (dt: number, now: number) => void
): () => void {
  let raf = 0;
  let visible = true;
  let tabActive = !document.hidden;
  let last = performance.now();

  const tick = (now: number) => {
    if (!visible || !tabActive) { raf = 0; return; }
    const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
    last = now;
    onFrame(dt, now);
    raf = requestAnimationFrame(tick);
  };

  const sync = () => {
    if (visible && tabActive && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    } else if ((!visible || !tabActive) && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };

  const io = new IntersectionObserver(
    ([entry]) => { visible = entry.isIntersecting; sync(); },
    { rootMargin: '120px 0px', threshold: 0.01 }
  );
  io.observe(element);

  const onVis = () => { tabActive = !document.hidden; sync(); };
  document.addEventListener('visibilitychange', onVis);
  sync();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener('visibilitychange', onVis);
  };
}
```

---

## 3. Hard GPU & RAM Budgets (Non-Negotiable)

| Resource | Desktop Budget | Mobile Budget | Enforcement Rule |
| :--- | :--- | :--- | :--- |
| **Active WebGL Contexts** | Max **1–2** simultaneously (1 hero/bg + 1 optional cursor) | Max **1** active at a time | Never mount 3+ WebGL canvases at once; unmount or pause off-screen canvases. |
| **Pixel Ratio (`dpr`)** | `<= 2.0` (High) / `<= 1.5` (Balanced) | `<= 1.35` (shaders) / `<= 1.5` (UI) | Never use raw `window.devicePixelRatio` (3x Retina mobile = 9x pixel fill cost!). |
| **FBO / GPGPU Grid** | Up to `800px` sim / `128×128` particles | `400px` sim / `64×64` particles | Multiply `simDetail` by `profile.fboScale`. |
| **Hover Cursors** | Enabled (`allowCustomCursor: true`) | **Disabled (`null`)** | On `(pointer: coarse)` never mount cursor canvases or mousemove listeners. |
| **WebGL Textures / GLB** | WebP/KTX2 `<= 2048px`, Meshopt GLB | WebP `<= 1024px` | Lazy-load heavy 3D/images below the fold (`loading="lazy"`). |
| **Preloader Canvas** | Unmount completely at `100%` | Unmount completely at `100%` | Never leave a finished preloader running with `opacity: 0`. |
| **Reduced Motion** | Static high-contrast gradient/poster | Static high-contrast gradient/poster | Respect `prefers-reduced-motion: reduce` automatically. |

---

## 4. Mandatory WebGL / Three.js Memory Dispose Checklist

On every component unmount / route change / effect switch, you **MUST** clean up:
1. `cancelAnimationFrame(raf)` + disconnect `IntersectionObserver` & `ResizeObserver`.
2. Remove ALL `window` / `document` event listeners (`resize`, `mousemove`, `pointerdown`, `touchmove`, `wheel`, `visibilitychange`).
3. Dispose every GPU resource:
   - `renderTarget.dispose()` (both ping-pong FBOs!)
   - `geometry.dispose()`
   - `material.dispose()`
   - `texture.dispose()` (including `CanvasTexture` and uploaded user images!)
   - `renderer.dispose()` (and remove `renderer.domElement` from DOM).
4. **Zero per-frame allocations**: Never call `new THREE.Vector3()`, `new Float32Array()`, or `document.createElement('canvas')` inside `requestAnimationFrame`. Pre-allocate once outside the loop.

---

## 5. Desktop vs Mobile Adaptation Patterns

- **Full-screen Hero**: Use `min-height: 100dvh` (not `100vh`) and `padding-bottom: env(safe-area-inset-bottom)`.
- **Scroll & Touch**: Keep `touch-action: pan-y` on normal page sections so interactive backgrounds never hijack vertical scrolling on iOS/Android. Only use `touch-action: none` on explicit interactive widgets (like `Elastic Strings` or a dedicated canvas playground).
- **Interactive Water / Ink / Constellation on Mobile**: Bind `pointermove`/`touchmove` passively (`{ passive: true }`) and trigger a gentle ambient wave or center pulse on load so mobile visitors see the liquid/particle aesthetic even before touching the screen.
- **Heavy Volumetric / Multi-Pass Shaders on Low-End Mobile**: When `allowHeavyWebGL === false`, swap seamlessly to a matching CSS radial-gradient + subtle CSS keyframe ambient glow using the **exact same color palette**, keeping brand identity intact at 60 FPS and <5 MB RAM.
