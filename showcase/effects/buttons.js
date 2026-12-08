// Pack modular: Botones & Micro-interacciones (Optical Liquid Glass 1:1 y futuros botones)
import { LANDSCAPE_PHOTOS } from './gallery-media.js';

// Normalización exacta de radios de esquina (TL, TR, BR, BL)
function normalizeGlassRadii(width, height, radius) {
  const values = typeof radius === 'number' ? [radius, radius, radius, radius] : radius;
  const radii = values.map((v) => (Number.isFinite(v) ? Math.max(0, v) : 0));
  if (radii.every((v) => v === radii[0])) {
    const r = Math.min(radii[0], width / 2, height / 2);
    return [r, r, r, r];
  }
  const [tl, tr, br, bl] = radii;
  const scale = Math.min(1, width / (tl + tr), width / (bl + br), height / (tl + bl), height / (tr + br));
  return [tl * scale, tr * scale, br * scale, bl * scale];
}

// Generador procedural 1:1 de mapa de desplazamiento óptico (R=X, G=Y) y mapa especular direccional
function makeGlassMaps(width, height, radius, shoulder) {
  const empty = { displacement: '', highlight: '' };
  const w = Number.isFinite(width) && width > 0 ? width : 1;
  const h = Number.isFinite(height) && height > 0 ? height : 1;
  const halfW = w / 2;
  const halfH = h / 2;
  const radii = normalizeGlassRadii(w, h, radius);
  const r = radii[0];
  const requestedShoulder = Number.isFinite(shoulder) && shoulder > 0 ? shoulder : 10;
  const rim = Math.min(requestedShoulder, halfW, halfH);
  const limitPixels = 98304;
  const factor = Math.min(1.5, 768 / w, 768 / h, Math.sqrt(limitPixels / w / h));
  const mapW = Math.max(1, Math.floor(w * factor));
  const mapH = Math.max(1, Math.floor(h * factor));
  const sampleW = w / mapW;
  const sampleH = h / mapH;
  const footprint = Math.max(sampleW, sampleH);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  try {
    const canvas = document.createElement('canvas');
    canvas.width = mapW;
    canvas.height = mapH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return empty;
    const field = ctx.createImageData(mapW, mapH);
    const light = ctx.createImageData(mapW, mapH);
    const a = field.data;
    const b = light.data;
    const lightX = -0.5547;
    const lightY = -0.83205;

    for (let y = 0; y < mapH; y++) {
      const py = (y + 0.5) * sampleH - halfH;
      for (let x = 0; x < mapW; x++) {
        const idx = (y * mapW + x) * 4;
        a[idx] = 128; a[idx + 1] = 128; a[idx + 2] = 128; a[idx + 3] = 255;
        const px = (x + 0.5) * sampleW - halfW;
        const qx = Math.abs(px) - (halfW - r);
        const qy = Math.abs(py) - (halfH - r);
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const outerDistance = Math.hypot(ox, oy);
        const inwardDistance = -(outerDistance + Math.min(Math.max(qx, qy), 0) - r);
        if (inwardDistance <= 0 || inwardDistance >= rim) continue;

        const sx = px < 0 ? -1 : 1;
        const sy = py < 0 ? -1 : 1;
        let nx, ny;
        if (outerDistance > 1e-6) {
          nx = (ox / outerDistance) * sx;
          ny = (oy / outerDistance) * sy;
        } else if (qx > qy) {
          nx = sx; ny = 0;
        } else if (qy > qx) {
          nx = 0; ny = sy;
        } else {
          nx = sx * Math.SQRT1_2; ny = sy * Math.SQRT1_2;
        }

        const u = inwardDistance / rim;
        const bell = Math.sin(Math.PI * u) ** 2;
        const magnitude = (0.58 * bell * rim) / requestedShoulder;
        a[idx] = Math.round(127.5 - 127.5 * nx * magnitude);
        a[idx + 1] = Math.round(127.5 - 127.5 * ny * magnitude);

        const facing = nx * lightX + ny * lightY;
        const bright = Math.max(0, facing) ** 1.7;
        const dark = Math.max(0, -facing) ** 1.6;
        const narrowBand = Math.exp(-Math.pow((u - 0.16) / 0.19, 2));
        const softBand = Math.exp(-Math.pow((u - 0.34) / 0.34, 2));
        const coverage = clamp01(inwardDistance / footprint + 0.5);
        const fade = (1 - u) ** 1.2;
        const signedLight = (0.72 * bright * narrowBand - 0.14 * dark * softBand) * fade;
        const tone = signedLight >= 0 ? 255 : 0;
        b[idx] = tone; b[idx + 1] = tone; b[idx + 2] = tone;
        b[idx + 3] = Math.round(255 * Math.abs(signedLight) * coverage);
      }
    }

    ctx.putImageData(field, 0, 0);
    const displacement = canvas.toDataURL('image/png');
    ctx.putImageData(light, 0, 0);
    const highlight = canvas.toDataURL('image/png');
    canvas.width = 1; canvas.height = 1;
    return { displacement, highlight };
  } catch {
    return empty;
  }
}

