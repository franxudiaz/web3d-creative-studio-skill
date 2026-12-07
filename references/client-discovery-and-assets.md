# Guided Client Discovery & Asset Intake Protocol

Playbook for working with **non-technical users or anyone with an idea in their head who doesn't know how to describe it in web/3D jargon**. Run this before writing code whenever a request is open-ended (e.g., *"hazme una web para mi negocio"*, *"quiero una landing chula"*).

---

## Rules of the Guided Interview

1. **Zero Technical Jargon**: Never ask a beginner about "GPGPU FBOs", "Lenis damping", or "GLSL shaders". Translate everything into **feelings, examples, and plain everyday choices**.
2. **Never Repeat What They Already Told You**: Skip any question the user already answered in their prompt. Keep it to **1–2 quick rounds** (using `ask_question` with clickable options when available, or a short numbered list).
3. **Summarize the Direction Before Coding**: After their answers, reply with a 5-line plain-language summary (*"Perfecto, vamos a hacer una web [estilo] para [negocio], optimizada para móvil, con [efecto clave] y botón principal de [acción]"*) and start building.

---

## The 5 Guided Questions (Plain Language)

### 1. ¿Sobre qué es la web? *(Descarta efectos innecesarios desde el minuto 1)*
- **Negocio local / servicios** (centro de estética, taller mecánico, clínica, restaurante, gimnasio, reformas…)
- **Portfolio personal / marca personal / estudio creativo**
- **Producto digital, app, SaaS o tienda online**
- **Evento, música o experiencia artística interactiva**

### 2. ¿Qué tonalidad y estética quieres transmitir?
- **Cálida, elegante y cercana** (tonos arena, crema, dorado suave o tierra — transmite confianza y bienestar)
- **Limpia, luminosa y minimalista** (fondo claro, mucho aire, fotos protagonistas)
- **Oscura, premium y sofisticada** (negro carbón, detalles metálicos o acento de color muy cuidado)
- **Futurista, tecnológica y llamativa** (neones, 3D, partículas, sensación innovadora/IA)
- **Vibrante, fresca y dinámica** (colores vivos, ritmo ágil, estilo juvenil)

### 3. ¿Cuánto protagonismo quieres que tengan los efectos visuales y el 3D?
- **Rápida, limpia y directa** (animaciones suaves y elegantes, carga instantánea, foco 100% en clientes y ventas)
- **Moderna con toques "wow"** (scroll fluido, galerías con efecto al pasar/deslizar, algún detalle interactivo sutil)
- **Espectacular / inmersiva en 3D** (escenas 3D, fondos interactivos, cursores especiales, experiencia tipo Awwwards)

### 4. ¿De dónde saldrán las fotos, vídeos, logo o modelos 3D?
- **Los aporto yo** → Create the standard asset folders immediately (see **Asset Drop-In Protocol** below) and wait for the user's "listo".
- **Créalos tú con IA** → Generate cohesive images/visuals matching the chosen palette and sector, or build procedural SVG/WebGL visuals.
- **Mezcla de ambos** → Create the folders for their real logo/photos and generate complementary backgrounds/visuals with IA.

### 5. ¿Qué acción principal quieres que haga quien entre? *(Especialmente en móvil)*
- **Pedir cita / escribir por WhatsApp / llamar** (negocios locales → botón fijo en zona del pulgar)
- **Ver mis trabajos y contactarme** (portfolios)
- **Comprar, reservar o probar el producto** (tiendas / apps)
- **Explorar y disfrutar la experiencia** (marcas creativas / eventos)

---

## Asset Drop-In Protocol (When the User Provides Media)

When the user says they will provide their own files (or a mix), **create this exact folder structure inside the project immediately** and give them clear, friendly instructions:

```text
public/assets/
├── brand/    ← Logo (preferiblemente .svg o .png sin fondo) y favicon
├── images/   ← Fotos del negocio, equipo, productos o galería (.jpg, .png, .webp)
├── videos/   ← Vídeos cortos de ambiente o producto (.mp4, .webm)
├── models/   ← Modelos 3D si los hay (.glb, .gltf)
└── audio/    ← Música o sonidos ambientales opcionales (.mp3, .wav)
```

