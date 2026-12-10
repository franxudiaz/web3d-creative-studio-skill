# Live Showcase Catalog Index (88 Effects — Layer 1 Token-Safe Lookup)

> **Token-Saving Rule**: NEVER read full `showcase/effects/*.js` files (~220 KB total). Use this 4 KB index to pick 1–3 matching effects, then read **ONLY** the exact `Lstart-Lend` line range of the chosen effect(s).

## Legend
- **GPU**: `Ultra-Low` (pure CSS/SVG), `Low` (Canvas 2D / simple fragment), `Med` (multi-octave WebGL / 3D particles), `High` (GPGPU / ping-pong FBO / volumetric).
- **Mobile**:
  - `Auto-OFF` = Hover-only cursor; **MUST disable** on `(pointer: coarse)` / touch devices.
  - `Touch Ready` = Works with `touchstart`/`touchmove` + `pan-y` safe layout.
  - `Lite` = Run at `dpr <= 1.25–1.5`, 50% FBO res or 40–50% particle count on mobile.
  - `Native` = Runs 1:1 on mobile & desktop with minimal cost.

---

## 1. Cursors & Interactive Surfaces (`showcase/effects/cursors.js`)

| ID | Name | Tech | GPU | Mobile | Lines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `plasma-ribbon-kkqagre` | Plasma Ribbon Cursor (KKQaGrE) | Three.js GPGPU | High | Auto-OFF | `L42-L238` |
| `spirit-smoke-fbo` | Spirit Smoke FBO | Three.js FBO 1:1 | High | Auto-OFF | `L240-L662` |
| `curly-ribbon-3kb` | Curly Ribbon Trail (3KB) | Canvas 2D | Low | Auto-OFF | `L664-L707` |
| `neon-cursor` | Neon Glow Cursor | Canvas 2D | Low | Auto-OFF | `L709-L749` |
| `tubes-3d-cursor` | Tubes 3D Iridescent Cursor | WebGL/WebGPU | High | Auto-OFF | `L751-L840` |
| `legendary-cursor` | Legendary Cursor (Domenicobrz) | Three.js | High | Auto-OFF | `L842-L895` |
| `lightning-bolt` | Lightning Bolt Cursor | Canvas 2D | Low | Auto-OFF | `L897-L947` |
| `water-refraction` | Liquid Water Refraction *(2 modes: franxudiaz.es + Editorya 2D Wave FBO)* | WebGL / Three.js FBO | Med–High | Touch Ready (Lite) | `L951-L1565` |
| `fireball-sparks` | Fireball & Ember Bokeh (DMRPox) | Canvas 2D | Low | Auto-OFF | `L1567-L1760` |
| `gravitation-cursor` | Gravitation 3D Rings (GgQYyv) | Canvas 2D | Low | Auto-OFF | `L1762-L1900` |

## 2. Backgrounds & Atmospheres (`showcase/effects/backgrounds.js`)

| ID | Name | Tech | GPU | Mobile | Lines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `halcyon-gradient` | Halcyon Flow Gradient | WebGL | Low | Native (Lite DPR) | `L4-L53` |
| `marble-noise` | Marble Noise 19-Octave | WebGL | Med | Lite (10 octaves) | `L55-L91` |
| `neuro-noise-space` | Neuro Noise Space | WebGL | Low | Native (Lite DPR) | `L93-L125` |
| `luxury-neuro-silk` | Luxury Neuro Silk | WebGL | Low | Native (Lite DPR) | `L127-L156` |
| `storm-rain` | Storm Rain WebGL *(2 modes: Storm Rain + Neon Ripples)* | WebGL / Canvas 2D | Med | Lite | `L158-L363` |
| `homiot-constellation` | Homiot Constellation Grid *(Atracción / Repulsión)* | Canvas 2D | Low | Lite (60 pts) | `L365-L551` |
| `quantum-nodes` | Quantum Nodes Grid (Framer) | Canvas 2D | Low | Touch Ready (Lite) | `L553-L710` |
| `starfall-streaks` | Starfall Meteor Streaks | Canvas 2D | Low | Native | `L712-L739` |
| `snowfall-parallax` | Snowfall Parallax | Canvas 2D | Low | Native | `L741-L770` |
| `neon-hex-grid` | Neon Hex Cyber Grid | Canvas 2D | Low | Lite | `L772-L957` |
| `spectral-wraith` | Spectral Wraith Volumetric | Three.js Volumetric | High | Lite / Fallback | `L959-L979` |
| `omega-centauri-cluster` | Omega Centauri 3D Cluster | Canvas 2D 3D-Proj | Low | Touch Ready (Lite) | `L981-L1149` |

