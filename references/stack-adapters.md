# Stack Adapters — Safe WebGL, 3D & Motion Integration (Layer 2)

Every Layer 3 effect in `showcase/effects/*.js` follows one universal lifecycle contract:

```ts
export type EffectMount = (container: HTMLElement, profile: DeviceProfile) => () => void;
```

It receives a DOM container + `detectDeviceProfile()`, mounts its canvas/shader/DOM, and returns a **synchronous `destroy()` cleanup** that cancels `requestAnimationFrame`, disconnects observers/listeners, and calls `.dispose()` on all GPU resources.

Load **only** the section matching the project's stack (auto-detected in `design-system/STUDIO.md`).

---

## Next.js (App Router) {#nextjs}

**Golden Rules:**
1. Never import Three.js, WebGL shaders, or `window`-touching effects inside Server Components.
2. Wrap heavy WebGL heroes with `next/dynamic(..., { ssr: false })` and render a lightweight CSS gradient fallback during hydration so LCP stays instant.
3. Load fonts via `next/font/google` in `app/layout.tsx` and bind them to `--font-display` and `--font-body`.

```tsx
// components/WebGLStage.tsx
'use client';

import { useEffect, useRef } from 'react';
import { detectDeviceProfile } from '@/lib/deviceTier';
import { mountChosenEffect } from '@/effects/chosenEffect';

export default function WebGLStage({ className = '' }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const profile = detectDeviceProfile();
    if (profile.reducedMotion) return;

    const destroy = mountChosenEffect(el, profile);
    return () => {
      destroy?.();
      el.innerHTML = ''; // StrictMode double-mount safety
    };
  }, []);

  return <div ref={hostRef} className={className} aria-hidden="true" />;
}
```

```tsx
// app/page.tsx (Server Component — zero WebGL in initial SSR bundle)
import dynamic from 'next/dynamic';

const HeroCanvas = dynamic(() => import('@/components/WebGLStage'), {
  ssr: false,
  loading: () => <div className="hero-css-fallback" aria-hidden="true" />,
});
```

**Pitfalls to avoid:**
- Calling `detectDeviceProfile()` during render causes hydration mismatches; always call it inside `useEffect`.
- Hover-only cursors (`mobile: auto-off`): mount inside a separate `'use client'` `<DesktopCursor />` that returns `null` when `!profile.allowCustomCursor`.

---

## React + Vite {#react}

**Golden Rules:**
1. Use a reusable `useStudioEffect` hook so every effect is `React.StrictMode` double-mount safe.
2. Code-split Three.js / WebGL2 modules with `React.lazy()` + `Suspense` so the main bundle stays lean.

```tsx
// src/hooks/useStudioEffect.ts
import { useEffect, useRef } from 'react';
import { detectDeviceProfile, type DeviceProfile } from '../lib/deviceTier';

export function useStudioEffect(
  mount: (el: HTMLElement, profile: DeviceProfile) => (() => void) | void,
  deps: unknown[] = []
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const profile = detectDeviceProfile();
    if (profile.reducedMotion) return;

    const destroy = mount(el, profile);
    return () => {
      if (typeof destroy === 'function') destroy();
      el.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}
```

**Vite build tip:** Put `three` in its own chunk (`build.rollupOptions.output.manualChunks: { three: ['three'] }`) so browsers cache it independently from app code.

---

## Astro {#astro}

**Golden Rules:**
1. Keep static sections **0 KB JS**. Hydrate interactive/WebGL islands with `client:visible` (only use `client:idle` for above-the-fold Hero shaders; never `client:load` below the fold).
2. If `<ClientRouter />` / View Transitions are enabled, **always** clean up WebGL loops on `astro:before-swap` and re-mount on `astro:page-load`.

```astro
---
// src/components/ShaderHero.astro
---
<div class="hero-stage" data-studio-hero aria-hidden="true"></div>

<script>
  import { detectDeviceProfile } from '../lib/deviceTier';
  import { mountChosenEffect } from '../effects/chosenEffect';

  let destroy: (() => void) | null = null;

  function boot() {
    const el = document.querySelector<HTMLElement>('[data-studio-hero]');
    if (!el) return;
    const profile = detectDeviceProfile();
    if (profile.reducedMotion) return;
    destroy = mountChosenEffect(el, profile);
  }

  function teardown() {
    destroy?.();
    destroy = null;
  }

  document.addEventListener('astro:page-load', boot);
  document.addEventListener('astro:before-swap', teardown);
  if (document.readyState !== 'loading') boot();
</script>
```

