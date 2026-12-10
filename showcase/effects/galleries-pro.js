import * as THREE from 'three';
import { LANDSCAPE_PHOTOS, PORTRAIT_PHOTOS, ALL_PHOTOS, loadCoverTexture } from './gallery-media.js';

// Proyectos demo editoriales adaptados a Franxu Studio con fotos reales locales
const PROJECTS = [
  { id: '01', title: 'FRANXU.ES', cat: '3D WebGL Portfolio', year: '2026', c1: '#064e3b', c2: '#0f172a', accent: '#34d399', img: PORTRAIT_PHOTOS[0] },
  { id: '02', title: 'HOMIOT IOT', cat: 'Navier-Stokes Identity', year: '2026', c1: '#1e3a8a', c2: '#090d16', accent: '#38bdf8', img: PORTRAIT_PHOTOS[2] },
  { id: '03', title: 'OBSIDIAN LAB', cat: 'Shaders & Motion', year: '2026', c1: '#4c1d95', c2: '#0b0a10', accent: '#c084fc', img: PORTRAIT_PHOTOS[5] },
  { id: '04', title: 'SOLAR STUDIO', cat: 'Interactive Campaign', year: '2025', c1: '#7c2d12', c2: '#120d0a', accent: '#fb923c', img: PORTRAIT_PHOTOS[9] },
  { id: '05', title: 'CRIMSON GRID', cat: 'Brutalist Direction', year: '2025', c1: '#7f1d1d', c2: '#09090b', accent: '#f87171', img: PORTRAIT_PHOTOS[12] },
  { id: '06', title: 'AURORA LUXE', cat: 'Editorial E-Commerce', year: '2025', c1: '#713f12', c2: '#0c0a09', accent: '#facc15', img: PORTRAIT_PHOTOS[15] },
];

function createProjectCanvas(p, w = 640, h = 820) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, p.c1); g.addColorStop(1, p.c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const rg = ctx.createRadialGradient(w * 0.35, h * 0.3, 10, w * 0.35, h * 0.3, w * 0.75);
  rg.addColorStop(0, p.accent + '66'); rg.addColorStop(1, 'transparent');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);
  ctx.beginPath(); ctx.arc(w * 0.5, h * 0.44, Math.min(w, h) * 0.24, 0, Math.PI * 2);
  ctx.strokeStyle = p.accent; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(`FRANXU // ${p.id} — ${p.year}`, 52, 82);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 54px Inter, system-ui, sans-serif';
  ctx.fillText(p.title, 52, h - 115);
  ctx.fillStyle = p.accent; ctx.font = '600 24px Inter, system-ui, sans-serif';
  ctx.fillText(p.cat, 52, h - 68);
  return c;
}

function cardStyle(p) {
  return `background:linear-gradient(to top,rgba(5,7,11,0.88) 0%,rgba(5,7,11,0.22) 48%,rgba(5,7,11,0.12) 100%),url("${p.img}") center/cover no-repeat;border:1px solid rgba(255,255,255,0.18);`;
}