## 3. Transitions, Reveals & Preloaders (`showcase/effects/transitions-rings.js`)

| ID | Name | Tech | GPU | Mobile | Lines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `polar-fbm-ring-exact` | Polar fBm Ring Preloader (franxudiaz.es) | WebGL fBm | Med | Native (Lite DPR) | `L6-L102` |
| `ink-smoke-dissolve` | Ink-Smoke Dissolve (franxudiaz.es) | WebGL fBm | Med | Touch Ready (Lite) | `L104-L260` |
| `homiot-liquid-reveal` | Liquid Ink-Blot Wordmark (Homiot) *(needs reveal image)* | Three.js Navier-Stokes | High | Touch Ready (Lite) | `L262-L604` |
| `dots-ring-loader` | Dots & Ring Orbit Loader | Pure CSS | Ultra-Low | Native | `L606-L619` |
| `fracture-ring` | Fracture Ring Loader | Pure CSS | Ultra-Low | Native | `L621-L634` |
| `text-ring-3d` | 3D Rotating Text Ring | Pure CSS 3D | Ultra-Low | Native | `L636-L650` |
| `skateboard-hop-loader` | Skateboard Hop Preloader | SVG + CSS | Ultra-Low | Native | `L652-L703` |
| `particle-logo-3d` | 3D Bevel Particle Logo (PNG) *(requires transparent PNG)* | Three.js Instanced | Med | Touch Ready (Lite) | `L705-L1089` |

## 4. Scroll Worlds & Galleries (`showcase/effects/scroll-galleries-text.js`)

| ID | Name | Tech | GPU | Mobile | Lines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `wheel-3d-image` | 3D Wheel Image Transition | CSS 3D + Wheel | Low | Touch Ready | `L4-L46` |
| `hyper-z-scroll` | Hyper Z-Depth Scroll Tunnel | CSS 3D + Wheel | Med | Touch Ready (Lite) | `L48-L261` |
| `stars-scroll-velocity` | Void Velocity & Warp Starfield *(2 modes)* | Canvas 2D | Low | Touch Ready (Lite) | `L263-L392` |
| `focus-blur-gallery` | Focus-Blur `:has()` Gallery | Pure CSS `:has()` | Ultra-Low | Native (Tap) | `L439-L458` |

## 5. Typography & Interactive Widgets (`showcase/effects/scroll-galleries-text.js`)

| ID | Name | Tech | GPU | Mobile | Lines |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `tagcloud-3d-sphere` | 3D Spherical Tagcloud (CSS) | Pure CSS 3D | Ultra-Low | Native | `L434-L526` |
| `svg-hand-draw` | Hand-Drawing SVG Signature | SVG + Dry-Brush | Ultra-Low | Native | `L528-L685` |
| `elastic-strings` | Elastic Strings Interactive | Canvas 2D Verlet | Low | Touch Ready (Lite) | `L687-L990` |
| `spotlight-text` | Spotlight Text Reveal | CSS + Pointer | Ultra-Low | Touch Ready | `L992-L1023` |
| `neon-ignition` | Neon Letter Ignition (franxudiaz.es) | CSS Keyframes | Ultra-Low | Native | `L1025-L1045` |
| `tracking-eyes` | Tracking Eyes Widget | SVG + Pointer | Ultra-Low | Native | `L1047-L1075` |
| `cinematic-intro-text` | Cinematic 3D Intro Text | Pure CSS 3D | Ultra-Low | Native | `L1077-L1135` |
| `matrix-decrypt-text` | Matrix Decrypting Text | JS + CSS Glow | Ultra-Low | Native | `L1137-L1269` |
| `titanium-glow-text` | Titanium Glow Text (SVG Filter) | SVG 8-Layer Filter | Ultra-Low | Native | `L1271-L1432` |

