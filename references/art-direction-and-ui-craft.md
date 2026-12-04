# Art Direction, Typography & UI Craft

Senior visual design playbook so interactive 3D/WebGL sites feel like **Awwwards Site of the Day**—not just a tech demo.

---

## 1. Visual Hierarchy & The 60–30–10 Rule

- **60% Atmospheric Canvas**: Deep neutral dark (`#07080c`, `#0b0d12`, `#111318`) or warm editorial light (`#f5f3ef`, `#eeece6`)—never flat `#000000` or harsh `#ffffff` unless intentionally brutalist.
- **30% Surface & Structure**: Elevated cards, hairline borders (`rgba(255,255,255,0.08)` on dark, `rgba(0,0,0,0.08)` on light), subtle frosted panels.
- **10% Signature Accent**: One unmistakable brand energy color (e.g., McLaren lime `#D2FF00`, emerald `#10b981`, electric cyan `#00f5d4`, warm vermilion `#ff4d2d`) reserved strictly for CTAs, active states, and shader rim highlights.

## 2. Typography Pairings & Scale

Choose **max 2 typefaces** (1 expressive Display + 1 ultra-legible UI/Body, plus optional Mono for metadata/coordinates):

| Aesthetic | Display Font | Body / UI Font | Optional Mono |
|---|---|---|---|
| **Futuristic / WebGL Studio** | `Syne`, `Space Grotesk`, or `Unbounded` | `Inter` or `Plus Jakarta Sans` | `JetBrains Mono` |
| **Editorial / Luxury Brand** | `Cormorant Garamond` or `Playfair Display` | `DM Sans` or `Inter` | `IBM Plex Mono` |
| **Tech / Design Engineer** | `Clash Display` or `Bricolage Grotesque` | `Geist` or `Inter` | `Geist Mono` |

- **Fluid Hero Sizing**: `font-size: clamp(2.75rem, 7vw, 6.5rem); line-height: 0.96; letter-spacing: -0.03em;`
- **Micro-Labels (Eyebrows / HUD)**: `11px–12px`, uppercase, `letter-spacing: 0.14em`, muted opacity (`0.6–0.7`)—adds instant editorial precision.
- **Readable Measure**: Cap body paragraphs at `55–68ch` (`max-w-prose`) and `line-height: 1.6`.

## 3. Layout Rhythm & Editorial Grids

- **Generous Negative Space**: Premium design breathes. Use section vertical padding of `clamp(5rem, 12vh, 9rem)` and clear alignment rails (`max-w-[1400px] mx-auto px-6 md:px-12`).
- **Asymmetric 12-Column Grids**: Avoid monotonous identical 3-column card rows. Mix a wide hero feature (`col-span-7`) with a tight metadata/story column (`col-span-5`), or bento grids with intentional focal weight.
- **Viewport Framing**: First fold (`100dvh`) must communicate **what it is + visual wow + 1 primary CTA** without forcing the user to scroll to understand the page.

## 4. Tactile Polish (Subtle Details That Signal Craft)

- **Subtle Film Grain Overlay**: A 2–4% opacity SVG `feTurbulence` noise layer (`pointer-events: none; mix-blend-mode: overlay`) eliminates banding on dark gradients and unifies WebGL canvases with HTML UI.
- **Clean Glassmorphism**: `backdrop-filter: blur(14px) saturate(140%)`, subtle `1px solid rgba(255,255,255,0.10)` border, and inner top highlight—never muddy high-opacity gray boxes.
- **Magnetic / Tactile Buttons**: Smooth `cubic-bezier(0.22, 1, 0.36, 1)` hover transitions (`250–350ms`), subtle cursor pull (`±6px` max), and crisp `focus-visible` rings without ugly click outlines.
- **Seamless Canvas Blending**: Feather WebGL hero edges into the page background color with radial/linear CSS masks so canvases never look like pasted rectangles.

## 5. Conversion-Safe Creative UX

- **Never trap navigation**: Keep header links, primary CTA, and scroll cue visible and clickable at all times (`z-30` above WebGL, below modals `z-50`).
- **Instant First Paint**: Show styled typography and layout immediately while heavy 3D/GLB assets stream in—use a progress-driven preloader only for true flagship 3D worlds.
- **Accessibility & Contrast**: Maintain ≥ 4.5:1 contrast on body text over shaders (use subtle radial dark scrims behind text if a shader passes behind it).