const LIQUID_GLASS_CSS = `
.lgb-btn{appearance:none;-webkit-appearance:none;position:relative;display:inline-flex;align-items:stretch;justify-content:center;padding:0;border:0;background:none;border-radius:var(--og-radius);color:var(--og-text);font-family:Inter,-apple-system,BlinkMacSystemFont,sans-serif;font-size:17px;font-weight:600;letter-spacing:-0.015em;line-height:1.25;outline:none;cursor:pointer;user-select:none;perspective:900px;-webkit-font-smoothing:antialiased;}
.lgb-btn,.lgb-btn *{box-sizing:border-box;}
.lgb-face{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;padding:var(--og-pad);border-radius:inherit;isolation:isolate;will-change:transform;}
.lgb-body{position:absolute;inset:0;pointer-events:none;border-radius:inherit;}
.lgb-surface{position:absolute;inset:0;overflow:hidden;border-radius:inherit;background:linear-gradient(150deg,#ffffff32,#ffffff08 42%,#ffffff24);box-shadow:inset 0 1px 1px #ffffffcc,inset 0 -1px 1px #ffffffaa,inset 1px 0 .5px #ffffffaa,inset -1px 0 .5px #00000020;}
.lgb-btn[data-surface="dark"] .lgb-surface{background:linear-gradient(155deg,#ffffff16,#ffffff04 48%,#ffffff0a);}
.lgb-tint{position:absolute;inset:0;background:var(--og-tint);opacity:var(--og-tint-alpha);}
.lgb-shoulder{position:absolute;inset:0;border-radius:inherit;}
.lgb-normal{position:absolute;inset:0;width:100%;height:100%;opacity:0.82;border-radius:inherit;pointer-events:none;}
.lgb-rim{position:absolute;inset:0;padding:1.25px;border-radius:inherit;pointer-events:none;-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;}
.lgb-ptr-light{position:absolute;inset:0;border-radius:inherit;pointer-events:none;}
.lgb-reflect{position:absolute;inset:-45% -50%;transform-origin:50% 50%;background:linear-gradient(112deg,#fff0 27%,#ffffff03 32%,#ffffff42 42%,#ffffff66 46%,#ffffff18 53%,#fff0 61%);will-change:transform;pointer-events:none;}
.lgb-caustic{position:absolute;left:10%;bottom:1px;width:44%;height:2px;border-radius:100%;background:linear-gradient(90deg,#fff0,#ffffffed 48%,#fff0);filter:blur(.35px);pointer-events:none;}
.lgb-bottom{position:absolute;left:14%;right:14%;bottom:1.25px;height:1px;background:linear-gradient(90deg,#fff0 0%,#ffffff08 20%,#ffffffcf 53%,#ffffff12 86%,#fff0);border-radius:100%;opacity:.8;pointer-events:none;}
.lgb-label{position:relative;z-index:2;white-space:nowrap;pointer-events:none;text-shadow:var(--og-text-shadow);}
.lgb-icon{position:relative;z-index:2;display:flex;align-items:center;pointer-events:none;}
`;