## 6. Pro Text, Shaders & Galleries Packs (`text-fx-pro.js` & `galleries-pro.js`)

| ID | Name | Category | GPU | Mobile | Source |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `text-motion-pack` | Text Motion Pack (10 Presets) | typography | Ultra-Low | Native | `showcase/effects/text-fx-pro.js#L25-L195` |
| `text-reveal-scroll` | Text Reveal Scroll | typography | Ultra-Low | Native | `showcase/effects/text-fx-pro.js#L197-L279` |
| `metaball-gooey-text` | Metaball Gooey Text (SVG) | typography | Ultra-Low | Native | `showcase/effects/text-fx-pro.js#L281-L340` |
| `particle-dispersion-text` | Particle Dispersion Text | typography | Low | Touch Ready (Lite) | `showcase/effects/text-fx-pro.js#L342-L413` |
| `interactive-particle-text` | Interactive Particle Text Pro | typography | Low | Touch Ready (Lite) | `showcase/effects/text-fx-pro.js#L415-L505` |
| `animated-ascii-art` | Animated ASCII Art | typography | Low | Touch Ready (Lite) | `showcase/effects/text-fx-pro.js#L507-L592` |
| `hyperspace-starfield-2d` | Hyperspace Starfield 2D | backgrounds | Low | Touch Ready (Lite) | `showcase/effects/text-fx-pro.js#L594-L645` |
| `condensation-glass-webgl` | Condensation Glass (Wipe & Drops) | cursors | Low | Touch Ready (Lite) | `showcase/effects/text-fx-pro.js#L687-L819` |
| `depthfx-parallax` | DepthFX 3D Parallax | backgrounds | Ultra-Low | Native | `showcase/effects/text-fx-pro.js#L821-L862` |
| `alloy-accordion` | Alloy Accordion (Editorial) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L43-L96` |
| `arc-project-showcase` | Arc Project Showcase | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L98-L152` |
| `accordion-gallery-pro` | Accordion Gallery Pro | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L154-L198` |
| `nav-in-motion-webgl` | Nav in Motion (Curved Sheet WebGL) | scroll | Med | Touch Ready (Lite) | `showcase/effects/galleries-pro.js#L200-L287` |
| `exhibit-gallery` | Exhibit Gallery (KOJA) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L289-L322` |
| `infinite-exhibition-3d` | Infinite 3D Exhibition Hall | scroll | Med | Touch Ready (Lite) | `showcase/effects/galleries-pro.js#L324-L498` |
| `cms-spin-gallery` | CMS Spin Gallery (3D Ring) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L500-L542` |
| `before-after-slider` | Before / After Comparison Slider | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L544-L604` |
| `testimonial-reveal-slider` | Testimonial Reveal Slider | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L606-L647` |
| `cms-folder-gallery` | CMS Folder Gallery (3D Folders) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L649-L692` |
| `cms-website-mockups` | CMS Website Mockups (4 Devices) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L694-L753` |
| `featured-works-gallery` | Featured Works Gallery | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L755-L797` |
| `parallax-gallery-pro` | Parallax Gallery Pro | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L799-L843` |
| `coverflow-3d-gallery` | Coverflow 3D Gallery | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L845-L895` |
| `scroll-zoom-reveal` | Scroll Zoom Showreel Reveal | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L2691-L2825` |
| `scroll-ink-burn` | Scroll Ink Burn Transition (SVG) | scroll | Ultra-Low | Native | `showcase/effects/galleries-pro.js#L2827-L2965` |
| `voltglass-orb` | VoltGlass Plasma Orb (Interactive) | backgrounds | Low | Touch Ready | `showcase/effects/voltglass.js` |
| `mascot-3d-companion` | 3D Mascot Companion (Pip / Puff / Botty / Spook) | cursors | Low | Touch Ready | `showcase/effects/mascot-3d.js` |
| `spider-web-cursor` | Spider Web Cursor (Canvas 2D) | cursors | Ultra-Low | Touch Ready | `showcase/effects/cursors.js#L40-L185` |
| `spider-orbit-matrix` | Spider Orbit Matrix (Canvas 2D) | cursors | Ultra-Low | Touch Ready | `showcase/effects/cursors.js#L187-L385` |
| `maree-water-footer` | Marée Water Reflection Footer (WebGL) | typography | Low | Touch Ready | `showcase/effects/water-footer.js` |
| `venom-symbiote-btn` | Venom Symbiote Button (WebGL2) | buttons | Med | Touch Ready | `showcase/effects/venom-button.js` |
| `motion-submit-mailbox` | Motion Submit Mailbox (3D Envelope) | buttons | Ultra-Low | Native | `showcase/effects/motion-submit.js` |
| `liquid-glass-buttons` | Liquid Glass Buttons (Optical) | buttons | Low | Native | `showcase/effects/buttons.js#L118-L370` |
| `liquid-metal-orbit-btn` | Liquid Metal Orbit Button (WebGL) | buttons | Low | Native | `showcase/effects/buttons-pro.js` |
| `particle-disintegrate-btn` | Particle Disintegrate Button | buttons | Low | Native | `showcase/effects/buttons-pro.js` |
| `tactical-scramble-btn` | Tactical HUD Scramble Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `magnetic-interaction-btn` | Magnetic Interaction Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `bloom-precision-btn` | Bloom Precision Light Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `shader-gradient-btn` | Shader Liquid Gradient Button | buttons | Low | Native | `showcase/effects/buttons-pro.js` |
| `fluid-pulse-btn` | Fluid Pulse Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `nova-glow-btn` | Nova Glow Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `camo-liquid-btn` | Camo Liquid Glass Button | buttons | Low | Native | `showcase/effects/buttons-pro.js` |
| `eye-glow-iris-btn` | Eye Glow Iris Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `newsletter-pulse-btn` | Newsletter Pulse Input & Send | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |
| `instagram-post-fan-btn` | Instagram Post Fan Button | buttons | Ultra-Low | Native | `showcase/effects/buttons-pro.js` |

