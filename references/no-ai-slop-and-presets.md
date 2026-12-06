# Anti-"AI Slop" Audit & 8 Art Direction Presets (Layer 2)

Read this before designing or auditing any website so the result looks like a **bespoke Awwwards studio build**, never a generic AI template.

---

## 1. The 8 Forbidden "AI Slop" Clichés (Auto-Reject Before Shipping)

Never ship a page with any of these telltale AI defaults:
1. **The Generic Purple-Blue Dark Mode**: `#0f172a` slate + `indigo-500` / `purple-500` gradient buttons + glowing neon borders on every card. Pick a deliberate 60–30–10 palette from the presets below instead.
2. **Identical 3-Card Icon Grids**: 3 equal boxes in a row each with a tiny Lucide icon inside a colored circle and 2 lines of generic copy (*"Lightning Fast"*, *"AI-Powered"*, *"Seamless"*). Use asymmetric editorial grids, bento ratios, real visuals, or interactive galleries (`focus-blur-gallery`, `accordion-gallery`).
3. **Zero Typographic Hierarchy**: Using `Inter` for everything with timid `36px` headings. Always pair an expressive **Display** font (`clamp(2.5rem, 6vw, 5.5rem)`, tight tracking `-0.03em`) with a clean **Body** font.
4. **Loud Background Shaders Killing Readability**: Un-dimmed WebGL backgrounds fighting hero copy. Slow background `uTime`, lower brightness/opacity, or add a subtle vignette so text contrast stays **≥ 4.5:1**.
5. **Effect Soup**: Stacking 3+ WebGL canvases, floating orbs, parallax, AND a heavy cursor on the same screen. Follow the **1 Hero Focus Rule**: max **1** heavy WebGL/FBO per viewport + subtle CSS/SVG craft elsewhere.
6. **Desktop-Only Hover Traps on Mobile**: Leaving custom cursors, hover-only captions, or `100vh` (broken iOS address bar) on touchscreens. Always disable hover cursors on `(pointer: coarse)` and use `100dvh`.
7. **Fake / Placeholder Copy & Broken Stock Vibes**: No *"Elevate your workflow"*, *"Next-gen synergy"*, or mismatched clipart. Write crisp, specific, human copy tailored to the real business.
8. **Unclean Motion**: Bouncy default springs everywhere or `transition: all`. Use intentional `cubic-bezier(0.22, 1, 0.36, 1)` curves and respect `prefers-reduced-motion: reduce`.

---

## 2. 8 Ready-to-Use Art Direction Presets (Synced with `scripts/search-effects.mjs`)

Run `node scripts/search-effects.mjs --preset <id>` or `--sector "<business>"` to pull the exact combo + line ranges in ~150 tokens:

| Preset ID | Best For | Palette (`bg` / `surface` / `text` / `accent`) | Display + Body Fonts | Budget-Safe Effect Combo |
| :--- | :--- | :--- | :--- | :--- |
| `obsidian-editorial` | Architecture, Luxury, Agency, Fashion | `#0b0a10` / `#16131f` / `#f5f3ef` / `#e8b86d` | `Playfair Display` + `Plus Jakarta Sans` | `water-refraction` + `curly-ribbon-3kb` + `focus-blur-gallery` + `svg-hand-draw` |
| `cyber-terminal` | Cybersecurity, DevTools, AI, IoT, SaaS | `#05080f` / `#0c1220` / `#e2f1ff` / `#10b981` | `Space Grotesk` + `JetBrains Mono` | `homiot-constellation` + `neon-cursor` + `accordion-gallery` + `matrix-decrypt-text` |
| `warm-organic` | Beauty Salon, Wellness, Restaurant, Local | `#faf6f0` / `#f1e8dc` / `#1f1a17` / `#c86d44` | `Cormorant Garamond` + `DM Sans` | `halcyon-gradient` + `curly-ribbon-3kb` + `accordion-gallery` + `svg-hand-draw` |
| `brutalist-swiss` | Creative Studio, Music, Events, Editorial | `#080808` / `#141414` / `#f4f4f0` / `#ff2e2e` | `Syne` + `Space Mono` | `hyper-z-scroll` + `lightning-bolt` + `wheel-3d-image` + `elastic-strings` |
| `liquid-luxury` | Jewelry, Automotive, Real Estate, Hotels | `#090a0d` / `#12141a` / `#f6f5f0` / `#d4af37` | `Cinzel` + `Manrope` | `luxury-neuro-silk` + `spirit-smoke-fbo` + `focus-blur-gallery` + `spotlight-text` |
| `clean-saas` | B2B, Fintech, Startups, Apps, E-Commerce | `#090d16` / `#111827` / `#f8fafc` / `#38bdf8` | `Bricolage Grotesque` + `Inter` | `quantum-nodes` + `curly-ribbon-3kb` + `accordion-gallery` + `tagcloud-3d-sphere` |
| `cosmic-3d` | Gaming, Web3, Flagship 3D Portfolios | `#03050a` / `#0b1120` / `#ecfdf5` / `#34d399` | `Unbounded` + `Space Grotesk` | `omega-centauri-cluster` + `tubes-3d-cursor` + `stars-scroll-velocity` + `cinematic-intro-text` |
| `playful-kinetic` | Indie Creators, Personal Brands, Art | `#0e0c14` / `#1a1626` / `#ffffff` / `#f59e0b` | `Fraunces` + `Plus Jakarta Sans` | `marble-noise` + `fireball-sparks` + `wheel-3d-image` + `tracking-eyes` |

---

## 3. Final 30-Second Visual Polish Checklist

- [ ] **First fold sells in 3 seconds**: Clear headline, 1-line subheadline, 1 primary CTA above the fold on both `1440×900` and `390×844`.
- [ ] **Generous breathing room**: Consistent spacing scale (`py-24` / `gap-8`), never cramped cards.
- [ ] **Zero AI clichés**: Verified against all 8 rules above.
- [ ] **Mobile feels native**: `100dvh`, thumb-friendly CTA, hover cursors disabled, smooth `60 FPS` scroll.