export const BUTTONS_EFFECTS = [
  // 1. Liquid Glass Buttons (Port 1:1 exacto con refracción óptica SVG feDisplacementMap, mapas procedurales, luz direccional al puntero y física spring)
  {
    id: 'liquid-glass-buttons',
    name: 'Liquid Glass Buttons (Optical)',
    category: 'buttons',
    catLabel: 'Botón · Liquid Glass 1:1',
    desc: 'Port 1:1 de Liquid Glass Buttons: refracción óptica real por mapa de normales SVG (feDisplacementMap) en los bordes, luz especular y contraluces que siguen al cursor en 2D, borde cónico giratorio, cáustica inferior y pulsación elástica.',
    mount({ stage, extraControls }) {
      const styleTag = document.createElement('style');
      styleTag.textContent = LIQUID_GLASS_CSS;
      document.head.appendChild(styleTag);

      const svgNS = 'http://www.w3.org/2000/svg';
      const svgDefsWrap = document.createElementNS(svgNS, 'svg');
      svgDefsWrap.setAttribute('aria-hidden', 'true');
      svgDefsWrap.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none;';
      const defs = document.createElementNS(svgNS, 'defs');
      svgDefsWrap.appendChild(defs);

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:24px;overflow:hidden;user-select:none;transition:background 0.4s ease;';

      // Fondo fotográfico con contraste rico para apreciar la refracción óptica real en los bordes del cristal
      const bgImg = document.createElement('img');
      bgImg.src = LANDSCAPE_PHOTOS[6];
      bgImg.alt = '';
      bgImg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.72) contrast(1.08);transition:opacity 0.4s ease;pointer-events:none;';
      const bgScrim = document.createElement('div');
      bgScrim.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(8,10,16,0.18),rgba(5,7,11,0.68));pointer-events:none;transition:opacity 0.4s ease;';
      wrap.append(bgImg, bgScrim, svgDefsWrap);

      const titleBox = document.createElement('div');
      titleBox.style.cssText = 'position:relative;z-index:2;text-align:center;pointer-events:none;';
      titleBox.innerHTML = `
        <div style="font-size:11px;font-family:'JetBrains Mono',monospace;letter-spacing:0.22em;text-transform:uppercase;color:rgba(255,255,255,0.65);margin-bottom:6px;">OPTICAL REFRACTION · SVG DISPLACEMENT</div>
        <h2 class="lgb-h2" style="font-size:clamp(26px,4vw,44px);font-weight:800;letter-spacing:-0.03em;color:#ffffff;margin:0;text-shadow:0 6px 28px rgba(0,0,0,0.45);">Liquid Glass Buttons</h2>
        <p class="lgb-sub" style="font-size:12.5px;color:rgba(241,245,249,0.75);margin:6px 0 0;">Pasa el ratón lentamente por los bordes y haz clic para ver la refracción óptica, la luz especular y la cáustica</p>
      `;
      wrap.appendChild(titleBox);

      const grid = document.createElement('div');
      grid.style.cssText = 'position:relative;z-index:3;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:22px;max-width:min(92vw,760px);';
      wrap.appendChild(grid);

      const ua = navigator.userAgent;
      const supportsBackdropSvg =
        /(?:Chrome|Chromium|Edg)\//.test(ua) &&
        !/iPhone|iPad|iPod/.test(ua) &&
        !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

      const VARIANTS = [
        { label: 'Get started', material: 'clear', surface: 'dark', tint: '#FFFFFF', radius: 999, pad: '18px 30px', blur: 2.5, shoulder: 10, refraction: 0.72, icon: 'chevron' },
        { label: 'Frosted Glass', material: 'frosted', surface: 'dark', tint: '#FFFFFF', radius: 999, pad: '18px 30px', blur: 11, shoulder: 10, refraction: 0.65, icon: 'spark' },
        { label: 'Emerald Tint', material: 'tinted', surface: 'dark', tint: '#34D399', radius: 999, pad: '18px 30px', blur: 4.5, shoulder: 10, refraction: 0.68, icon: 'arrow' },
        { label: 'Compact Tile', material: 'clear', surface: 'dark', tint: '#38BDF8', radius: 20, pad: '18px 26px', blur: 3, shoulder: 11, refraction: 0.78, icon: 'play' },
      ];

      const ICONS = {
        chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
        arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
        spark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1z"/></svg>',
        play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      };

      const btnControllers = VARIANTS.map((v, idx) => {
        const fid = `lgb-opt-${idx}-${Math.random().toString(36).slice(2, 7)}`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lgb-btn';
        btn.dataset.surface = v.surface;
        btn.dataset.material = v.material;
        btn.style.setProperty('--og-radius', `${v.radius}px`);
        btn.style.setProperty('--og-pad', v.pad);
        btn.style.setProperty('--og-tint', v.tint);
        btn.style.setProperty('--og-tint-alpha', v.material === 'frosted' ? '0.24' : v.material === 'tinted' ? '0.26' : '0.06');
        btn.style.setProperty('--og-text', '#F6F7FA');
        btn.style.setProperty('--og-text-shadow', '0 1px 2px rgba(0,0,0,0.45)');

        btn.innerHTML = `
          <span class="lgb-face">
            <span class="lgb-body"></span>
            <span class="lgb-surface">
              <span class="lgb-tint"></span>
              <span class="lgb-shoulder"></span>
              <img class="lgb-normal" alt="" />
              <span class="lgb-ptr-light lgb-p1"></span>
              <span class="lgb-reflect"></span>
              <span class="lgb-caustic"></span>
              <span class="lgb-bottom"></span>
            </span>
            <span class="lgb-rim">
              <span class="lgb-ptr-light lgb-p2"></span>
              <span class="lgb-ptr-light lgb-p3"></span>
            </span>
            <span class="lgb-label">${v.label}</span>
            <span class="lgb-icon">${ICONS[v.icon]}</span>
          </span>
        `;

        const face = btn.querySelector('.lgb-face');
        const body = btn.querySelector('.lgb-body');
        const surface = btn.querySelector('.lgb-surface');
        const shoulderEl = btn.querySelector('.lgb-shoulder');
        const normalImg = btn.querySelector('.lgb-normal');
        const rim = btn.querySelector('.lgb-rim');
        const p1 = btn.querySelector('.lgb-p1');
        const p2 = btn.querySelector('.lgb-p2');
        const p3 = btn.querySelector('.lgb-p3');
        const reflect = btn.querySelector('.lgb-reflect');
        const caustic = btn.querySelector('.lgb-caustic');

        // Filtro SVG de refracción por botón
        const filterEl = document.createElementNS(svgNS, 'filter');
        filterEl.setAttribute('id', fid);
        filterEl.setAttribute('color-interpolation-filters', 'sRGB');
        filterEl.setAttribute('filterUnits', 'userSpaceOnUse');
        const feImg = document.createElementNS(svgNS, 'feImage');
        feImg.setAttribute('preserveAspectRatio', 'none');
        feImg.setAttribute('result', 'dispMap');
        const feDisp = document.createElementNS(svgNS, 'feDisplacementMap');
        feDisp.setAttribute('in', 'SourceGraphic');
        feDisp.setAttribute('in2', 'dispMap');
        feDisp.setAttribute('xChannelSelector', 'R');
        feDisp.setAttribute('yChannelSelector', 'G');
        filterEl.append(feImg, feDisp);
        defs.appendChild(filterEl);

        const buildOptics = () => {
          const bw = Math.round(btn.offsetWidth);
          const bh = Math.round(btn.offsetHeight);
          if (!bw || !bh) return;
          const maps = makeGlassMaps(bw, bh, v.radius, v.shoulder);
          if (maps.highlight) normalImg.src = maps.highlight;
          if (maps.displacement && supportsBackdropSvg) {
            filterEl.setAttribute('x', '0');
            filterEl.setAttribute('y', '0');
            filterEl.setAttribute('width', String(bw));
            filterEl.setAttribute('height', String(bh));
            feImg.setAttribute('width', String(bw));
            feImg.setAttribute('height', String(bh));
            feImg.setAttribute('href', maps.displacement);
            feDisp.setAttribute('scale', String((2 * v.shoulder * v.refraction).toFixed(2)));
            const bf = `url(#${fid}) blur(${v.blur}px) saturate(1.18)`;
            surface.style.backdropFilter = bf;
            surface.style.webkitBackdropFilter = bf;
          } else {
            const bf = `blur(${v.blur + 6}px) saturate(1.25)`;
            surface.style.backdropFilter = bf;
            surface.style.webkitBackdropFilter = bf;
          }
        };

        // Estado spring 1:1
        const st = {
          hovered: false, pressed: false,
          tx: 0, ty: 0, px: 0, py: 0,
          h: 0, p: 0,
        };

        btn.addEventListener('pointerenter', () => { st.hovered = true; });
        btn.addEventListener('pointermove', (e) => {
          st.hovered = true;
          const r = btn.getBoundingClientRect();
          if (!r.width || !r.height) return;
          st.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
          st.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        });
        btn.addEventListener('pointerleave', () => { st.hovered = false; st.pressed = false; });
        btn.addEventListener('pointerdown', () => { st.pressed = true; });
        btn.addEventListener('pointerup', () => { st.pressed = false; });

        const tickBtn = () => {
          st.px += (st.tx - st.px) * 0.16;
          st.py += (st.ty - st.py) * 0.16;
          st.h += ((st.hovered ? 1 : 0) - st.h) * 0.12;
          st.p += ((st.pressed ? 1 : 0) - st.p) * 0.24;

          const h = Math.max(0, Math.min(1, st.h));
          const p = Math.max(0, Math.min(1, st.p));
          const rx = -st.py * h * 3.5 + p * 2.4;
          const ry = st.px * h * 4.5;
          const faceY = -1.2 * h + 2.2 * p;
          const sx = 1 - p * 0.012;
          const sy = 1 - p * 0.03;

          face.style.transform = `translate3d(0, ${faceY.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;

          const lift = h * (1 - p);
          body.style.boxShadow = `0 1px 1px #00000028, 0 ${(4 + lift * 2 - p * 2).toFixed(1)}px ${(6 + lift * 2 - p * 2).toFixed(1)}px -3px #00000040, 0 ${(14 + lift * 4 - p * 8).toFixed(1)}px ${(24 + lift * 5 - p * 11).toFixed(1)}px -10px #00000045`;
          const sh = h * (1 - p * 0.4);
          shoulderEl.style.boxShadow = `inset 0 ${(9 - sh * 2.5).toFixed(1)}px ${(12 - sh * 2).toFixed(1)}px -8px #00000070, inset 0 ${(-9 + sh * 2).toFixed(1)}px 9px -7px #ffffffed, inset 5px 0 8px -7px #0000006b, inset -5px 0 8px -7px #0000004d`;

          const lx = 50 + st.px * 44;
          const ly = 50 + st.py * 38;
          const ox = 100 - lx;
          const oy = 100 - ly;
          const localOp = h * 0.85 * (1 - p * 0.18);

          p1.style.opacity = localOp.toFixed(3);
          p1.style.background = `radial-gradient(ellipse 84px 48px at ${lx.toFixed(1)}% ${ly.toFixed(1)}%, #ffffff38 0%, #ffffff16 38%, #ffffff00 78%)`;
          p2.style.opacity = localOp.toFixed(3);
          p2.style.background = `radial-gradient(ellipse 96px 52px at ${lx.toFixed(1)}% ${ly.toFixed(1)}%, #ffffffff 0%, #ffffffc0 34%, #ffffff00 82%)`;
          p3.style.opacity = (localOp * 0.85).toFixed(3);
          p3.style.background = `radial-gradient(ellipse 74px 38px at ${ox.toFixed(1)}% ${oy.toFixed(1)}%, #ffffffa8 0%, #ffffff38 36%, #ffffff00 82%)`;

          const ang = 180 + st.px * h * 18 - h * 26;
          rim.style.background = `conic-gradient(from ${ang.toFixed(1)}deg at 50% 50%, #ffffffdf 0deg, #ffffff60 36deg, #ffffff05 68deg, #00000021 112deg, #ffffff18 155deg, #ffffff 190deg, #ffffffb3 217deg, #ffffff06 256deg, #0000000f 300deg, #ffffff15 335deg, #ffffffdf 360deg)`;

          const refX = -30 + h * 36 + st.px * h * 9;
          const refY = st.py * h * 5;
          reflect.style.transform = `translate3d(${refX.toFixed(1)}%, ${refY.toFixed(1)}px, 0)`;
          reflect.style.opacity = (0.16 + 0.18 * h + 0.08 * Math.sin(Math.PI * h)).toFixed(3);

          caustic.style.transform = `translateX(${(h * 75 + st.px * h * 55).toFixed(1)}%)`;
          caustic.style.opacity = (0.12 + h * 0.65).toFixed(3);
        };

        grid.appendChild(btn);
        return { btn, buildOptics, tickBtn };
      });

      stage.appendChild(wrap);
      requestAnimationFrame(() => btnControllers.forEach((c) => c.buildOptics()));
      const onResize = () => btnControllers.forEach((c) => c.buildOptics());
      addEventListener('resize', onResize);

      // Selector de fondo para ver la refracción sobre foto real, fondo oscuro o claro
      const setBackdrop = (mode) => {
        const h2 = titleBox.querySelector('.lgb-h2');
        const sub = titleBox.querySelector('.lgb-sub');
        if (mode === 'photo') {
          bgImg.style.opacity = '1';
          bgScrim.style.opacity = '1';
          wrap.style.background = '#05070b';
          h2.style.color = '#ffffff';
          sub.style.color = 'rgba(241,245,249,0.78)';
          btnControllers.forEach(({ btn }) => {
            btn.dataset.surface = 'dark';
            btn.style.setProperty('--og-text', '#F6F7FA');
            btn.style.setProperty('--og-text-shadow', '0 1px 2px rgba(0,0,0,0.45)');
          });
        } else if (mode === 'dark') {
          bgImg.style.opacity = '0';
          bgScrim.style.opacity = '0';
          wrap.style.background = 'radial-gradient(circle at 30% 35%, #1e1b4b 0%, #090d16 55%, #05070b 100%)';
          h2.style.color = '#ffffff';
          sub.style.color = 'rgba(226,232,240,0.7)';
          btnControllers.forEach(({ btn }) => {
            btn.dataset.surface = 'dark';
            btn.style.setProperty('--og-text', '#F6F7FA');
            btn.style.setProperty('--og-text-shadow', '0 1px 2px rgba(0,0,0,0.45)');
          });
        } else {
          bgImg.style.opacity = '0';
          bgScrim.style.opacity = '0';
          wrap.style.background = 'linear-gradient(135deg, #e2e8f0 0%, #f8fafc 48%, #dbeafe 100%)';
          h2.style.color = '#0f172a';
          sub.style.color = '#475569';
          btnControllers.forEach(({ btn }) => {
            btn.dataset.surface = 'light';
            btn.style.setProperty('--og-text', '#1e293b');
            btn.style.setProperty('--og-text-shadow', '0 1px 1px rgba(255,255,255,0.55)');
          });
        }
      };
      setBackdrop('photo');

      let photoIdx = 6;
      if (extraControls) {
        const bgBtns = [];
        [
          { id: 'photo', lbl: '🖼️ Fondo Foto' },
          { id: 'dark', lbl: '🌌 Oscuro' },
          { id: 'light', lbl: '☀️ Claro' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.lbl;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            bgBtns.forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            setBackdrop(m.id);
          };
          extraControls.appendChild(b);
          bgBtns.push(b);
        });
        const nextPhoto = document.createElement('button');
        nextPhoto.textContent = '↻ Otra foto';
        nextPhoto.onclick = () => {
          photoIdx = (photoIdx + 1) % LANDSCAPE_PHOTOS.length;
          bgImg.src = LANDSCAPE_PHOTOS[photoIdx];
          bgBtns.forEach((x, i) => x.classList.toggle('active', i === 0));
          setBackdrop('photo');
        };
        extraControls.appendChild(nextPhoto);
      }

      let raf = 0;
      const loop = () => {
        btnControllers.forEach((c) => c.tickBtn());
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', onResize);
        styleTag.remove();
        wrap.remove();
      };
    },
  },
];