Tell the user:
> *"Ya te he creado las carpetas dentro de `public/assets/`. Arrastra ahí tus fotos, logo, vídeos o modelos 3D (no hace falta que les cambies el nombre) y avísame con un **'listo'**; yo los reviso, los optimizo y los coloco en su sitio."*

Once they confirm:
- Inspect the files in each folder, optimize heavy images/GLBs (`gltf-transform` for 3D), and wire them cleanly with proper aspect ratios (`4:5` / `16:9`) and `alt` text.

---

## Sector → Senior Technical Translation Matrix

Use this internal cheat sheet to translate the user's plain-language answers into pro design decisions without overwhelming them:

| Sector / Type | Recommended Tone & Palette | Recommended Effects (Do) | Avoid (Don't) |
|---|---|---|---|
| **Centro de estética / Spa / Clínica** | Warm cream `#f6f1eb` + soft bronze/sage; Editorial Serif (`Cormorant Garamond`) + `DM Sans` | Smooth CSS reveals, `:has()` blur gallery, accordion services, subtle film grain, bottom WhatsApp/Booking CTA on mobile | Heavy neon cyber shaders, dark gaming cursors, slow 3D preloaders |
| **Taller mecánico / Motor / Automoción** | Charcoal `#0f1115` + amber/crimson/lime accent; Bold Grotesk (`Space Grotesk` / `Clash Display`) + `Inter` | High-contrast service cards, interactive before/after or zoom gallery, crisp scroll motion, instant click-to-call & Maps CTA | Overly delicate pastel themes, distracting floating particles over phone numbers |
| **Restaurante / Gastronomía** | Warm dark `#141210` or linen `#f5f0e8` + terracotta/gold; Editorial Serif + clean Sans | Full-bleed food photography, smooth menu tabs, subtle parallax, sticky "Reservar mesa" button | Heavy WebGL backgrounds competing with food photos |
| **Portfolio creativo / Estudio / Marca Tech** | Deep obsidian `#07080c` + 1 signature accent; `Syne` / `Space Grotesk` + `Inter` + `JetBrains Mono` | Signature WebGL/GLSL hero, 3 KB curly or GPGPU cursor, Lenis scrollytelling, shader carousel, 3D showcases | Stacking 4 competing loud effects in the same viewport |
| **SaaS / App / E-commerce moderno** | Clean dark or bright minimal + sharp brand accent; `Geist` / `Plus Jakarta Sans` | Crisp bento grid, clean glassmorphism, magnetic CTAs, optional lightweight 3D product hero (Organimo style) | Blocking first paint with long preloaders or hiding pricing/CTAs |


---

## Local Business 3D Interactive Architecture (Beauty / Wellness / Showroom Blueprint)
When a local business wants a Tier 3 flagship experience without sacrificing conversions:
- **Scroll-Guided 3D Product/Space Journey**: Load a Meshopt-compressed `.glb` centerpiece (e.g. treatment table, salon chair, architectural object) and drive camera waypoints + callout cards with scroll progress.
- **Live Lighting Mood Switcher**: Offer 2–3 curated lighting moods (e.g. `Amber` warm, `Zen` sage, `Studio` crisp ivory) that tint both the 3D scene lights and the CSS accent tokens simultaneously.
- **Section Rail Navigation**: Add a minimal fixed vertical section rail on desktop so visitors can jump directly to Services, Gallery, 3D Tour, or Booking.
- **Zero-Friction Booking Modal (WhatsApp / Direct Call)**: Pair every primary CTA with a lightweight modal that lets the visitor pick a service + preferred time slot and opens a pre-filled `https://wa.me/...` message in one tap.
- **Interactive 3D Logo Finale**: Place a `particle-logo-3d` (transparent PNG → 3D sculpted particle monogram) in the Contact/Footer section with `IntersectionObserver` pause so it uses `0%` GPU until scrolled into view.