export const GALLERIES_PRO_EFFECTS = [
  // 1. Alloy Accordion (Expanding 3D Tilt Image Accordion Gallery — 1:1 con paneles inclinados en 3D, tinte azul en reposo y parallax drift)
  {
    id: 'alloy-accordion',
    name: 'Alloy Accordion (3D Image Gallery)',
    category: 'scroll',
    catLabel: 'Galería · Acordeón 3D 1:1',
    desc: 'Port 1:1 de Alloy Accordion Gallery: acordeón de imágenes expandibles con inclinación 3D simétrica en paneles laterales, tinte índigo en reposo, parallax drift al cursor y apertura frontal al clic.',
    mount({ stage, extraControls }) {
      const PANELS = [
        { title: 'Jupiter', img: LANDSCAPE_PHOTOS[0] },
        { title: 'Ridgeline', img: LANDSCAPE_PHOTOS[1] },
        { title: 'Falls', img: LANDSCAPE_PHOTOS[3] },
        { title: 'Harbour', img: LANDSCAPE_PHOTOS[5] },
        { title: 'Skyline', img: LANDSCAPE_PHOTOS[7] },
      ];

      let activeIdx = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#070910;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(20px,3.2vh,34px);padding:24px clamp(16px,3.5vw,44px);overflow:hidden;user-select:none;transition:background 0.35s ease;';

      // Resplandor ambiental lavanda suave que acompaña al panel activo
      const glow = document.createElement('div');
      glow.style.cssText = 'position:absolute;width:44vw;height:44vw;max-width:560px;max-height:560px;border-radius:50%;background:radial-gradient(circle,rgba(139,92,246,0.28) 0%,rgba(167,139,250,0.09) 45%,transparent 72%);filter:blur(40px);pointer-events:none;top:54%;left:20%;transform:translate(-50%,-50%);transition:left 0.85s cubic-bezier(0.22,1,0.36,1);';
      wrap.appendChild(glow);

      // Cabecera editorial serif
      const header = document.createElement('div');
      header.style.cssText = 'position:relative;z-index:2;text-align:center;pointer-events:none;';
      const titleEl = document.createElement('h2');
      titleEl.textContent = 'Accordion Gallery';
      titleEl.style.cssText = 'font-family:"Georgia","Times New Roman",serif;font-size:clamp(32px,4.4vw,54px);font-weight:400;color:#f8fafc;letter-spacing:-0.025em;line-height:1.05;margin:0;transition:color 0.3s ease;';
      const subEl = document.createElement('p');
      subEl.textContent = 'Expanding image accordion with 3D tilt, parallax drift and smooth motion.';
      subEl.style.cssText = 'font-family:Inter,system-ui,sans-serif;font-size:clamp(12px,1.1vw,14px);color:#94a3b8;margin:8px 0 0;transition:color 0.3s ease;';
      header.append(titleEl, subEl);
      wrap.appendChild(header);

      // Fila 3D con perspectiva
      const row = document.createElement('div');
      row.style.cssText = 'position:relative;z-index:2;width:min(94vw,1120px);height:min(58vh,450px);display:flex;align-items:stretch;gap:12px;perspective:1300px;';

      // Lightbox frontal al clicar el panel expandido
      const lightbox = document.createElement('div');
      lightbox.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(10,12,18,0.9);backdrop-filter:blur(16px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;opacity:0;pointer-events:none;transition:opacity 0.3s ease;cursor:zoom-out;';
      const lbImg = document.createElement('img');
      lbImg.style.cssText = 'max-width:min(88vw,980px);max-height:78vh;object-fit:contain;border-radius:14px;box-shadow:0 30px 90px rgba(0,0,0,0.75);transform:scale(0.94);transition:transform 0.38s cubic-bezier(0.22,1,0.36,1);';
      const lbCap = document.createElement('div');
      lbCap.style.cssText = 'margin-top:14px;font-family:"Georgia",serif;font-size:20px;color:#ffffff;letter-spacing:0.02em;';
      lightbox.append(lbImg, lbCap);
      let lbOpen = false;
      const closeLb = () => { lbOpen = false; lightbox.style.opacity = '0'; lightbox.style.pointerEvents = 'none'; lbImg.style.transform = 'scale(0.94)'; };
      const openLb = (p) => {
        lbOpen = true;
        lbImg.src = p.img;
        lbImg.alt = p.title;
        lbCap.textContent = `| ${p.title}`;
        lightbox.style.opacity = '1';
        lightbox.style.pointerEvents = 'auto';
        requestAnimationFrame(() => { lbImg.style.transform = 'scale(1)'; });
      };
      lightbox.onclick = closeLb;

      const panelObjs = PANELS.map((p, i) => {
        const slot = document.createElement('div');
        slot.style.cssText = 'position:relative;flex:1;min-width:0;cursor:pointer;transform-style:preserve-3d;transition:flex 0.72s cubic-bezier(0.22,1,0.36,1),transform 0.72s cubic-bezier(0.22,1,0.36,1);will-change:flex,transform;';

        const card = document.createElement('div');
        card.style.cssText = 'position:absolute;inset:0;border-radius:14px;overflow:hidden;box-shadow:0 18px 44px rgba(15,23,42,0.18);background:#0f172a;';

        const img = document.createElement('img');
        img.src = p.img;
        img.alt = p.title;
        img.draggable = false;
        img.style.cssText = 'position:absolute;inset:-6%;width:112%;height:112%;object-fit:cover;display:block;pointer-events:none;transition:filter 0.65s ease,transform 0.45s ease-out;will-change:transform,filter;';

        // Velo índigo/azul oscuro para paneles colapsados (desaparece al expandirse)
        const tint = document.createElement('div');
        tint.style.cssText = 'position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,32,74,0.42),rgba(10,22,56,0.62));pointer-events:none;transition:opacity 0.6s ease;';

        // Degradado inferior para el título
        const scrim = document.createElement('div');
        scrim.style.cssText = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(4,8,20,0.72) 0%,rgba(4,8,20,0.12) 34%,transparent 60%);pointer-events:none;transition:opacity 0.5s ease;';

        const cap = document.createElement('div');
        cap.style.cssText = 'position:absolute;left:22px;bottom:20px;z-index:4;display:flex;align-items:center;gap:10px;pointer-events:none;transition:opacity 0.45s ease,transform 0.55s cubic-bezier(0.22,1,0.36,1);';
        cap.innerHTML = `<span style="width:2px;height:18px;background:#ffffff;border-radius:2px;opacity:0.9;"></span><span style="font-family:'Georgia',serif;font-size:clamp(16px,1.5vw,21px);color:#ffffff;letter-spacing:0.01em;text-shadow:0 2px 12px rgba(0,0,0,0.45);">${p.title}</span>`;

        card.append(img, tint, scrim, cap);
        slot.appendChild(card);

        slot.onmouseenter = () => {
          if (activeIdx !== i) {
            activeIdx = i;
            sync();
          }
        };
        slot.onmousemove = (e) => {
          if (activeIdx !== i) return;
          const r = slot.getBoundingClientRect();
          const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
          img.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.03)`;
        };
        slot.onmouseleave = () => {
          img.style.transform = 'translate3d(0,0,0) scale(1)';
        };
        slot.onclick = () => {
          if (activeIdx === i) {
            openLb(p);
          } else {
            activeIdx = i;
            sync();
          }
        };

        row.appendChild(slot);
        return { slot, img, tint, scrim, cap };
      });

      function sync() {
        const pct = 18 + (activeIdx / (PANELS.length - 1)) * 64;
        glow.style.left = `${pct}%`;

        panelObjs.forEach(({ slot, img, tint, scrim, cap }, i) => {
          const isAct = i === activeIdx;
          if (isAct) {
            slot.style.flex = '4.9';
            slot.style.transform = 'rotateY(0deg) translateZ(18px)';
            slot.style.zIndex = '10';
            img.style.filter = 'grayscale(0%) brightness(1) contrast(1.02)';
            tint.style.opacity = '0';
            scrim.style.opacity = '1';
            cap.style.opacity = '1';
            cap.style.transform = 'translateY(0)';
          } else {
            // Inclinación 3D simétrica: izquierda gira +24°, derecha gira -24°
            const rotY = i < activeIdx ? 24 : -24;
            slot.style.flex = '1';
            slot.style.transform = `rotateY(${rotY}deg) translateZ(-12px)`;
            slot.style.zIndex = String(5 - Math.abs(i - activeIdx));
            img.style.filter = 'grayscale(100%) brightness(0.68) contrast(1.08)';
            img.style.transform = 'translate3d(0,0,0) scale(1)';
            tint.style.opacity = '1';
            scrim.style.opacity = '0.2';
            cap.style.opacity = '0';
            cap.style.transform = 'translateY(10px)';
          }
        });
      }
      sync();

      const onKey = (e) => {
        if (e.key === 'Escape' && lbOpen) closeLb();
        else if (!lbOpen && e.key === 'ArrowRight') { activeIdx = (activeIdx + 1) % PANELS.length; sync(); }
        else if (!lbOpen && e.key === 'ArrowLeft') { activeIdx = (activeIdx - 1 + PANELS.length) % PANELS.length; sync(); }
      };
      addEventListener('keydown', onKey);

      if (extraControls) {
        [
          { n: 'Modo Oscuro', bg: '#070910', title: '#f8fafc', sub: '#94a3b8', glowBg: 'radial-gradient(circle,rgba(139,92,246,0.28) 0%,rgba(167,139,250,0.09) 45%,transparent 72%)' },
          { n: 'Modo Claro', bg: '#fcfcff', title: '#141418', sub: '#64748b', glowBg: 'radial-gradient(circle,rgba(139,92,246,0.22) 0%,rgba(167,139,250,0.08) 45%,transparent 72%)' },
        ].forEach((m, idx) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            wrap.style.background = m.bg;
            titleEl.style.color = m.title;
            subEl.style.color = m.sub;
            glow.style.background = m.glowBg;
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      wrap.append(row, lightbox);
      stage.appendChild(wrap);
      return () => { removeEventListener('keydown', onKey); wrap.remove(); };
    },
  },

  // 2. Arc Project Showcase (split 50/50 con dial circular interactivo, webs en vivo franxudiaz.es / homiot.es e imágenes con apertura frontal)
  {
    id: 'arc-project-showcase',
    name: 'Arc Project Showcase',
    category: 'scroll',
    catLabel: 'Galería · Arco Curvo 1:1',
    desc: 'Port 1:1 de Arc Project Showcase: split 50/50 con visor vertical fluido a la izquierda, dial circular concéntrico con punto rojo activo a la derecha y botón central View project → (abre la web en proyectos web o trae la imagen al frente).',
    mount({ stage, extraControls }) {
      const ITEMS = [
        { title: 'Franxu Diaz', sub: '3D WebGL Portfolio · Live Web', type: 'web', url: 'https://franxudiaz.es/' },
        { title: 'Homiot IoT', sub: 'Smart Platform · Live Web', type: 'web', url: 'https://homiot.es/' },
        { title: 'Redshift', sub: 'Motion / Digital Experience', type: 'image', img: PORTRAIT_PHOTOS[0] },
        { title: 'Forme', sub: 'Brand Identity / Packaging', type: 'image', img: PORTRAIT_PHOTOS[4] },
        { title: 'Heatwave', sub: 'Culture / Campaign', type: 'image', img: PORTRAIT_PHOTOS[7] },
        { title: 'Nocturne', sub: 'Editorial / Photography', type: 'image', img: PORTRAIT_PHOTOS[11] },
        { title: 'Afterimage', sub: 'Campaign / Art Direction', type: 'image', img: PORTRAIT_PHOTOS[14] },
        { title: 'Oblique', sub: 'Brand Identity / Design', type: 'image', img: PORTRAIT_PHOTOS[18] },
      ];
      const N = ITEMS.length;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;display:flex;overflow:hidden;user-select:none;background:#f7f5f0;font-family:Inter,system-ui,-apple-system,sans-serif;';

      // Mitad izquierda (50%): visor vertical continuo de imágenes y capturas web en vivo
      const leftPane = document.createElement('div');
      leftPane.style.cssText = 'position:relative;width:50%;height:100%;overflow:hidden;background:#0a0a0c;';

      const mediaSlots = ITEMS.map((item) => {
        const slot = document.createElement('div');
        slot.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:hidden;will-change:transform;';

        if (item.type === 'web') {
          // Captura viva escalada a tamaño escritorio completo (sin foto ajena detrás)
          const iframeWrap = document.createElement('div');
          iframeWrap.style.cssText = 'position:absolute;inset:0;overflow:hidden;background:#090b10;pointer-events:none;';
          const iframe = document.createElement('iframe');
          iframe.src = item.url;
          iframe.title = item.title;
          iframe.loading = 'lazy';
          iframe.style.cssText = 'position:absolute;top:0;left:0;width:1366px;height:1400px;border:none;transform-origin:0 0;background:#090b10;pointer-events:none;';
          iframeWrap.appendChild(iframe);
          slot.appendChild(iframeWrap);

          // Badge sutil indicando web en vivo
          const badge = document.createElement('div');
          badge.style.cssText = 'position:absolute;top:22px;left:22px;z-index:4;padding:6px 12px;border-radius:999px;background:rgba(10,10,12,0.72);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.16);color:#ffffff;font-size:11px;font-family:"JetBrains Mono",monospace;letter-spacing:0.04em;display:flex;align-items:center;gap:7px;';
          badge.innerHTML = `<span style="width:7px;height:7px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399;"></span>${item.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
          slot.appendChild(badge);
          slot._iframe = iframe;
        } else {
          const img = document.createElement('img');
          img.src = item.img;
          img.alt = item.title;
          img.draggable = false;
          img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';
          slot.appendChild(img);
        }

        // Degradado inferior para legibilidad de "Projects."
        const scrim = document.createElement('div');
        scrim.style.cssText = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.62) 0%,rgba(0,0,0,0.08) 38%,transparent 65%);pointer-events:none;';
        slot.appendChild(scrim);
        leftPane.appendChild(slot);
        return slot;
      });

      // Semicírculo óptico rotatorio en la costura central:
      // Usa la MISMA geometría (inset: 0) y el MISMO translateY que leftPane con clip-path: circle(R at 100% 50%)
      // y transform-origin: 100% 50%, así al terminar de girar (0°) cada píxel encaja al 100% sin salto ni costura.
      const lensWrap = document.createElement('div');
      lensWrap.style.cssText = 'position:absolute;inset:0;z-index:6;pointer-events:none;transition:opacity 0.25s ease;will-change:opacity;';
      const lensRotor = document.createElement('div');
      lensRotor.style.cssText = 'position:absolute;inset:0;transform-origin:100% 50%;will-change:transform;';
      const lensSlots = ITEMS.map((item) => {
        const s = document.createElement('div');
        s.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:hidden;will-change:transform;';
        if (item.type === 'image') {
          const im = document.createElement('img');
          im.src = item.img;
          im.alt = '';
          im.draggable = false;
          im.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';
          const sc = document.createElement('div');
          sc.style.cssText = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.62) 0%,rgba(0,0,0,0.08) 38%,transparent 65%);pointer-events:none;';
          s.append(im, sc);
        }
        lensRotor.appendChild(s);
        return s;
      });
      lensWrap.appendChild(lensRotor);
      leftPane.appendChild(lensWrap);

      const leftHeading = document.createElement('div');
      leftHeading.textContent = 'Projects.';
      leftHeading.style.cssText = 'position:absolute;left:clamp(20px,3vw,36px);bottom:clamp(18px,3vh,30px);z-index:10;font-size:clamp(42px,5.6vw,74px);font-weight:700;color:#ffffff;letter-spacing:-0.045em;line-height:0.95;pointer-events:none;text-shadow:0 6px 28px rgba(0,0,0,0.45);';
      leftPane.appendChild(leftHeading);

      // Mitad derecha (50%): dial con arcos concéntricos SVG y etiquetas en órbita (Modo Oscuro por defecto + Modo Claro seleccionable)
      const rightPane = document.createElement('div');
      rightPane.style.cssText = 'position:relative;width:50%;height:100%;overflow:hidden;background:#090b10;transition:background 0.3s ease;';

      const svgNS = 'http://www.w3.org/2000/svg';
      const arcSvg = document.createElementNS(svgNS, 'svg');
      arcSvg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
      const outerCircle = document.createElementNS(svgNS, 'circle');
      outerCircle.setAttribute('fill', 'none');
      outerCircle.setAttribute('stroke', 'rgba(20,18,16,0.1)');
      outerCircle.setAttribute('stroke-width', '1');
      const innerArc = document.createElementNS(svgNS, 'path');
      innerArc.setAttribute('fill', 'none');
      innerArc.setAttribute('stroke', 'rgba(20,18,16,0.12)');
      innerArc.setAttribute('stroke-width', '1');
      const topArrow = document.createElementNS(svgNS, 'path');
      topArrow.setAttribute('fill', 'none');
      topArrow.setAttribute('stroke', 'rgba(20,18,16,0.65)');
      topArrow.setAttribute('stroke-width', '1.4');
      topArrow.setAttribute('stroke-linecap', 'round');
      topArrow.setAttribute('stroke-linejoin', 'round');
      const botArrow = document.createElementNS(svgNS, 'path');
      botArrow.setAttribute('fill', 'none');
      botArrow.setAttribute('stroke', 'rgba(20,18,16,0.65)');
      botArrow.setAttribute('stroke-width', '1.4');
      botArrow.setAttribute('stroke-linecap', 'round');
      botArrow.setAttribute('stroke-linejoin', 'round');
      const activeHalo = document.createElementNS(svgNS, 'circle');
      activeHalo.setAttribute('r', '7');
      activeHalo.setAttribute('fill', '#f7f5f0');
      activeHalo.setAttribute('stroke', 'rgba(180,120,75,0.45)');
      activeHalo.setAttribute('stroke-width', '1');
      const activeDot = document.createElementNS(svgNS, 'circle');
      activeDot.setAttribute('r', '3.2');
      activeDot.setAttribute('fill', '#b87442');
      arcSvg.append(outerCircle, innerArc, topArrow, botArrow, activeHalo, activeDot);
      rightPane.appendChild(arcSvg);

      const labelEls = ITEMS.map((item, i) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.style.cssText = 'position:absolute;left:0;top:0;background:none;border:none;padding:6px 10px 6px 22px;text-align:left;cursor:pointer;transform-origin:0 50%;will-change:transform,opacity;';
        el.innerHTML = `
          <div class="arc-t" style="font-size:clamp(16px,1.7vw,22px);font-weight:500;color:#171614;letter-spacing:-0.02em;line-height:1.15;white-space:nowrap;">${item.title}</div>
          <div class="arc-s" style="font-size:10.5px;color:#7a756d;margin-top:2px;white-space:nowrap;">${item.sub}</div>
        `;
        el.onclick = () => {
          // Ruta circular más corta hacia el índice clicado
          let diff = i - (Math.round(target) % N + N) % N;
          if (diff > N / 2) diff -= N;
          if (diff < -N / 2) diff += N;
          target = Math.round(target) + diff;
        };
        rightPane.appendChild(el);
        return el;
      });

      // Botón circular fino en la costura 50/50: "View project →" (abre web o abre imagen al frente)
      const centerBtn = document.createElement('button');
      centerBtn.type = 'button';
      centerBtn.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:25;width:116px;height:116px;border-radius:50%;border:1px solid rgba(128,124,116,0.28);background:radial-gradient(circle,rgba(247,245,240,0.08),transparent 70%);backdrop-filter:blur(2px);color:#171614;font-size:11px;font-weight:500;letter-spacing:0.01em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;transition:transform 0.25s ease,background 0.25s ease,border-color 0.25s ease;';
      centerBtn.innerHTML = `<span class="arc-btn-pill" style="padding:5px 10px;border-radius:999px;background:rgba(247,245,240,0.88);color:#171614;display:inline-flex;align-items:center;gap:5px;box-shadow:0 4px 16px rgba(0,0,0,0.12);transition:background 0.2s,color 0.2s;"><span class="arc-btn-lbl">View project</span><span style="font-size:12px;line-height:1;">→</span></span>`;
      let isDark = true;
      const applyTheme = (dark) => {
        isDark = dark;
        wrap.style.background = dark ? '#090b10' : '#f7f5f0';
        rightPane.style.background = dark ? '#090b10' : '#f7f5f0';
        outerCircle.setAttribute('stroke', dark ? 'rgba(255,255,255,0.13)' : 'rgba(20,18,16,0.1)');
        innerArc.setAttribute('stroke', dark ? 'rgba(255,255,255,0.16)' : 'rgba(20,18,16,0.12)');
        topArrow.setAttribute('stroke', dark ? 'rgba(255,255,255,0.72)' : 'rgba(20,18,16,0.65)');
        botArrow.setAttribute('stroke', dark ? 'rgba(255,255,255,0.72)' : 'rgba(20,18,16,0.65)');
        activeHalo.setAttribute('fill', dark ? '#090b10' : '#f7f5f0');
        activeHalo.setAttribute('stroke', dark ? 'rgba(245,158,11,0.55)' : 'rgba(180,120,75,0.45)');
        activeDot.setAttribute('fill', dark ? '#f59e0b' : '#b87442');
        labelEls.forEach((el) => {
          el.querySelector('.arc-t').style.color = dark ? '#f8fafc' : '#171614';
          el.querySelector('.arc-s').style.color = dark ? '#94a3b8' : '#7a756d';
        });
        const pill = centerBtn.querySelector('.arc-btn-pill');
        pill.style.background = dark ? 'rgba(15,23,42,0.88)' : 'rgba(247,245,240,0.88)';
        pill.style.color = dark ? '#f8fafc' : '#171614';
        centerBtn.style.borderColor = dark ? 'rgba(255,255,255,0.24)' : 'rgba(128,124,116,0.28)';
      };

      centerBtn.onmouseenter = () => {
        const pill = centerBtn.querySelector('.arc-btn-pill');
        pill.style.background = isDark ? '#f8fafc' : '#171614';
        pill.style.color = isDark ? '#090b10' : '#f7f5f0';
        centerBtn.style.borderColor = isDark ? 'rgba(255,255,255,0.55)' : 'rgba(23,22,20,0.5)';
        centerBtn.style.transform = 'translate(-50%,-50%) scale(1.06)';
      };
      centerBtn.onmouseleave = () => {
        const pill = centerBtn.querySelector('.arc-btn-pill');
        pill.style.background = isDark ? 'rgba(15,23,42,0.88)' : 'rgba(247,245,240,0.88)';
        pill.style.color = isDark ? '#f8fafc' : '#171614';
        centerBtn.style.borderColor = isDark ? 'rgba(255,255,255,0.24)' : 'rgba(128,124,116,0.28)';
        centerBtn.style.transform = 'translate(-50%,-50%) scale(1)';
      };

      applyTheme(true);
      if (extraControls) {
        [
          { n: 'Modo Oscuro', d: true },
          { n: 'Modo Claro', d: false },
        ].forEach((m, idx) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            applyTheme(m.d);
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      // Lightbox frontal para ítems de imagen
      const lightbox = document.createElement('div');
      lightbox.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(8,8,10,0.92);backdrop-filter:blur(18px);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;opacity:0;pointer-events:none;transition:opacity 0.32s ease;cursor:zoom-out;';
      const lbImg = document.createElement('img');
      lbImg.style.cssText = 'max-width:min(88vw,920px);max-height:78vh;object-fit:contain;border-radius:12px;box-shadow:0 30px 90px rgba(0,0,0,0.75);transform:scale(0.94);transition:transform 0.4s cubic-bezier(0.22,1,0.36,1);';
      const lbCap = document.createElement('div');
      lbCap.style.cssText = 'margin-top:16px;text-align:center;color:#f5f3ef;';
      lightbox.append(lbImg, lbCap);

      let lbOpen = false;
      const closeLightbox = () => {
        lbOpen = false;
        lightbox.style.opacity = '0';
        lightbox.style.pointerEvents = 'none';
        lbImg.style.transform = 'scale(0.94)';
      };
      const openLightbox = (item) => {
        lbOpen = true;
        lbImg.src = item.img;
        lbImg.alt = item.title;
        lbCap.innerHTML = `<div style="font-size:20px;font-weight:600;letter-spacing:-0.02em;">${item.title}</div><div style="font-size:12px;color:rgba(245,243,239,0.62);margin-top:4px;">${item.sub} · Clic o Esc para volver</div>`;
        lightbox.style.opacity = '1';
        lightbox.style.pointerEvents = 'auto';
        requestAnimationFrame(() => { lbImg.style.transform = 'scale(1)'; });
      };
      lightbox.onclick = closeLightbox;

      let target = 2; // Empezamos en Redshift para lucir el semicírculo rotatorio desde el primer segundo
      let cur = 2;
      let prevCur = 2;
      let snapTimer = 0;

      const getActiveIndex = () => ((Math.round(cur) % N) + N) % N;

      centerBtn.onclick = () => {
        const item = ITEMS[getActiveIndex()];
        if (!item) return;
        if (item.type === 'web') {
          window.open(item.url, '_blank', 'noopener,noreferrer');
        } else {
          openLightbox(item);
        }
      };

      wrap.append(leftPane, rightPane, centerBtn, lightbox);
      stage.appendChild(wrap);

      const scaleIframes = () => {
        const lw = leftPane.clientWidth || innerWidth * 0.5;
        const lh = leftPane.clientHeight || innerHeight;
        const sc = Math.max(lw / 1366, lh / 900);
        mediaSlots.forEach((slot) => {
          if (slot._iframe) {
            slot._iframe.style.width = `${Math.ceil(lw / sc)}px`;
            slot._iframe.style.height = `${Math.ceil(lh / sc)}px`;
            slot._iframe.style.transform = `scale(${sc})`;
          }
        });
      };
      scaleIframes();

      let wheelLockUntil = 0;
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (lbOpen) { closeLightbox(); return; }
        if (Math.abs(e.deltaY) < 10) return;
        const now = performance.now();
        if (now < wheelLockUntil) return;
        wheelLockUntil = now + 620;
        target = Math.round(target) + (e.deltaY > 0 ? 1 : -1);
      };

      let dragging = false, downY = 0, startT = 0;
      const onDown = (e) => {
        if (e.target.closest('aside, button') || lbOpen) return;
        dragging = true;
        downY = e.clientY;
        startT = Math.round(target);
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dy = e.clientY - downY;
        // Limita el desplazamiento manual a ±1 proyecto para que un tirón rápido no salte mil
        const offset = Math.max(-1, Math.min(1, -dy / 220));
        target = startT + offset;
      };
      const onUp = (e) => {
        if (!dragging) return;
        dragging = false;
        const dy = (e.clientY ?? downY) - downY;
        if (Math.abs(dy) > 36) {
          target = startT + (dy < 0 ? 1 : -1);
        } else {
          target = startT;
        }
      };
      const onKey = (e) => {
        if (e.key === 'Escape' && lbOpen) closeLightbox();
        else if (!lbOpen && e.key === 'ArrowDown') target = Math.round(target) + 1;
        else if (!lbOpen && e.key === 'ArrowUp') target = Math.round(target) - 1;
      };

      stage.addEventListener('wheel', onWheel, { passive: false });
      wrap.addEventListener('pointerdown', onDown);
      addEventListener('pointermove', onMove);
      addEventListener('pointerup', onUp);
      addEventListener('keydown', onKey);
      addEventListener('resize', scaleIframes);

      let lastActive = -1;
      let raf = 0;
      const loop = () => {
        prevCur = cur;
        cur += (target - cur) * 0.055;
        const vel = cur - prevCur;

        const rw = rightPane.clientWidth || innerWidth * 0.5;
        const rh = rightPane.clientHeight || innerHeight;
        const cy = rh * 0.5;
        const R = Math.min(rw * 0.58, rh * 0.44, 340);
        const cx = 0; // Centro exacto en la costura 50/50

        outerCircle.setAttribute('cx', String(cx));
        outerCircle.setAttribute('cy', String(cy));
        outerCircle.setAttribute('r', String(R));
        activeHalo.setAttribute('cx', String(cx + R));
        activeHalo.setAttribute('cy', String(cy));
        activeDot.setAttribute('cx', String(cx + R));
        activeDot.setAttribute('cy', String(cy));

        // Arco interior con flechas ↖ y ↙ en sus extremos
        const rIn = R * 0.72;
        const aTop = -0.96, aBot = 0.96;
        const x1 = cx + Math.cos(aTop) * rIn, y1 = cy + Math.sin(aTop) * rIn;
        const x2 = cx + Math.cos(aBot) * rIn, y2 = cy + Math.sin(aBot) * rIn;
        innerArc.setAttribute('d', `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rIn.toFixed(1)} ${rIn.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`);
        topArrow.setAttribute('d', `M ${(x1 + 8).toFixed(1)} ${(y1 - 2).toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} L ${(x1 - 1).toFixed(1)} ${(y1 + 9).toFixed(1)}`);
        botArrow.setAttribute('d', `M ${(x2 + 8).toFixed(1)} ${(y2 + 2).toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)} L ${(x2 - 1).toFixed(1)} ${(y2 - 9).toFixed(1)}`);

        // Semicírculo rotatorio en el panel izquierdo sincronizado al centro (50vw, 50vh)
        lensWrap.style.clipPath = `circle(${R.toFixed(1)}px at 100% 50%)`;

        // Rotación del semicírculo en el sentido correcto; al llegar a 0° coincide al píxel con la imagen de fondo
        const frac = cur - Math.round(cur);
        const motion = Math.min(1, Math.abs(frac) * 2.4 + Math.abs(vel) * 14);
        const lensAngle = frac * 70 + vel * 260;
        lensRotor.style.transform = `rotate(${lensAngle.toFixed(2)}deg)`;

        const actIdx = getActiveIndex();
        const actItem = ITEMS[actIdx];
        if (actIdx !== lastActive) {
          lastActive = actIdx;
          centerBtn.querySelector('.arc-btn-lbl').textContent = actItem.type === 'web' ? 'Visit site' : 'View project';
        }
        // Mostrar la lente rotatoria solo durante el movimiento en proyectos de imagen
        lensWrap.style.opacity = actItem.type === 'web' ? '0' : (motion > 0.008 ? '1' : '0');

        const stepAng = 0.27; // radianes entre proyectos en el arco
        ITEMS.forEach((_, i) => {
          // Distancia circular mínima en [-N/2, N/2]
          let d = ((i - cur) % N + N) % N;
          if (d > N / 2) d -= N;

          // 1) Posición vertical del visor izquierdo y de la copia dentro del semicírculo rotatorio (1:1 idénticas)
          const slot = mediaSlots[i];
          const lSlot = lensSlots[i];
          if (Math.abs(d) < 1.65) {
            const tf = `translate3d(0, ${(d * 100).toFixed(2)}%, 0)`;
            slot.style.display = 'block';
            slot.style.transform = tf;
            lSlot.style.display = 'block';
            lSlot.style.transform = tf;
          } else {
            slot.style.display = 'none';
            lSlot.style.display = 'none';
          }

          // 2) Posición en arco de cada etiqueta a la derecha
          const lbl = labelEls[i];
          const ang = d * stepAng;
          if (Math.abs(ang) < 1.38) {
            const x = cx + Math.cos(ang) * R;
            const y = cy + Math.sin(ang) * R;
            const fade = Math.max(0, 1 - Math.abs(d) * 0.25);
            const isNear = Math.abs(d) < 0.35;
            lbl.style.display = 'block';
            lbl.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - 22).toFixed(1)}px, 0)`;
            lbl.style.opacity = fade.toFixed(3);
            lbl.querySelector('.arc-t').style.fontWeight = isNear ? '600' : '400';
          } else {
            lbl.style.display = 'none';
          }
        });

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(snapTimer);
        stage.removeEventListener('wheel', onWheel);
        wrap.removeEventListener('pointerdown', onDown);
        removeEventListener('pointermove', onMove);
        removeEventListener('pointerup', onUp);
        removeEventListener('keydown', onKey);
        removeEventListener('resize', scaleIframes);
        wrap.remove();
      };
    },
  },

  // 3. Accordion Gallery Pro (Row / Column + Hover / Click)
  {
    id: 'accordion-gallery-pro',
    name: 'Accordion Gallery Pro',
    category: 'scroll',
    catLabel: 'Galería · Acordeón Pro',
    desc: 'Galería acordeón expandible con conmutador en vivo Horizontal/Vertical y disparo por Hover o Clic.',
    mount({ stage, extraControls }) {
      let dir = 'row', trigger = 'hover', active = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#05070b;display:flex;align-items:center;justify-content:center;padding:24px;';
      const deck = document.createElement('div');
      deck.style.cssText = 'width:min(90vw,940px);height:min(62vh,460px);display:flex;gap:10px;';
      wrap.appendChild(deck);
      stage.appendChild(wrap);

      const panels = PROJECTS.slice(0, 5).map((p, i) => {
        const el = document.createElement('div');
        el.style.cssText = `position:relative;border-radius:18px;overflow:hidden;cursor:pointer;transition:flex 0.55s cubic-bezier(0.22,1,0.36,1);display:flex;flex-direction:column;justify-content:flex-end;padding:20px;${cardStyle(p)}`;
        el.innerHTML = `<span style="font-size:11px;font-family:monospace;color:${p.accent};">${p.id} · ${p.year}</span><div style="font-size:22px;font-weight:900;color:#fff;white-space:nowrap;">${p.title}</div><div class="ag-cat" style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:4px;transition:opacity 0.3s;">${p.cat}</div>`;
        el.onmouseenter = () => { if (trigger === 'hover') { active = i; sync(); } };
        el.onclick = () => { active = i; sync(); };
        deck.appendChild(el);
        return el;
      });
      function sync() {
        deck.style.flexDirection = dir;
        panels.forEach((el, i) => {
          const isOpen = i === active;
          el.style.flex = isOpen ? '4.2' : '0.85';
          el.querySelector('.ag-cat').style.opacity = isOpen ? '1' : '0';
        });
      }
      sync();

      if (extraControls) {
        const dBtn = document.createElement('button'); dBtn.textContent = 'Dirección: Horizontal';
        dBtn.onclick = () => { dir = dir === 'row' ? 'column' : 'row'; dBtn.textContent = `Dirección: ${dir === 'row' ? 'Horizontal' : 'Vertical'}`; sync(); };
        const tBtn = document.createElement('button'); tBtn.textContent = 'Disparo: Hover';
        tBtn.onclick = () => { trigger = trigger === 'hover' ? 'click' : 'hover'; tBtn.textContent = `Disparo: ${trigger === 'hover' ? 'Hover' : 'Clic'}`; };
        extraControls.append(dBtn, tBtn);
      }
      return () => { wrap.remove(); };
    },
  },

  // 4. Nav in Motion (Curved 3D Sheet WebGL Gallery — cinta S-wave infinita con tarjetas redondeadas, título y flecha →)
  {
    id: 'nav-in-motion-webgl',
    name: 'Nav in Motion (Curved Sheet WebGL)',
    category: 'scroll',
    catLabel: 'Galería · WebGL Curva 1:1',
    desc: 'Port 1:1 de Nav in Motion: cinta infinita en WebGL con deformación en S (convexo a la izquierda, cóncavo a la derecha), esquinas redondeadas SDF, iluminación por profundidad, abolladura al cursor y arrastre/rueda con inercia.',
    mount({ stage, extraControls }) {
      const CARDS = [
        { title: 'Blue Mirage', img: LANDSCAPE_PHOTOS[0] },
        { title: 'Neon Bloom', img: LANDSCAPE_PHOTOS[1] },
        { title: 'Nav in motion', img: LANDSCAPE_PHOTOS[2] },
        { title: 'Lucent Drift', img: LANDSCAPE_PHOTOS[3] },
        { title: 'Velvet Static', img: LANDSCAPE_PHOTOS[4] },
        { title: 'Solaris Haze', img: LANDSCAPE_PHOTOS[5] },
        { title: 'Obsidian Echo', img: LANDSCAPE_PHOTOS[6] },
        { title: 'Prism Horizon', img: LANDSCAPE_PHOTOS[7] },
      ];

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.setClearColor(0x000000, 1);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
      camera.position.set(0, 0, 6.4);

      const CARD_W = 3.25;
      const CARD_H = 2.22;
      const SPACING = 3.48;
      const TOTAL_W = CARDS.length * SPACING;

      // Textura de tarjeta en alta resolución con foto real + degradado inferior + título + botón circular →
      const createCardTexture = (cardData) => {
        const cw = 1024, ch = 700;
        const c = document.createElement('canvas');
        c.width = cw; c.height = ch;
        const ctx = c.getContext('2d');
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

        const draw = (im) => {
          ctx.fillStyle = '#0e1015';
          ctx.fillRect(0, 0, cw, ch);
          if (im && im.naturalWidth > 0) {
            const ia = im.naturalWidth / im.naturalHeight;
            const ca = cw / ch;
            let sx = 0, sy = 0, sw = im.naturalWidth, sh = im.naturalHeight;
            if (ia > ca) { sw = im.naturalHeight * ca; sx = (im.naturalWidth - sw) * 0.5; }
            else { sh = im.naturalWidth / ca; sy = (im.naturalHeight - sh) * 0.5; }
            ctx.drawImage(im, sx, sy, sw, sh, 0, 0, cw, ch);
          }
          // Degradado inferior sutil para legibilidad del título
          const g = ctx.createLinearGradient(0, ch * 0.58, 0, ch);
          g.addColorStop(0, 'rgba(0,0,0,0)');
          g.addColorStop(1, 'rgba(0,0,0,0.72)');
          ctx.fillStyle = g;
          ctx.fillRect(0, ch * 0.58, cw, ch * 0.42);

          // Título abajo a la izquierda
          ctx.fillStyle = '#ffffff';
          ctx.font = '600 38px Inter, system-ui, -apple-system, sans-serif';
          ctx.textBaseline = 'middle';
          ctx.fillText(cardData.title, 44, ch - 56);

          // Botón circular negro con flecha → abajo a la derecha
          const bx = cw - 58, by = ch - 56, br = 28;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.72)';
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = 'rgba(255,255,255,0.22)';
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(bx - 9, by);
          ctx.lineTo(bx + 8, by);
          ctx.moveTo(bx + 2, by - 7);
          ctx.lineTo(bx + 9, by);
          ctx.lineTo(bx + 2, by + 7);
          ctx.stroke();

          tex.needsUpdate = true;
        };

        draw(null);
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = () => draw(im);
        im.src = cardData.img;
        return tex;
      };

      const vs = `
        uniform float uVel;
        uniform float uHover;
        uniform vec2 uHoverUv;
        uniform float uFlatten;
        varying vec2 vUv;
        varying float vDepth;
        varying float vHoverGlow;

        void main() {
          vUv = uv;
          vec4 wp = modelMatrix * vec4(position, 1.0);

          // Curva S-wave en espacio de mundo: convexa a la izquierda (x < 0), cóncava a la derecha (x > 0)
          float sCurve = -sin(wp.x * 0.52) * 0.92 * exp(-wp.x * wp.x * 0.022);
          float bendZ = (sCurve + uVel * wp.x * 0.09) * (1.0 - uFlatten);
          wp.z += bendZ;

          // Leve abolladura orgánica al pasar el cursor sobre la tarjeta
          float distH = length((uv - uHoverUv) * vec2(1.45, 1.0));
          float dent = exp(-distH * distH * 5.5) * uHover * (1.0 - uFlatten * 0.6);
          wp.z -= dent * 0.24;

          vDepth = bendZ;
          vHoverGlow = dent;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `;

      const fs = `
        uniform sampler2D uMap;
        uniform float uDim;
        varying vec2 vUv;
        varying float vDepth;
        varying float vHoverGlow;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 q = abs(p) - b + r;
          return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
        }

        void main() {
          // Máscara de esquinas redondeadas nítidas (SDF con antialiasing fwidth)
          vec2 aspect = vec2(1.464, 1.0);
          vec2 p = (vUv - 0.5) * aspect;
          float d = roundedBoxSDF(p, aspect * 0.5, 0.085);
          float aa = max(fwidth(d), 0.002);
          float alpha = 1.0 - smoothstep(-aa, aa, d);
          if (alpha < 0.01) discard;

          vec4 col = texture2D(uMap, vUv);

          // Iluminación atmosférica por profundidad (las tarjetas cóncavas al fondo se oscurecen sutilmente)
          float shade = mix(0.62, 1.04, smoothstep(-0.95, 0.75, vDepth));
          col.rgb *= shade * uDim;

          // Brillo especular muy sutil bajo el cursor
          col.rgb += vec3(0.08) * vHoverGlow;

          // Borde fino sutil en el perímetro de la tarjeta
          float border = smoothstep(-0.012, -0.002, d) * alpha;
          col.rgb += vec3(0.14) * border;

          gl_FragColor = vec4(col.rgb, alpha);
        }
      `;

      const geo = new THREE.PlaneGeometry(CARD_W, CARD_H, 48, 32);
      const group = new THREE.Group();
      scene.add(group);

      const items = CARDS.map((card, i) => {
        const tex = createCardTexture(card);
        const mat = new THREE.ShaderMaterial({
          vertexShader: vs,
          fragmentShader: fs,
          transparent: true,
          uniforms: {
            uMap: { value: tex },
            uVel: { value: 0 },
            uHover: { value: 0 },
            uHoverUv: { value: new THREE.Vector2(0.5, 0.5) },
            uFlatten: { value: 0 },
            uDim: { value: 1 },
          },
        });
        const mesh = new THREE.Mesh(geo, mat);
        group.add(mesh);
        return { mesh, mat, tex, baseIdx: i, hoverCur: 0, flatCur: 0, dimCur: 1 };
      });

      let scrollT = 1.65;
      let scrollC = scrollT;
      let zoomedIdx = null;

      const ray = new THREE.Raycaster();
      const ndc = new THREE.Vector2(-2, -2);
      let hoveredItem = null;
      let hoveredUv = new THREE.Vector2(0.5, 0.5);

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (zoomedIdx !== null) zoomedIdx = null;
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        scrollT -= delta * 0.0045;
      };

      let dragging = false, dragMoved = false, downX = 0, startScroll = 0;
      const onDown = (e) => {
        if (e.target.closest('aside, header, button')) return;
        dragging = true;
        dragMoved = false;
        downX = e.clientX;
        startScroll = scrollT;
        renderer.domElement.style.cursor = 'grabbing';
      };
      const onMove = (e) => {
        ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
        if (!dragging) return;
        const dx = e.clientX - downX;
        if (Math.abs(dx) > 5) dragMoved = true;
        if (dragMoved && zoomedIdx !== null) zoomedIdx = null;
        scrollT = startScroll + dx * 0.0085;
      };
      const onUp = () => {
        dragging = false;
        renderer.domElement.style.cursor = zoomedIdx !== null ? 'zoom-out' : 'grab';
        setTimeout(() => { dragMoved = false; }, 30);
      };
      const onClick = (e) => {
        if (dragMoved || e.target.closest('aside, header, button')) return;
        if (zoomedIdx !== null) {
          zoomedIdx = null;
          return;
        }
        if (hoveredItem) {
          zoomedIdx = hoveredItem.baseIdx;
          // Centrar suavemente la tarjeta clicada en x = 0
          scrollT -= hoveredItem.mesh.position.x;
        }
      };
      const onKey = (e) => { if (e.key === 'Escape') zoomedIdx = null; };
      const onResize = () => {
        renderer.setSize(innerWidth, innerHeight);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
      };

      stage.addEventListener('wheel', onWheel, { passive: false });
      renderer.domElement.addEventListener('pointerdown', onDown);
      addEventListener('pointermove', onMove);
      addEventListener('pointerup', onUp);
      renderer.domElement.addEventListener('click', onClick);
      addEventListener('keydown', onKey);
      addEventListener('resize', onResize);

      let raf = 0;
      const loop = () => {
        const prev = scrollC;
        scrollC += (scrollT - scrollC) * 0.085;
        const vel = Math.max(-1.6, Math.min(1.6, (scrollC - prev) * 6.5));

        // Envolver infinitamente cada tarjeta alrededor de [-TOTAL_W/2, TOTAL_W/2]
        items.forEach((it) => {
          let x = ((it.baseIdx * SPACING + scrollC) % TOTAL_W + TOTAL_W) % TOTAL_W;
          if (x > TOTAL_W * 0.5) x -= TOTAL_W;
          it.mesh.position.x = x;
        });

        // Raycast del cursor
        ray.setFromCamera(ndc, camera);
        const hits = ray.intersectObjects(items.map((it) => it.mesh), false);
        if (hits.length > 0) {
          const hit = hits[0];
          hoveredItem = items.find((it) => it.mesh === hit.object) || null;
          if (hit.uv) hoveredUv.copy(hit.uv);
        } else {
          hoveredItem = null;
        }
        if (!dragging) {
          renderer.domElement.style.cursor = zoomedIdx !== null ? 'zoom-out' : hoveredItem ? 'pointer' : 'grab';
        }

        const camTargetZ = zoomedIdx !== null ? 4.35 : 6.4;
        camera.position.z += (camTargetZ - camera.position.z) * 0.09;

        items.forEach((it) => {
          const isHov = hoveredItem === it && !dragging;
          const isZoom = zoomedIdx === it.baseIdx;
          const anyZoom = zoomedIdx !== null;

          it.hoverCur += ((isHov ? 1 : 0) - it.hoverCur) * 0.12;
          it.flatCur += ((isZoom ? 1 : 0) - it.flatCur) * 0.1;
          it.dimCur += ((anyZoom && !isZoom ? 0.25 : 1) - it.dimCur) * 0.1;

          it.mat.uniforms.uVel.value = vel;
          it.mat.uniforms.uHover.value = it.hoverCur;
          if (isHov) it.mat.uniforms.uHoverUv.value.lerp(hoveredUv, 0.2);
          it.mat.uniforms.uFlatten.value = it.flatCur;
          it.mat.uniforms.uDim.value = it.dimCur;
        });

        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => {
        cancelAnimationFrame(raf);
        stage.removeEventListener('wheel', onWheel);
        renderer.domElement.removeEventListener('pointerdown', onDown);
        removeEventListener('pointermove', onMove);
        removeEventListener('pointerup', onUp);
        renderer.domElement.removeEventListener('click', onClick);
        removeEventListener('keydown', onKey);
        removeEventListener('resize', onResize);
        items.forEach(({ tex, mat }) => { tex.dispose(); mat.dispose(); });
        geo.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    },
  },

  // 5. Exhibit Gallery (KOJA — sala de museo 3D en perspectiva con cámara que pivota de frente al hacer clic)
  {
    id: 'exhibit-gallery',
    name: 'Exhibit Gallery (KOJA)',
    category: 'scroll',
    catLabel: 'Galería · Museo 3D 1:1',
    author: 'KOJA Studios',
    desc: 'Port 1:1 de Exhibit Gallery (KOJA): pared arquitectónica de museo en perspectiva 3D con rodapié, suelo, marcos negros con relieve, scroll/arrastre fluido y giro cinematográfico de cámara a vista frontal con ficha de museo y botones < > al hacer clic.',
    mount({ stage, extraControls }) {
      const WORKS = [
        { title: 'Shade Stair', sub: 'Courtyard, Valencia, 2026', note: 'Architectural shadow rhythm across stepped stone.', w: 300, h: 420, img: PORTRAIT_PHOTOS[0] },
        { title: 'Palm Shadow', sub: 'Color study, 2026', note: 'Morning light projected onto cool plaster.', w: 295, h: 420, img: PORTRAIT_PHOTOS[3] },
        { title: 'Casa Curva', sub: 'Housing, Valencia, 2025', note: 'Warm terracotta elevation in late afternoon sun.', w: 500, h: 350, img: LANDSCAPE_PHOTOS[0] },
        { title: 'Horizon', sub: 'Color study, 2024', note: 'The reference for the Coast collection.', w: 510, h: 355, img: LANDSCAPE_PHOTOS[1] },
        { title: 'Ceramic Vessels', sub: 'Studio still life, 2025', note: 'Matte stoneware silhouettes against raw lime.', w: 280, h: 410, img: PORTRAIT_PHOTOS[6] },
        { title: 'Brick Arch', sub: 'Interior light, 2025', note: 'Steel-framed passage into an overgrown garden.', w: 275, h: 400, img: PORTRAIT_PHOTOS[9] },
        { title: 'Ring Vase', sub: 'Object study, 2026', note: 'Sculptural travertine and porcelain balance.', w: 480, h: 345, img: LANDSCAPE_PHOTOS[2] },
        { title: 'Red Canyon', sub: 'Earth series, 2024', note: 'Stratified mineral tones captured at dusk.', w: 280, h: 405, img: PORTRAIT_PHOTOS[12] },
        { title: 'Mirror Lake', sub: 'Alpine study, 2025', note: 'Still reflection splitting mountain and sky.', w: 495, h: 350, img: LANDSCAPE_PHOTOS[4] },
        { title: 'Quiet Facade', sub: 'Minimalist form, 2026', note: 'Soft pastel planes meeting clean geometry.', w: 310, h: 415, img: PORTRAIT_PHOTOS[16] },
      ];

      // Escala más contenida en móvil para que las obras respiren dentro de pantalla
      const sc = innerWidth < 860 ? 0.62 : 1;
      const GAP = Math.round(74 * sc);
      let cursorX = 0;
      const items = WORKS.map((w, i) => {
        const sw = Math.round(w.w * sc);
        const sh = Math.round(w.h * sc);
        const cx = cursorX + sw / 2;
        cursorX += sw + GAP;
        return { ...w, w: sw, h: sh, idx: i, cx };
      });
      const totalW = cursorX - GAP;
      const WALL_H = 1800;
      const FLOOR_Y = Math.round(290 * sc); // distancia desde el centro vertical hasta el suelo

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#dad4cc;overflow:hidden;user-select:none;font-family:"Georgia","Times New Roman",serif;';

      // Barra superior minimalista tipo Atelier
      const topBar = document.createElement('div');
      topBar.style.cssText = 'position:absolute;top:0;left:0;right:0;height:44px;z-index:30;background:rgba(246,244,240,0.92);backdrop-filter:blur(10px);border-bottom:1px solid rgba(0,0,0,0.06);display:flex;align-items:center;gap:26px;padding:0 24px;font-family:Inter,system-ui,sans-serif;';
      topBar.innerHTML = `
        <span style="font-family:'Georgia',serif;font-size:14px;color:#1b1a18;letter-spacing:-0.01em;">Franxu Atelier</span>
        <span style="font-size:11.5px;color:#78746d;cursor:pointer;" data-act="walk">Work</span>
        <span style="font-size:11.5px;color:#78746d;cursor:pointer;" data-act="walk">Studio</span>
        <span style="font-size:11.5px;color:#1b1a18;font-weight:500;cursor:pointer;" data-act="walk">Gallery room</span>
        <span style="font-size:11.5px;color:#78746d;cursor:pointer;" data-act="walk">Visit</span>
      `;
      wrap.appendChild(topBar);

      // Escena 3D con perspectiva de sala
      const scene3d = document.createElement('div');
      scene3d.style.cssText = 'position:absolute;inset:44px 0 0 0;perspective:1280px;perspective-origin:46% 50%;overflow:hidden;cursor:grab;';

      const pivot = document.createElement('div');
      pivot.style.cssText = 'position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d;will-change:transform;';

      // Pared de la galería
      const wallPad = 3200;
      const wall = document.createElement('div');
      wall.style.cssText = `position:absolute;left:${-wallPad}px;top:${-WALL_H + FLOOR_Y}px;width:${totalW + wallPad * 2}px;height:${WALL_H}px;background:linear-gradient(180deg,#d8d3cb 0%,#e5e0d8 48%,#dcd6ce 88%,#cec7bd 100%);transform:translateZ(-4px);pointer-events:none;`;
      pivot.appendChild(wall);

      // Rodapié arquitectónico blanco mate
      const baseboard = document.createElement('div');
      baseboard.style.cssText = `position:absolute;left:${-wallPad}px;top:${FLOOR_Y - 40}px;width:${totalW + wallPad * 2}px;height:40px;background:linear-gradient(180deg,#f5f2ed 0%,#e8e3db 100%);border-top:1px solid rgba(0,0,0,0.08);box-shadow:0 -3px 10px rgba(0,0,0,0.035);transform:translateZ(-1px);pointer-events:none;`;
      pivot.appendChild(baseboard);

      // Suelo de la sala en 3D (extendiéndose hacia el espectador)
      const floor = document.createElement('div');
      floor.style.cssText = `position:absolute;left:${-wallPad}px;top:${FLOOR_Y}px;width:${totalW + wallPad * 2}px;height:2400px;transform-origin:50% 0%;transform:rotateX(90deg);background:linear-gradient(180deg,#b7afa4 0%,#ccc5bb 8%,#c5beb4 40%,#b5ada2 100%);pointer-events:none;`;
      pivot.appendChild(floor);

      // Marcos 3D de cada obra colgada en la pared
      const frameEls = items.map((item) => {
        const frame = document.createElement('div');
        frame.style.cssText = `position:absolute;left:${item.cx - item.w / 2}px;top:${-item.h / 2 - 14}px;width:${item.w}px;height:${item.h}px;background:#151515;border:5px solid #151515;box-shadow:-10px 18px 34px rgba(0,0,0,0.22),-2px 5px 10px rgba(0,0,0,0.16);transform:translateZ(10px);transform-style:preserve-3d;cursor:pointer;transition:opacity 0.45s ease,box-shadow 0.4s ease;will-change:transform,opacity;`;

        // Grosor lateral 3D izquierdo del marco negro
        const leftEdge = document.createElement('div');
        leftEdge.style.cssText = 'position:absolute;left:-5px;top:-5px;width:12px;height:calc(100% + 10px);background:#0c0c0c;transform-origin:right center;transform:rotateY(-90deg);pointer-events:none;';

        const img = document.createElement('img');
        img.src = item.img;
        img.alt = item.title;
        img.draggable = false;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;';

        // Velo atmosférico suave para obras lejanas en profundidad
        const haze = document.createElement('div');
        haze.style.cssText = 'position:absolute;inset:-5px;background:#ded8cf;opacity:0;pointer-events:none;transition:opacity 0.25s ease;';

        frame.append(leftEdge, img, haze);
        frame.onmouseenter = () => {
          pointerHoverIdx = item.idx;
          hoveredIdx = item.idx;
          updateWalkCaption();
        };
        frame.onmouseleave = () => {
          if (pointerHoverIdx === item.idx) pointerHoverIdx = null;
        };
        frame.onclick = (e) => {
          e.stopPropagation();
          if (dragMoved) return;
          if (selectedIdx === item.idx) {
            selectedIdx = null;
          } else {
            selectedIdx = item.idx;
          }
          updateUI();
        };
        pivot.appendChild(frame);
        return { frame, haze, item, hoverT: 0, selT: 0 };
      });

      scene3d.appendChild(pivot);
      wrap.appendChild(scene3d);

      // Pie de foto discreto abajo a la izquierda (modo paseo en perspectiva)
      const walkCap = document.createElement('div');
      walkCap.style.cssText = 'position:absolute;left:22px;bottom:22px;z-index:20;pointer-events:none;transition:opacity 0.4s ease,transform 0.4s ease;';
      const walkTitle = document.createElement('div');
      walkTitle.style.cssText = 'font-size:18px;color:#22201d;line-height:1.15;';
      const walkSub = document.createElement('div');
      walkSub.style.cssText = 'font-family:Inter,system-ui,sans-serif;font-size:11px;color:#736d65;margin-top:3px;';
      walkCap.append(walkTitle, walkSub);
      wrap.appendChild(walkCap);

      // Ficha de museo lateral izquierda (modo inspección a pantalla completa)
      const placard = document.createElement('div');
      placard.style.cssText = 'position:absolute;left:clamp(24px,6vw,88px);bottom:clamp(28px,7vh,68px);max-width:240px;z-index:25;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity 0.5s ease,transform 0.5s cubic-bezier(0.22,1,0.36,1);';
      const pCount = document.createElement('div');
      pCount.style.cssText = 'font-family:"JetBrains Mono",monospace;font-size:11px;color:#6c665d;letter-spacing:0.06em;margin-bottom:8px;';
      const pTitle = document.createElement('div');
      pTitle.style.cssText = 'font-size:28px;color:#1d1b18;line-height:1.1;letter-spacing:-0.01em;';
      const pSub = document.createElement('div');
      pSub.style.cssText = 'font-family:Inter,system-ui,sans-serif;font-size:11.5px;color:#635d55;margin-top:7px;';
      const pNote = document.createElement('div');
      pNote.style.cssText = 'font-family:Inter,system-ui,sans-serif;font-size:11.5px;color:#756f66;margin-top:10px;line-height:1.5;';
      const pCta = document.createElement('button');
      pCta.type = 'button';
      pCta.textContent = 'View project';
      pCta.style.cssText = 'margin-top:18px;padding:9px 18px;border-radius:999px;border:none;background:#1d1b18;color:#f5f2ed;font-family:Inter,system-ui,sans-serif;font-size:11.5px;font-weight:500;letter-spacing:0.01em;cursor:pointer;transition:background 0.2s,transform 0.2s;';
      pCta.onmouseenter = () => { pCta.style.background = '#33302b'; pCta.style.transform = 'translateY(-1px)'; };
      pCta.onmouseleave = () => { pCta.style.background = '#1d1b18'; pCta.style.transform = 'none'; };
      pCta.onclick = (e) => { e.stopPropagation(); selectedIdx = null; updateUI(); };

      const pNav = document.createElement('div');
      pNav.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:14px;';

      const mkNavBtn = (pathD) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = 'width:32px;height:32px;border-radius:50%;border:1px solid rgba(0,0,0,0.14);background:rgba(255,255,255,0.45);backdrop-filter:blur(6px);color:#2b2824;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background 0.2s,transform 0.2s;';
        b.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="${pathD}"/></svg>`;
        b.onmouseenter = () => { b.style.background = 'rgba(255,255,255,0.85)'; };
        b.onmouseleave = () => { b.style.background = 'rgba(255,255,255,0.45)'; };
        return b;
      };
      const prevBtn = mkNavBtn('15 18 9 12 15 6');
      const nextBtn = mkNavBtn('9 18 15 12 9 6');
      prevBtn.onclick = (e) => {
        e.stopPropagation();
        if (selectedIdx === null) return;
        selectedIdx = (selectedIdx - 1 + items.length) % items.length;
        updateUI();
      };
      nextBtn.onclick = (e) => {
        e.stopPropagation();
        if (selectedIdx === null) return;
        selectedIdx = (selectedIdx + 1) % items.length;
        updateUI();
      };
      pNav.append(prevBtn, nextBtn);
      placard.append(pCount, pTitle, pSub, pNote, pCta, pNav);
      wrap.appendChild(placard);

      // Estado de cámara y desplazamiento
      let selectedIdx = null;
      let hoveredIdx = 1;
      let pointerHoverIdx = null;
      let targetX = items[1].cx;
      let curX = targetX;
      let curAngle = 31;
      let curZ = 180;
      let curShiftX = -40;

      const updateWalkCaption = () => {
        const it = items[hoveredIdx] || items[0];
        walkTitle.textContent = it.title;
        walkSub.textContent = it.sub;
      };
      const updateUI = () => {
        if (selectedIdx !== null) {
          const it = items[selectedIdx];
          targetX = it.cx;
          pCount.textContent = `${String(selectedIdx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
          pTitle.textContent = it.title;
          pSub.textContent = it.sub;
          pNote.textContent = it.note;
          placard.style.opacity = '1';
          placard.style.transform = 'translateY(0)';
          placard.style.pointerEvents = 'auto';
          walkCap.style.opacity = '0';
          walkCap.style.transform = 'translateY(8px)';
          scene3d.style.cursor = 'zoom-out';
        } else {
          placard.style.opacity = '0';
          placard.style.transform = 'translateY(12px)';
          placard.style.pointerEvents = 'none';
          walkCap.style.opacity = '1';
          walkCap.style.transform = 'translateY(0)';
          scene3d.style.cursor = 'grab';
          updateWalkCaption();
        }
      };
      updateWalkCaption();

      topBar.onclick = () => {
        if (selectedIdx !== null) { selectedIdx = null; updateUI(); }
      };
      scene3d.onclick = () => {
        if (!dragMoved && selectedIdx !== null) { selectedIdx = null; updateUI(); }
      };

      // Rueda del ratón y arrastre horizontal
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (selectedIdx !== null) {
          selectedIdx = null;
          updateUI();
        }
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        targetX = Math.max(items[0].cx - 60, Math.min(items[items.length - 1].cx + 60, targetX + delta * 1.15));
      };

      let dragging = false, dragMoved = false, downX = 0, startX = 0;
      const onDown = (e) => {
        if (e.target.closest('button')) return;
        dragging = true;
        dragMoved = false;
        downX = e.clientX;
        startX = targetX;
        if (selectedIdx === null) scene3d.style.cursor = 'grabbing';
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.clientX - downX;
        if (Math.abs(dx) > 5) dragMoved = true;
        if (dragMoved && selectedIdx !== null) {
          selectedIdx = null;
          updateUI();
        }
        targetX = Math.max(items[0].cx - 60, Math.min(items[items.length - 1].cx + 60, startX - dx * 1.35));
      };
      const onUp = () => {
        dragging = false;
        if (selectedIdx === null) scene3d.style.cursor = 'grab';
        setTimeout(() => { dragMoved = false; }, 30);
      };
      const onKey = (e) => {
        if (e.key === 'Escape' && selectedIdx !== null) {
          selectedIdx = null; updateUI();
        } else if (e.key === 'ArrowRight' && selectedIdx !== null) {
          selectedIdx = (selectedIdx + 1) % items.length; updateUI();
        } else if (e.key === 'ArrowLeft' && selectedIdx !== null) {
          selectedIdx = (selectedIdx - 1 + items.length) % items.length; updateUI();
        }
      };

      scene3d.addEventListener('wheel', onWheel, { passive: false });
      scene3d.addEventListener('pointerdown', onDown);
      addEventListener('pointermove', onMove);
      addEventListener('pointerup', onUp);
      addEventListener('keydown', onKey);

      let raf = 0;
      const tick = () => {
        const isInspect = selectedIdx !== null;
        // En inspección mantenemos un ángulo sutil de sala (~10°) para el rodapié diagonal de fondo, mientras el cuadro gira a 0° plano frente al espectador
        const desiredAngle = isInspect ? 10 : 31;
        let desiredZ = 185;
        let desiredShiftX = -30;
        if (isInspect) {
          const it = items[selectedIdx];
          const availW = innerWidth > 820 ? innerWidth * 0.63 : innerWidth * 0.88;
          const availH = Math.max(280, innerHeight - 92);
          const fitScale = Math.min(availW / it.w, (availH * 0.84) / it.h, 2.45);
          // En perspective: 1280px, scale = 1280 / (1280 - Z) => Z = 1280 * (1 - 1 / scale)
          desiredZ = Math.max(-240, Math.min(760, 1280 * (1 - 1 / fitScale)));
          desiredShiftX = innerWidth > 820 ? innerWidth * 0.145 : 0;
        }

        curX += (targetX - curX) * 0.085;
        curAngle += (desiredAngle - curAngle) * 0.085;
        curZ += (desiredZ - curZ) * 0.085;
        curShiftX += (desiredShiftX - curShiftX) * 0.085;

        pivot.style.transform = `translate3d(${curShiftX.toFixed(2)}px, 0px, ${curZ.toFixed(2)}px) rotateY(${curAngle.toFixed(3)}deg) translate3d(${(-curX).toFixed(2)}px, 0px, 0px)`;

        // Actualizar giro sutil al hover, elevación frontal al seleccionar y velo atmosférico
        let bestIdx = hoveredIdx, bestDist = Infinity;
        frameEls.forEach((f) => {
          const { frame, haze, item } = f;
          const dx = item.cx - curX;
          if (!isInspect && Math.abs(dx) < bestDist) { bestDist = Math.abs(dx); bestIdx = item.idx; }

          const isSel = isInspect && item.idx === selectedIdx;
          const isHov = !isInspect && pointerHoverIdx === item.idx;
          f.hoverT += ((isHov ? 1 : 0) - f.hoverT) * 0.12;
          f.selT += ((isSel ? 1 : 0) - f.selT) * 0.1;

          // Giro suave al pasar el ratón (-9°) + contrarrotación exacta en inspección para quedar 100% frontal
          const rotY = -f.hoverT * 9 * (1 - f.selT) - curAngle * f.selT;
          const tz = 10 + f.hoverT * 26 * (1 - f.selT) + f.selT * 28;
          frame.style.transform = `translateZ(${tz.toFixed(2)}px) rotateY(${rotY.toFixed(2)}deg)`;

          if (isInspect) {
            frame.style.opacity = isSel ? '1' : '0';
            frame.style.pointerEvents = isSel ? 'auto' : 'none';
            frame.style.cursor = isSel ? 'zoom-out' : 'default';
            frame.style.boxShadow = isSel
              ? '0 24px 64px rgba(0,0,0,0.28), 0 6px 18px rgba(0,0,0,0.14)'
              : 'none';
            haze.style.opacity = '0';
          } else {
            frame.style.opacity = '1';
            frame.style.pointerEvents = 'auto';
            frame.style.cursor = 'pointer';
            frame.style.boxShadow = f.hoverT > 0.05
              ? '-18px 26px 46px rgba(0,0,0,0.28), -4px 8px 14px rgba(0,0,0,0.18)'
              : '-10px 18px 34px rgba(0,0,0,0.22), -2px 5px 10px rgba(0,0,0,0.16)';
            const far = Math.max(0, (dx - 520) / 1700);
            haze.style.opacity = Math.min(0.68, far).toFixed(3);
          }
        });
        if (!isInspect && !dragging && bestIdx !== hoveredIdx && Math.abs(targetX - curX) > 2) {
          hoveredIdx = bestIdx;
          updateWalkCaption();
        }

        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      stage.appendChild(wrap);
      return () => {
        cancelAnimationFrame(raf);
        scene3d.removeEventListener('wheel', onWheel);
        scene3d.removeEventListener('pointerdown', onDown);
        removeEventListener('pointermove', onMove);
        removeEventListener('pointerup', onUp);
        removeEventListener('keydown', onKey);
        wrap.remove();
      };
    },
  },

  // 6. Infinite 3D Exhibition (1:1 Pasillo Infinito de Museo en Three.js — mx.bear)
  {
    id: 'infinite-exhibition-3d',
    name: 'Infinite 3D Exhibition Hall',
    category: 'scroll',
    catLabel: 'Galería · Museo 3D Three.js 1:1',
    author: 'mx.bear',
    desc: 'Pasillo infinito de museo 3D en Three.js con suelo de mármol reflectante, reflejos invertidos, 5 focos SpotLight, lienzos que ondean al hover y zoom cinematográfico de cámara al hacer clic.',
    mount({ stage, extraControls }) {
      const W = 5, H = 3.6, STEP = 4.5, PW = 1.7, PH = 2.2, EYE = 1.6;
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#27292c');
      scene.fog = new THREE.Fog('#27292c', 6, 26);

      const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 80);
      camera.position.set(0, EYE, 0);
      camera.rotation.order = 'YXZ';

      const count = PROJECTS.length;
      const loopLen = count * STEP;
      const hallLen = loopLen * 3;
      const zOf = (i) => hallLen / 2 - STEP / 2 - i * STEP;
      const sideOf = (i) => (i % 2 === 0 ? -1 : 1);

      // Suelo de mármol procedimental + reflejo semitransparente
      const fCan = document.createElement('canvas'); fCan.width = fCan.height = 512;
      const fCtx = fCan.getContext('2d'); fCtx.fillStyle = '#e6e7e9'; fCtx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 16; i++) {
        fCtx.strokeStyle = 'rgba(120,120,124,0.08)'; fCtx.lineWidth = 1.2;
        fCtx.beginPath(); fCtx.moveTo(Math.random() * 512, Math.random() * 512);
        fCtx.quadraticCurveTo(Math.random() * 512, Math.random() * 512, Math.random() * 512, Math.random() * 512);
        fCtx.stroke();
      }
      const floorTex = new THREE.CanvasTexture(fCan);
      floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(2, hallLen / 4);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, hallLen), new THREE.MeshStandardMaterial({ map: floorTex, transparent: true, opacity: 0.88 }));
      floor.rotation.x = -Math.PI / 2; scene.add(floor);

      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, hallLen), new THREE.MeshStandardMaterial({ color: '#d8dade' }));
      ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);

      const wallGeo = new THREE.PlaneGeometry(hallLen, H);
      const wallMat = new THREE.MeshStandardMaterial({ color: '#ededef' });
      [-1, 1].forEach((s) => {
        const w = new THREE.Mesh(wallGeo, wallMat);
        w.position.set(s * W / 2, H / 2, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w);
      });
      scene.add(new THREE.AmbientLight('#ffffff', 0.45));

      const spots = Array.from({ length: 5 }, () => {
        const sp = new THREE.SpotLight('#fff1dd', 55, 11, 0.5, 0.8, 1.4);
        scene.add(sp); scene.add(sp.target); return sp;
      });

      const textures = PROJECTS.map((p) => loadCoverTexture(THREE, p.img, PW / PH, 512));
      const frameGeo = new THREE.BoxGeometry(PW + 0.14, PH + 0.14, 0.07);
      const frameMat = new THREE.MeshStandardMaterial({ color: '#1b1c1e' });
      const works = [];

      for (let i = 0; i < count * 3; i++) {
        const z = zOf(i), s = sideOf(i), x = s * W / 2, rotY = -s * Math.PI / 2;
        const fr = new THREE.Mesh(frameGeo, frameMat);
        fr.position.set(x - s * 0.05, EYE, z); fr.rotation.y = rotY; scene.add(fr);

        const pGeo = new THREE.PlaneGeometry(PW, PH, 8, 10);
        const tex = textures[i % count];
        const pMat = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.15 });
        const mesh = new THREE.Mesh(pGeo, pMat);
        mesh.position.set(x - s * 0.09, EYE, z); mesh.rotation.y = rotY; scene.add(mesh);

        // Reflejo invertido en el suelo
        const refl = mesh.clone(); refl.position.y = -mesh.position.y; refl.scale.y = -1; scene.add(refl);
        works.push({ mesh, base: pGeo.attributes.position.array.slice(), hover: 0, phase: i * 1.5 });
      }

      let walkZ = 0, mode = 'walk', animT = 0;
      const fromP = new THREE.Vector3(), toP = new THREE.Vector3();
      const fromQ = new THREE.Quaternion(), toQ = new THREE.Quaternion();
      const ndc = new THREE.Vector2(-2, -2);
      const ray = new THREE.Raycaster();
      let hovered = null;

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (mode !== 'walk') {
          fromP.copy(camera.position); fromQ.copy(camera.quaternion);
          toP.set(0, EYE, walkZ); toQ.set(0, 0, 0, 1); animT = 0; mode = 'back';
        }
        walkZ -= e.deltaY * 0.008;
      };
      const onMove = (e) => {
        ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      };
      const onClick = (e) => {
        if (e.target.closest('aside, header, section')) return;
        if (mode === 'in') {
          fromP.copy(camera.position); fromQ.copy(camera.quaternion);
          toP.set(0, EYE, walkZ); toQ.set(0, 0, 0, 1); animT = 0; mode = 'back';
        } else if (mode === 'walk' && hovered) {
          const n = new THREE.Vector3(0, 0, 1).applyEuler(hovered.mesh.rotation);
          toP.copy(hovered.mesh.position).addScaledVector(n, 2.55);
          toQ.setFromRotationMatrix(new THREE.Matrix4().lookAt(toP, hovered.mesh.position, new THREE.Vector3(0, 1, 0)));
          fromP.copy(camera.position); fromQ.copy(camera.quaternion); animT = 0; mode = 'to';
        }
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      addEventListener('mousemove', onMove);
      stage.addEventListener('click', onClick);
      const onResize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
      addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      let raf = 0;
      const loop = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        if (walkZ > loopLen / 2) { walkZ -= loopLen; camera.position.z -= loopLen; fromP.z -= loopLen; toP.z -= loopLen; }
        if (walkZ < -loopLen / 2) { walkZ += loopLen; camera.position.z += loopLen; fromP.z += loopLen; toP.z += loopLen; }

        if (mode === 'walk') {
          camera.position.z += (walkZ - camera.position.z) * (1 - Math.exp(-dt * 7));
        } else if (mode === 'to' || mode === 'back') {
          animT = Math.min(1, animT + dt / 0.85);
          const e = 1 - (1 - animT) ** 3;
          camera.position.lerpVectors(fromP, toP, e);
          camera.quaternion.slerpQuaternions(fromQ, toQ, e);
          if (animT === 1) { if (mode === 'back') camera.rotation.set(0, 0, 0); mode = mode === 'to' ? 'in' : 'walk'; }
        }

        const idx = Math.round((hallLen / 2 - STEP / 2 - camera.position.z) / STEP);
        spots.forEach((sp, k) => {
          const n = idx + k - 2, z = zOf(n), s = sideOf(n);
          sp.position.set(s * 1.9, 3.35, z); sp.target.position.set(s * W / 2, EYE, z);
        });

        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(works.map((w) => w.mesh), false)[0];
        hovered = hit && hit.distance < 13 ? works.find((w) => w.mesh === hit.object) || null : null;
        renderer.domElement.style.cursor = mode === 'in' ? 'zoom-out' : hovered ? 'pointer' : 'default';

        for (const w of works) {
          if (Math.abs(w.mesh.position.z - camera.position.z) > 18) continue;
          w.hover += ((hovered === w ? 1 : 0) - w.hover) * Math.min(1, dt * 6);
          const pos = w.mesh.geometry.attributes.position;
          const amp = 0.012 + w.hover * 0.05;
          for (let i = 0; i < pos.count; i++) {
            const x = w.base[i * 3], y = w.base[i * 3 + 1];
            const c = (PH / 2 - y) / PH;
            pos.setZ(i, c * c * amp * (Math.sin(x * 4.5 + elapsed * 2.1 + w.phase) + 1));
          }
          pos.needsUpdate = true;
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); removeEventListener('mousemove', onMove);
        stage.removeEventListener('click', onClick); removeEventListener('resize', onResize);
        textures.forEach((t) => t.dispose()); floorTex.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    },
  },

  // 7. CMS Spin Gallery (1:1 arquitectura exacta 3 capas z-index:1 atrás B&N / z-index:2 texto / z-index:3 frente color + 64 tiras curvas + drag con inercia)
  {
    id: 'cms-spin-gallery',
    name: 'CMS Spin Gallery (3D Ring)',
    category: 'scroll',
    catLabel: 'Galería · Cilindro 3D 1:1',
    desc: 'Port 1:1 exacto de CMS Spin Gallery: 3 capas sincronizadas (mitad trasera en B&N tras el texto, titular gigante en z-index:2, mitad delantera a todo color por delante), 64 tiras curvas y arrastre con inercia (cursor grab).',
    mount({ stage, extraControls }) {
      const IMAGES = 16;
      const SLICES_PER_IMG = 4;
      const TOTAL_SLICES = IMAGES * SLICES_PER_IMG; // 64 tiras curvas = cilindro suave sin aristas
      const RADIUS_CQW = 41;
      const HEIGHT_CQW = 15;
      const SLICE_ANGLE = 360 / TOTAL_SLICES; // 5.625 deg
      const FULL_IMG_W = (2 * Math.PI * RADIUS_CQW) / IMAGES; // ~16.1 cqw
      const SLICE_W = FULL_IMG_W / SLICES_PER_IMG;

      let angle = 0, vel = 0, dir = -1;
      let dragging = false, lastX = 0;
      let targetTiltX = 0, targetTiltZ = 0, curTiltX = 0, curTiltZ = 0;
      let textMode = 'between'; // 'behind' | 'between' | 'front'
      let titleText = 'Franxu';

      const PALETTES = [
        ['#0ea5e9', '#0f172a', '#bae6fd'],
        ['#ea580c', '#1c1917', '#fed7aa'],
        ['#10b981', '#022c22', '#a7f3d0'],
        ['#e11d48', '#18181b', '#fecdd3'],
        ['#eab308', '#1c1917', '#fef08a'],
        ['#6366f1', '#09090b', '#c7d2fe'],
        ['#14b8a6', '#042f2e', '#99f6e4'],
        ['#f97316', '#09090b', '#ffedd5'],
      ];

      const arts = Array.from({ length: IMAGES }, (_, i) => PORTRAIT_PHOTOS[i % PORTRAIT_PHOTOS.length]);

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#0b0b0b;overflow:hidden;container-type:size;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;';

      const buildRingLayer = (isBack) => {
        const layer = document.createElement('div');
        layer.style.cssText = `position:absolute;inset:0;z-index:${isBack ? 1 : 3};perspective:170cqw;perspective-origin:50% 48%;pointer-events:none;${isBack ? 'opacity:0.62;filter:grayscale(100%) brightness(55%);' : ''}`;
        const pivot = document.createElement('div');
        pivot.style.cssText = 'position:absolute;left:50%;top:48%;width:0;height:0;transform-style:preserve-3d;';
        layer.appendChild(pivot);

        for (let imgIdx = 0; imgIdx < IMAGES; imgIdx++) {
          const url = arts[imgIdx];
          for (let s = 0; s < SLICES_PER_IMG; s++) {
            const sliceIdx = imgIdx * SLICES_PER_IMG + s;
            const deg = sliceIdx * SLICE_ANGLE;
            // Todas las 4 tiras internas se solapan (+0.25cqw) para cero costuras;
            // solo los bordes externos de cada imagen (s=0 y s=3) llevan clip-path para el hueco entre fotos.
            const w = SLICE_W + 0.25;
            const isLeft = isBack ? s === SLICES_PER_IMG - 1 : s === 0;
            const isRight = isBack ? s === 0 : s === SLICES_PER_IMG - 1;
            const clip = isLeft ? 'clip-path:inset(0 0 0 0.28cqw);' : isRight ? 'clip-path:inset(0 0.28cqw 0 0);' : '';
            const slice = document.createElement('div');
            slice.style.cssText = `position:absolute;left:${-w / 2}cqw;top:${-HEIGHT_CQW / 2}cqw;width:${w}cqw;height:${HEIGHT_CQW}cqw;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(${deg}deg) translateZ(${RADIUS_CQW}cqw)${isBack ? ' rotateY(180deg)' : ''};${clip}`;
            const inner = document.createElement('div');
            const leftOff = isBack ? -(SLICES_PER_IMG - 1 - s) * SLICE_W : -s * SLICE_W;
            inner.style.cssText = `position:absolute;top:0;height:100%;left:${leftOff}cqw;width:${FULL_IMG_W}cqw;background-image:url("${url}");background-size:cover;background-position:center;`;
            slice.appendChild(inner);
            pivot.appendChild(slice);
          }
        }
        return { layer, pivot };
      };

      const back = buildRingLayer(true);
      const front = buildRingLayer(false);

      const textLayer = document.createElement('div');
      textLayer.style.cssText = 'position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;transform:translateY(-2.5cqw);pointer-events:none;';
      const titleEl = document.createElement('div');
      titleEl.textContent = titleText;
      titleEl.style.cssText = 'font-family:"Inter",system-ui,sans-serif;font-size:24cqw;font-weight:400;letter-spacing:-0.05em;line-height:1em;color:#efeee8;white-space:pre;';
      textLayer.appendChild(titleEl);

      wrap.append(back.layer, textLayer, front.layer);
      stage.appendChild(wrap);

      function syncTextLayer() {
        textLayer.style.zIndex = textMode === 'behind' ? '0' : textMode === 'front' ? '4' : '2';
      }
      syncTextLayer();

      const onDown = (e) => {
        if (e.target.closest('aside, header, section')) return;
        dragging = true; lastX = e.clientX; vel = 0;
        wrap.style.cursor = 'grabbing';
        wrap.setPointerCapture?.(e.pointerId);
      };
      const onMove = (e) => {
        const nx = (e.clientX / Math.max(1, innerWidth) - 0.5) * 2;
        const ny = (e.clientY / Math.max(1, innerHeight) - 0.5) * 2;
        targetTiltX = -ny * 9;
        targetTiltZ = nx * 4.5;
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const delta = dx * 0.24;
        angle += delta;
        vel = delta;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        wrap.style.cursor = 'grab';
      };
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        vel -= e.deltaY * 0.012;
      };
      wrap.addEventListener('pointerdown', onDown);
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerup', onUp);
      wrap.addEventListener('pointercancel', onUp);
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = titleText; inp.maxLength = 14;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => { titleText = inp.value || 'Franxu'; titleEl.textContent = titleText; };
        extraControls.appendChild(inp);

        const dBtn = document.createElement('button'); dBtn.textContent = '⇄ L → R';
        dBtn.onclick = () => { dir *= -1; dBtn.textContent = dir < 0 ? '⇄ L → R' : '⇄ R → L'; };
        extraControls.appendChild(dBtn);

        const lBtns = [];
        [['Behind', 'behind'], ['Between', 'between'], ['Front', 'front']].forEach(([lbl, m]) => {
          const b = document.createElement('button'); b.textContent = lbl; if (m === textMode) b.classList.add('active');
          b.onclick = () => { textMode = m; syncTextLayer(); lBtns.forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
          extraControls.appendChild(b); lBtns.push(b);
        });
      }

      let raf = 0;
      const loop = () => {
        curTiltX += (targetTiltX - curTiltX) * 0.08;
        curTiltZ += (targetTiltZ - curTiltZ) * 0.08;
        if (!dragging) {
          angle += 0.095 * dir + vel;
          vel *= 0.94;
        }
        const tf = `rotateZ(${(-9 + curTiltZ).toFixed(2)}deg) rotateX(${(-18 + curTiltX).toFixed(2)}deg) rotateY(${angle.toFixed(2)}deg)`;
        back.pivot.style.transform = tf;
        front.pivot.style.transform = tf;
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf);
        wrap.removeEventListener('pointerdown', onDown);
        wrap.removeEventListener('pointermove', onMove);
        wrap.removeEventListener('pointerup', onUp);
        wrap.removeEventListener('pointercancel', onUp);
        stage.removeEventListener('wheel', onWheel);
        wrap.remove();
      };
    },
  },

  // 8. Before / After Gallery Slider (1:1 galería multi-proyecto con tirador circular ↔, badges Before/After y miniaturas abajo)
  {
    id: 'before-after-slider',
    name: 'Before / After Gallery Slider',
    category: 'scroll',
    catLabel: 'Galería · Antes / Después 1:1',
    desc: 'Port 1:1 de Before & After Gallery: comparador interactivo con línea blanca, tirador circular ↔, badges Before/After, selector de proyectos por miniaturas abajo y modo Horizontal/Vertical.',
    mount({ stage, extraControls }) {
      const ITEMS = [
        { title: 'Rendered to Real', meta: 'CGI COLOR GRADE · FRANXU 3D STUDIO', img: LANDSCAPE_PHOTOS[0] },
        { title: 'Monochrome to Color', meta: 'ART DIRECTION · FRANXU.ES', img: LANDSCAPE_PHOTOS[1] },
        { title: 'Restored to Glory', meta: 'LIGHTING & GRADE · HOMIOT STUDIO', img: LANDSCAPE_PHOTOS[3] },
      ];
      const pairs = ITEMS.map((it) => ({ before: it.img, after: it.img }));
      let activeIdx = 0, vertical = false, pos = 50, lightTheme = false;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:70px 24px 90px;transition:background 0.25s;';
      wrap.innerHTML = `
        <h2 id="baTitle" style="margin:0;font-family:Inter,system-ui,sans-serif;font-weight:500;font-size:clamp(26px,3.6vw,44px);letter-spacing:-0.03em;text-align:center;"></h2>
        <div id="baBox" style="position:relative;width:min(90vw,820px);aspect-ratio:16/10;border-radius:16px;overflow:hidden;box-shadow:0 24px 65px rgba(0,0,0,0.22);user-select:none;touch-action:none;">
          <img id="baAfterImg" alt="After" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />
          <img id="baBeforeImg" alt="Before" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;filter:grayscale(100%) contrast(1.18) brightness(0.84);" />
          <span style="position:absolute;top:14px;left:14px;padding:4px 10px;border-radius:6px;background:rgba(15,15,18,0.58);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;pointer-events:none;">Before</span>
          <span style="position:absolute;top:14px;right:14px;padding:4px 10px;border-radius:6px;background:rgba(15,15,18,0.58);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;pointer-events:none;">After</span>
          <div id="baLine" style="position:absolute;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 12px rgba(0,0,0,0.35);"></div>
          <div id="baHandle" style="position:absolute;width:38px;height:38px;border-radius:50%;background:#ffffff;color:#1f2937;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,0.35);pointer-events:none;transform:translate(-50%,-50%);"><svg id="baIcon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="transition:transform 0.2s;"><polyline points="9 18 3 12 9 6"/><polyline points="15 6 21 12 15 18"/></svg></div>
        </div>
        <div id="baThumbs" style="display:flex;gap:10px;align-items:center;margin-top:2px;"></div>
        <div id="baMeta" style="font-size:11px;letter-spacing:0.16em;font-weight:600;text-transform:uppercase;"></div>
      `;
      stage.appendChild(wrap);

      const titleEl = wrap.querySelector('#baTitle');
      const box = wrap.querySelector('#baBox');
      const beforeImg = wrap.querySelector('#baBeforeImg');
      const afterImg = wrap.querySelector('#baAfterImg');
      const lineEl = wrap.querySelector('#baLine');
      const handleEl = wrap.querySelector('#baHandle');
      const thumbsEl = wrap.querySelector('#baThumbs');
      const metaEl = wrap.querySelector('#baMeta');

      const thumbBtns = ITEMS.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = 'width:54px;height:36px;border-radius:7px;overflow:hidden;padding:0;cursor:pointer;border:2px solid transparent;transition:transform 0.2s,border-color 0.2s,opacity 0.2s;';
        b.innerHTML = `<img src="${pairs[i].after}" alt="${it.title}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
        b.onclick = () => { activeIdx = i; pos = 50; renderItem(); };
        thumbsEl.appendChild(b);
        return b;
      });

      function syncTheme() {
        wrap.style.background = lightTheme ? '#f6f5f2' : '#08090c';
        titleEl.style.color = lightTheme ? '#111111' : '#f8fafc';
        metaEl.style.color = lightTheme ? '#64748b' : '#94a3b8';
      }

      function syncPos() {
        box.style.cursor = vertical ? 'ns-resize' : 'ew-resize';
        const icon = handleEl.querySelector('#baIcon');
        if (icon) icon.style.transform = vertical ? 'rotate(90deg)' : 'none';
        if (vertical) {
          beforeImg.style.clipPath = `inset(0 0 ${100 - pos}% 0)`;
          lineEl.style.cssText = `position:absolute;left:0;right:0;top:${pos}%;height:1.5px;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 10px rgba(0,0,0,0.3);`;
          handleEl.style.left = '50%'; handleEl.style.top = `${pos}%`;
        } else {
          beforeImg.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
          lineEl.style.cssText = `position:absolute;top:0;bottom:0;left:${pos}%;width:1.5px;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 10px rgba(0,0,0,0.3);`;
          handleEl.style.left = `${pos}%`; handleEl.style.top = '50%';
        }
      }

      function renderItem() {
        const it = ITEMS[activeIdx];
        titleEl.textContent = it.title;
        metaEl.textContent = it.meta;
        beforeImg.src = pairs[activeIdx].before;
        afterImg.src = pairs[activeIdx].after;
        thumbBtns.forEach((b, i) => {
          b.style.borderColor = i === activeIdx ? (lightTheme ? '#111111' : '#34d399') : 'transparent';
          b.style.opacity = i === activeIdx ? '1' : '0.55';
          b.style.transform = i === activeIdx ? 'scale(1.08)' : 'scale(1)';
        });
        syncPos();
      }
      syncTheme();
      renderItem();

      const update = (cx, cy) => {
        const r = box.getBoundingClientRect();
        pos = vertical
          ? Math.max(2, Math.min(98, ((cy - r.top) / r.height) * 100))
          : Math.max(2, Math.min(98, ((cx - r.left) / r.width) * 100));
        syncPos();
      };
      const onDown = (e) => { box.setPointerCapture?.(e.pointerId); update(e.clientX, e.clientY); };
      const onMove = (e) => { if (e.buttons || e.pointerType === 'touch') update(e.clientX, e.clientY); };
      box.addEventListener('pointerdown', onDown);
      box.addEventListener('pointermove', onMove);

      if (extraControls) {
        const mBtn = document.createElement('button'); mBtn.textContent = 'Modo: Horizontal';
        mBtn.onclick = () => { vertical = !vertical; mBtn.textContent = `Modo: ${vertical ? 'Vertical' : 'Horizontal'}`; syncPos(); };
        const tBtn = document.createElement('button'); tBtn.textContent = 'Tema: Oscuro';
        tBtn.onclick = () => { lightTheme = !lightTheme; tBtn.textContent = `Tema: ${lightTheme ? 'Claro (Original)' : 'Oscuro'}`; syncTheme(); renderItem(); };
        extraControls.append(mBtn, tBtn);
      }

      return () => { box.removeEventListener('pointerdown', onDown); box.removeEventListener('pointermove', onMove); wrap.remove(); };
    },
  },

  // 9. Testimonial Reveal Slider (1:1 split 50/50 a sangre completa con cortina vertical alternando lados)
  {
    id: 'testimonial-reveal-slider',
    name: 'Testimonial Reveal Slider (Split 50/50)',
    category: 'scroll',
    catLabel: 'Slider · Cortina 50/50 1:1',
    desc: 'Port 1:1 de Testimonial Reveal Slider: pantalla dividida 50/50 que alterna texto/imagen en cada slide con transición de cortina vertical, avatar, 5 estrellas y paletas editoriales (carbón, terracota y piedra salvia). Haz clic o usa la rueda.',
    mount({ stage, extraControls }) {
      const SLIDES = [
        {
          side: 'left',
          bg: '#161618',
          fg: '#f5f5f4',
          muted: 'rgba(245,245,244,0.58)',
          star: '#d4a359',
          name: 'ELENA ROSTOVA',
          city: 'MADRID, ESPAÑA',
          initials: 'ER',
          quote: '“Lo que más nos impresionó fue su enfoque en el detalle y la fluidez. Cada shader y cada transición 3D respira calma editorial sin sacrificar ni un milisegundo de carga.”',
          art: ['#2a231c', '#b69776', '#e9dfd3'],
        },
        {
          side: 'right',
          bg: '#d47447',
          fg: '#1a120d',
          muted: 'rgba(26,18,13,0.68)',
          star: '#fde68a',
          name: 'SOFÍA MENDES',
          city: 'LISBOA, PORTUGAL',
          initials: 'SM',
          quote: '“Queríamos que la web se sintiera como un refugio luminoso y contemporáneo. Los tonos terracota, el ritmo del scroll y la experiencia móvil superaron todo lo que imaginábamos.”',
          art: ['#d8dee4', '#94a3b8', '#f8fafc'],
        },
        {
          side: 'left',
          bg: '#dce3de',
          fg: '#181c1a',
          muted: 'rgba(24,28,26,0.6)',
          star: '#ca8a04',
          name: 'CARLOS VEGA',
          city: 'VALENCIA, ESPAÑA',
          initials: 'CV',
          quote: '“Franxu entendió desde el minuto uno cómo combinar tecnología 3D avanzada con una interfaz clara y sobria. Nuestros clientes nos mencionan la web en cada reunión.”',
          art: ['#475569', '#cbd5e1', '#f1f5f9'],
        },
      ];

      const artUrls = [PORTRAIT_PHOTOS[16], PORTRAIT_PHOTOS[18], PORTRAIT_PHOTOS[20]];

      let idx = 0, locked = false;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#09090b;overflow:hidden;cursor:pointer;';
      stage.appendChild(wrap);

      function buildSlideEl(i) {
        const s = SLIDES[i];
        const isMob = innerWidth < 760;
        const el = document.createElement('div');
        el.style.cssText = `position:absolute;inset:0;display:flex;flex-direction:${isMob ? 'column' : (s.side === 'left' ? 'row' : 'row-reverse')};will-change:transform;`;

        const textPane = document.createElement('div');
        textPane.style.cssText = `flex:1;background:${s.bg};color:${s.fg};display:flex;flex-direction:column;justify-content:center;padding:${isMob ? '28px 24px' : '0 8%'};gap:18px;`;
        textPane.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,${s.art[0]},${s.art[1]});color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.25);">${s.initials}</div>
            <div>
              <div style="font-size:13.5px;font-weight:800;letter-spacing:0.06em;">${s.name}</div>
              <div style="font-size:10.5px;letter-spacing:0.1em;color:${s.muted};margin-top:2px;">${s.city}</div>
            </div>
          </div>
          <div style="color:${s.star};font-size:13px;letter-spacing:3px;">★★★★★</div>
          <p style="margin:0;font-size:clamp(14px,1.5vw,18px);line-height:1.68;max-width:440px;color:${s.fg};opacity:0.92;">${s.quote}</p>
        `;

        const imgPane = document.createElement('div');
        imgPane.style.cssText = 'flex:1;position:relative;overflow:hidden;background:#111;';
        imgPane.innerHTML = `<img src="${artUrls[i]}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;

        el.append(textPane, imgPane);
        return el;
      }

      const slideEls = SLIDES.map((_, i) => {
        const el = buildSlideEl(i);
        el.style.zIndex = String(i + 1);
        el.style.willChange = 'clip-path, transform';
        wrap.appendChild(el);
        return el;
      });

      // Progreso continuo 0..2: rueda del ratón controla la cortina progresivamente
      // y los botones/clic animan el mismo progreso suavemente (nunca salta del tirón).
      let targetP = 0, curP = 0;
      const maxP = SLIDES.length - 1;

      const stepTo = (delta) => {
        const next = Math.round(targetP) + delta;
        targetP = next > maxP ? 0 : next < 0 ? maxP : next;
      };

      const onClick = (e) => { if (!e.target.closest('aside, header, section')) stepTo(1); };
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        targetP = Math.max(0, Math.min(maxP, targetP + e.deltaY * 0.0012));
      };
      wrap.addEventListener('click', onClick);
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        const p = document.createElement('button'); p.textContent = '↑ Anterior'; p.onclick = () => stepTo(-1);
        const n = document.createElement('button'); n.textContent = '↓ Siguiente'; n.onclick = () => stepTo(1);
        extraControls.append(p, n);
      }

      let raf = 0;
      const loop = () => {
        curP += (targetP - curP) * 0.09;
        slideEls.forEach((el, i) => {
          if (i === 0) {
            el.style.clipPath = 'inset(0 0 0 0)';
            el.style.transform = `translate3d(0, ${Math.min(1, curP) * 18}px, 0)`;
          } else {
            const p = Math.max(0, Math.min(1, curP - (i - 1)));
            const hideBottom = (1 - p) * 100;
            el.style.clipPath = `inset(0 0 ${hideBottom.toFixed(2)}% 0)`;
            el.style.transform = `translate3d(0, ${((1 - p) * -18).toFixed(1)}px, 0)`;
          }
        });
        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => { cancelAnimationFrame(raf); wrap.removeEventListener('click', onClick); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 10. CMS Folder Gallery (1:1 carpetas editoriales crema/manila con abanico de fotos + vista abierta con ← ALL FOLDERS)
  {
    id: 'cms-folder-gallery',
    name: 'CMS Folder Gallery (Open a Folder)',
    category: 'scroll',
    catLabel: 'Galería · Carpetas Editorial 1:1',
    author: 'Miguel Recio',
    desc: 'Port 1:1 de CMS Folder Gallery: carpetas físicas color manila con pestaña de categoría, abanico de fotos al pasar el cursor y vista completa de galería al hacer clic con navegación "← ALL FOLDERS".',
    mount({ stage, extraControls }) {
      const FOLDERS = [
        {
          num: '01',
          cat: 'WEBGL 3D',
          title: 'FRANXU 3D STUDIO',
          meta: 'Madrid, 2026 · 6 shots',
          desc: 'Escenas WebGL, cursores GPGPU y transiciones fluidas calibradas a 60 FPS.',
          pal: [['#064e3b', '#34d399'], ['#0f172a', '#38bdf8'], ['#134e4a', '#2dd4bf'], ['#052e16', '#4ade80'], ['#1e293b', '#94a3b8'], ['#042f2e', '#6ee7b7']],
        },
        {
          num: '02',
          cat: 'MONOCHROME',
          title: 'STUDIO, BLACK AND WHITE',
          meta: 'Valencia, 2026 · 6 shots',
          desc: 'Claroscuro editorial, contraste alto y tipografía de precisión en blanco y negro.',
          pal: [['#18181b', '#e4e4e7'], ['#27272a', '#a1a1aa'], ['#09090b', '#fafafa'], ['#3f3f46', '#d4d4d8'], ['#171717', '#e5e5e5'], ['#262626', '#f5f5f5']],
        },
        {
          num: '03',
          cat: 'IDENTITY',
          title: 'HOMIOT SMART IOT',
          meta: 'Barcelona, 2025 · 6 shots',
          desc: 'Sistemas conectados, revelados Navier-Stokes y diseño de producto digital.',
          pal: [['#172554', '#38bdf8'], ['#1e3a8a', '#818cf8'], ['#0c4a6e', '#7dd3fc'], ['#0f172a', '#60a5fa'], ['#1e1b4b', '#a5b4fc'], ['#082f49', '#22d3ee']],
        },
        {
          num: '04',
          cat: 'EDITORIAL',
          title: 'SOLAR & ARCHIVE',
          meta: 'Lisbon, 2025 · 6 shots',
          desc: 'Paletas cálidas, fotografía arquitectónica y dirección de arte minimalista.',
          pal: [['#7c2d12', '#fb923c'], ['#78350f', '#fbbf24'], ['#451a03', '#f59e0b'], ['#7f1d1d', '#f87171'], ['#431407', '#fdba74'], ['#713f12', '#fde047']],
        },
      ];

      const shotCache = [
        PORTRAIT_PHOTOS.slice(0, 6),
        PORTRAIT_PHOTOS.slice(6, 12),
        PORTRAIT_PHOTOS.slice(12, 18),
        PORTRAIT_PHOTOS.slice(18, 24),
      ];

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#080809;overflow-y:auto;padding:74px 28px 110px;display:flex;justify-content:center;';
      const inner = document.createElement('div');
      inner.style.cssText = 'width:min(96vw,1120px);';
      wrap.appendChild(inner);
      stage.appendChild(wrap);

      let variant = 'glass';

      function renderGrid() {
        const isGlass = variant === 'glass';
        wrap.style.background = isGlass ? '#0b0c10' : '#080809';
        inner.style.cssText = 'width:min(96vw,1120px);';
        inner.innerHTML = `
          <div style="font-size:10.5px;letter-spacing:0.2em;color:#94a3b8;text-transform:uppercase;margin-bottom:10px;">CMS FOLDER GALLERY</div>
          <h1 style="margin:0 0 26px;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:clamp(42px,7.5vw,92px);line-height:0.92;letter-spacing:-0.04em;text-transform:uppercase;">
            <span style="color:#f5f5f4;display:block;">OPEN A</span>
            <span style="color:#e63926;display:block;">FOLDER.</span>
          </h1>
          <div style="border-top:1px solid rgba(255,255,255,0.12);padding-top:14px;margin-bottom:28px;font-size:11px;letter-spacing:0.16em;color:#94a3b8;text-transform:uppercase;">LIVE · ${FOLDERS.length} SHOOTS — HOVER OR TAP A FOLDER</div>
          <div id="fgGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;"></div>
        `;
        const grid = inner.querySelector('#fgGrid');

        const fanMap = new Map();
        let peekedCard = null;

        FOLDERS.forEach((f, fi) => {
          const shots = shotCache[fi];
          const card = document.createElement('div');
          card.style.cssText = 'position:relative;padding-top:26px;cursor:pointer;user-select:none;';

          const tabStyle = isGlass
            ? 'position:absolute;top:0;left:0;height:28px;padding:0 16px;border-radius:10px 10px 0 0;background:#24262d;border:1px solid rgba(255,255,255,0.1);border-bottom:none;color:#cbd5e1;font-size:10px;font-weight:800;letter-spacing:0.14em;display:inline-flex;align-items:center;'
            : 'position:absolute;top:0;left:0;height:28px;padding:0 16px;border-radius:10px 10px 0 0;background:#d6cfc4;color:#52504c;font-size:10px;font-weight:800;letter-spacing:0.14em;display:inline-flex;align-items:center;';

          const bodyStyle = isGlass
            ? 'position:relative;border-radius:0 14px 16px 16px;background:linear-gradient(180deg,#24262d 0%,#17181d 100%);border:1px solid rgba(255,255,255,0.09);padding:12px 14px 0;overflow:visible;perspective:900px;box-shadow:0 24px 54px rgba(0,0,0,0.58);'
            : 'position:relative;border-radius:0 14px 14px 14px;background:#d6cfc4;padding:12px 14px 0;overflow:visible;perspective:900px;';

          const photoH = isGlass ? '156px' : '106px';
          const photoMainH = isGlass ? '164px' : '112px';

          const frontStyle = isGlass
            ? 'position:relative;z-index:5;margin:-22px -15px -1px;padding:20px 18px 16px;border-radius:14px 14px 16px 16px;background:linear-gradient(180deg,rgba(255,255,255,0.12) 0%,rgba(22,24,30,0.56) 42%,rgba(13,14,18,0.86) 100%);backdrop-filter:blur(18px) saturate(145%);-webkit-backdrop-filter:blur(18px) saturate(145%);border:1px solid rgba(255,255,255,0.16);border-top-color:rgba(255,255,255,0.32);box-shadow:inset 0 1px 0 rgba(255,255,255,0.22),0 -10px 26px rgba(0,0,0,0.36);transform-origin:bottom center;transition:transform 0.4s cubic-bezier(0.22,1,0.36,1),box-shadow 0.4s ease;'
            : 'position:relative;z-index:5;margin:-22px -14px 0;padding:20px 18px 16px;border-radius:14px;background:#ebe5dc;border-top:1px solid rgba(255,255,255,0.7);box-shadow:0 -10px 24px rgba(0,0,0,0.16);transform-origin:bottom center;transition:transform 0.4s cubic-bezier(0.22,1,0.36,1),box-shadow 0.4s ease;';

          const titleCol = isGlass ? '#f8fafc' : '#111111';
          const metaCol = isGlass ? 'rgba(226,232,240,0.62)' : '#57534e';
          const arrowCol = isGlass ? '#ffffff' : '#111111';

          card.innerHTML = `
            <div style="${tabStyle}">${f.cat}</div>
            <div style="${bodyStyle}">
              <div style="position:relative;height:88px;">
                <img class="fg-p0" src="${shots[1]}" alt="" style="position:absolute;left:7%;top:22px;width:54%;height:${photoH};object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,0.38);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
                <img class="fg-p1" src="${shots[2]}" alt="" style="position:absolute;right:7%;top:20px;width:54%;height:${photoH};object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,0.38);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
                <img class="fg-p2" src="${shots[0]}" alt="" style="position:absolute;left:18%;top:14px;width:64%;height:${photoMainH};object-fit:cover;border-radius:8px;box-shadow:0 14px 30px rgba(0,0,0,0.48);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
              </div>
              <div class="fg-front" style="${frontStyle}">
                <div style="font-size:12px;font-weight:800;color:#e63926;font-family:monospace;margin-bottom:6px;">${f.num}</div>
                <div style="font-size:22px;font-weight:900;letter-spacing:-0.03em;line-height:1.05;color:${titleCol};min-height:46px;">${f.title}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:11.5px;color:${metaCol};">
                  <span>${f.meta}</span>
                  <span style="font-size:16px;font-weight:800;color:${arrowCol};">↗</span>
                </div>
              </div>
            </div>
          `;
          const fan = (on) => {
            card.querySelector('.fg-front').style.transform = on ? 'rotateX(-18deg) translateY(3px)' : 'none';
            card.querySelector('.fg-p0').style.transform = on ? 'translate(-16px, -22px) rotate(-11deg)' : 'none';
            card.querySelector('.fg-p1').style.transform = on ? 'translate(16px, -20px) rotate(11deg)' : 'none';
            card.querySelector('.fg-p2').style.transform = on ? 'translateY(-30px) scale(1.04)' : 'none';
          };
          card.dataset.fgCard = String(fi);
          fanMap.set(card, fan);
          card.onmouseenter = () => fan(true);
          card.onmouseleave = () => fan(false);
          card.onclick = () => renderFolderDetail(fi);
          grid.appendChild(card);
        });

        // Touch-peek en móvil: al deslizar el dedo sobre cualquier carpeta, se abre en abanico (medio abierta)
        const updatePeekAt = (clientX, clientY) => {
          const hit = document.elementFromPoint(clientX, clientY)?.closest?.('[data-fg-card]') || null;
          if (hit === peekedCard) return;
          if (peekedCard) fanMap.get(peekedCard)?.(false);
          peekedCard = hit;
          if (peekedCard) fanMap.get(peekedCard)?.(true);
        };
        grid.addEventListener('touchstart', (e) => {
          const t = e.touches[0];
          if (t) updatePeekAt(t.clientX, t.clientY);
        }, { passive: true });
        grid.addEventListener('touchmove', (e) => {
          const t = e.touches[0];
          if (t) updatePeekAt(t.clientX, t.clientY);
        }, { passive: true });
        grid.addEventListener('touchend', () => {
          if (peekedCard) {
            const c = peekedCard;
            setTimeout(() => { fanMap.get(c)?.(false); }, 420);
            peekedCard = null;
          }
        }, { passive: true });
      }

      // Lightbox compartido para ver cualquier foto al frente (clic de nuevo o Esc para volver)
      const sharedLb = document.createElement('div');
      sharedLb.style.cssText = 'position:fixed;inset:0;z-index:80;background:rgba(5,7,11,0.88);backdrop-filter:blur(16px);display:none;align-items:center;justify-content:center;padding:28px;cursor:zoom-out;opacity:0;transition:opacity 0.25s ease;';
      sharedLb.innerHTML = '<img id="fgSharedLbImg" alt="" style="max-width:min(88vw,960px);max-height:82vh;border-radius:16px;box-shadow:0 36px 100px rgba(0,0,0,0.85);transform:scale(0.92);transition:transform 0.3s cubic-bezier(0.22,1,0.36,1);object-fit:contain;" />';
      const closeSharedLb = () => {
        sharedLb.style.opacity = '0';
        sharedLb.querySelector('#fgSharedLbImg').style.transform = 'scale(0.92)';
        setTimeout(() => { sharedLb.style.display = 'none'; }, 240);
      };
      const openSharedLb = (src) => {
        const img = sharedLb.querySelector('#fgSharedLbImg');
        img.src = src;
        sharedLb.style.display = 'flex';
        requestAnimationFrame(() => {
          sharedLb.style.opacity = '1';
          img.style.transform = 'scale(1)';
        });
      };
      sharedLb.onclick = closeSharedLb;
      stage.appendChild(sharedLb);

      const onKey = (e) => { if (e.key === 'Escape' && sharedLb.style.display === 'flex') closeSharedLb(); };
      addEventListener('keydown', onKey);

      function renderFolderDetail(fi) {
        const f = FOLDERS[fi];
        const shots = shotCache[fi];
        wrap.scrollTop = 0;
        inner.innerHTML = `
          <button id="fgBack" type="button" style="border:none;background:transparent;color:#cbd5e1;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;cursor:pointer;padding:6px 0 18px;display:inline-flex;align-items:center;gap:8px;">← ALL FOLDERS</button>
          <div style="font-size:11px;letter-spacing:0.18em;color:#e63926;font-weight:700;text-transform:uppercase;margin-bottom:6px;">${f.cat}</div>
          <h1 style="margin:0 0 10px;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:clamp(34px,6vw,74px);line-height:0.96;letter-spacing:-0.03em;color:#ffffff;">${f.title}</h1>
          <div style="font-size:13px;font-weight:700;color:#f1f5f9;margin-bottom:4px;">${f.meta}</div>
          <p style="font-size:13.5px;color:#94a3b8;margin:0 0 28px;max-width:560px;">${f.desc}</p>
          <div id="fgShotsGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
            ${shots.map((src, i) => `<div class="fg-shot" data-src="${src}" style="border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);aspect-ratio:4/3;cursor:zoom-in;"><img src="${src}" alt="${f.title} ${i + 1}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s ease;" onmouseenter="this.style.transform='scale(1.05)'" onmouseleave="this.style.transform='scale(1)'"/></div>`).join('')}
          </div>
        `;
        inner.querySelector('#fgBack').onclick = renderGrid;
        inner.querySelectorAll('.fg-shot').forEach((card) => {
          card.onclick = () => openSharedLb(card.dataset.src);
        });
      }

      const setVariant = (v) => {
        variant = v;
        wrap.scrollTop = 0;
        renderGrid();
      };

      if (extraControls) {
        [
          { id: 'glass', label: '🧊 Glassmorphism' },
          { id: 'manila', label: '📁 Manila Editorial' },
        ].forEach((opt, idx) => {
          const b = document.createElement('button');
          b.textContent = opt.label;
          if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
            setVariant(opt.id);
          };
          extraControls.appendChild(b);
        });
      }

      setVariant('glass');
      return () => {
        removeEventListener('keydown', onKey);
        sharedLb.remove();
        wrap.remove();
      };
    },
  },

  // 11. CMS Website Mockups (1:1 Muestrario de webs en vivo con iframe responsive Desktop / Tablet / Phone + Visit site)
  {
    id: 'cms-website-mockups',
    name: 'CMS Website Mockups (Live Showcase)',
    category: 'scroll',
    catLabel: 'Showcase · Muestrario Webs 1:1',
    author: 'Miguel Recio',
    desc: 'Port 1:1 de CMS Website Mockups: muestrario en cuadrícula de tus webs reales en vivo (iframe responsive) con selector Desktop / Tablet / Phone y enlace directo "Visit site →" en cada tarjeta.',
    mount({ stage, extraControls }) {
      const SITES = [
        { name: 'Franxu Diaz · 3D Portfolio', url: 'https://franxudiaz.es/', label: 'franxudiaz.es' },
        { name: 'Homiot · Smart IoT Systems', url: 'https://homiot.es/', label: 'homiot.es' },
      ];

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#080809;overflow-y:auto;padding:74px 28px 110px;display:flex;flex-direction:column;align-items:center;gap:18px;';

      const head = document.createElement('div');
      head.style.cssText = 'width:min(96vw,1120px);display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;';
      head.innerHTML = `
        <div>
          <div style="font-size:10.5px;letter-spacing:0.2em;color:#ef4444;font-weight:700;text-transform:uppercase;margin-bottom:4px;">LIVE · SHOWCASE — CAMBIA DE DISPOSITIVO O VISITA LA WEB</div>
          <h2 style="font-size:clamp(24px,3.6vw,42px);font-weight:900;letter-spacing:-0.03em;color:#f8fafc;margin:0;">EVERY SCREEN.</h2>
        </div>
      `;

      const grid = document.createElement('div');
      grid.style.cssText = 'width:min(96vw,1120px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:26px;';

      wrap.append(head, grid);
      stage.appendChild(wrap);

      const cleanups = [];

      function buildCard(site) {
        let device = 'desktop'; // 'desktop' | 'tablet' | 'phone'
        const card = document.createElement('div');
        card.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

        const viewportBox = document.createElement('div');
        viewportBox.style.cssText = 'position:relative;height:min(52vh,440px);border-radius:16px;background:#111114;border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:18px;';

        const shell = document.createElement('div');
        shell.style.cssText = 'position:relative;background:#09090b;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 28px 70px rgba(0,0,0,0.75);transition:width 0.42s cubic-bezier(0.22,1,0.36,1),height 0.42s cubic-bezier(0.22,1,0.36,1),border-radius 0.35s ease;';

        const topChrome = document.createElement('div');
        const iframeWrap = document.createElement('div');
        iframeWrap.style.cssText = 'position:relative;flex:1;overflow:hidden;background:#0a0a0c;';

        const iframe = document.createElement('iframe');
        iframe.src = site.url;
        iframe.title = site.name;
        iframe.loading = 'lazy';
        iframe.style.cssText = 'position:absolute;top:0;left:0;border:0;transform-origin:0 0;background:#05070b;';
        iframeWrap.appendChild(iframe);
        shell.append(topChrome, iframeWrap);
        viewportBox.appendChild(shell);

        // Barra inferior idéntica al vídeo: selector pill Desktop / Tablet / Phone + Visit site →
        const footer = document.createElement('div');
        footer.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;';

        const pillGroup = document.createElement('div');
        pillGroup.style.cssText = 'display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:#16161a;border:1px solid rgba(255,255,255,0.12);';

        const btns = [];
        [
          { id: 'desktop', label: '🖥 Desktop' },
          { id: 'tablet', label: '▭ Tablet' },
          { id: 'phone', label: '▯ Phone' },
        ].forEach((d) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = d.label;
          b.style.cssText = 'border:none;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:700;cursor:pointer;transition:all 0.2s;';
          b.onclick = () => { device = d.id; layout(); };
          pillGroup.appendChild(b);
          btns.push({ id: d.id, el: b });
        });

        const visit = document.createElement('a');
        visit.href = site.url;
        visit.target = '_blank';
        visit.rel = 'noreferrer';
        visit.textContent = 'Visit site →';
        visit.style.cssText = 'font-size:12.5px;font-weight:700;color:#f8fafc;text-decoration:none;padding:6px 10px;border-radius:8px;transition:color 0.2s;';
        visit.onmouseenter = () => { visit.style.color = '#34d399'; };
        visit.onmouseleave = () => { visit.style.color = '#f8fafc'; };

        footer.append(pillGroup, visit);
        card.append(viewportBox, footer);

        function layout() {
          btns.forEach(({ id, el }) => {
            const act = id === device;
            el.style.background = act ? '#ffffff' : 'transparent';
            el.style.color = act ? '#09090b' : '#94a3b8';
          });

          const boxW = Math.max(260, viewportBox.clientWidth - 36);
          const boxH = Math.max(240, viewportBox.clientHeight - 36);

          if (device === 'desktop') {
            const w = boxW, h = boxH;
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '12px';
            shell.style.border = '1px solid rgba(255,255,255,0.16)';
            topChrome.style.cssText = 'height:28px;background:#e5e5e5;display:flex;align-items:center;gap:5px;padding:0 10px;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:#ef4444;"></span><span style="width:8px;height:8px;border-radius:50%;background:#f59e0b;"></span><span style="width:8px;height:8px;border-radius:50%;background:#22c55e;"></span><span style="margin:0 auto;font-size:10.5px;color:#52525b;font-family:monospace;">${site.label}</span>`;
            const logicW = 1366;
            const scale = w / logicW;
            const logicH = (h - 28) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          } else if (device === 'tablet') {
            const h = boxH;
            const w = Math.min(boxW, Math.round(h * 0.76));
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '22px';
            shell.style.border = '7px solid #27272a';
            topChrome.style.cssText = 'height:12px;background:#18181b;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:28px;height:3px;border-radius:99px;background:#3f3f46;"></span>`;
            const logicW = 768;
            const scale = (w - 14) / logicW;
            const logicH = (h - 26) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          } else {
            const h = boxH;
            const w = Math.min(boxW, Math.round(h * 0.49));
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '30px';
            shell.style.border = '7px solid #27272a';
            topChrome.style.cssText = 'height:18px;background:#09090b;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:44px;height:8px;border-radius:99px;background:#27272a;"></span>`;
            const logicW = 390;
            const scale = (w - 14) / logicW;
            const logicH = (h - 32) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          }
        }

        const ro = new ResizeObserver(layout);
        ro.observe(viewportBox);
        requestAnimationFrame(layout);
        cleanups.push(() => { ro.disconnect(); iframe.src = 'about:blank'; });
        return card;
      }

      function rebuild() {
        cleanups.splice(0).forEach((fn) => fn());
        grid.innerHTML = '';
        SITES.forEach((s) => grid.appendChild(buildCard(s)));
      }
      rebuild();

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'url';
        inp.placeholder = 'Añadir URL (https://...)';
        inp.style.cssText = 'width:68%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        const addBtn = document.createElement('button');
        addBtn.textContent = '+ Añadir web';
        addBtn.onclick = () => {
          const raw = inp.value.trim();
          if (!raw) return;
          const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
          const label = url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
          SITES.unshift({ name: label, url, label });
          inp.value = '';
          rebuild();
        };
        extraControls.append(inp, addBtn);
      }

      return () => { cleanups.splice(0).forEach((fn) => fn()); wrap.remove(); };
    },
  },

  // 12. Featured Works Gallery (1:1 3D Diagonal Flip-Scroll Cards: rotateX 40° + tiltZ 14° + Works heading)
  {
    id: 'featured-works-gallery',
    name: 'Featured Works Gallery (3D Flip Scroll)',
    category: 'scroll',
    catLabel: 'Galería · Scroll 3D Diagonal 1:1',
    desc: 'Port 1:1 de Featured Works Gallery: tarjetas fullscreen con bordes redondeados (40px) que entran y salen con inclinación 3D diagonal (rotateX 40°, tiltZ 14°, travel 112%, parallax interno 9%) al hacer scroll con la rueda o táctil.',
    mount({ stage, extraControls }) {
      const SLIDES = [
        { num: '01', name: 'Franxu 3D Studio', c1: '#042f2e', c2: '#0f766e', c3: '#22d3ee', accent: '#67e8f9' },
        { num: '02', name: 'Homiot Smart IoT', c1: '#172554', c2: '#1d4ed8', c3: '#38bdf8', accent: '#bae6fd' },
        { num: '03', name: 'Golden Dunes', c1: '#451a03', c2: '#b45309', c3: '#fbbf24', accent: '#fef08a' },
        { num: '04', name: 'Ocean Velocity', c1: '#082f49', c2: '#0369a1', c3: '#38bdf8', accent: '#e0f2fe' },
        { num: '05', name: 'Obsidian Peak', c1: '#09090b', c2: '#3f3f46', c3: '#d4d4d8', accent: '#f4f4f5' },
        { num: '06', name: 'Crimson Motion', c1: '#450a0a', c2: '#991b1b', c3: '#f87171', accent: '#fecaca' },
      ];

      const makeSlideBg = (_s, i) => LANDSCAPE_PHOTOS[i % LANDSCAPE_PHOTOS.length];

      let targetP = 0.6, curP = 0.6;
      const maxP = SLIDES.length;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#000;overflow:hidden;perspective:1000px;perspective-origin:50% 50%;';

      const heading = document.createElement('div');
      heading.style.cssText = 'position:absolute;top:10%;left:6%;z-index:5;font-family:Inter,system-ui,sans-serif;font-weight:800;font-size:clamp(58px,13vw,156px);letter-spacing:-0.04em;color:#ffffff;line-height:0.95;pointer-events:none;will-change:transform,opacity;';
      heading.textContent = 'Works';
      wrap.appendChild(heading);

      const cardEls = SLIDES.map((s, i) => {
        const card = document.createElement('div');
        card.style.cssText = 'position:absolute;inset:0;border-radius:40px;overflow:hidden;transform-style:preserve-3d;will-change:transform,opacity;box-shadow:0 30px 90px rgba(0,0,0,0.85);';
        const img = document.createElement('img');
        img.src = makeSlideBg(s, i);
        img.alt = s.name;
        img.style.cssText = 'position:absolute;inset:-9% 0;width:100%;height:118%;object-fit:cover;display:block;will-change:transform;';
        const vig = document.createElement('div');
        vig.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,0.42) 100%),linear-gradient(to top,rgba(0,0,0,0.68) 0%,transparent 35%);pointer-events:none;';
        const cap = document.createElement('div');
        cap.style.cssText = 'position:absolute;left:50%;bottom:8%;transform:translateX(-50%);display:flex;align-items:baseline;gap:10px;white-space:nowrap;pointer-events:none;';
        cap.innerHTML = `<span style="font-size:clamp(13px,1.4vw,17px);font-weight:600;color:rgba(255,255,255,0.58);font-family:monospace;">©${s.num}</span><span style="font-size:clamp(22px,3vw,36px);font-weight:600;color:rgba(255,255,255,0.9);letter-spacing:-0.02em;">${s.name}</span>`;
        card.append(img, vig, cap);
        wrap.appendChild(card);
        return { card, img };
      });

      const hint = document.createElement('div');
      hint.className = 'no-pointer';
      hint.style.cssText = 'position:absolute;top:24px;left:50%;transform:translateX(-50%);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.5);z-index:20;';
      hint.textContent = 'HAZ SCROLL CON LA RUEDA PARA DESPLAZAR LAS OBRAS';
      wrap.appendChild(hint);
      stage.appendChild(wrap);

      let slider = null;
      let auto = false;
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        auto = false;
        targetP = Math.max(0, Math.min(maxP, targetP + e.deltaY * 0.0014));
        if (slider) slider.value = targetP.toFixed(2);
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        slider = document.createElement('input');
        slider.type = 'range'; slider.min = '0'; slider.max = String(maxP); slider.step = '0.01'; slider.value = String(targetP);
        slider.oninput = () => { auto = false; targetP = parseFloat(slider.value); };
        const aBtn = document.createElement('button'); aBtn.textContent = '▶ Auto-Scroll';
        aBtn.onclick = () => { auto = !auto; aBtn.classList.toggle('active', auto); aBtn.textContent = auto ? '⏸ Pausar' : '▶ Auto-Scroll'; };
        extraControls.append(slider, aBtn);
      }

      let raf = 0;
      const loop = () => {
        if (auto) {
          targetP += 0.008;
          if (targetP > maxP) targetP = 0;
          if (slider) slider.value = targetP.toFixed(2);
        }
        curP += (targetP - curP) * 0.1;

        // Titular "Works" sube y se desvanece cuando entra la primera tarjeta
        const hOp = Math.max(0, 1 - curP * 1.45);
        heading.style.opacity = String(hOp);
        heading.style.transform = `translate3d(0, ${-curP * 160}px, 0)`;

        // Parámetros exactos: rotateX 40°, tiltZ 14°, travel 112%, edgeScale 0.14, revealParallax 9%
        cardEls.forEach(({ card, img }, i) => {
          const d = (i + 1) - curP; // 0 = centrada en pantalla, +1 = abajo entrando, -1 = arriba saliendo
          const absD = Math.abs(d);
          if (absD > 1.65) { card.style.opacity = '0'; card.style.pointerEvents = 'none'; return; }
          const clamped = Math.max(-1.3, Math.min(1.3, d));
          const yPct = clamped * 112;
          const rotX = -clamped * 40;
          const tiltZ = clamped * 14;
          const sc = 1 - Math.min(1, absD) * 0.14;
          const op = Math.max(0, 1 - Math.max(0, absD - 0.95) * 1.6);
          card.style.opacity = String(op);
          card.style.zIndex = String(20 - Math.round(absD * 10));
          card.style.transform = `translate3d(0, ${yPct}%, 0) rotateX(${rotX}deg) rotateZ(${tiltZ}deg) scale(${sc})`;
          img.style.transform = `translate3d(0, ${-clamped * 9}%, 0)`;
        });

        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 13. Parallax Gallery Pro (1:1 Visual Story: split card 44/56 + 10 nodos flotantes con paralaje Z)
  {
    id: 'parallax-gallery-pro',
    name: 'Parallax Gallery Pro (Visual Story)',
    category: 'scroll',
    catLabel: 'Galería · Clúster Paralaje 1:1',
    desc: 'Port 1:1 de Parallax Gallery Pro (Visual Story): tarjeta dividida con 10 nodos flotantes en profundidad Z con paralaje al cursor a la izquierda y visor editorial a pantalla dividida con crossfade, tipografía serif y dots a la derecha.',
    mount({ stage, extraControls }) {
      // Coordenadas exactas (x, y, z, sizeMultiplier) del componente original
      const NODES = [
        { x: 0.58, y: 0.14, z: 0.72, sm: 1.18 },
        { x: 0.32, y: 0.86, z: 0.68, sm: 1.07 },
        { x: 0.48, y: 0.50, z: 0.72, sm: 1.18 },
        { x: 0.18, y: 0.25, z: 0.62, sm: 0.98 },
        { x: 0.74, y: 0.76, z: 0.68, sm: 1.07 },
        { x: 0.18, y: 0.58, z: 0.62, sm: 0.98 },
        { x: 0.72, y: 0.52, z: 0.54, sm: 0.90 },
        { x: 0.75, y: 0.26, z: 0.54, sm: 0.90 },
        { x: 0.42, y: 0.33, z: 0.48, sm: 0.80 },
        { x: 0.28, y: 0.70, z: 0.48, sm: 0.80 },
      ];
      const CHAPTERS = [
        { title: 'Golden Hour', body: 'La luz que te hace frenar. La que te hace querer quedarte.', c1: '#831843', c2: '#be185d', c3: '#fda4af', accent: '#fbcfe8' },
        { title: 'Quiet Motion', body: 'Todo ya está ocurriendo en pantalla. Solo faltaba notarlo.', c1: '#1e3a8a', c2: '#6d28d9', c3: '#f43f5e', accent: '#c4b5fd' },
        { title: 'Franxu 3D Lab', body: 'Shaders WebGL, física fluida y dirección de arte sin clichés.', c1: '#064e3b', c2: '#0f766e', c3: '#34d399', accent: '#a7f3d0' },
        { title: 'In Between', body: 'Ni el principio ni el final. El instante donde todo encaja.', c1: '#1e1b4b', c2: '#4338ca', c3: '#a5b4fc', accent: '#e0e7ff' },
        { title: 'Solar Amber', body: 'Contraste cálido y geometría editorial calibrada al píxel.', c1: '#78350f', c2: '#b45309', c3: '#fcd34d', accent: '#fef08a' },
        { title: 'Soft Focus', body: 'Lo que casi pasaste por alto era lo más importante.', c1: '#111827', c2: '#374151', c3: '#9ca3af', accent: '#e5e7eb' },
        { title: 'Obsidian Silk', body: 'Superficies oscuras de lujo con brillo especular sutil.', c1: '#09090b', c2: '#27272a', c3: '#d4af37', accent: '#fde68a' },
        { title: 'Arctic Glass', body: 'Transparencia líquida y calma visual en 60 FPS.', c1: '#0c4a6e', c2: '#0284c7', c3: '#7dd3fc', accent: '#e0f2fe' },
        { title: 'Crimson Pulse', body: 'Tipografía brutalista y energía cinematográfica en movimiento.', c1: '#450a0a', c2: '#991b1b', c3: '#f87171', accent: '#fecaca' },
        { title: 'Make It Easy', body: 'Complejidad técnica invisible; experiencia natural para el usuario.', c1: '#14532d', c2: '#15803d', c3: '#86efac', accent: '#dcfce7' },
      ];

      const urls = Array.from({ length: 10 }, (_, i) => ALL_PHOTOS[(i * 3) % ALL_PHOTOS.length]);

      let active = 2;
      let mx = 0, my = 0, cmx = 0, cmy = 0;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#18181b 0%,#05070b 75%);display:flex;align-items:center;justify-content:center;padding:24px;';

      const card = document.createElement('div');
      const isMob = innerWidth < 760;
      card.style.cssText = `position:relative;width:min(92vw,960px);height:min(74vh,560px);border-radius:20px;border:1px solid rgba(255,255,255,0.18);background:#101114;overflow:hidden;display:flex;flex-direction:${isMob ? 'column' : 'row'};box-shadow:0 40px 100px rgba(0,0,0,0.72);`;

      const left = document.createElement('div');
      left.style.cssText = `position:relative;flex:0 0 ${isMob ? '46%' : '44%'};background:#121316;border-${isMob ? 'bottom' : 'right'}:1px solid rgba(255,255,255,0.1);overflow:hidden;`;

      const right = document.createElement('div');
      right.style.cssText = 'position:relative;flex:1;overflow:hidden;background:#090a0d;';
      right.innerHTML = `
        <img id="pgImg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 0.45s ease,transform 0.65s cubic-bezier(0.22,1,0.36,1);" />
        <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 0%,transparent 35%,rgba(0,0,0,0.22) 56%,rgba(0,0,0,0.82) 100%);pointer-events:none;"></div>
        <div style="position:absolute;left:0;right:0;bottom:0;padding:0 32px 34px;pointer-events:none;">
          <h2 id="pgTitle" style="margin:0 0 8px;font-family:Georgia,serif;font-size:clamp(24px,3.2vw,38px);font-weight:400;line-height:1.1;color:rgba(255,255,255,0.97);text-shadow:0 2px 14px rgba(0,0,0,0.5);"></h2>
          <p id="pgBody" style="margin:0;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.78);text-shadow:0 1px 8px rgba(0,0,0,0.7);max-width:420px;"></p>
        </div>
        <div id="pgDots" style="position:absolute;bottom:18px;right:20px;display:flex;gap:7px;z-index:10;"></div>
      `;

      card.append(left, right);
      wrap.appendChild(card);
      stage.appendChild(wrap);

      const imgEl = right.querySelector('#pgImg');
      const titleEl = right.querySelector('#pgTitle');
      const bodyEl = right.querySelector('#pgBody');
      const dotsEl = right.querySelector('#pgDots');

      const baseSize = isMob ? 54 : 78;
      const nodeEls = NODES.map((n, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const sz = Math.round(baseSize * n.sm);
        btn.style.cssText = `position:absolute;left:${n.x * 100}%;top:${n.y * 100}%;width:${sz}px;height:${sz}px;margin:${-sz / 2}px 0 0 ${-sz / 2}px;border-radius:16px;padding:0;overflow:hidden;cursor:pointer;border:1.5px solid rgba(255,255,255,0.45);background:#18181b;box-shadow:0 14px 32px rgba(0,0,0,0.55);transition:border-color 0.25s,box-shadow 0.25s,filter 0.25s;`;
        btn.innerHTML = `<img src="${urls[i]}" alt="${CHAPTERS[i].title}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />`;
        btn.onclick = () => select(i);
        left.appendChild(btn);
        return btn;
      });

      const dotEls = CHAPTERS.map((ch, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.ariaLabel = ch.title;
        d.style.cssText = 'width:7px;height:7px;border-radius:50%;border:none;padding:0;cursor:pointer;transition:transform 0.2s,background 0.2s;';
        d.onclick = () => select(i);
        dotsEl.appendChild(d);
        return d;
      });

      function select(i) {
        active = i;
        imgEl.style.opacity = '0.25';
        imgEl.style.transform = 'scale(1.04)';
        setTimeout(() => {
          imgEl.src = urls[i];
          imgEl.style.opacity = '1';
          imgEl.style.transform = 'scale(1)';
        }, 90);
        titleEl.textContent = CHAPTERS[i].title;
        bodyEl.textContent = CHAPTERS[i].body;
        nodeEls.forEach((b, k) => {
          const isAct = k === i;
          b.style.borderColor = isAct ? '#ffffff' : 'rgba(255,255,255,0.38)';
          b.style.borderWidth = isAct ? '2.5px' : '1px';
          b.style.boxShadow = isAct ? '0 0 0 4px rgba(255,255,255,0.18), 0 20px 44px rgba(0,0,0,0.75)' : '0 12px 26px rgba(0,0,0,0.5)';
          b.style.zIndex = String(isAct ? 30 : Math.round(NODES[k].z * 20));
          b.style.filter = isAct ? 'brightness(1.08)' : 'brightness(0.86)';
        });
        dotEls.forEach((d, k) => {
          d.style.background = k === i ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.28)';
          d.style.transform = k === i ? 'scale(1.4)' : 'scale(1)';
        });
      }
      select(2);

      const onMove = (e) => {
        const r = left.getBoundingClientRect();
        mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
        my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));
      };
      card.addEventListener('mousemove', onMove);

      let raf = 0;
      const loop = () => {
        cmx += (mx - cmx) * 0.08;
        cmy += (my - cmy) * 0.08;
        nodeEls.forEach((b, i) => {
          const n = NODES[i];
          const px = cmx * 34 * n.z;
          const py = cmy * 30 * n.z;
          const sc = i === active ? 1.16 : 1.0;
          b.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${sc})`;
        });
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); card.removeEventListener('mousemove', onMove); wrap.remove(); };
    },
  },

  // 14. Coverflow 3D Gallery (clásico Coverflow 3D con rotateY + perspectiva + clic/rueda)
  {
    id: 'coverflow-3d-gallery',
    name: 'Coverflow 3D Gallery',
    category: 'scroll',
    catLabel: 'Galería · Coverflow 3D',
    desc: 'Galería Coverflow 3D con perspectiva real, rotación lateral rotateY(±48deg), reflejo sutil y navegación por clic o rueda del ratón.',
    mount({ stage, extraControls }) {
      let target = 2, cur = 2, zoomedIdx = -1;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 60%,#111827,#05070b 72%);display:flex;align-items:center;justify-content:center;perspective:1100px;overflow:hidden;';
      const deck = document.createElement('div');
      deck.style.cssText = 'position:relative;width:100%;height:340px;transform-style:preserve-3d;';
      wrap.appendChild(deck);
      stage.appendChild(wrap);

      const cards = PROJECTS.map((p, i) => {
        const el = document.createElement('div');
        el.style.cssText = `position:absolute;left:50%;top:50%;width:min(240px,56vw);height:min(300px,42dvh);transform-origin:center center;border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;box-shadow:0 30px 70px rgba(0,0,0,0.65);transition:box-shadow 0.35s ease;${cardStyle(p)}`;
        el.innerHTML = `<span style="font-size:11px;font-family:monospace;color:${p.accent};">SLIDE ${p.id}</span><div><div style="font-size:clamp(18px,4.5vw,24px);font-weight:900;color:#fff;">${p.title}</div><div style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:4px;">${p.cat}</div></div>`;
        el.onclick = (e) => {
          e.stopPropagation();
          if (zoomedIdx === i) {
            zoomedIdx = -1;
          } else if (Math.abs(target - i) < 0.35) {
            zoomedIdx = i;
          } else {
            zoomedIdx = -1;
            target = i;
          }
        };
        deck.appendChild(el);
        return el;
      });

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        zoomedIdx = -1;
        target = Math.max(0, Math.min(PROJECTS.length - 1, target + Math.sign(e.deltaY) * 0.5));
      };
      let touchStartX = null;
      const onTouchStart = (e) => {
        if (e.touches.length) touchStartX = e.touches[0].clientX;
      };
      const onTouchEnd = (e) => {
        if (touchStartX === null || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 32) {
          zoomedIdx = -1;
          target = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(target) + (dx < 0 ? 1 : -1)));
        }
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      wrap.addEventListener('touchstart', onTouchStart, { passive: true });
      wrap.addEventListener('touchend', onTouchEnd, { passive: true });

      let raf = 0;
      const loop = () => {
        cur += (target - cur) * 0.12;
        const isMob = innerWidth < 680;
        const stepX = isMob ? Math.min(138, innerWidth * 0.36) : 170;
        const stepZ = isMob ? 90 : 130;
        cards.forEach((el, i) => {
          if (zoomedIdx === i) {
            el.style.transform = `translate3d(-50%, -50%, ${isMob ? 120 : 260}px) rotateY(0deg) scale(${isMob ? 1.18 : 1.38})`;
            el.style.zIndex = '90';
            el.style.opacity = '1';
            el.style.cursor = 'zoom-out';
            return;
          }
          const d = i - cur;
          const absD = Math.abs(d);
          const x = d * stepX;
          const z = -absD * stepZ;
          const rotY = Math.max(-52, Math.min(52, -d * 38));
          el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), -50%, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg) scale(${Math.max(0.76, 1 - absD * 0.08).toFixed(3)})`;
          el.style.zIndex = String(50 - Math.round(absD * 10));
          el.style.opacity = String(zoomedIdx !== -1 ? 0.18 : Math.max(0.28, 1 - absD * 0.24));
          el.style.cursor = Math.abs(d) < 0.35 ? 'zoom-in' : 'pointer';
        });
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf);
        stage.removeEventListener('wheel', onWheel);
        wrap.removeEventListener('touchstart', onTouchStart);
        wrap.removeEventListener('touchend', onTouchEnd);
        wrap.remove();
      };
    },
  },

  // 15. Scroll Zoom Showreel Reveal (1:1 Portal Píldora → Fullscreen 100vw×100vh con Play Showreel)
  {
    id: 'scroll-zoom-reveal',
    name: 'Scroll Zoom Showreel Reveal',
    category: 'scroll',
    catLabel: 'Scroll · Portal Showreel 1:1',
    desc: 'Port 1:1 de Scroll Zoom Reveal: cápsula central 15vw×5vh flanqueada por "©2026" y "Showreel" que al hacer scroll abre una ventana cinematográfica hasta 100vw×100vh sin deformar la foto y revela "Play showreel ▶".',
    mount({ stage, extraControls }) {
      const scroller = document.createElement('div');
      scroller.style.cssText = 'position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;background:#09090b;color:#f4f3ef;font-family:Inter,system-ui,-apple-system,sans-serif;scrollbar-width:none;';

      const track = document.createElement('div');
      track.style.cssText = 'position:relative;height:360vh;width:100%;';

      const sticky = document.createElement('div');
      sticky.style.cssText = 'position:sticky;top:0;height:100vh;width:100%;display:flex;align-items:center;justify-content:center;gap:clamp(12px,2vw,24px);overflow:hidden;';

      const leftTxt = document.createElement('div');
      leftTxt.textContent = 'franxudiaz';
      leftTxt.style.cssText = 'white-space:nowrap;width:clamp(120px,24vw,380px);text-align:right;font-weight:500;font-size:clamp(22px,3.6vw,52px);letter-spacing:-0.03em;flex-shrink:0;transition:color 0.3s ease;';

      const portal = document.createElement('div');
      portal.style.cssText = 'position:relative;flex-shrink:0;overflow:hidden;background:#000;width:15vw;height:5vh;border-radius:50px;will-change:width,height,border-radius;';

      let photoIdx = 2;
      const img = document.createElement('img');
      img.src = LANDSCAPE_PHOTOS[photoIdx];
      img.alt = 'Showreel poster';
      img.style.cssText = 'position:absolute;left:50%;top:50%;width:100vw;height:100vh;object-fit:cover;transform:translate(-50%,-50%);pointer-events:none;transition:opacity 0.4s ease;';

      const veil = document.createElement('div');
      veil.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 50%, rgba(0,0,0,0.12), rgba(0,0,0,0.42));pointer-events:none;';

      const cta = document.createElement('button');
      cta.type = 'button';
      cta.style.cssText = 'position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) translateY(60px);opacity:0;display:inline-flex;align-items:center;justify-content:center;gap:14px;border:none;background:transparent;color:#ffffff;font-family:Inter,system-ui,sans-serif;font-weight:500;font-size:clamp(24px,4vw,56px);letter-spacing:-0.03em;white-space:nowrap;cursor:pointer;z-index:10;text-shadow:0 4px 24px rgba(0,0,0,0.45);';
      cta.innerHTML = `<span class="sz-lbl">Play showreel</span><span class="sz-play" style="display:inline-flex;align-items:center;justify-content:center;width:clamp(42px,4.2vw,60px);height:clamp(42px,4.2vw,60px);border-radius:50%;background:#09090b;box-shadow:0 12px 30px rgba(0,0,0,0.45);transition:transform 0.25s ease;"><span style="position:relative;left:2px;border-style:solid;border-width:9px 0 9px 16px;border-color:transparent transparent transparent #ffffff;"></span></span>`;

      const rightTxt = document.createElement('div');
      rightTxt.textContent = 'creative studio';
      rightTxt.style.cssText = 'white-space:nowrap;width:clamp(120px,24vw,380px);text-align:left;font-weight:500;font-size:clamp(22px,3.6vw,52px);letter-spacing:-0.03em;flex-shrink:0;transition:color 0.3s ease;';

      const hint = document.createElement('div');
      hint.textContent = '↓ Haz scroll para abrir el showreel';
      hint.style.cssText = 'position:absolute;bottom:28px;left:50%;transform:translateX(-50%);font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;opacity:0.55;pointer-events:none;transition:opacity 0.3s ease;';

      portal.append(img, veil, cta);
      sticky.append(leftTxt, portal, rightTxt, hint);
      track.appendChild(sticky);
      scroller.appendChild(track);
      stage.appendChild(scroller);

      let playing = false;
      const playCircle = cta.querySelector('.sz-play');
      const playLbl = cta.querySelector('.sz-lbl');
      cta.onmouseenter = () => { playCircle.style.transform = 'scale(1.1)'; };
      cta.onmouseleave = () => { playCircle.style.transform = 'scale(1)'; };
      cta.onclick = () => {
        playing = !playing;
        if (playing) {
          playLbl.textContent = 'Playing · Pause';
          img.style.filter = 'saturate(1.25) contrast(1.06)';
          playCircle.innerHTML = '<span style="display:flex;gap:4px;"><span style="width:4px;height:15px;background:#fff;border-radius:1px;"></span><span style="width:4px;height:15px;background:#fff;border-radius:1px;"></span></span>';
        } else {
          playLbl.textContent = 'Play showreel';
          img.style.filter = 'none';
          playCircle.innerHTML = '<span style="position:relative;left:2px;border-style:solid;border-width:9px 0 9px 16px;border-color:transparent transparent transparent #ffffff;"></span>';
        }
      };

      let targetP = 0, curP = 0, radCur = 50, radVel = 0;
      const onScroll = () => {
        const maxS = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
        targetP = Math.max(0, Math.min(1, scroller.scrollTop / maxS));
      };
      scroller.addEventListener('scroll', onScroll, { passive: true });

      let lightMode = false;
      if (extraControls) {
        const thBtn = document.createElement('button');
        thBtn.textContent = '☀️ Fondo Claro';
        thBtn.onclick = () => {
          lightMode = !lightMode;
          thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
          thBtn.classList.toggle('active', lightMode);
          scroller.style.background = lightMode ? '#f5f4f0' : '#09090b';
          scroller.style.color = lightMode ? '#111111' : '#f4f3ef';
        };
        extraControls.appendChild(thBtn);

        const autoBtn = document.createElement('button');
        autoBtn.textContent = '▶ Auto Abrir';
        autoBtn.onclick = () => {
          const maxS = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
          const open = scroller.scrollTop < maxS * 0.5;
          scroller.scrollTo({ top: open ? maxS : 0, behavior: 'smooth' });
          autoBtn.textContent = open ? '↺ Cerrar Portal' : '▶ Auto Abrir';
        };
        extraControls.appendChild(autoBtn);

        const nextImgBtn = document.createElement('button');
        nextImgBtn.textContent = '🖼 Siguiente Foto';
        nextImgBtn.onclick = () => {
          photoIdx = (photoIdx + 1) % LANDSCAPE_PHOTOS.length;
          img.src = LANDSCAPE_PHOTOS[photoIdx];
        };
        extraControls.appendChild(nextImgBtn);
      }

      let raf = 0, lastT = performance.now(), kenT = 0;
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - lastT) * 0.001);
        lastT = now;

        curP += (targetP - curP) * 0.14;
        // Spring-damped border radius (stiffness: 90, damping: 25, mass: 0.6)
        const radTarget = 50 * (1 - curP);
        const acc = (90 * (radTarget - radCur) - 25 * radVel) / 0.6;
        radVel += acc * dt;
        radCur = Math.max(0, radCur + radVel * dt);

        const wVw = 15 + 85 * curP;
        const hVh = 5 + 95 * curP;
        portal.style.width = `${wVw.toFixed(3)}vw`;
        portal.style.height = `${hVh.toFixed(3)}vh`;
        portal.style.borderRadius = `${radCur.toFixed(2)}px`;

        const cProg = Math.max(0, Math.min(1, (curP - 0.45) / 0.18));
        cta.style.opacity = cProg.toFixed(3);
        cta.style.transform = `translate(-50%, -50%) translateY(${(60 * (1 - cProg)).toFixed(2)}px)`;
        cta.style.pointerEvents = cProg > 0.25 ? 'auto' : 'none';
        hint.style.opacity = String(Math.max(0, 0.55 * (1 - curP * 3)));

        if (playing) {
          kenT += dt;
          const sc = 1 + 0.06 * Math.sin(kenT * 0.65);
          img.style.transform = `translate(-50%,-50%) scale(${sc.toFixed(4)})`;
        } else {
          img.style.transform = 'translate(-50%,-50%)';
        }
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        scroller.removeEventListener('scroll', onScroll);
        scroller.remove();
      };
    },
  },

  // 16. Scroll Ink Burn Transition (1:1 SVG feTurbulence + feDisplacementMap + Discrete Threshold)
  {
    id: 'scroll-ink-burn',
    name: 'Scroll Ink Burn Transition (SVG)',
    category: 'scroll',
    catLabel: 'Scroll & Transición · Ink Burn 1:1',
    desc: 'Port 1:1 de Scroll Burn: al hacer scroll, una mancha orgánica de tinta líquida (feTurbulence + feDisplacementMap 220px + umbral discreto SVG) quema y funde la foto hero en la siguiente sección.',
    mount({ stage, extraControls }) {
      const uid = `ink-burn-${Math.random().toString(36).slice(2, 8)}`;
      const scroller = document.createElement('div');
      scroller.style.cssText = 'position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;background:#0e0e0e;font-family:Inter,system-ui,-apple-system,sans-serif;scrollbar-width:none;';

      let inkColor = '#ffffff';
      let nextTextColor = '#0e0e0e';
      let photoIdx = 5;

      // Section 1: Hero photo + Ink Burn Reveal overlay anchored at bottom
      const hero = document.createElement('section');
      hero.style.cssText = 'position:relative;width:100%;height:135vh;min-height:820px;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:34vh;box-sizing:border-box;background:#0e0e0e;';

      const bgImg = document.createElement('img');
      bgImg.src = LANDSCAPE_PHOTOS[photoIdx];
      bgImg.alt = '';
      bgImg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none;';

      const shade = document.createElement('div');
      shade.style.cssText = 'position:absolute;inset:0;background:rgba(0,0,0,0.36);z-index:1;pointer-events:none;';

      const heroTitle = document.createElement('h2');
      heroTitle.textContent = 'Scroll down.';
      heroTitle.style.cssText = 'position:relative;z-index:2;margin:0;padding:0 24px;font-size:clamp(46px,7.5vw,98px);font-weight:700;letter-spacing:-0.035em;color:#f0f0f8;text-align:center;text-shadow:0 8px 32px rgba(0,0,0,0.35);pointer-events:none;';

      const displacement = 220;
      const pad = Math.max(300, displacement + 80);
      const edgePad = Math.ceil(displacement / 2) + 6;

      const burnWrap = document.createElement('div');
      burnWrap.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:100vh;overflow:hidden;pointer-events:none;z-index:5;';
      burnWrap.innerHTML = `
        <svg width="0" height="0" aria-hidden="true" style="position:absolute;pointer-events:none;">
          <defs>
            <filter id="${uid}" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.015 0.02" numOctaves="3" seed="7" result="noise"/>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="${displacement}" xChannelSelector="R" yChannelSelector="G" result="displaced"/>
              <feGaussianBlur in="displaced" stdDeviation="1.8" result="presmooth"/>
              <feComponentTransfer in="presmooth" result="cut">
                <feFuncA type="discrete" tableValues="0 0 0 0 0 1 1 1 1 1"/>
              </feComponentTransfer>
              <feGaussianBlur in="cut" stdDeviation="0.4"/>
            </filter>
          </defs>
        </svg>
      `;

      const filterBox = document.createElement('div');
      filterBox.style.cssText = `position:absolute;top:${-pad}px;left:${-pad}px;right:${-pad}px;bottom:${-pad}px;filter:url(#${uid});will-change:transform;`;

      const inkBar = document.createElement('div');
      inkBar.style.cssText = `position:absolute;left:0;width:100%;height:calc(100% - ${pad * 2}px);bottom:${pad - edgePad}px;background:${inkColor};transform-origin:center bottom;will-change:transform;transform:translate3d(0,0,0) scaleY(0);`;
      filterBox.appendChild(inkBar);
      burnWrap.appendChild(filterBox);

      hero.append(bgImg, shade, heroTitle, burnWrap);

      // Section 2: Next clean section seamlessly matching inkColor
      const nextSec = document.createElement('section');
      nextSec.style.cssText = `position:relative;width:100%;height:88vh;background:${inkColor};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:0 28px;box-sizing:border-box;z-index:10;`;

      const nextTitle = document.createElement('h2');
      nextTitle.textContent = 'Cooool right?!';
      nextTitle.style.cssText = `margin:0;font-size:clamp(40px,6.2vw,84px);font-weight:700;letter-spacing:-0.035em;color:${nextTextColor};text-align:center;opacity:0;transform:translateY(54px);transition:opacity 0.9s cubic-bezier(0.22,1,0.36,1), transform 1.1s cubic-bezier(0.22,1,0.36,1);`;

      const nextSub = document.createElement('p');
      nextSub.textContent = 'Transición orgánica SVG feTurbulence + feDisplacementMap · 0 KB de WebGL';
      nextSub.style.cssText = 'margin:0;font-size:14px;opacity:0.55;text-align:center;color:#0e0e0e;';

      nextSec.append(nextTitle, nextSub);
      scroller.append(hero, nextSec);
      stage.appendChild(scroller);

      const applyInk = (bg, fg) => {
        inkColor = bg;
        nextTextColor = fg;
        inkBar.style.background = bg;
        nextSec.style.background = bg;
        nextTitle.style.color = fg;
        nextSub.style.color = fg;
      };

      if (extraControls) {
        const autoBtn = document.createElement('button');
        autoBtn.textContent = '↓ Auto Quemar';
        autoBtn.onclick = () => {
          const maxS = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
          const atTop = scroller.scrollTop < maxS * 0.45;
          scroller.scrollTo({ top: atTop ? maxS : 0, behavior: 'smooth' });
          autoBtn.textContent = atTop ? '↑ Volver Arriba' : '↓ Auto Quemar';
        };
        extraControls.appendChild(autoBtn);

        [
          { n: '⬜ Blanco', bg: '#ffffff', fg: '#0e0e0e' },
          { n: '⬛ Obsidiana', bg: '#09090b', fg: '#f4f3ef' },
          { n: '🟡 Crema', bg: '#f3efe6', fg: '#181614' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.dataset.grp = 'ink';
          b.onclick = () => {
            applyInk(m.bg, m.fg);
            extraControls.querySelectorAll('[data-grp="ink"]').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });

        const photoBtn = document.createElement('button');
        photoBtn.textContent = '🖼 Siguiente Foto';
        photoBtn.onclick = () => {
          photoIdx = (photoIdx + 1) % LANDSCAPE_PHOTOS.length;
          bgImg.src = LANDSCAPE_PHOTOS[photoIdx];
        };
        extraControls.appendChild(photoBtn);
      }

      let cur = 0, raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        const maxBurnScroll = Math.max(1, hero.offsetHeight * 0.78);
        const target = Math.min(1, Math.max(0, scroller.scrollTop / maxBurnScroll));
        cur += (target - cur) * 0.12;
        if (Math.abs(target - cur) < 0.0005) cur = target;
        burnWrap.style.opacity = cur < 0.002 ? '0' : '1';
        inkBar.style.transform = `translate3d(0,0,0) scaleY(${cur.toFixed(4)})`;

        const showNext = cur > 0.78;
        nextTitle.style.opacity = showNext ? '1' : '0';
        nextTitle.style.transform = showNext ? 'translateY(0)' : 'translateY(54px)';
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        scroller.remove();
      };
    },
  },
];
