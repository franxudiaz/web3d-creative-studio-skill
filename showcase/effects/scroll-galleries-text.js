import { LANDSCAPE_PHOTOS, PORTRAIT_PHOTOS } from './gallery-media.js';

export const SCROLL_GALLERIES_TEXT_EFFECTS = [
  // 1. 3D Image Transition on Wheel (soju22 / zYqNEKp — 24 teselas 3D formando fotos reales completas)
  {
    id: 'wheel-3d-image',
    name: '3D Wheel Image Transition',
    category: 'scroll',
    catLabel: 'Scroll · Transición 3D',
    author: 'Kevin Levron',
    desc: 'Transición 3D por rueda de ratón donde una rejilla de 24 teselas que forman una imagen real completa se eleva en ola diagonal y gira 3D para revelar la siguiente fotografía.',
    mount({ stage, extraControls }) {
      const COLS = 6, ROWS = 4;
      const slides = [
        { title: '01 · NEON PULSE', img: LANDSCAPE_PHOTOS[6] },
        { title: '02 · ORBITAL EARTH', img: LANDSCAPE_PHOTOS[1] },
        { title: '03 · LUNAR BREAK', img: LANDSCAPE_PHOTOS[3] },
        { title: '04 · CRIMSON HALO', img: LANDSCAPE_PHOTOS[5] },
        { title: '05 · NIGHT SIGNAL', img: LANDSCAPE_PHOTOS[8] },
        { title: '06 · DEEP COSMOS', img: LANDSCAPE_PHOTOS[0] },
      ];
      // Precargar todas las imágenes para transiciones instantáneas
      slides.forEach((s) => { const im = new Image(); im.src = s.img; });

      let idx = 0, busy = false;
      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'gap:18px;user-select:none;';
      wrap.innerHTML = `
        <div id="tileCard" style="width:min(760px,82vw);aspect-ratio:16/10;display:grid;grid-template-columns:repeat(${COLS},1fr);grid-template-rows:repeat(${ROWS},1fr);gap:3px;perspective:1100px;cursor:pointer;"></div>
        <div id="tileTitle" style="font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:0.18em;color:#e2e8f0;text-transform:uppercase;">${slides[0].title}</div>
        <p class="demo-sub" style="margin-top:-8px;">Gira la rueda del ratón, haz clic en la imagen o pulsa "Siguiente" para ver la transición 3D por teselas</p>
      `;
      stage.appendChild(wrap);
      const grid = wrap.querySelector('#tileCard');
      const titleEl = wrap.querySelector('#tileTitle');
      const tiles = [];

      const applySlideToTile = (el, col, row, imgUrl) => {
        el.style.backgroundImage = `url("${imgUrl}")`;
        el.style.backgroundSize = `${COLS * 100}% ${ROWS * 100}%`;
        el.style.backgroundPosition = `${(col / (COLS - 1)) * 100}% ${(row / (ROWS - 1)) * 100}%`;
        el.style.backgroundRepeat = 'no-repeat';
      };

      for (let i = 0; i < COLS * ROWS; i++) {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const d = document.createElement('div');
        d.style.cssText = 'border-radius:4px;transform-style:preserve-3d;box-shadow:0 10px 24px rgba(0,0,0,0.35);transition:transform 0.52s cubic-bezier(0.22,1,0.36,1),opacity 0.36s ease;will-change:transform,opacity;';
        applySlideToTile(d, col, row, slides[0].img);
        grid.appendChild(d);
        tiles.push({ el: d, col, row });
      }

      const go = (dir) => {
        if (busy) return;
        busy = true;
        idx = (idx + dir + slides.length) % slides.length;
        const nextSlide = slides[idx];
        const rotSign = dir >= 0 ? 1 : -1;

        tiles.forEach(({ el, col, row }) => {
          const order = dir >= 0 ? (col + row) : ((COLS - 1 - col) + (ROWS - 1 - row));
          const delay = order * 34;
          setTimeout(() => {
            el.style.transform = `rotateY(${rotSign * 90}deg) rotateX(10deg) translateZ(52px) scale(0.84)`;
            el.style.opacity = '0.15';
          }, delay);
          setTimeout(() => {
            applySlideToTile(el, col, row, nextSlide.img);
            el.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0) scale(1)';
            el.style.opacity = '1';
          }, delay + 240);
        });
        titleEl.textContent = nextSlide.title;
        setTimeout(() => { busy = false; }, 760);
      };

      grid.onclick = () => go(1);
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        if (Math.abs(e.deltaY) < 8) return;
        go(e.deltaY > 0 ? 1 : -1);
      };
      addEventListener('wheel', onWheel, { passive: true });
      const b = document.createElement('button'); b.textContent = 'Siguiente slide →'; b.onclick = () => go(1);
      extraControls.appendChild(b);
      return () => { removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 2. Hyper Z-Depth Scroll Tunnel (aleksa-rakocevic: pvbboZx / bNeeGMa / Brutalist Z-Tunnel)
  {
    id: 'hyper-z-scroll',
    name: 'Hyper Z-Depth Scroll Tunnel',
    category: 'scroll',
    catLabel: 'Scroll · Túnel Z-3D 1:1',
    author: 'Aleksa Rakocevic',
    desc: 'Túnel Z-3D brutalista con tarjetas escalonadas, tipografía gigante roja con aberración cromática RGB, desaparición gradual en profundidad (fog + blur) e inclinación 3D reactiva al cursor.',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div');
      wrap.style.cssText =
        'position:absolute;inset:0;overflow:hidden;background:radial-gradient(circle at 50% 50%,#121216 0%,#060608 75%,#020203 100%);perspective:960px;user-select:none;';

      // Subtle floating space-dust canvas behind the 3D tunnel
      const dustCanvas = document.createElement('canvas');
      dustCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0.55;';
      wrap.appendChild(dustCanvas);

      const rig = document.createElement('div');
      rig.style.cssText =
        'position:absolute;inset:0;transform-style:preserve-3d;will-change:transform;';
      wrap.appendChild(rig);

      // Subtle crosshair reticle reacting to cursor
      const cross = document.createElement('div');
      cross.textContent = '+';
      cross.style.cssText =
        'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:300 20px/1 ui-monospace,monospace;color:rgba(255,255,255,0.55);pointer-events:none;z-index:5;will-change:transform;';
      wrap.appendChild(cross);

      const hint = document.createElement('div');
      hint.textContent = 'AUTO-CRUCERO ACTIVO  ·  SCROLL O ARRASTRA PARA ACELERAR  ·  MUEVE EL CURSOR PARA INCLINAR 3D';
      hint.style.cssText =
        'position:absolute;bottom:22px;left:50%;transform:translateX(-50%);font:600 10.5px/1.4 ui-monospace,monospace;letter-spacing:0.18em;color:rgba(255,255,255,0.42);pointer-events:none;white-space:nowrap;z-index:6;';
      wrap.appendChild(hint);

      stage.appendChild(wrap);

      const ITEMS = [
        { type: 'word', text: 'FUTURE' },
        { type: 'card', id: 'ID-74', title: 'DESIGN', num: '05', grid: '3x1', size: '88.6MB', ox: -220, oy: -40, rot: -3, img: PORTRAIT_PHOTOS[0] },
        { type: 'card', id: 'ID-123', title: 'PIXEL', num: '06', grid: '4x2', size: '42.3MB', ox: 250, oy: 55, rot: 3, img: PORTRAIT_PHOTOS[3] },
        { type: 'word', text: 'NEON' },
        { type: 'card', id: 'ID-144', title: 'HYPER', num: '07', grid: '4x8', size: '64.1MB', ox: 210, oy: -65, rot: 2, img: PORTRAIT_PHOTOS[6] },
        { type: 'card', id: 'ID-512', title: 'IMPACT', num: '09', grid: '2x4', size: '91.4MB', ox: -250, oy: 65, rot: -2.5, img: PORTRAIT_PHOTOS[10] },
        { type: 'word', text: 'BRUTAL' },
        { type: 'card', id: 'ID-7879', title: 'VELOCITY', num: '011', grid: '8x7', size: '25.2MB', ox: -210, oy: -55, rot: -2, img: PORTRAIT_PHOTOS[15] },
        { type: 'card', id: 'ID-902', title: 'SYSTEM', num: '012', grid: '6x3', size: '51.8MB', ox: 230, oy: 35, rot: 2.5, img: PORTRAIT_PHOTOS[21] },
        { type: 'word', text: 'VOID' },
      ];

      const STEP_Z = 340;
      const SPAN = ITEMS.length * STEP_Z;
      const Z_FRONT_CUTOFF = 640;

      const nodes = ITEMS.map((it, idx) => {
        const el = document.createElement('div');
        if (it.type === 'word') {
          el.style.cssText =
            'position:absolute;left:50%;top:50%;font:900 clamp(74px,11.5vw,165px)/0.92 Impact,"Arial Black",Inter,sans-serif;letter-spacing:0.04em;color:#e81c1c;white-space:nowrap;pointer-events:none;will-change:transform,opacity;backface-visibility:hidden;transform-origin:center center;text-shadow:-3px 0 rgba(0,245,255,0.72),2px 0 rgba(255,20,60,0.52);';
          el.textContent = it.text;
        } else {
          el.style.cssText =
            `position:absolute;left:50%;top:50%;width:270px;height:350px;padding:18px 20px;box-sizing:border-box;border:1px solid rgba(255,255,255,0.14);background:linear-gradient(to bottom,rgba(10,10,14,0.68) 0%,rgba(10,10,14,0.22) 48%,rgba(10,10,14,0.78) 100%),url("${it.img}") center/cover no-repeat;display:flex;flex-direction:column;justify-content:space-between;pointer-events:none;will-change:transform,opacity;backface-visibility:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.65);`;
          el.innerHTML = `
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
                <span style="font:600 10px/1 ui-monospace,monospace;letter-spacing:0.14em;color:#e81c1c">${it.id}</span>
                <span style="width:6px;height:6px;background:#e81c1c;display:inline-block"></span>
              </div>
              <div style="font:900 28px/1 Inter,system-ui,sans-serif;letter-spacing:0.04em;color:#f8fafc">${it.title}</div>
            </div>
            <div>
              <div style="font:900 58px/0.9 Inter,system-ui,sans-serif;letter-spacing:-0.04em;color:rgba(255,255,255,0.09);text-align:right;margin-bottom:10px">${it.num}</div>
              <div style="display:flex;justify-content:space-between;font:500 9.5px/1 ui-monospace,monospace;letter-spacing:0.1em;color:rgba(255,255,255,0.34);border-top:1px solid rgba(255,255,255,0.08);padding-top:8px">
                <span>GRID: ${it.grid}</span>
                <span>DATA_SIZE: ${it.size}</span>
              </div>
            </div>`;
        }
        rig.appendChild(el);
        return { el, it, baseZ: -idx * STEP_Z };
      });

      let autoCruise = true;
      const cruiseBtn = document.createElement('button');
      cruiseBtn.classList.add('active');
      cruiseBtn.textContent = '⏸ Pausar Crucero';
      cruiseBtn.onclick = () => {
        autoCruise = !autoCruise;
        cruiseBtn.classList.toggle('active', autoCruise);
        cruiseBtn.textContent = autoCruise ? '⏸ Pausar Crucero' : '▶ Auto-Crucero';
      };
      extraControls.appendChild(cruiseBtn);

      // Dust particles
      const dctx = dustCanvas.getContext('2d');
      let dw = 0, dh = 0;
      const dots = Array.from({ length: 140 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.1,
        a: 0.15 + Math.random() * 0.45,
      }));
      const resize = () => {
        dw = dustCanvas.width = innerWidth;
        dh = dustCanvas.height = innerHeight;
        dctx.clearRect(0, 0, dw, dh);
        for (const d of dots) {
          dctx.fillStyle = `rgba(255,255,255,${d.a})`;
          dctx.fillRect(d.x * dw, d.y * dh, d.r, d.r);
        }
      };
      resize();
      addEventListener('resize', resize);

      let zPos = 180, targetZ = 180;
      let mx = 0.5, my = 0.5, cmx = 0.5, cmy = 0.5;
      let lastTouchY = null;

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        // Normalize line-mode mouse wheels & clamp spikes for butter-smooth Lenis-like inertia
        const unit = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? innerHeight * 0.5 : 1;
        const delta = Math.max(-180, Math.min(180, e.deltaY * unit));
        targetZ += delta * 1.15;
      };
      const onTouchStart = (e) => {
        if (e.touches.length) lastTouchY = e.touches[0].clientY;
      };
      const onTouchMove = (e) => {
        if (!e.touches.length || lastTouchY === null) return;
        const y = e.touches[0].clientY;
        const dy = lastTouchY - y;
        lastTouchY = y;
        targetZ += dy * 2.2;
      };
      const onTouchEnd = () => { lastTouchY = null; };
      const onMove = (e) => {
        mx = e.clientX / Math.max(1, innerWidth);
        my = e.clientY / Math.max(1, innerHeight);
      };
      const onLeave = () => { mx = 0.5; my = 0.5; };

      stage.addEventListener('wheel', onWheel, { passive: false });
      stage.addEventListener('touchstart', onTouchStart, { passive: true });
      stage.addEventListener('touchmove', onTouchMove, { passive: true });
      stage.addEventListener('touchend', onTouchEnd, { passive: true });
      addEventListener('mousemove', onMove);
      addEventListener('mouseleave', onLeave);

      let raf = 0;
      let prev = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - prev) * 0.001));
        prev = now;

        if (autoCruise) targetZ += 165 * dt;

        // Smooth exponential damping — zero stutter on notched wheels
        zPos += (targetZ - zPos) * (1 - Math.exp(-5.8 * dt));

        // Smooth 3D camera tilt reactive to cursor
        const k = 1 - Math.exp(-6.0 * dt);
        cmx += (mx - cmx) * k;
        cmy += (my - cmy) * k;
        const rotY = (cmx - 0.5) * 16;
        const rotX = (0.5 - cmy) * 12;
        const shiftX = (0.5 - cmx) * 44;
        const shiftY = (0.5 - cmy) * 28;

        rig.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        cross.style.transform = `translate3d(calc(-50% + ${((cmx - 0.5) * 120).toFixed(1)}px), calc(-50% + ${((cmy - 0.5) * 80).toFixed(1)}px), 0)`;

        // Pure GPU-composited loop (transform + opacity only — zero filter/perspective reflows)
        for (let i = 0; i < nodes.length; i++) {
          const { el, it, baseZ } = nodes[i];
          const z = (((baseZ + zPos) % SPAN) + SPAN) % SPAN - SPAN + Z_FRONT_CUTOFF;

          let op = 1;
          if (z < -1100) {
            const t = Math.max(0, (z + 2500) / 1400);
            op = t * t;
          } else if (z > 140) {
            const t = Math.max(0, 1 - (z - 140) / 480);
            op = t * t * (3 - 2 * t);
          }

          if (op < 0.008) {
            el.style.visibility = 'hidden';
            continue;
          }

          if (it.type === 'word') {
            el.style.transform = `translate3d(-50%, -50%, ${z.toFixed(1)}px)`;
          } else {
            el.style.transform = `translate3d(calc(-50% + ${it.ox}px), calc(-50% + ${it.oy}px), ${z.toFixed(1)}px) rotateZ(${it.rot}deg)`;
          }

          el.style.opacity = op.toFixed(3);
          el.style.visibility = 'visible';
        }

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        stage.removeEventListener('wheel', onWheel);
        stage.removeEventListener('touchstart', onTouchStart);
        stage.removeEventListener('touchmove', onTouchMove);
        stage.removeEventListener('touchend', onTouchEnd);
        removeEventListener('mousemove', onMove);
        removeEventListener('mouseleave', onLeave);
        wrap.remove();
      };
    },
  },

  // 3. Void Velocity & Warp Starfield (2 modos en un efecto: Void Velocity primero + Warp Starfield)
  {
    id: 'stars-scroll-velocity',
    name: 'Void Velocity & Warp Starfield',
    category: 'scroll',
    catLabel: 'Scroll · Estrellas 2 Modos',
    author: 'Aleksa Rakocevic',
    desc: 'Dos variantes de campo estelar en túnel Z: (1) Void Velocity (estira rayos arriba/abajo según tu velocidad de scroll); (2) Warp Starfield (hiperespacio continuo con turbo al scroll o clic).',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="center-demo no-pointer"><h1 class="demo-h1" id="starModeTitle">VOID VELOCITY</h1><p class="demo-sub" id="starModeSub">Haz scroll arriba o abajo: la longitud y dirección de los rayos reaccionan a tu velocidad</p></div>`
      );

      let mode = 'void';
      const modes = [
        {
          n: 'Void Velocity (Scroll)',
          m: 'void',
          title: 'VOID VELOCITY',
          sub: 'Haz scroll arriba o abajo: la longitud y dirección de los rayos reaccionan a tu velocidad',
        },
        {
          n: 'Warp Starfield (Hiperespacio)',
          m: 'warp',
          title: 'WARP STARFIELD',
          sub: 'Haz scroll o mantén pulsado el clic para acelerar al hiperespacio esmeralda',
        },
      ];
      modes.forEach((item, idx) => {
        const b = document.createElement('button');
        b.textContent = item.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          mode = item.m;
          const tEl = document.getElementById('starModeTitle');
          const sEl = document.getElementById('starModeSub');
          if (tEl) tEl.textContent = item.title;
          if (sEl) sEl.textContent = item.sub;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      let w = 0, h = 0, vel = 0, boost = 0, holding = false;
      const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
      resize();
      addEventListener('resize', resize);

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        vel = Math.max(-70, Math.min(70, vel + e.deltaY * 0.14));
        boost = Math.min(1, boost + 0.45);
      };
      const onDown = (e) => { if (!e.target.closest('aside, .topbar, .extra-controls')) holding = true; };
      const onUp = () => { holding = false; };
      addEventListener('wheel', onWheel, { passive: true });
      addEventListener('mousedown', onDown);
      addEventListener('mouseup', onUp);

      const stars = Array.from({ length: 420 }, () => ({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 1400,
        z: Math.random() * 1200 + 50,
      }));

      let raf = 0;
      const loop = () => {
        const cx = w * 0.56, cy = h * 0.5;
        if (mode === 'void') {
          vel *= 0.92;
          ctx.fillStyle = 'rgba(4, 7, 12, 0.38)';
          ctx.fillRect(0, 0, w, h);
          const spd = vel;
          for (const s of stars) {
            const pz = s.z;
            s.z -= spd + 1.2;
            if (s.z < 15) s.z = 1100;
            if (s.z > 1150) s.z = 20;
            const sx = cx + (s.x / s.z) * 300, sy = cy + (s.y / s.z) * 300;
            const px = cx + (s.x / pz) * 300, py = cy + (s.y / pz) * 300;
            ctx.strokeStyle = `rgba(165, 243, 252, ${Math.min(1, (1150 - s.z) / 750)})`;
            ctx.lineWidth = Math.max(1, (1 - s.z / 1150) * 2.5);
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          }
        } else {
          boost = holding ? Math.min(1, boost + 0.06) : boost * 0.94;
          const spd = 10 + boost * 58;
          ctx.fillStyle = `rgba(3, 6, 12, ${0.36 - boost * 0.2})`;
          ctx.fillRect(0, 0, w, h);
          for (const s of stars) {
            const pz = s.z;
            s.z -= spd;
            if (s.z <= 10) {
              s.x = (Math.random() - 0.5) * 2000;
              s.y = (Math.random() - 0.5) * 1400;
              s.z = 1200;
              continue;
            }
            const sx = cx + (s.x / s.z) * 320, sy = cy + (s.y / s.z) * 320;
            const px = cx + (s.x / pz) * 320, py = cy + (s.y / pz) * 320;
            const a = Math.min(1, (1200 - s.z) / 800);
            ctx.strokeStyle = boost > 0.35 ? `rgba(52, 211, 153, ${a})` : `rgba(210, 240, 255, ${a})`;
            ctx.lineWidth = (1 - s.z / 1200) * (1.8 + boost * 2.2);
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(sx, sy);
            ctx.stroke();
          }
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('wheel', onWheel);
        removeEventListener('mousedown', onDown);
        removeEventListener('mouseup', onUp);
      };
    },
  },

  // 4. Focus-Blur :has() Gallery (con fotos reales, zoom 2x centrado incluso en pantallas verticales)
  {
    id: 'focus-blur-gallery',
    name: 'Focus-Blur :has() Gallery',
    category: 'scroll',
    catLabel: 'Galería · CSS :has()',
    desc: 'Al pasar el ratón (o tocar en móvil) sobre una tarjeta, CSS :has() la lleva al centro al doble de tamaño (2×) sin cortarse en pantallas verticales mientras desenfoca todas las vecinas.',
    mount({ stage }) {
      const cards = [
        { t: 'Spirit', img: PORTRAIT_PHOTOS[2] },
        { t: 'Halcyon', img: PORTRAIT_PHOTOS[8] },
        { t: 'Storm', img: PORTRAIT_PHOTOS[13] },
        { t: 'Neon', img: PORTRAIT_PHOTOS[19] },
        { t: 'Vortex', img: PORTRAIT_PHOTOS[24] },
      ];
      stage.innerHTML = `<div class="center-demo"><div class="blur-gallery">${cards.map((c) => `<div class="blur-slot"><div class="blur-card" style="background:linear-gradient(to top,rgba(0,0,0,0.72) 0%,transparent 52%),url('${c.img}') center/cover no-repeat">${c.t}</div></div>`).join('')}</div><p class="demo-sub">Selector CSS :has() · Centrado automático al frente (2×)</p></div>`;

      const gal = stage.querySelector('.blur-gallery');
      const slots = [...gal.querySelectorAll('.blur-slot')];

      // Calcula el desplazamiento exacto de cada slot fijo hacia el centro de la galería (desktop y móvil vertical)
      const computeCenters = () => {
        const gr = gal.getBoundingClientRect();
        const gcx = gr.left + gr.width * 0.5;
        const gcy = gr.top + gr.height * 0.5;
        slots.forEach((slot) => {
          const sr = slot.getBoundingClientRect();
          const tx = gcx - (sr.left + sr.width * 0.5);
          const ty = gcy - (sr.top + sr.height * 0.5);
          slot.style.setProperty('--tx', `${tx.toFixed(1)}px`);
          slot.style.setProperty('--ty', `${ty.toFixed(1)}px`);
        });
      };
      requestAnimationFrame(computeCenters);
      addEventListener('resize', computeCenters);

      // Soporte táctil/clic para fijar y soltar en pantallas verticales
      slots.forEach((slot) => {
        slot.onclick = (e) => {
          e.stopPropagation();
          const was = slot.classList.contains('is-focus');
          slots.forEach((s) => s.classList.remove('is-focus'));
          if (!was) slot.classList.add('is-focus');
        };
      });
      const onStageClick = () => slots.forEach((s) => s.classList.remove('is-focus'));
      stage.addEventListener('click', onStageClick);

      return () => {
        removeEventListener('resize', computeCenters);
        stage.removeEventListener('click', onStageClick);
      };
    },
  },

  // 6. REAL 1:1 3D Spherical Tagcloud (NiklasKnaack / RwOvxKa — texto flotante siempre de frente)
  {
    id: 'tagcloud-3d-sphere',
    name: '3D Spherical Tagcloud (CSS)',
    category: 'typography',
    catLabel: 'Tipografía · CSS 3D 1:1',
    author: 'Niklas Knaack',
    desc: 'Port EXACTO 1:1 de NiklasKnaack/RwOvxKa: esfera Fibonacci en CSS puro con texto al aire libre siempre orientado de frente al lector. Personalizable con tus propias palabras y enlaces opcionales.',
    mount({ stage }) {
      // Editable por proyecto: el usuario define sus palabras y enlaces opcionales (href)
      const tags = [
        { label: 'Three.js', href: 'https://threejs.org/' },
        { label: 'React', href: 'https://react.dev/' },
        { label: 'WebGL', href: 'https://get.webgl.org/' },
        { label: 'GLSL', href: 'https://thebookofshaders.com/' },
        { label: 'TypeScript', href: 'https://www.typescriptlang.org/' },
        { label: 'GSAP', href: 'https://gsap.com/' },
        { label: 'Vite', href: 'https://vite.dev/' },
        { label: 'Tailwind', href: 'https://tailwindcss.com/' },
        { label: 'Vue.js', href: 'https://vuejs.org/' },
        { label: 'Nuxt.js', href: 'https://nuxt.com/' },
        { label: 'Svelte', href: 'https://svelte.dev/' },
        { label: 'Next.js', href: 'https://nextjs.org/' },
        { label: 'Node.js', href: 'https://nodejs.org/' },
        { label: 'PixiJS', href: 'https://pixijs.com/' },
        { label: 'Babylon.js', href: 'https://www.babylonjs.com/' },
        { label: 'Blender', href: 'https://www.blender.org/' },
        { label: 'Shaders', href: '#' },
        { label: 'Lenis', href: '#' },
        { label: 'Canvas', href: '#' },
        { label: 'WebGPU', href: '#' },
        { label: 'FBO', href: '#' },
        { label: 'Audio API', href: '#' },
        { label: 'Meshopt', href: '#' },
        { label: 'Cesium', href: 'https://github.com/CesiumGS/cesium' },
        { label: 'Zdog', href: 'https://zzz.dog/' },
        { label: 'Vanta.js', href: 'https://www.vantajs.com/' },
        { label: 'Tilt.js', href: 'https://github.com/micku7zu/vanilla-tilt.js' },
        { label: 'Angular', href: 'https://angular.dev/' },
        { label: 'D3.js', href: 'https://d3js.org/' },
        { label: 'Anime.js', href: 'https://animejs.com/' },
        { label: 'Chart.js', href: 'https://www.chartjs.org/' },
        { label: 'Leaflet', href: 'https://leafletjs.com/' },
        { label: 'p5.js', href: 'https://p5js.org/' },
        { label: 'A-Frame', href: 'https://aframe.io/' },
        { label: 'Konva', href: 'https://konvajs.org/' },
        { label: 'Socket.IO', href: 'https://socket.io/' },
        { label: 'Alpine.js', href: 'https://alpinejs.dev/' },
        { label: 'Express.js', href: 'https://expressjs.com/' },
        { label: 'Astro', href: 'https://astro.build/' },
        { label: 'Motion', href: 'https://motion.dev/' },
        { label: 'PlayCanvas', href: 'https://playcanvas.com/' },
        { label: 'Granim.js', href: 'https://sarcadass.github.io/granim.js/' },
        { label: 'Masonry', href: 'https://masonry.desandro.com/' },
        { label: 'Popper.js', href: 'https://popper.js.org/' },
        { label: 'VanillaJS', href: '#' },
        { label: 'WebP', href: '#' },
        { label: 'CSS 3D', href: '#' },
        { label: 'Git', href: 'https://git-scm.com/' },
      ];

      const controlsHtml = Array.from(
        { length: 20 },
        (_, i) => `<div class="tagcloud-control-button" style="--index:${i + 1}"><input type="radio" name="tagcloud-control-input"></div>`
      ).join('');

      const tagsHtml = tags
        .map((t, i) => {
          const isExternal = t.href && t.href !== '#';
          const attrs = isExternal
            ? `href="${t.href}" target="_blank" rel="noopener"`
            : `href="javascript:void(0)"`;
          return `<li class="tagcloud-tag" style="--index:${i + 1}"><div><a ${attrs}>${t.label}</a></div></li>`;
        })
        .join('');

      stage.innerHTML = `
        <div class="tagcloud-stage">
          <div class="tagcloud-wrapper">
            <div class="tagcloud-controls" style="--num-elements: 20">
              ${controlsHtml}
              <div class="tagcloud-rotation">
                <ul class="tagcloud-tags" style="--num-elements: ${tags.length}">
                  ${tagsHtml}
                </ul>
              </div>
            </div>
          </div>
          <p class="demo-sub" style="position:relative;z-index:10;margin-top:16px">100% CSS · Texto flotante siempre de frente · Pasa el ratón para enfocar o haz clic fuera para cambiar el ángulo de giro</p>
        </div>`;
      return () => {};
    },
  },

  // 7. REAL 1:1 Hand-Drawing SVG Signature (ksenia-k / roOVmm — Authentic Dry-Brush Calligraphy "Franxu")
  {
    id: 'svg-hand-draw',
    name: 'Hand-Drawing SVG Signature',
    category: 'typography',
    catLabel: 'Tipografía · SVG Brush 1:1',
    author: 'Ksenia Kondrashova',
    desc: 'Firma caligráfica "Franxu" escrita trazo a trazo en tiempo real con efecto de pincel seco (cerdas orgánicas estilo Northwell + stroke-dashoffset fluido sin saltos).',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'background:#090d14;transition:background 0.3s;';

      // Authentic hand-crafted Northwell-style calligraphic paths for "Franxu"
      // Drawn in true human pen order: F (stem -> top bar -> mid bar) -> r -> a -> n -> x (stroke 1) -> u -> x (cross stroke last, like Mariane's i-dot!)
      const STROKES = [
        // F: tall slanted calligraphic stem (downwards with subtle flare at base)
        { d: 'M 176 74 C 154 148, 128 240, 114 316', w: 22, dur: 520, delay: 0 },
        // F: expressive top dry-brush flourish
        { d: 'M 122 86 C 172 64, 242 54, 306 58', w: 19, dur: 340, delay: 110 },
        // F: middle crossbar
        { d: 'M 104 184 C 148 176, 200 168, 250 170', w: 16, dur: 260, delay: 90 },
        // r: quick downstroke + fluid arch flick
        { d: 'M 278 192 C 270 226, 260 264, 252 292 C 266 244, 294 188, 336 184 C 350 183, 358 192, 354 204', w: 17, dur: 380, delay: 75 },
        // a: organic handwritten loop + stem + connecting exit tail
        { d: 'M 472 206 C 452 178, 404 186, 376 226 C 352 260, 358 294, 386 292 C 420 290, 456 244, 474 204 C 464 242, 456 276, 468 290 C 482 302, 510 278, 534 252', w: 17, dur: 520, delay: 25 },
        // n: downstroke + retrace up into arch + down + exit tail
        { d: 'M 556 196 C 546 232, 534 268, 526 294 C 548 248, 588 186, 624 190 C 646 192, 636 248, 632 282 C 630 296, 650 296, 678 268', w: 17, dur: 480, delay: 20 },
        // x (first stroke: top-left to bottom-right)
        { d: 'M 712 194 C 738 228, 766 264, 796 292', w: 17, dur: 270, delay: 45 },
        // x (second stroke: top-right to bottom-left)
        { d: 'M 806 192 C 774 228, 738 262, 698 296', w: 16, dur: 270, delay: 85 },
        // u: down curve + round bowl + up + down stem + graceful finishing flick
        { d: 'M 852 194 C 840 236, 830 282, 854 292 C 882 302, 922 248, 944 194 C 934 236, 924 276, 938 290 C 954 304, 994 276, 1034 242', w: 17, dur: 540, delay: 40 },
      ];

      wrap.innerHTML = `
        <svg id="franxuSigSvg" viewBox="0 0 1120 380" style="width:min(760px, 74vw);height:auto;overflow:visible">
          <defs>
            <!-- Dry-brush charcoal bristle displacement filter -->
            <filter id="northwellBrush" x="-8%" y="-12%" width="116%" height="124%">
              <feTurbulence type="fractalNoise" baseFrequency="0.045 0.19" numOctaves="3" seed="11" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="5.2" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feTurbulence type="turbulence" baseFrequency="0.18 0.55" numOctaves="2" seed="3" result="bristles" />
              <feDisplacementMap in="rough" in2="bristles" scale="2.2" xChannelSelector="R" yChannelSelector="B" />
            </filter>
          </defs>
          <g id="franxuBrushMain" fill="none" stroke="#f8fafc" stroke-linecap="round" stroke-linejoin="round" filter="url(#northwellBrush)"></g>
          <g id="franxuBrushBristle" fill="none" stroke="#f8fafc" stroke-linecap="round" stroke-linejoin="round" opacity="0.48" filter="url(#northwellBrush)"></g>
        </svg>
        <p class="demo-sub" id="sigSub" style="color:rgba(226,232,240,0.68)">Caligrafía de pincel seco trazo a trazo · Texto: "Franxu"</p>
      `;
      stage.appendChild(wrap);

      const mainG = wrap.querySelector('#franxuBrushMain');
      const bristleG = wrap.querySelector('#franxuBrushBristle');
      const ns = 'http://www.w3.org/2000/svg';

      const items = STROKES.map((s) => {
        const pMain = document.createElementNS(ns, 'path');
        pMain.setAttribute('d', s.d);
        pMain.setAttribute('stroke-width', String(s.w));
        pMain.setAttribute('opacity', '0');
        mainG.appendChild(pMain);

        // Secondary slightly-offset dry-brush bristle streak synced 1:1
        const pBristle = document.createElementNS(ns, 'path');
        pBristle.setAttribute('d', s.d);
        pBristle.setAttribute('stroke-width', String(Math.max(4, s.w * 0.34)));
        pBristle.setAttribute('transform', 'translate(3.2, -2.6)');
        pBristle.setAttribute('opacity', '0');
        bristleG.appendChild(pBristle);

        return { pMain, pBristle, len: pMain.getTotalLength(), dur: s.dur, delay: s.delay };
      });

      let disposed = false;
      let timers = [];
      const clearTimers = () => { timers.forEach((id) => clearTimeout(id)); timers = []; };

      const playCycle = () => {
        if (disposed) return;
        clearTimers();

        items.forEach(({ pMain, pBristle, len }) => {
          [pMain, pBristle].forEach((p) => {
            p.style.transition = 'none';
            p.setAttribute('stroke-dasharray', String(len));
            p.setAttribute('stroke-dashoffset', String(len));
            p.setAttribute('opacity', '0');
          });
        });
        mainG.getBoundingClientRect();

        let cursorMs = 380;
        items.forEach(({ pMain, pBristle, dur, delay }) => {
          cursorMs += delay;
          const startAt = cursorMs;
          timers.push(setTimeout(() => {
            if (disposed) return;
            [pMain, pBristle].forEach((p) => {
              p.setAttribute('opacity', '1');
              p.style.transition = `stroke-dashoffset ${dur}ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
              p.setAttribute('stroke-dashoffset', '0');
            });
          }, startAt));
          cursorMs += dur;
        });

        // Hold completed signature, fade out smoothly, then write again
        timers.push(setTimeout(() => {
          if (disposed) return;
          items.forEach(({ pMain, pBristle }) => {
            [pMain, pBristle].forEach((p) => {
              p.style.transition = 'opacity 360ms ease';
              p.setAttribute('opacity', '0');
            });
          });
        }, cursorMs + 1200));

        timers.push(setTimeout(() => {
          if (!disposed) playCycle();
        }, cursorMs + 1850));
      };

      playCycle();

      const replayBtn = document.createElement('button');
      replayBtn.textContent = '↻ Volver a escribir';
      replayBtn.onclick = playCycle;
      extraControls.appendChild(replayBtn);

      [
        { n: 'Modo Oscuro', bg: '#090d14', ink: '#f8fafc', sub: 'rgba(226,232,240,0.68)' },
        { n: 'Papel Blanco (Original)', bg: '#ffffff', ink: '#2B2A29', sub: 'rgba(15,23,42,0.62)' },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = () => {
          wrap.style.background = m.bg;
          mainG.setAttribute('stroke', m.ink);
          bristleG.setAttribute('stroke', m.ink);
          const sub = wrap.querySelector('#sigSub');
          if (sub) sub.style.color = m.sub;
          extraControls.querySelectorAll('button').forEach((x) => { if (x !== replayBtn) x.classList.remove('active'); });
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      return () => {
        disposed = true;
        clearTimers();
        wrap.remove();
      };
    },
  },

  // 8. REAL 1:1 Verlet Elastic Text Curtain (shubniggurath / ZYpjorm)
  {
    id: 'elastic-strings',
    name: 'Elastic Strings Interactive',
    category: 'typography',
    catLabel: 'Tipografía · Tela Verlet 1:1',
    author: 'Liam Egan',
    desc: 'Port EXACTO 1:1 de shubniggurath/ZYpjorm: cortina de física Verlet formada por caracteres colgantes. Empuja con el ratón o haz clic y arrastra cualquier letra. Escribe tu propia frase abajo.',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div');
      wrap.style.cssText =
        'position:absolute;inset:0;background:#070a10;display:flex;align-items:center;justify-content:center;overflow:hidden;touch-action:none;transition:background 0.25s;';
      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;';
      wrap.appendChild(canvas);
      const isMob = window.innerWidth <= 860;
      const hint = document.createElement('div');
      hint.textContent = 'Pasa el cursor para ondear · Haz clic y arrastra cualquier letra de la cortina';
      hint.style.cssText =
        `position:absolute;bottom:22px;left:50%;transform:translateX(-50%);padding-left:${isMob ? 0 : 260}px;font:500 12px/1.4 Inter,system-ui,sans-serif;color:rgba(226,232,240,0.62);pointer-events:none;white-space:nowrap;display:${isMob ? 'none' : 'block'};`;
      wrap.appendChild(hint);
      stage.appendChild(wrap);

      const dpr = Math.min(window.devicePixelRatio || 1, isMob ? 1.5 : 2);
      const ctx = canvas.getContext('2d');

      const getPointID = (j, i, gridH) => i * gridH + j;
      const smoothstep = (e0, e1, x) => {
        const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
        return t * t * (3 - 2 * t);
      };

      const w0 = isMob ? Math.min(340, Math.max(240, window.innerWidth - 36)) : Math.min(440, Math.max(260, window.innerWidth - 360));
      const h0 = isMob ? Math.min(320, Math.max(220, window.innerHeight - 310)) : Math.min(420, Math.max(260, window.innerHeight - 160));
      const CONFIG = {
        awidth: w0,
        aheight: h0,
        gridW: Math.min(36, Math.floor(w0 / 11)),
        gridH: Math.min(36, Math.floor(h0 / 12)),
        gravity: 0.2,
        damping: 0.99,
        iterationsPerFrame: 5,
        compressFactor: 0.02,
        stretchFactor: 1.1,
        mouseSize: 5000,
        mouseStrength: 4,
      };
      CONFIG.cellWidth = CONFIG.awidth / (CONFIG.gridW - 1);
      CONFIG.cellHeight = CONFIG.aheight / (CONFIG.gridH - 1);

      let phraseText = 'FRANXU · MAKE IT EASY · WEB 3D CREATIVE STUDIO · ';
      let textColor = '#e2e8f0';
      let charCanvases = {};
      let particles = [];
      let constraints = [];

      const buildGlyphAtlas = () => {
        charCanvases = {};
        const fontSize = Math.max(12, CONFIG.cellHeight * 1.15);
        const box = Math.ceil(fontSize * 1.45);
        const src = phraseText && phraseText.trim().length ? phraseText : 'FRANXU · ';
        for (const ch of new Set(src)) {
          if (ch === ' ') continue;
          const off = document.createElement('canvas');
          off.width = off.height = Math.round(box * dpr);
          const octx = off.getContext('2d');
          octx.scale(dpr, dpr);
          octx.font = `bold ${fontSize}px monospace`;
          octx.textAlign = 'center';
          octx.textBaseline = 'middle';
          octx.fillStyle = textColor;
          octx.fillText(ch, box / 2, box / 2);
          off.logicalSize = box;
          charCanvases[ch] = off;
        }
      };

      const buildCurtain = () => {
        const src = phraseText && phraseText.trim().length ? phraseText : 'FRANXU · ';
        buildGlyphAtlas();
        particles = [];
        constraints = [];
        const { gridW, gridH, cellWidth, cellHeight, compressFactor, stretchFactor } = CONFIG;

        for (let i = 0; i < gridW; i++) {
          for (let j = 0; j < gridH; j++) {
            const x = i * cellWidth;
            const y = j * cellHeight;
            const id = getPointID(j, i, gridH);
            const pinned = j === 0;
            const charIndex = (i + j * gridW) % src.length;
            particles.push({
              x, y, ox: x, oy: y, ax: 0, ay: 0,
              pinned, id, char: src[charIndex] || ' ', downConstraint: null,
            });
          }
        }

        for (let i = 0; i < gridW; i++) {
          for (let j = 0; j < gridH; j++) {
            const id = getPointID(j, i, gridH);
            const p = particles[id];
            if (j < gridH - 1) {
              const bottomP = particles[getPointID(j + 1, i, gridH)];
              const vc = {
                p1: p, p2: bottomP, length: cellHeight,
                minLength: cellHeight * compressFactor,
                maxLength: cellHeight * stretchFactor,
              };
              constraints.push(vc);
              p.downConstraint = vc;
            }
            if (i < gridW - 1) {
              const rightP = particles[getPointID(j, i + 1, gridH)];
              constraints.push({
                p1: p, p2: rightP, length: cellWidth,
                minLength: cellWidth * 0.6,
                maxLength: cellWidth * 4,
              });
            }
          }
        }
      };

      const sizeCanvas = () => {
        canvas.style.width = innerWidth + 'px';
        canvas.style.height = innerHeight + 'px';
        canvas.width = Math.round(innerWidth * dpr);
        canvas.height = Math.round(innerHeight * dpr);
      };
      sizeCanvas();
      buildCurtain();

      // Custom phrase input + Dark/Light toggle in extraControls
      const phraseInput = document.createElement('input');
      phraseInput.type = 'text';
      phraseInput.value = phraseText.trim();
      phraseInput.placeholder = 'Escribe tu frase...';
      phraseInput.style.cssText =
        'width:100%;padding:6px 9px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.75);color:#f8fafc;font:500 11.5px Inter,sans-serif;outline:none;';
      phraseInput.oninput = () => {
        const val = phraseInput.value.trim();
        phraseText = val ? val + ' · ' : 'FRANXU · ';
        const src = phraseText;
        buildGlyphAtlas();
        for (let i = 0; i < CONFIG.gridW; i++) {
          for (let j = 0; j < CONFIG.gridH; j++) {
            const p = particles[getPointID(j, i, CONFIG.gridH)];
            if (p) p.char = src[(i + j * CONFIG.gridW) % src.length] || ' ';
          }
        }
      };
      extraControls.appendChild(phraseInput);

      [
        { n: 'Modo Oscuro', bg: '#070a10', ink: '#e2e8f0', hCol: 'rgba(226,232,240,0.62)' },
        { n: 'Claro (Original)', bg: '#eeeeee', ink: '#333333', hCol: 'rgba(15,23,42,0.58)' },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = () => {
          wrap.style.background = m.bg;
          textColor = m.ink;
          hint.style.color = m.hCol;
          buildGlyphAtlas();
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      const getOffsets = () => {
        const mob = window.innerWidth <= 860;
        const sidebarOff = mob ? 0 : 260;
        return {
          offsetX: (canvas.width / dpr + sidebarOff - CONFIG.awidth) / 2,
          offsetY: (canvas.height / dpr - CONFIG.aheight) / 2 - (mob ? 75 : 20),
        };
      };

      const mousePos = { x: 0, y: 0 };
      let grabbed = null;
      let grabbedPrevPinned = false;

      const setMouse = (e) => {
        const rect = canvas.getBoundingClientRect();
        const { offsetX, offsetY } = getOffsets();
        mousePos.x = (e.clientX - rect.left) - offsetX;
        mousePos.y = (e.clientY - rect.top) - offsetY;
      };

      const onDown = (e) => {
        if (e.target.closest('aside, .topbar, .extra-controls')) return;
        setMouse(e);
        for (const p of particles) {
          if (Math.hypot(mousePos.x - p.x, mousePos.y - p.y) < 22) {
            grabbed = p;
            grabbedPrevPinned = p.pinned;
            p.pinned = true;
            canvas.style.cursor = 'grabbing';
            break;
          }
        }
      };
      const onUp = () => {
        if (grabbed) {
          grabbed.pinned = grabbedPrevPinned;
          grabbed = null;
          canvas.style.cursor = 'grab';
        }
      };
      const onMove = (e) => {
        setMouse(e);
        if (grabbed) {
          grabbed.x = grabbed.ox = mousePos.x;
          grabbed.y = grabbed.oy = mousePos.y;
        }
        for (const p of particles) {
          const dx = mousePos.x - p.x;
          const dy = mousePos.y - p.y;
          const ls = dx * dx + dy * dy;
          if (ls < CONFIG.mouseSize) {
            const a = Math.atan2(dy, dx) - Math.PI;
            const str = (smoothstep(CONFIG.mouseSize, -2000, ls) * CONFIG.mouseStrength) / 300;
            p.ax += Math.cos(a) * str;
            p.ay += Math.sin(a) * str;
          }
        }
      };

      addEventListener('resize', sizeCanvas);
      document.addEventListener('pointerdown', onDown);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointermove', onMove);

      let raf = 0;
      let lastDelta = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dtMs = Math.min(24, Math.max(8, now - lastDelta));
        lastDelta = now;
        const dd = dtMs * dtMs;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.pinned) { p.ax = p.ay = 0; continue; }
          const vx = (p.x - p.ox) * CONFIG.damping;
          const vy = (p.y - p.oy) * CONFIG.damping;
          p.ox = p.x; p.oy = p.y;
          p.ay += CONFIG.gravity / dd;
          p.x += vx + p.ax * dd;
          p.y += vy + p.ay * dd;
          p.ax = p.ay = 0;
        }

        for (let iter = 0; iter < CONFIG.iterationsPerFrame; iter++) {
          for (let j = 0; j < constraints.length; j++) {
            const ct = constraints[j];
            const dx = ct.p2.x - ct.p1.x;
            const dy = ct.p2.y - ct.p1.y;
            const dist = Math.hypot(dx, dy);
            if (dist === 0) continue;
            let target = ct.length;
            if (dist < ct.minLength) target = ct.minLength;
            else if (dist > ct.maxLength) target = ct.maxLength;
            else continue;
            const pct = (target - dist) / dist / 2;
            const ox = dx * pct, oy = dy * pct;
            if (!ct.p1.pinned) { ct.p1.x -= ox; ct.p1.y -= oy; }
            if (!ct.p2.pinned) { ct.p2.x += ox; ct.p2.y += oy; }
          }
        }

        const { offsetX, offsetY } = getOffsets();
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!p.char || p.char === ' ') continue;
          const img = charCanvases[p.char];
          if (!img) continue;
          let cos = 1, sin = 0;
          if (p.downConstraint) {
            const angle = Math.atan2(p.downConstraint.p2.y - p.downConstraint.p1.y, p.downConstraint.p2.x - p.downConstraint.p1.x) - Math.PI / 2;
            cos = Math.cos(angle);
            sin = Math.sin(angle);
          }
          const tx = p.x + offsetX;
          const ty = p.y + offsetY;
          ctx.setTransform(dpr * cos, dpr * sin, -dpr * sin, dpr * cos, dpr * tx, dpr * ty);
          const half = img.logicalSize / 2;
          ctx.drawImage(img, -half, -half, img.logicalSize, img.logicalSize);
        }
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', sizeCanvas);
        document.removeEventListener('pointerdown', onDown);
        document.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointermove', onMove);
        wrap.remove();
      };
    },
  },

  // 9. Spotlight Text Reveal (Framer CursorReveal 1:1)
  {
    id: 'spotlight-text',
    name: 'Spotlight Text Reveal',
    category: 'typography',
    catLabel: 'Tipografía · CSS Mask 1:1',
    desc: 'Texto editorial apagado que se ilumina con foco radial suave y glow sin recorte (drop-shadow en el contenedor padre).',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div'); wrap.className = 'center-demo';
      wrap.innerHTML = `<span class="cursor-reveal" id="sr1" style="font-size:clamp(34px,5vw,72px);font-weight:800;letter-spacing:-1px"></span><span class="cursor-reveal" id="sr2" style="font-size:clamp(18px,2.2vw,28px);font-weight:500"></span><p class="demo-sub">Pasa el ratón por encima de los textos</p>`;
      stage.appendChild(wrap);
      let dim='#3d4c63', bright='#eef3fb';
      const setup=(el,txt)=>{
        el.innerHTML=`<span class="cursor-reveal__text sr-dim" style="color:${dim}">${txt}</span><span class="cursor-reveal__glow" aria-hidden="true" style="filter:drop-shadow(0 0 10px ${bright}) drop-shadow(0 0 24px ${bright})"><span class="cursor-reveal__text cursor-reveal__bright sr-bright" style="color:${bright}">${txt}</span></span>`;
        const c={x:0,y:0,init:false}, t={x:0,y:0};
        el.onpointerenter=(e)=>{const r=el.getBoundingClientRect();t.x=c.x=e.clientX-r.left;t.y=c.y=e.clientY-r.top;c.init=true;el.style.setProperty('--r','115px');};
        el.onpointermove=(e)=>{const r=el.getBoundingClientRect();t.x=e.clientX-r.left;t.y=e.clientY-r.top;};
        el.onpointerleave=()=>el.style.setProperty('--r','0px');
        return {el,c,t};
      };
      const list=[setup(document.getElementById('sr1'),'HOVER TO REVEAL'),setup(document.getElementById('sr2'),'WebGL · Shaders GLSL · Diseño Creativo')];
      [{n:'Ice',d:'#3d4c63',b:'#eef3fb'},{n:'Emerald',d:'#1f4236',b:'#34d399'},{n:'Gold',d:'#4f3e27',b:'#f5d487'}].forEach((p,i)=>{
        const btn=document.createElement('button'); btn.textContent=p.n; if(i===0) btn.classList.add('active');
        btn.onclick=()=>{ dim=p.d; bright=p.b; list.forEach(({el})=>{ el.querySelector('.sr-dim').style.color=dim; el.querySelector('.sr-bright').style.color=bright; el.querySelector('.cursor-reveal__glow').style.filter=`drop-shadow(0 0 10px ${bright}) drop-shadow(0 0 24px ${bright})`; }); extraControls.querySelectorAll('button').forEach((x)=>x.classList.remove('active')); btn.classList.add('active'); };
        extraControls.appendChild(btn);
      });
      let raf=0;
      const loop=()=>{ list.forEach(({el,c,t})=>{ if(!c.init)return; c.x+=(t.x-c.x)*0.2; c.y+=(t.y-c.y)*0.2; el.style.setProperty('--x',c.x+'px'); el.style.setProperty('--y',c.y+'px'); }); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      return ()=>cancelAnimationFrame(raf);
    },
  },

  // 10. Neon Letter Ignition (franxudiaz.es)
  {
    id: 'neon-ignition',
    name: 'Neon Letter Ignition (franxudiaz.es)',
    category: 'typography',
    catLabel: 'Tipografía · Neón',
    source: 'https://franxudiaz.es/',
    desc: 'Encendido progresivo letra a letra estilo tubo de neón con parpadeos orgánicos independientes.',
    mount({ stage, extraControls }) {
      const wrap=document.createElement('div'); wrap.className='center-demo';
      const txt='WEB3D STUDIO';
      wrap.innerHTML=`<div class="neon-line">${txt.split('').map((ch)=>`<span class="neon-char">${ch===' '?'&nbsp;':ch}</span>`).join('')}</div><p class="demo-sub">Encendido escalonado + parpadeos eléctricos aleatorios</p>`;
      stage.appendChild(wrap);
      const chars=Array.from(wrap.querySelectorAll('.neon-char')), timers=[];
      const ignite=()=>{ timers.forEach(clearTimeout); timers.length=0; chars.forEach((c)=>c.classList.remove('on','flicker')); chars.forEach((c,i)=>{ timers.push(setTimeout(()=>c.classList.add('on'),120+i*140)); }); };
      ignite();
      const iv=setInterval(()=>{ const c=chars[Math.floor(Math.random()*chars.length)]; if(!c||!c.classList.contains('on'))return; c.classList.add('flicker'); setTimeout(()=>c.classList.remove('flicker'),90+Math.random()*140); },900);
      const b=document.createElement('button'); b.textContent='↻ Repetir encendido'; b.onclick=ignite; extraControls.appendChild(b);
      return ()=>{ timers.forEach(clearTimeout); clearInterval(iv); };
    },
  },

  // 11. Tracking Eyes Widget (Framer eyes-ZYGv 1:1)
  {
    id: 'tracking-eyes',
    name: 'Tracking Eyes Widget',
    category: 'typography',
    catLabel: 'Widget · Interactivo 1:1',
    desc: 'Par de ojos interactivos con seguimiento individual atan2, destello especular y parpadeo natural.',
    mount({ stage }) {
      const wrap=document.createElement('div'); wrap.className='center-demo';
      wrap.innerHTML=`<div style="display:flex;align-items:center;gap:14px;font-size:clamp(30px,4.5vw,56px);font-weight:800"><span>L</span><div class="cursor-eyes" style="--eye-scale:1.25"><div class="cursor-eye"><div class="cursor-pupil"><div class="cursor-glint"></div></div></div><div class="cursor-eye"><div class="cursor-pupil"><div class="cursor-glint"></div></div></div></div><span>KING GOOD</span></div><div class="cursor-eyes" style="--eye-scale:2.6"><div class="cursor-eye"><div class="cursor-pupil"><div class="cursor-glint"></div></div></div><div class="cursor-eye"><div class="cursor-pupil"><div class="cursor-glint"></div></div></div></div>`;
      stage.appendChild(wrap);
      const pointer={x:innerWidth*0.55,y:innerHeight*0.5};
      const onMove=(e)=>{pointer.x=e.clientX;pointer.y=e.clientY;}; addEventListener('mousemove',onMove);
      const eyes=Array.from(wrap.querySelectorAll('.cursor-eye')).map((eyeEl)=>({eyeEl,pupilEl:eyeEl.querySelector('.cursor-pupil'),x:0,y:0}));
      let raf=0;
      const loop=()=>{
        for(const it of eyes){
          const r=it.eyeEl.getBoundingClientRect(), dx=pointer.x-(r.left+r.width/2), dy=pointer.y-(r.top+r.height/2);
          const ang=Math.atan2(dy,dx), f=Math.min(1,Math.hypot(dx,dy)/(r.width*1.4));
          it.x+=(Math.cos(ang)*r.width*0.17*f-it.x)*0.25; it.y+=(Math.sin(ang)*r.height*0.20*f-it.y)*0.25;
          it.pupilEl.style.transform=`translate3d(${it.x.toFixed(2)}px,${it.y.toFixed(2)}px,0)`;
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      const iv=setInterval(()=>{ eyes.forEach((e)=>e.eyeEl.classList.add('blinking')); setTimeout(()=>eyes.forEach((e)=>e.eyeEl.classList.remove('blinking')),120); },3800);
      return ()=>{ cancelAnimationFrame(raf); clearInterval(iv); removeEventListener('mousemove',onMove); };
    },
  },

  // 12. Cinematic 3D Intro Text Sequence (Nate Wiley 1:1)
  {
    id: 'cinematic-intro-text',
    name: 'Cinematic 3D Intro Text',
    category: 'typography',
    catLabel: 'Tipografía · CSS 3D 1:1',
    author: 'Nate Wiley',
    desc: 'Secuencia cinematográfica de títulos en 3D con desenfoque de humo, giro rotateY(-90°→0°) y acercamiento en eje Z (100% CSS, textos personalizables por proyecto).',
    mount({ stage, extraControls }) {
      if (!document.getElementById('font-special-elite')) {
        const link = document.createElement('link');
        link.id = 'font-special-elite';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Special+Elite&display=swap';
        document.head.appendChild(link);
      }

      const LINES = [
        'FRANXU DIAZ',
        'DISEÑO WEB 3D',
        'SHADERS Y MOTION',
        'A TU MEDIDA',
        'FRANXU',
        'MAKE IT EASY',
        'OTRO NIVEL WEB',
        'PULSA REPETIR...',
      ];

      const splitLine = (text) =>
        text
          .split(' ')
          .map(
            (word, wi) =>
              `<span class="word${wi + 1}">${word
                .split('')
                .map((ch) => `<span><span>${ch}</span></span>`)
                .join('')}</span>`
          )
          .join('');

      const wrap = document.createElement('div');
      wrap.className = 'intro-seq-stage';
      stage.appendChild(wrap);

      const render = () => {
        wrap.innerHTML = `<div class="intro-seq-wrap">${LINES.map((l) => `<h2>${splitLine(l)}</h2>`).join('')}</div>`;
      };
      render();

      const b = document.createElement('button');
      b.textContent = '↻ Repetir secuencia';
      b.onclick = render;
      extraControls.appendChild(b);

      return () => {
        wrap.remove();
      };
    },
  },

  // 13. Matrix Decrypting Text Reveal (1:1 Digits -> Symbols -> Final Char)
  {
    id: 'matrix-decrypt-text',
    name: 'Matrix Decrypting Text',
    category: 'typography',
    catLabel: 'Tipografía · Terminal 1:1',
    desc: 'Descifrado progresivo en 3 fases por carácter (espacio → dígitos 0-9 → símbolos !@#$% → letra final) en fuente monoespaciada con triple glow neón y texto editable en vivo.',
    mount({ stage, extraControls }) {
      if (!document.getElementById('font-fragment-mono')) {
        const link = document.createElement('link');
        link.id = 'font-fragment-mono';
        link.rel = 'stylesheet';
        link.href = 'https://fonts.googleapis.com/css2?family=Fragment+Mono&display=swap';
        document.head.appendChild(link);
      }

      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'background:#000000;padding-right:40px;';

      const out = document.createElement('div');
      out.style.cssText =
        'font-family:"Fragment Mono",ui-monospace,monospace;font-size:clamp(18px,2.4vw,30px);line-height:1.35;white-space:pre-wrap;text-align:left;width:min(740px,68vw);min-height:86px;letter-spacing:0.02em;';
      wrap.appendChild(out);

      const sub = document.createElement('p');
      sub.className = 'demo-sub';
      sub.textContent = '3 fases por carácter: dígitos → símbolos → texto final · Escribe abajo para probar tu frase';
      wrap.appendChild(sub);
      stage.appendChild(wrap);

      const NUMBERS = '0123456789';
      const SYMBOLS = "!@#$%^&*()_+-=[]{}|;':,./<>?";
      let text = 'CRAFTING DIGITAL EXPERIENCES\nTURNING IDEAS INTO REALITY';
      let color = '#04db00';
      const speed = 3; // crisp flow speed
      let raf = 0;

      const applyColor = () => {
        out.style.color = color;
        out.style.textShadow = `0 0 5px ${color}, 0 0 10px ${color}, 0 0 20px ${color}`;
      };
      applyColor();

      const run = () => {
        cancelAnimationFrame(raf);
        const chars = [];
        for (let i = 0; i < text.length; i++) {
          const start = i * speed;
          chars.push({ char: text[i], start, endNum: start + 10, endSym: start + 20 });
        }
        let frame = 0;
        let lastStr = '';
        const step = () => {
          let s = '';
          let done = 0;
          for (let i = 0; i < chars.length; i++) {
            const c = chars[i];
            if (c.char === ' ' || c.char === '\n' || c.char === '\r') {
              s += c.char;
              done++;
              continue;
            }
            if (frame >= c.endSym) {
              s += c.char;
              done++;
            } else if (frame >= c.endNum) {
              s += SYMBOLS[(Math.random() * SYMBOLS.length) | 0];
            } else if (frame >= c.start) {
              s += NUMBERS[(Math.random() * NUMBERS.length) | 0];
            } else {
              s += ' ';
            }
          }
          if (s !== lastStr) {
            lastStr = s;
            out.textContent = s;
          }
          if (done < chars.length) {
            frame++;
            raf = requestAnimationFrame(step);
          }
        };
        step();
      };
      run();

      const input = document.createElement('input');
      input.type = 'text';
      input.value = 'FRANXU STUDIO · MAKE IT EASY';
      input.placeholder = 'Escribe texto y pulsa Enter...';
      input.style.cssText =
        'width:100%;padding:6px 9px;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:rgba(15,23,42,0.75);color:#f8fafc;font:500 11.5px Inter,sans-serif;outline:none;';
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
          text = input.value.trim().toUpperCase();
          run();
        }
      };

      const replayBtn = document.createElement('button');
      replayBtn.textContent = '↻ Descifrar de nuevo';
      replayBtn.onclick = () => {
        if (input.value.trim() && input.value.trim() !== 'FRANXU STUDIO · MAKE IT EASY') {
          text = input.value.trim().toUpperCase();
        }
        run();
      };
      extraControls.append(input, replayBtn);

      [
        { n: 'Matrix Green', c: '#04db00' },
        { n: 'Cyber Cyan', c: '#00e5ff' },
        { n: 'Amber CRT', c: '#ffaa00' },
        { n: 'White', c: '#f8fafc' },
      ].forEach((p, idx) => {
        const b = document.createElement('button');
        b.textContent = p.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = () => {
          color = p.c;
          applyColor();
          extraControls.querySelectorAll('button').forEach((x) => { if (x !== replayBtn) x.classList.remove('active'); });
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      return () => {
        cancelAnimationFrame(raf);
        wrap.remove();
      };
    },
  },

  // 14. Titanium Glow Text (1:1 8-layer SVG feColorMatrix + feGaussianBlur)
  {
    id: 'titanium-glow-text',
    name: 'Titanium Glow Text (SVG Filter)',
    category: 'typography',
    catLabel: 'Tipografía · SVG Glow 1:1',
    desc: 'Efecto tipográfico 1:1 estilo Apple Titanium: filtro SVG de 8 capas (feGaussianBlur 4/9/19/30px + feColorMatrix + feOffset) combinado con una segunda línea en titanio metálico degradado. Haz clic en cada línea o edita las dos frases.',
    mount({ stage, extraControls }) {
      let line1 = 'FRANXU DIAZ';
      let line2 = 'MAKE IT EASY';
      let activeLine = 1; // 1 | 2 | 0 (ambas)

      const PRESETS = [
        {
          n: 'Titanium Amber',
          core: '#fffaf6',
          m0: '1 0 0 0 0  0 0.98 0 0 0  0 0 0.965 0 0  0 0 0 0.8 0',
          m1: '0.816 0 0 0 0  0 0.494 0 0 0  0 0 0.263 0 0  0 0 0 1 0',
          m2: '1 0 0 0 0  0 0.667 0 0 0  0 0 0.365 0 0  0 0 0 0.65 0',
          m3: '1 0 0 0 0  0 0.612 0 0 0  0 0 0.392 0 0  0 0 0 1 0',
          m4: '0.455 0 0 0 0  0 0.165 0 0 0  0 0 0 0 0  0 0 0 1 0',
          m5: '0.424 0 0 0 0  0 0.196 0 0 0  0 0 0.114 0 0  0 0 0 1 0',
          m6: '0.212 0 0 0 0  0 0.11 0 0 0  0 0 0.075 0 0  0 0 0 1 0',
        },
        {
          n: 'Emerald Franxu',
          core: '#f0fdf7',
          m0: '0.94 0 0 0 0  0 1 0 0 0  0 0 0.96 0 0  0 0 0 0.8 0',
          m1: '0.08 0 0 0 0  0 0.82 0 0 0  0 0 0.56 0 0  0 0 0 1 0',
          m2: '0.2 0 0 0 0  0 0.95 0 0 0  0 0 0.68 0 0  0 0 0 0.65 0',
          m3: '0.1 0 0 0 0  0 0.85 0 0 0  0 0 0.6 0 0  0 0 0 1 0',
          m4: '0.02 0 0 0 0  0 0.42 0 0 0  0 0 0.28 0 0  0 0 0 1 0',
          m5: '0.02 0 0 0 0  0 0.35 0 0 0  0 0 0.22 0 0  0 0 0 1 0',
          m6: '0.01 0 0 0 0  0 0.2 0 0 0  0 0 0.14 0 0  0 0 0 1 0',
        },
        {
          n: 'Cyber Cyan',
          core: '#f2fcff',
          m0: '0.94 0 0 0 0  0 0.99 0 0 0  0 0 1 0 0  0 0 0 0.8 0',
          m1: '0.1 0 0 0 0  0 0.72 0 0 0  0 0 0.98 0 0  0 0 0 1 0',
          m2: '0.24 0 0 0 0  0 0.86 0 0 0  0 0 1 0 0  0 0 0 0.65 0',
          m3: '0.12 0 0 0 0  0 0.68 0 0 0  0 0 1 0 0  0 0 0 1 0',
          m4: '0.02 0 0 0 0  0 0.28 0 0 0  0 0 0.55 0 0  0 0 0 1 0',
          m5: '0.02 0 0 0 0  0 0.24 0 0 0  0 0 0.45 0 0  0 0 0 1 0',
          m6: '0.01 0 0 0 0  0 0.14 0 0 0  0 0 0.28 0 0  0 0 0 1 0',
        },
        {
          n: 'Crimson Pulse',
          core: '#fff5f5',
          m0: '1 0 0 0 0  0 0.95 0 0 0  0 0 0.95 0 0  0 0 0 0.8 0',
          m1: '0.95 0 0 0 0  0 0.22 0 0 0  0 0 0.26 0 0  0 0 0 1 0',
          m2: '1 0 0 0 0  0 0.36 0 0 0  0 0 0.32 0 0  0 0 0 0.65 0',
          m3: '0.98 0 0 0 0  0 0.26 0 0 0  0 0 0.28 0 0  0 0 0 1 0',
          m4: '0.48 0 0 0 0  0 0.05 0 0 0  0 0 0.08 0 0  0 0 0 1 0',
          m5: '0.4 0 0 0 0  0 0.06 0 0 0  0 0 0.08 0 0  0 0 0 1 0',
          m6: '0.22 0 0 0 0  0 0.04 0 0 0  0 0 0.05 0 0  0 0 0 1 0',
        },
      ];
      let preset = PRESETS[0];

      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'position:absolute;inset:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:24px;overflow:hidden;';

      const filterId = 'titanium-glow-1';
      wrap.innerHTML = `
        <svg width="0" height="0" style="position:absolute;pointer-events:none;" aria-hidden="true">
          <defs>
            <filter id="${filterId}" color-interpolation-filters="sRGB" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="4, 4" result="blur4" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="19, 19" result="blur19" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="9, 9" result="blur9" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="30, 30" result="blur30" />
              <feColorMatrix id="tgM0" in="blur4" result="c0" type="matrix" values="${preset.m0}" />
              <feOffset in="c0" result="l0" dx="0" dy="0" />
              <feColorMatrix id="tgM1" in="blur19" result="c1" type="matrix" values="${preset.m1}" />
              <feOffset in="c1" result="l1" dx="0" dy="2" />
              <feColorMatrix id="tgM2" in="blur9" result="c2" type="matrix" values="${preset.m2}" />
              <feOffset in="c2" result="l2" dx="0" dy="2" />
              <feColorMatrix id="tgM3" in="blur30" result="c3" type="matrix" values="${preset.m3}" />
              <feOffset in="c3" result="l3" dx="0" dy="2" />
              <feColorMatrix id="tgM4" in="blur30" result="c4" type="matrix" values="${preset.m4}" />
              <feOffset in="c4" result="l4" dx="0" dy="16" />
              <feColorMatrix id="tgM5" in="blur30" result="c5" type="matrix" values="${preset.m5}" />
              <feOffset in="c5" result="l5" dx="0" dy="64" />
              <feColorMatrix id="tgM6" in="blur30" result="c6" type="matrix" values="${preset.m6}" />
              <feOffset in="c6" result="l6" dx="0" dy="64" />
              <feColorMatrix in="blur30" result="c7" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.68 0" />
              <feOffset in="c7" result="l7" dx="0" dy="64" />
              <feMerge>
                <feMergeNode in="l0" />
                <feMergeNode in="l1" />
                <feMergeNode in="l2" />
                <feMergeNode in="l3" />
                <feMergeNode in="l4" />
                <feMergeNode in="l5" />
                <feMergeNode in="l6" />
                <feMergeNode in="l7" />
                <feMergeNode in="l0" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        </svg>
        <div id="tgLine1" style="font-family:'Inter',system-ui,sans-serif;font-weight:700;font-size:clamp(36px,7.8vw,108px);letter-spacing:-0.03em;line-height:1.12;text-align:center;cursor:pointer;user-select:none;transition:opacity 0.35s ease;padding:24px 12px;margin:-24px 0;"></div>
        <div id="tgLine2" style="font-family:'Inter',system-ui,sans-serif;font-weight:700;font-size:clamp(34px,7.2vw,100px);letter-spacing:-0.03em;line-height:1.12;text-align:center;cursor:pointer;user-select:none;transition:opacity 0.35s ease;padding:24px 12px;margin:-24px 0;"></div>
        <p class="demo-sub" style="margin-top:34px;color:rgba(255,250,246,0.48);">Haz clic en cualquier línea para mover el foco luminoso · Edita las 2 frases abajo</p>
      `;
      stage.appendChild(wrap);

      const el1 = wrap.querySelector('#tgLine1');
      const el2 = wrap.querySelector('#tgLine2');

      function applyStyle() {
        el1.textContent = line1;
        el2.textContent = line2;

        const applyLine = (el, isGlow) => {
          if (isGlow) {
            el.style.filter = `url(#${filterId})`;
            el.style.color = preset.core;
            el.style.background = 'none';
            el.style.webkitBackgroundClip = 'border-box';
            el.style.webkitTextFillColor = preset.core;
            el.style.transform = 'translateZ(0)';
          } else {
            el.style.filter = 'none';
            el.style.color = 'transparent';
            el.style.background = 'linear-gradient(180deg, #6d6661 0%, #cfc6be 100%)';
            el.style.webkitBackgroundClip = 'text';
            el.style.webkitTextFillColor = 'transparent';
            el.style.transform = 'translateZ(0)';
          }
        };

        applyLine(el1, activeLine === 1 || activeLine === 0);
        applyLine(el2, activeLine === 2 || activeLine === 0);
      }

      function applyPreset(p) {
        preset = p;
        ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'm6'].forEach((k, i) => {
          const node = wrap.querySelector(`#tgM${i}`);
          if (node) node.setAttribute('values', p[k]);
        });
        applyStyle();
      }

      el1.onclick = () => { activeLine = activeLine === 1 ? 0 : 1; applyStyle(); };
      el2.onclick = () => { activeLine = activeLine === 2 ? 0 : 2; applyStyle(); };

      applyPreset(preset);

      if (extraControls) {
        const makeInput = (val, ph, onChange) => {
          const inp = document.createElement('input');
          inp.type = 'text';
          inp.value = val;
          inp.placeholder = ph;
          inp.maxLength = 34;
          inp.style.cssText = 'width:48%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
          inp.addEventListener('input', () => onChange(inp.value));
          return inp;
        };
        const inp1 = makeInput(line1, 'Frase 1...', (v) => { line1 = v || 'FRANXU DIAZ'; applyStyle(); });
        const inp2 = makeInput(line2, 'Frase 2...', (v) => { line2 = v || 'MAKE IT EASY'; applyStyle(); });
        extraControls.append(inp1, inp2);

        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = '⇄ Alternar Glow';
        toggleBtn.onclick = () => { activeLine = activeLine === 1 ? 2 : activeLine === 2 ? 0 : 1; applyStyle(); };
        extraControls.appendChild(toggleBtn);

        PRESETS.forEach((p, idx) => {
          const b = document.createElement('button');
          b.textContent = p.n;
          if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            applyPreset(p);
            extraControls.querySelectorAll('button').forEach((x) => { if (x !== toggleBtn) x.classList.remove('active'); });
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      return () => { wrap.remove(); };
    },
  },
];