---

## Fast Curated Combos by Site Type (Budget-Safe: Max 1 Heavy WebGL per Page)

- **Luxury / Editorial / Architecture / Agency**:
  - Hero: `water-refraction` (Editorya Wave FBO) or `luxury-neuro-silk`
  - Gallery: `focus-blur-gallery` or `alloy-accordion` (Ultra-Low CSS)
  - Signature / Accent: `svg-hand-draw` + `spotlight-text`
- **Tech / SaaS / IoT / Cybersecurity**:
  - Hero: `homiot-constellation` or `quantum-nodes` or `neuro-noise-space`
  - Headline: `matrix-decrypt-text` + `tagcloud-3d-sphere`
  - Loader: `dots-ring-loader` or `polar-fbm-ring-exact`
- **Creative Portfolio / Studio Flagship**:
  - Preloader: `polar-fbm-ring-exact` or `cinematic-intro-text`
  - Desktop Cursor (auto-off on mobile): `spirit-smoke-fbo` or `curly-ribbon-3kb`
  - Transition / Showcase: `ink-smoke-dissolve` + `hyper-z-scroll` or `wheel-3d-image`
- **Local Business / E-Commerce (High Conversion Tier 1–2)**:
  - Hero: `halcyon-gradient` (soft dimmed) + `accordion-gallery`
  - Micro-delight: `curly-ribbon-3kb` (desktop only) + `svg-hand-draw`