---

## Vue 3 / Nuxt 3 {#vue}

**Golden Rules:**
1. **NEVER** store `THREE.WebGLRenderer`, `THREE.Scene`, `THREE.Camera`, or FBOs inside Vue `ref()` or `reactive()` — Vue's Proxy wrapper breaks Three.js internals and kills FPS. Use plain `let` variables or `shallowRef()`.
2. In Nuxt 3, wrap WebGL components in `<ClientOnly>` with a `#fallback` CSS gradient.

```vue
<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue';
import { detectDeviceProfile } from '~/lib/deviceTier';
import { mountChosenEffect } from '~/effects/chosenEffect';

const host = ref<HTMLElement | null>(null);
let destroy: (() => void) | null = null; // Plain variable, NOT reactive!

onMounted(() => {
  if (!host.value) return;
  const profile = detectDeviceProfile();
  if (profile.reducedMotion) return;
  destroy = mountChosenEffect(host.value, profile);
});

onBeforeUnmount(() => {
  destroy?.();
  destroy = null;
});
</script>

<template>
  <ClientOnly>
    <div ref="host" class="webgl-stage" aria-hidden="true" />
    <template #fallback>
      <div class="webgl-css-fallback" aria-hidden="true" />
    </template>
  </ClientOnly>
</template>
```

---

## Framer {#framer}

**Golden Rules:**
1. Keep WebGL/Canvas effects self-contained inside a single Code Component (`import { addPropertyControls, ControlType, RenderTarget } from "framer"`).
2. Always short-circuit to a lightweight static preview when `RenderTarget.current() === RenderTarget.thumbnail` so the Framer canvas doesn't choke.
3. Observe container size via `ResizeObserver` (not `window.innerWidth`) because Framer components live inside arbitrary frames.

```tsx
import { useEffect, useRef } from 'react';
import { addPropertyControls, ControlType, RenderTarget } from 'framer';

export default function StudioEffect({ accent = '#e8b86d', speed = 1 }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const isThumbnail = RenderTarget.current() === RenderTarget.thumbnail;

  useEffect(() => {
    if (isThumbnail || !hostRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = hostRef.current;
    // Mount WebGL/Canvas effect with ResizeObserver + visibility pause
    let raf = 0;
    const ro = new ResizeObserver(() => { /* resize canvas to el.clientWidth x el.clientHeight */ });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.innerHTML = '';
    };
  }, [accent, speed, isThumbnail]);

  return <div ref={hostRef} style={{ width: '100%', height: '100%', background: '#0b0a10' }} />;
}

addPropertyControls(StudioEffect, {
  accent: { type: ControlType.Color, title: 'Accent', defaultValue: '#e8b86d' },
  speed: { type: ControlType.Number, title: 'Speed', min: 0.2, max: 3, step: 0.1, defaultValue: 1 },
});
```

---

## Vanilla HTML / ES Modules {#vanilla}

**Golden Rules:**
1. Zero build step required: load Three.js via `<script type="importmap">` (pinned exact version) and mount effects via native `type="module"`.
2. Always attach `beforeunload` / SPA-route teardown and `createLoopGuard()` for `0%` idle GPU.

```html
<script type="importmap">
  { "imports": { "three": "https://esm.sh/three@0.169.0" } }
</script>
<div id="hero-stage" style="width:100%;height:100dvh;"></div>
<script type="module">
  import { detectDeviceProfile } from './lib/deviceTier.js';
  import { mountChosenEffect } from './effects/chosenEffect.js';

  const profile = detectDeviceProfile();
  if (!profile.reducedMotion) {
    const destroy = mountChosenEffect(document.getElementById('hero-stage'), profile);
    window.addEventListener('pagehide', () => destroy?.(), { once: true });
  }
</script>
```
