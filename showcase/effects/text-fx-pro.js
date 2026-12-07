// Pack modular: Text Motion, Particle Text, Gooey SVG, ASCII, Condensation WebGL, Patterns & DepthFX
import { LANDSCAPE_PHOTOS, PORTRAIT_PHOTOS } from './gallery-media.js';

function makeEditorialThumb(title, sub, c1, c2, c3) {
  const c = document.createElement('canvas');
  c.width = 960; c.height = 600;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, c3);
  ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 1.5;
  for (let x = 80; x < c.width; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, c.height); ctx.stroke(); }
  for (let y = 80; y < c.height; y += 80) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(c.width, y); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(c.width * 0.5, c.height * 0.5, 190, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 84px "Inter", system-ui, sans-serif'; ctx.fillText(title, c.width * 0.5, c.height * 0.46);
  ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(sub, c.width * 0.5, c.height * 0.58);
  return c;
}

export const TEXT_FX_PRO_EFFECTS = [
  // 1. Text Motion Pack (10 presets cinéticos: Transform, Scramble, Type, Liquid, Dissolve, Melt, Chroma, Shine, Neon, Wipe)
  {
    id: 'text-motion-pack',
    name: 'Text Motion Pack (10 Presets)',
    category: 'typography',
    catLabel: 'Tipografía · 10 Presets Cinéticos',
    desc: 'Pack de 10 animaciones tipográficas listas para producción: Transform, Scramble, Type, Liquid, Dissolve, Melt, Chroma, Shine, Neon y Wipe. Incluye Auto-Play y texto editable.',
    mount({ stage, extraControls }) {
      const PRESETS = ['Transform', 'Scramble', 'Type', 'Liquid', 'Dissolve', 'Melt', 'Chroma', 'Shine', 'Neon', 'Wipe'];
      let current = 'Transform';
      let phrase = 'FRANXU · MAKE IT EASY';
      let autoPlay = true;
      let timer = 0, raf = 0;

      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#0f172a 0%,#05070b 72%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;';
      wrap.innerHTML = `
        <svg width="0" height="0" style="position:absolute"><defs>
          <filter id="tmpGoo"><feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="g"/><feBlend in="SourceGraphic" in2="g"/></filter>
        </defs></svg>
        <div id="tmpBadge" style="font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:#34d399;padding:4px 12px;border:1px solid rgba(52,211,153,0.35);border-radius:999px;">PRESET: TRANSFORM</div>
        <div id="tmpText" style="font-size:clamp(32px,6.5vw,84px);font-weight:900;letter-spacing:-0.02em;color:#f8fafc;text-align:center;line-height:1.1;min-height:1.2em;position:relative;"></div>
        <p class="demo-sub">Cambia de preset abajo o escribe tu propia frase</p>
      `;
      stage.appendChild(wrap);
      const out = wrap.querySelector('#tmpText');
      const badge = wrap.querySelector('#tmpBadge');
      const GLYPHS = '!<>-_\\/[]{}—=+*^?#0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

      function runPreset(name) {
        current = name;
        cancelAnimationFrame(raf);
        badge.textContent = `PRESET: ${name.toUpperCase()}`;
        out.style.cssText = 'font-size:clamp(32px,6.5vw,84px);font-weight:900;letter-spacing:-0.02em;color:#f8fafc;text-align:center;line-height:1.1;min-height:1.2em;position:relative;';
        out.innerHTML = '';

        const chars = [...phrase];
        if (name === 'Scramble') {
          let frame = 0;
          const step = () => {
            frame++;
            const revealed = Math.floor(frame / 2.2);
            out.textContent = chars.map((c, i) => (c === ' ' ? ' ' : i < revealed ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
            if (revealed <= chars.length) raf = requestAnimationFrame(step);
          };
          step();
          return;
        }
        if (name === 'Type') {
          let i = 0;
          const step = () => {
            i++;
            out.textContent = phrase.slice(0, i) + (i <= phrase.length ? '▌' : '');
            if (i <= phrase.length) timer = setTimeout(step, 55);
          };
          clearTimeout(timer);
          step();
          return;
        }
        if (name === 'Shine') {
          out.textContent = phrase;
          out.style.background = 'linear-gradient(110deg,#475569 32%,#ffffff 50%,#475569 68%)';
          out.style.backgroundSize = '240% 100%';
          out.style.webkitBackgroundClip = 'text';
          out.style.webkitTextFillColor = 'transparent';
          let pos = 120;
          const step = () => {
            pos -= 2.2; if (pos < -120) pos = 120;
            out.style.backgroundPosition = `${pos}% 0`;
            raf = requestAnimationFrame(step);
          };
          step();
          return;
        }
        if (name === 'Chroma') {
          out.textContent = phrase;
          let t = 0;
          const step = () => {
            t += 0.08;
            const dx = Math.sin(t) * 4.5, dy = Math.cos(t * 1.4) * 2;
            out.style.textShadow = `${dx}px ${dy}px 0 rgba(255,40,90,0.85), ${-dx}px ${-dy}px 0 rgba(34,211,238,0.85)`;
            raf = requestAnimationFrame(step);
          };
          step();
          return;
        }
        if (name === 'Neon') {
          out.textContent = phrase;
          out.style.color = '#ecfdf5';
          out.style.textShadow = '0 0 8px #34d399, 0 0 24px #10b981, 0 0 56px rgba(16,185,129,0.7)';
          let t = 0;
          const step = () => {
            t += 0.1;
            const flicker = Math.sin(t * 7) > -0.82 ? 1 : 0.42;
            out.style.opacity = String(flicker);
            raf = requestAnimationFrame(step);
          };
          step();
          return;
        }
        if (name === 'Wipe') {
          out.textContent = phrase;
          out.style.clipPath = 'inset(0 100% 0 0)';
          out.style.transition = 'clip-path 0.85s cubic-bezier(0.22,1,0.36,1)';
          requestAnimationFrame(() => { out.style.clipPath = 'inset(0 0% 0 0)'; });
          return;
        }
        if (name === 'Liquid') out.style.filter = 'url(#tmpGoo)';

        // Character staggered animations: Transform, Liquid, Dissolve, Melt
        chars.forEach((ch, idx) => {
          const s = document.createElement('span');
          s.textContent = ch === ' ' ? '\u00A0' : ch;
          s.style.display = 'inline-block';
          s.style.transition = 'transform 0.65s cubic-bezier(0.22,1,0.36,1), opacity 0.55s ease, filter 0.65s ease';
          s.style.transitionDelay = `${idx * 28}ms`;
          if (name === 'Transform') { s.style.transform = 'translateY(42px) rotateX(-70deg)'; s.style.opacity = '0'; }
          else if (name === 'Liquid') { s.style.transform = 'scale(0.35) translateY(18px)'; s.style.opacity = '0'; }
          else if (name === 'Dissolve') { s.style.filter = 'blur(16px)'; s.style.opacity = '0'; s.style.transform = 'scale(1.18)'; }
          else if (name === 'Melt') { s.style.transform = 'scaleY(2.2) translateY(-28px)'; s.style.filter = 'blur(8px)'; s.style.opacity = '0'; }
          out.appendChild(s);
          requestAnimationFrame(() => requestAnimationFrame(() => {
            s.style.transform = 'none'; s.style.opacity = '1'; s.style.filter = 'blur(0px)';
          }));
        });
      }

      const btns = [];
      let autoId = 0;
      const startAuto = () => {
        clearInterval(autoId);
        if (!autoPlay) return;
        autoId = setInterval(() => {
          const next = PRESETS[(PRESETS.indexOf(current) + 1) % PRESETS.length];
          btns.forEach((b) => b.classList.toggle('active', b.textContent === next));
          runPreset(next);
        }, 2800);
      };

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = phrase; inp.maxLength = 34;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.addEventListener('input', () => { phrase = inp.value || 'FRANXU · MAKE IT EASY'; runPreset(current); });
        extraControls.appendChild(inp);

        const autoBtn = document.createElement('button');
        autoBtn.textContent = '▶ Auto-Play: ON';
        autoBtn.onclick = () => { autoPlay = !autoPlay; autoBtn.textContent = autoPlay ? '▶ Auto-Play: ON' : '⏸ Auto-Play: OFF'; startAuto(); };
        extraControls.appendChild(autoBtn);

        PRESETS.forEach((p, idx) => {
          const b = document.createElement('button');
          b.textContent = p;
          if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            autoPlay = false; autoBtn.textContent = '⏸ Auto-Play: OFF'; clearInterval(autoId);
            btns.forEach((x) => x.classList.remove('active')); b.classList.add('active');
            runPreset(p);
          };
          extraControls.appendChild(b);
          btns.push(b);
        });
      }

      runPreset('Transform');
      startAuto();
      return () => { clearInterval(autoId); clearTimeout(timer); cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 2. Text Reveal Scroll (revelado palabra/carácter ligado al scroll)
  {
    id: 'text-reveal-scroll',
    name: 'Text Reveal Scroll',
    category: 'typography',
    catLabel: 'Tipografía · Scroll Reveal 1:1',
    desc: 'Revelado progresivo de texto palabra por palabra o carácter por carácter sincronizado con el scroll/rueda del ratón, con suavizado elástico.',
    mount({ stage, extraControls }) {
      let mode = 'words'; // 'words' | 'chars'
      let targetP = 0.22, curP = 0.22;
      const copy = 'FRANXU DIAZ DISEÑA EXPERIENCIAS WEB 3D, SHADERS A MEDIDA E INTERFACES RÁPIDAS QUE CONVIERTEN VISITAS EN CLIENTES.';

      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'position:absolute;inset:0;background:#06080d;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px;';
      const pEl = document.createElement('p');
      pEl.style.cssText = 'max-width:860px;font-size:clamp(24px,4.2vw,54px);font-weight:800;line-height:1.22;letter-spacing:-0.02em;text-align:left;';
      const sub = document.createElement('p');
      sub.className = 'demo-sub';
      sub.style.marginTop = '28px';
      sub.textContent = 'Usa la rueda del ratón o el deslizador para revelar el texto progresivamente';
      wrap.append(pEl, sub);
      stage.appendChild(wrap);

      let spans = [];
      function build() {
        pEl.innerHTML = '';
        spans = [];
        const tokens = mode === 'words' ? copy.split(' ') : [...copy];
        tokens.forEach((tk, i) => {
          const sp = document.createElement('span');
          sp.textContent = mode === 'words' ? tk + (i < tokens.length - 1 ? ' ' : '') : tk;
          sp.style.transition = 'color 0.15s ease';
          pEl.appendChild(sp);
          spans.push(sp);
        });
      }
      build();

      let slider = null;
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        targetP = Math.max(0, Math.min(1, targetP + e.deltaY * 0.00055));
        if (slider) slider.value = targetP.toFixed(3);
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        slider = document.createElement('input');
        slider.type = 'range'; slider.min = '0'; slider.max = '1'; slider.step = '0.01'; slider.value = String(targetP);
        slider.oninput = () => { targetP = parseFloat(slider.value); };
        extraControls.appendChild(slider);

        [['Palabras', 'words'], ['Caracteres', 'chars']].forEach(([lbl, m], idx) => {
          const b = document.createElement('button');
          b.textContent = lbl; if (idx === 0) b.classList.add('active');
          b.onclick = () => {
            mode = m; build();
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0;
      const loop = () => {
        curP += (targetP - curP) * 0.14;
        const n = spans.length;
        const head = curP * n;
        for (let i = 0; i < n; i++) {
          // Por caracteres: encendido nítido carácter a carácter (ventana de 1.5 chars);
          // por palabras: transición suave palabra a palabra (ventana de 1.8 palabras).
          const win = mode === 'chars' ? 1.5 : 1.8;
          const local = Math.max(0, Math.min(1, (head - i) / win));
          const op = 0.14 + local * 0.86;
          spans[i].style.color = `rgba(248, 250, 252, ${op.toFixed(3)})`;
        }
        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => { cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 3. Metaball Gooey Text (1:1 SVG feGaussianBlur sutil + ola de proximidad amarilla legible)
  {
    id: 'metaball-gooey-text',
    name: 'Metaball Gooey Text (SVG)',
    category: 'typography',
    catLabel: 'Tipografía · SVG Gooey 1:1',
    desc: 'Texto metaball líquido 1:1: nítido en reposo y al pasar el cursor las letras cercanas se agrandan en ola amarilla fundiendo suavemente solo los bordes que se tocan, manteniéndose 100% legible.',
    mount({ stage, extraControls }) {
      let text = 'FRANXU STUDIO';
      let maxBlur = 4.2, sharp = 22;
      let hovering = false, hoverX = -9999;

      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.cssText = 'position:absolute;inset:0;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;';
      wrap.innerHTML = `
        <svg width="0" height="0" style="position:absolute"><defs>
          <filter id="mbGooFilter">
            <feGaussianBlur id="mbBlur" in="SourceGraphic" stdDeviation="0" result="blur"/>
            <feColorMatrix id="mbMat" in="blur" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${sharp} -${Math.round(sharp * 0.45)}" result="goo"/>
            <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
        </defs></svg>
        <div id="mbRow" style="display:flex;align-items:baseline;gap:0.06em;filter:url(#mbGooFilter);padding:48px 32px;cursor:pointer;"></div>
        <p class="demo-sub">Pasa el ratón por las letras para ver la ola metaball amarilla</p>
      `;
      stage.appendChild(wrap);
      const row = wrap.querySelector('#mbRow');
      const blurNode = wrap.querySelector('#mbBlur');

      let letterEls = [];
      function renderLetters() {
        row.innerHTML = '';
        letterEls = [...text].map((ch) => {
          const sp = document.createElement('span');
          sp.textContent = ch === ' ' ? '\u00A0' : ch;
          sp.style.cssText = 'font-family:Inter,system-ui,sans-serif;font-size:clamp(42px,8.5vw,116px);font-weight:900;color:#ffffff;display:inline-block;transform-origin:bottom center;user-select:none;line-height:1;will-change:transform,color;';
          row.appendChild(sp);
          return sp;
        });
      }
      renderLetters();

      const onMove = (e) => {
        const r = row.getBoundingClientRect();
        if (e.clientY >= r.top - 40 && e.clientY <= r.bottom + 40 && e.clientX >= r.left - 40 && e.clientX <= r.right + 40) {
          hovering = true;
          hoverX = e.clientX;
        } else {
          hovering = false;
        }
      };
      const onLeave = () => { hovering = false; };
      addEventListener('mousemove', onMove);
      document.addEventListener('mouseleave', onLeave);

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = text; inp.maxLength = 18;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => { text = (inp.value || 'FRANXU STUDIO').toUpperCase(); renderLetters(); };
        const lbl = document.createElement('label'); lbl.innerHTML = `<span>Gooey Blur</span><span id="mbBVal">${maxBlur}</span>`;
        const sl = document.createElement('input'); sl.type = 'range'; sl.min = '1.5'; sl.max = '7'; sl.step = '0.1'; sl.value = String(maxBlur);
        sl.oninput = () => {
          maxBlur = Number(sl.value);
          const v = lbl.querySelector('#mbBVal'); if (v) v.textContent = maxBlur.toFixed(1);
        };
        extraControls.append(inp, lbl, sl);
      }

      let curBlur = 0, raf = 0;
      const scales = new Float32Array(32).fill(1);
      const loop = () => {
        const targetBlur = hovering ? maxBlur : 0;
        curBlur += (targetBlur - curBlur) * 0.14;
        blurNode.setAttribute('stdDeviation', curBlur < 0.05 ? '0' : curBlur.toFixed(2));

        letterEls.forEach((sp, i) => {
          let tScale = 1;
          let glow = 0;
          if (hovering) {
            const rect = sp.getBoundingClientRect();
            const cx = rect.left + rect.width * 0.5;
            const dist = Math.abs(hoverX - cx);
            const radius = Math.max(110, rect.width * 2.4);
            glow = Math.max(0, Math.cos(Math.min(1, dist / radius) * Math.PI * 0.5));
            tScale = 1 + glow * 0.34;
          }
          scales[i] += (tScale - scales[i]) * 0.16;
          sp.style.transform = `scale(${scales[i].toFixed(3)})`;
          if (glow > 0.15) {
            sp.style.color = '#f8ff7a';
          } else {
            sp.style.color = '#ffffff';
          }
        });
        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); wrap.remove(); };
    },
  },

  // 4. Particle Dispersion Text (Canvas 2D dispersión suave al pasar cursor)
  {
    id: 'particle-dispersion-text',
    name: 'Particle Dispersion Text',
    category: 'typography',
    catLabel: 'Tipografía · Partículas 2D',
    desc: 'Texto renderizado en miles de micropartículas Canvas 2D con dispersión orgánica, fuerza de hover y retorno elástico suave. Editable en vivo.',
    mount({ createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      let text = 'FRANXU';
      let force = 12, pSize = 2.2, density = 5;
      let pts = [];
      const mouse = { x: -9999, y: -9999 };

      function sample() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const off = document.createElement('canvas');
        off.width = innerWidth; off.height = innerHeight;
        const octx = off.getContext('2d');
        const fs = Math.min(innerWidth * 0.17, 175);
        octx.fillStyle = '#fff'; octx.font = `900 ${fs}px Inter, system-ui, sans-serif`;
        octx.textAlign = 'center'; octx.textBaseline = 'middle';
        octx.fillText(text, innerWidth * 0.5, innerHeight * 0.48);
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        pts = [];
        const step = innerWidth < 640 ? density + 2 : density;
        for (let y = 0; y < off.height; y += step) {
          for (let x = 0; x < off.width; x += step) {
            if (data[(y * off.width + x) * 4 + 3] > 128) {
              pts.push({ ox: x, oy: y, x: x + (Math.random() - 0.5) * 60, y: y + (Math.random() - 0.5) * 60, vx: 0, vy: 0, hue: 155 + (x / innerWidth) * 55 });
            }
          }
        }
      }
      sample();
      const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
      const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
      addEventListener('mousemove', onMove); document.addEventListener('mouseleave', onLeave); addEventListener('resize', sample);

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = text; inp.maxLength = 14;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => { text = (inp.value || 'FRANXU').toUpperCase(); sample(); };
        extraControls.appendChild(inp);
      }

      let raf = 0;
      const loop = () => {
        ctx.fillStyle = '#05070b'; ctx.fillRect(0, 0, innerWidth, innerHeight);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 115 && d > 0.1) {
            const f = ((115 - d) / 115) * force;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
          p.vx += (p.ox - p.x) * 0.06; p.vy += (p.oy - p.y) * 0.06;
          p.vx *= 0.84; p.vy *= 0.84;
          p.x += p.vx; p.y += p.vy;
          ctx.fillStyle = `hsl(${p.hue}, 85%, 72%)`;
          ctx.fillRect(p.x, p.y, pSize, pSize);
        }
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); removeEventListener('resize', sample); };
    },
  },

  // 5. Interactive Particle Text (Repulsión / Atracción + Formas + Fricción)
  {
    id: 'interactive-particle-text',
    name: 'Interactive Particle Text Pro',
    category: 'typography',
    catLabel: 'Tipografía · Física Partículas',
    desc: 'Texto interactivo de partículas con selección de modo (Repulsión / Atracción / Vórtice), forma de partícula (Círculo / Cuadrado / Cruz) y texto editable.',
    mount({ createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      let text = 'MAKE IT EASY';
      let mode = 'repel'; // 'repel' | 'attract' | 'vortex'
      let shape = 'circle'; // 'circle' | 'square' | 'cross'
      let pts = [];
      const mouse = { x: -9999, y: -9999 };

      function sample() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const off = document.createElement('canvas');
        off.width = innerWidth; off.height = innerHeight;
        const octx = off.getContext('2d');
        const fs = Math.min(innerWidth * 0.11, 130);
        octx.fillStyle = '#fff'; octx.font = `900 ${fs}px Inter, system-ui, sans-serif`;
        octx.textAlign = 'center'; octx.textBaseline = 'middle';
        octx.fillText(text, innerWidth * 0.5, innerHeight * 0.48);
        const data = octx.getImageData(0, 0, off.width, off.height).data;
        pts = [];
        const step = innerWidth < 640 ? 7 : 5;
        for (let y = 0; y < off.height; y += step) {
          for (let x = 0; x < off.width; x += step) {
            if (data[(y * off.width + x) * 4 + 3] > 128) {
              pts.push({ ox: x, oy: y, x, y, vx: 0, vy: 0, s: 1.6 + Math.random() * 1.4 });
            }
          }
        }
      }
      sample();
      const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
      const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
      addEventListener('mousemove', onMove); document.addEventListener('mouseleave', onLeave); addEventListener('resize', sample);

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = text; inp.maxLength = 18;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => { text = (inp.value || 'MAKE IT EASY').toUpperCase(); sample(); };
        extraControls.appendChild(inp);

        const mBtns = [];
        [['Repulsión', 'repel'], ['Atracción', 'attract'], ['Vórtice', 'vortex']].forEach(([lbl, m], i) => {
          const b = document.createElement('button'); b.textContent = lbl; if (i === 0) b.classList.add('active');
          b.onclick = () => { mode = m; mBtns.forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
          extraControls.appendChild(b); mBtns.push(b);
        });
        const sBtns = [];
        [['●', 'circle'], ['■', 'square'], ['✚', 'cross']].forEach(([lbl, s], i) => {
          const b = document.createElement('button'); b.textContent = lbl; if (i === 0) b.classList.add('active');
          b.onclick = () => { shape = s; sBtns.forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
          extraControls.appendChild(b); sBtns.push(b);
        });
      }

      let raf = 0;
      const loop = () => {
        ctx.fillStyle = '#06080f'; ctx.fillRect(0, 0, innerWidth, innerHeight);
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 130 && d > 0.5) {
            const k = (130 - d) / 130;
            if (mode === 'repel') { p.vx += (dx / d) * k * 9; p.vy += (dy / d) * k * 9; }
            else if (mode === 'attract') { p.vx -= (dx / d) * k * 5; p.vy -= (dy / d) * k * 5; }
            else { p.vx += (-dy / d) * k * 7; p.vy += (dx / d) * k * 7; }
          }
          p.vx += (p.ox - p.x) * 0.08; p.vy += (p.oy - p.y) * 0.08;
          p.vx *= 0.86; p.vy *= 0.86;
          p.x += p.vx; p.y += p.vy;
          const speed = Math.min(1, Math.hypot(p.vx, p.vy) * 0.12);
          ctx.fillStyle = speed > 0.25 ? '#34d399' : '#f8fafc';
          if (shape === 'circle') { ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill(); }
          else if (shape === 'square') { ctx.fillRect(p.x - p.s, p.y - p.s, p.s * 2, p.s * 2); }
          else { ctx.fillRect(p.x - p.s * 1.4, p.y - 0.7, p.s * 2.8, 1.4); ctx.fillRect(p.x - 0.7, p.y - p.s * 1.4, 1.4, p.s * 2.8); }
        }
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave); removeEventListener('resize', sample); };
    },
  },

  // 6. Animated ASCII Art (matriz ASCII reactiva con flicker + subida de imagen)
  {
    id: 'animated-ascii-art',
    name: 'Animated ASCII Art',
    category: 'typography',
    catLabel: 'Tipografía · ASCII Vivo',
    desc: 'Convierte cualquier imagen o escena animada en arte ASCII de alto contraste en tiempo real con flicker configurable y subida de foto propia.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      const CHARS = ' .:-=+*#%@';
      let cell = 11, flicker = 0.22;
      let userImg = null;
      const off = document.createElement('canvas');
      const octx = off.getContext('2d');

      const fileInput = document.createElement('input');
      fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.style.display = 'none';
      stage.appendChild(fileInput);
      fileInput.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const url = URL.createObjectURL(f);
        const im = new Image();
        im.onload = () => { userImg = im; URL.revokeObjectURL(url); };
        im.src = url;
      };

      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize(); addEventListener('resize', resize);

      if (extraControls) {
        const up = document.createElement('button'); up.textContent = '🖼 Subir imagen'; up.onclick = () => fileInput.click();
        const rst = document.createElement('button'); rst.textContent = '↺ Esfera 3D'; rst.onclick = () => { userImg = null; };
        extraControls.append(up, rst);
      }

      let raf = 0, t = 0;
      const loop = () => {
        t += 0.03;
        const cols = Math.max(24, Math.floor(innerWidth / cell));
        const rows = Math.max(16, Math.floor(innerHeight / cell));
        if (off.width !== cols || off.height !== rows) { off.width = cols; off.height = rows; }

        octx.fillStyle = '#000'; octx.fillRect(0, 0, cols, rows);
        if (userImg) {
          const s = Math.max(cols / userImg.naturalWidth, rows / userImg.naturalHeight);
          const w = userImg.naturalWidth * s, h = userImg.naturalHeight * s;
          octx.drawImage(userImg, (cols - w) / 2, (rows - h) / 2, w, h);
        } else {
          // Esfera iluminada animada + texto FRANXU
          const cx = cols * 0.5 + Math.cos(t) * cols * 0.08;
          const cy = rows * 0.5 + Math.sin(t * 0.8) * rows * 0.08;
          const r = Math.min(cols, rows) * 0.36;
          const g = octx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.08, cx, cy, r);
          g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#64748b'); g.addColorStop(1, '#000000');
          octx.fillStyle = g; octx.beginPath(); octx.arc(cx, cy, r, 0, Math.PI * 2); octx.fill();
        }
        const data = octx.getImageData(0, 0, cols, rows).data;

        ctx.fillStyle = '#05070b'; ctx.fillRect(0, 0, innerWidth, innerHeight);
        ctx.font = `700 ${cell}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < cols; x++) {
            const idx = (y * cols + x) * 4;
            let lum = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
            if (lum < 0.04) continue;
            if (Math.random() < flicker * 0.12) lum = Math.min(1, lum + (Math.random() - 0.5) * 0.35);
            const ch = CHARS[Math.min(CHARS.length - 1, Math.floor(lum * CHARS.length))];
            ctx.fillStyle = userImg
              ? `rgb(${data[idx]},${data[idx + 1]},${data[idx + 2]})`
              : `rgba(${Math.round(52 + lum * 200)}, ${Math.round(211 + lum * 44)}, ${Math.round(153 + lum * 90)}, ${0.35 + lum * 0.65})`;
            ctx.fillText(ch, (x + 0.5) * cell, (y + 0.5) * cell);
          }
        }
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); fileInput.remove(); };
    },
  },

  // 7. Hyperspace Starfield 2D (Densidad + Velocidad)
  {
    id: 'hyperspace-starfield-2d',
    name: 'Hyperspace Starfield 2D',
    category: 'backgrounds',
    catLabel: 'Fondo · Estrellas 2D',
    desc: 'Campo estelar en perspectiva con control en vivo de densidad y velocidad de viaje espacial (Canvas 2D ligero).',
    mount({ createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      let speed = 10, count = 420;
      let stars = [];
      const init = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        stars = Array.from({ length: count }, () => ({
          x: (Math.random() - 0.5) * innerWidth * 1.8,
          y: (Math.random() - 0.5) * innerHeight * 1.8,
          z: Math.random() * innerWidth,
        }));
      };
      init(); addEventListener('resize', init);

      if (extraControls) {
        const l1 = document.createElement('label'); l1.innerHTML = '<span>Velocidad</span><span id="hsSpd">10</span>';
        const s1 = document.createElement('input'); s1.type = 'range'; s1.min = '2'; s1.max = '32'; s1.value = String(speed);
        s1.oninput = () => { speed = Number(s1.value); l1.querySelector('#hsSpd').textContent = String(speed); };
        extraControls.append(l1, s1);
      }

      let raf = 0;
      const loop = () => {
        ctx.fillStyle = 'rgba(4, 6, 12, 0.32)'; ctx.fillRect(0, 0, innerWidth, innerHeight);
        const cx = innerWidth * 0.5, cy = innerHeight * 0.5;
        for (const s of stars) {
          const pz = s.z;
          s.z -= speed;
          if (s.z <= 1) { s.z = innerWidth; s.x = (Math.random() - 0.5) * innerWidth * 1.8; s.y = (Math.random() - 0.5) * innerHeight * 1.8; continue; }
          const x1 = cx + (s.x / pz) * cx, y1 = cy + (s.y / pz) * cy;
          const x2 = cx + (s.x / s.z) * cx, y2 = cy + (s.y / s.z) * cy;
          const a = Math.min(1, (1 - s.z / innerWidth) * 1.4);
          ctx.strokeStyle = `rgba(226, 240, 255, ${a})`;
          ctx.lineWidth = Math.max(0.8, (1 - s.z / innerWidth) * 2.6);
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', init); };
    },
  },

  // 8. Background Pattern Studio (Patrones geométricos con máscara radial)
  {
    id: 'bg-pattern-studio',
    name: 'Background Pattern Studio',
    category: 'backgrounds',
    catLabel: 'Fondo · Patrones CSS/SVG',
    desc: 'Generador de fondos arquitectónicos ultraligeros (Grid, Dots, Cross, Diagonal, Hexagons, Architect, Checkerboard) con máscara radial suave y 0% GPU.',
    mount({ stage, extraControls }) {
      const PATTERNS = [
        { n: 'Grid', css: 'linear-gradient(rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.22) 1px, transparent 1px)', size: '36px 36px' },
        { n: 'Dots', css: 'radial-gradient(rgba(52,211,153,0.45) 1.5px, transparent 1.5px)', size: '24px 24px' },
        { n: 'Cross', css: 'radial-gradient(circle, rgba(248,250,252,0.35) 1.2px, transparent 1.2px), linear-gradient(90deg, transparent 49%, rgba(148,163,184,0.16) 50%, transparent 51%), linear-gradient(transparent 49%, rgba(148,163,184,0.16) 50%, transparent 51%)', size: '32px 32px' },
        { n: 'Diagonal', css: 'repeating-linear-gradient(45deg, rgba(148,163,184,0.16) 0 1px, transparent 1px 18px)', size: 'auto' },
        { n: 'Architect', css: 'linear-gradient(rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)', size: '100px 100px, 100px 100px, 20px 20px, 20px 20px' },
        { n: 'Checker', css: 'conic-gradient(rgba(255,255,255,0.08) 90deg, transparent 90deg 180deg, rgba(255,255,255,0.08) 180deg 270deg, transparent 270deg)', size: '44px 44px' },
      ];
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#05070b;display:flex;align-items:center;justify-content:center;';
      const layer = document.createElement('div');
      layer.style.cssText = 'position:absolute;inset:0;mask-image:radial-gradient(ellipse 68% 64% at 50% 50%, #000 35%, transparent 100%);-webkit-mask-image:radial-gradient(ellipse 68% 64% at 50% 50%, #000 35%, transparent 100%);transition:all 0.25s ease;';
      const center = document.createElement('div');
      center.className = 'center-demo no-pointer';
      center.innerHTML = `<h1 class="demo-h1">PATTERN STUDIO</h1><p class="demo-sub">Patrones arquitectónicos 0% GPU con máscara radial</p>`;
      wrap.append(layer, center);
      stage.appendChild(wrap);

      const apply = (p) => { layer.style.backgroundImage = p.css; layer.style.backgroundSize = p.size; };
      apply(PATTERNS[0]);

      if (extraControls) {
        PATTERNS.forEach((p, idx) => {
          const b = document.createElement('button'); b.textContent = p.n; if (idx === 0) b.classList.add('active');
          b.onclick = () => { apply(p); extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
          extraControls.appendChild(b);
        });
      }
      return () => { wrap.remove(); };
    },
  },

  // 9. Condensation Glass (1:1 Cristal empañado realista con blur profundo + 1600 micro-gotas refractivas + borrado limpio con el cursor y re-condensación)
  {
    id: 'condensation-glass-webgl',
    name: 'Condensation Glass (Wipe & Drops)',
    category: 'cursors',
    catLabel: 'Post-Proceso · Cristal Empañado 1:1',
    author: 'KOJA Studios',
    desc: 'Port 1:1 de Condensation Glass: cristal con desenfoque profundo y miles de micro-gotas de condensación refractivas que se limpian por completo al pasar el cursor revelando la foto nítida, con gotas que resbalan y vaho que vuelve poco a poco.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      let bgIdx = 6;
      let bgSource = makeEditorialThumb('FRANXU', 'CONDENSATION GLASS · WIPE TO REVEAL', '#0f172a', '#1e293b', '#0b1120');

      const sharpCanvas = document.createElement('canvas');
      const sharpCtx = sharpCanvas.getContext('2d');
      const frostedCanvas = document.createElement('canvas');
      const frostedCtx = frostedCanvas.getContext('2d');
      const compCanvas = document.createElement('canvas');
      const compCtx = compCanvas.getContext('2d');
      const maskCanvas = document.createElement('canvas');
      const maskCtx = maskCanvas.getContext('2d');

      // Gotas generadas físicamente en el borde inferior de cada trazo del cursor (cero gotas aleatorias en reposo)
      const sliders = [];

      function drawCover(targetCtx, img, w, h) {
        const iw = img.naturalWidth || img.width || 1;
        const ih = img.naturalHeight || img.height || 1;
        const s = Math.max(w / iw, h / ih);
        const dw = iw * s, dh = ih * s;
        targetCtx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      }

      function rebuildLayers() {
        const w = Math.max(1, innerWidth);
        const h = Math.max(1, innerHeight);
        sharpCanvas.width = w; sharpCanvas.height = h;
        frostedCanvas.width = w; frostedCanvas.height = h;
        compCanvas.width = w; compCanvas.height = h;

        // 1. Capa nítida original
        sharpCtx.clearRect(0, 0, w, h);
        drawCover(sharpCtx, bgSource, w, h);

        // 2. Capa empañada: blur profundo y rico (sin velo gris lechoso) + 1600 micro-gotas 3D
        frostedCtx.clearRect(0, 0, w, h);
        frostedCtx.save();
        frostedCtx.filter = 'blur(24px) contrast(1.06) saturate(1.12) brightness(0.95)';
        // Dibujamos con ligero margen para evitar bordes oscuros del blur
        frostedCtx.translate(-24, -24);
        drawCover(frostedCtx, bgSource, w + 48, h + 48);
        frostedCtx.restore();

        // Micro-velo sutil de humedad fría (muy ligero para conservar negros profundos)
        frostedCtx.fillStyle = 'rgba(185, 208, 226, 0.06)';
        frostedCtx.fillRect(0, 0, w, h);

        // Sembrar ~1650 micro-gotas de condensación con sombra superior y refracción inferior
        const dropCount = Math.min(1800, Math.max(900, Math.floor((w * h) / 680)));
        for (let i = 0; i < dropCount; i++) {
          const dx = Math.random() * w;
          const dy = Math.random() * h;
          const rr = Math.pow(Math.random(), 2.2) * 4.4 + 0.85;

          // Sombra superior de la gota (relieve sobre el cristal)
          frostedCtx.beginPath();
          frostedCtx.arc(dx, dy + rr * 0.18, rr * 1.05, 0, Math.PI * 2);
          frostedCtx.fillStyle = `rgba(0, 0, 0, ${(0.22 + Math.random() * 0.24).toFixed(2)})`;
          frostedCtx.fill();

          // Cuerpo translúcido de la gota
          const g = frostedCtx.createRadialGradient(dx - rr * 0.2, dy - rr * 0.25, rr * 0.1, dx, dy, rr);
          g.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
          g.addColorStop(0.55, 'rgba(20, 28, 40, 0.14)');
          g.addColorStop(1, 'rgba(0, 0, 0, 0.36)');
          frostedCtx.beginPath();
          frostedCtx.arc(dx, dy, rr, 0, Math.PI * 2);
          frostedCtx.fillStyle = g;
          frostedCtx.fill();

          // Punto especular inferior refractado
          if (rr > 1.6) {
            frostedCtx.beginPath();
            frostedCtx.arc(dx + rr * 0.22, dy + rr * 0.34, rr * 0.28, 0, Math.PI * 2);
            frostedCtx.fillStyle = 'rgba(255, 255, 255, 0.45)';
            frostedCtx.fill();
          }
        }
      }

      const loadBgPhoto = (url) => {
        const im = new Image();
        im.onload = () => { bgSource = im; rebuildLayers(); };
        im.src = url;
      };
      loadBgPhoto(LANDSCAPE_PHOTOS[bgIdx]);

      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = innerWidth * dpr;
        canvas.height = innerHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        maskCanvas.width = Math.max(1, Math.floor(innerWidth * 0.5));
        maskCanvas.height = Math.max(1, Math.floor(innerHeight * 0.5));
        maskCtx.globalCompositeOperation = 'source-over';
        maskCtx.fillStyle = '#ffffff';
        maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
        rebuildLayers();
      };
      resize();
      addEventListener('resize', resize);

      let lastX = null, lastY = null, wipeAccum = 0, lastDripTime = 0;
      const stampClear = (fx, fy, rad) => {
        const g = maskCtx.createRadialGradient(fx, fy, rad * 0.28, fx, fy, rad);
        g.addColorStop(0, 'rgba(0,0,0,1)');
        g.addColorStop(0.62, 'rgba(0,0,0,0.82)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = g;
        maskCtx.beginPath();
        maskCtx.arc(fx, fy, rad, 0, Math.PI * 2);
        maskCtx.fill();
      };

      const spawnDrip = (screenX, screenY, screenRad) => {
        if (sliders.length >= 14) sliders.shift();
        const ox = (Math.random() - 0.5) * screenRad * 0.9;
        const oy = screenRad * (0.55 + Math.random() * 0.35);
        sliders.push({
          x: screenX + ox,
          y: screenY + oy,
          r: 2.2 + Math.random() * 2.0,
          vy: 0.14 + Math.random() * 0.22,
          maxVy: 0.65 + Math.random() * 0.45,
          life: 1.0,
          decay: 0.0022 + Math.random() * 0.0024,
          wobble: Math.random() * Math.PI * 2,
        });
      };

      const wipe = (x, y) => {
        const fx = (x / innerWidth) * maskCanvas.width;
        const fy = (y / innerHeight) * maskCanvas.height;
        const rad = Math.min(maskCanvas.width, maskCanvas.height) * 0.088;
        const screenRad = Math.min(innerWidth, innerHeight) * 0.088;
        maskCtx.save();
        maskCtx.globalCompositeOperation = 'destination-out';
        if (lastX !== null) {
          const dist = Math.hypot(fx - lastX, fy - lastY);
          const steps = Math.max(1, Math.ceil(dist / (rad * 0.25)));
          for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            stampClear(lastX + (fx - lastX) * t, lastY + (fy - lastY) * t, rad);
          }
          wipeAccum += dist;
          const now = performance.now();
          if (wipeAccum > 95 && now - lastDripTime > 480) {
            wipeAccum = 0;
            lastDripTime = now;
            spawnDrip(x, y, screenRad);
          }
        } else {
          stampClear(fx, fy, rad);
        }
        maskCtx.restore();
        lastX = fx; lastY = fy;
      };
      const onMove = (e) => wipe(e.clientX, e.clientY);
      const onLeave = () => { lastX = null; lastY = null; };
      addEventListener('mousemove', onMove);
      document.addEventListener('mouseleave', onLeave);

      const fileInput = document.createElement('input');
      fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.style.display = 'none';
      stage.appendChild(fileInput);
      fileInput.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const url = URL.createObjectURL(f);
        const im = new Image();
        im.onload = () => { bgSource = im; rebuildLayers(); URL.revokeObjectURL(url); };
        im.src = url;
      };

      if (extraControls) {
        const reFog = document.createElement('button'); reFog.textContent = '🌫 Empañar todo';
        reFog.onclick = () => {
          sliders.length = 0;
          maskCtx.globalCompositeOperation = 'source-over';
          maskCtx.fillStyle = '#ffffff';
          maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
        };
        const nextBg = document.createElement('button'); nextBg.textContent = '↻ Otra foto';
        nextBg.onclick = () => { bgIdx = (bgIdx + 1) % LANDSCAPE_PHOTOS.length; loadBgPhoto(LANDSCAPE_PHOTOS[bgIdx]); };
        const up = document.createElement('button'); up.textContent = '🖼 Subir imagen'; up.onclick = () => fileInput.click();
        extraControls.append(reFog, nextBg, up);
      }

      let raf = 0, fogTick = 0;
      const loop = () => {
        const w = innerWidth, h = innerHeight;

        // Re-condensación progresiva garantizada (cada 4 frames evita redondeo a 0 en 8-bit y vuelve a empañar en ~5-6 s)
        fogTick = (fogTick + 1) % 4;
        if (fogTick === 0) {
          maskCtx.globalCompositeOperation = 'source-over';
          maskCtx.fillStyle = 'rgba(255, 255, 255, 0.032)';
          maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
        }

        // Gotas acumuladas al limpiar que escurren despacio hacia abajo por gravedad dejando un hilo limpio
        if (sliders.length > 0) {
          maskCtx.save();
          maskCtx.globalCompositeOperation = 'destination-out';
          for (let i = sliders.length - 1; i >= 0; i--) {
            const d = sliders[i];
            d.vy = Math.min(d.maxVy, d.vy + 0.008);
            d.y += d.vy;
            d.x += Math.sin(d.y * 0.04 + d.wobble) * 0.16;
            d.life -= d.decay;
            const curR = d.r * (0.45 + 0.55 * Math.max(0, d.life));
            if (d.life <= 0 || d.y > h + 12) {
              sliders.splice(i, 1);
              continue;
            }
            const fx = (d.x / w) * maskCanvas.width;
            const fy = (d.y / h) * maskCanvas.height;
            const fr = Math.max(1.2, curR * 0.65);
            const g = maskCtx.createRadialGradient(fx, fy, 0, fx, fy, fr);
            g.addColorStop(0, 'rgba(0,0,0,0.92)');
            g.addColorStop(1, 'rgba(0,0,0,0)');
            maskCtx.fillStyle = g;
            maskCtx.beginPath();
            maskCtx.arc(fx, fy, fr, 0, Math.PI * 2);
            maskCtx.fill();
          }
          maskCtx.restore();
        }

        // 1. Foto 100% nítida de fondo
        ctx.drawImage(sharpCanvas, 0, 0, w, h);

        // 2. Capa empañada + micro-gotas enmascarada (donde limpias desaparecen blur Y gotas)
        compCtx.globalCompositeOperation = 'source-over';
        compCtx.clearRect(0, 0, w, h);
        compCtx.drawImage(frostedCanvas, 0, 0, w, h);
        compCtx.globalCompositeOperation = 'destination-in';
        compCtx.drawImage(maskCanvas, 0, 0, w, h);
        ctx.drawImage(compCanvas, 0, 0, w, h);

        // 3. Cabeza brillante en lágrima de las gotas que escurren debajo del trazo
        for (const d of sliders) {
          const curR = d.r * (0.45 + 0.55 * Math.max(0, d.life));
          ctx.save();
          ctx.globalAlpha = Math.min(1, d.life * 1.4);
          ctx.beginPath();
          ctx.ellipse(d.x, d.y, curR * 0.92, curR * 1.25, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
          ctx.fill();
          ctx.beginPath();
          ctx.arc(d.x, d.y + curR * 0.38, curR * 0.42, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
          ctx.fill();
          ctx.restore();
        }

        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseleave', onLeave);
        fileInput.remove();
      };
    },
  },

  // 10. DepthFX 3D Depth Carousel (1:1 carrusel orbital de 3 tarjetas en profundidad Z + flechas < > + contador 01/03 + pill dots)
  {
    id: 'depthfx-parallax',
    name: 'DepthFX 3D Carousel',
    category: 'scroll',
    catLabel: 'Galería · Profundidad Z 1:1',
    desc: 'Port 1:1 de DepthFX: carrusel de tarjetas verticales en profundidad Z con botones circulares < >, transición orbital por capas, contador 01/03 y barra pill inferior.',
    mount({ stage }) {
      const SLIDES = [
        { title: 'Franxu 3D Lab', sub: 'Explore the depth effect', img: PORTRAIT_PHOTOS[0] },
        { title: 'Shader Craft', sub: 'Each card has its own layer', img: PORTRAIT_PHOTOS[4] },
        { title: 'Motion Systems', sub: 'Smooth and elegant transitions', img: PORTRAIT_PHOTOS[8] },
      ];
      const posters = SLIDES.map((s) => s.img);

      let active = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;overflow:hidden;user-select:none;';

      const stage3d = document.createElement('div');
      stage3d.style.cssText = 'position:relative;width:min(92vw,680px);height:min(62vh,440px);perspective:1100px;transform-style:preserve-3d;display:flex;align-items:center;justify-content:center;';

      const cardObjs = SLIDES.map((s, i) => {
        const card = document.createElement('div');
        card.style.cssText = 'position:absolute;width:min(68vw,285px);height:min(58vh,415px);cursor:pointer;transform-style:preserve-3d;transition:transform 0.72s cubic-bezier(0.22,1,0.36,1),filter 0.55s ease,opacity 0.55s ease;';

        const inner = document.createElement('div');
        inner.style.cssText = 'position:relative;width:100%;height:100%;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,0.14);box-shadow:0 32px 80px rgba(0,0,0,0.85);will-change:transform;';

        const img = document.createElement('img');
        img.src = posters[i];
        img.alt = s.title;
        img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;transform:scale(1.06);will-change:transform;';

        const shade = document.createElement('div');
        shade.style.cssText = 'position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.86) 0%,rgba(0,0,0,0.18) 42%,transparent 72%);pointer-events:none;';

        // Brillo especular dinámico que sigue al cursor
        const glare = document.createElement('div');
        glare.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity 0.35s ease;mix-blend-mode:screen;';

        // Destello diagonal único (sheen) que recorre la tarjeta una vez al activarse
        const sheen = document.createElement('div');
        sheen.style.cssText = 'position:absolute;inset:-40%;pointer-events:none;background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,0.06) 44%,rgba(255,255,255,0.28) 50%,rgba(255,255,255,0.06) 56%,transparent 64%);transform:translateX(-120%);opacity:0;mix-blend-mode:screen;';

        const caption = document.createElement('div');
        caption.style.cssText = 'position:absolute;left:18px;right:18px;bottom:18px;pointer-events:none;will-change:transform;';
        caption.innerHTML = `
          <div style="font-size:17px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;">${s.title}</div>
          <div style="font-size:11.5px;color:rgba(255,255,255,0.72);margin-top:3px;">${s.sub}</div>
        `;

        inner.append(img, shade, glare, sheen, caption);
        card.appendChild(inner);
        card.onclick = (e) => {
          e.stopPropagation();
          if (active !== i) {
            zoomed = false;
            active = i;
            sync(true);
          } else {
            zoomed = !zoomed;
            sync(false);
          }
        };
        stage3d.appendChild(card);
        return { card, inner, img, glare, sheen, caption };
      });

      const triggerSheen = (idx, delay = 140) => {
        const obj = cardObjs[idx];
        if (!obj) return;
        const { sheen } = obj;
        sheen.style.transition = 'none';
        sheen.style.transform = 'translateX(-125%)';
        sheen.style.opacity = '0';
        void sheen.offsetWidth;
        setTimeout(() => {
          sheen.style.transition = 'transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease';
          sheen.style.opacity = '1';
          sheen.style.transform = 'translateX(125%)';
        }, delay);
      };

      const mkArrow = (side, pathD) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = `position:absolute;${side}:calc(50% - min(34vw,142px) - 18px);top:50%;transform:translateY(-50%) translateZ(150px);z-index:50;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.16);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#ffffff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 24px rgba(0,0,0,0.45);transition:background 0.2s,transform 0.2s,opacity 0.35s ease;`;
        b.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="${pathD}"/></svg>`;
        b.onmouseenter = () => { b.style.background = 'rgba(255,255,255,0.28)'; };
        b.onmouseleave = () => { b.style.background = 'rgba(255,255,255,0.16)'; };
        return b;
      };
      const prevBtn = mkArrow('left', '15 18 9 12 15 6');
      const nextBtn = mkArrow('right', '9 18 15 12 9 6');
      prevBtn.onclick = (e) => { e.stopPropagation(); zoomed = false; active = (active - 1 + SLIDES.length) % SLIDES.length; sync(true); };
      nextBtn.onclick = (e) => { e.stopPropagation(); zoomed = false; active = (active + 1) % SLIDES.length; sync(true); };
      stage3d.append(prevBtn, nextBtn);

      const footer = document.createElement('div');
      footer.style.cssText = 'width:min(80vw,340px);display:flex;flex-direction:column;align-items:center;gap:10px;transition:opacity 0.35s ease;';
      const counter = document.createElement('div');
      counter.style.cssText = 'align-self:flex-end;font-size:11px;font-family:"JetBrains Mono",monospace;color:rgba(255,255,255,0.55);letter-spacing:0.08em;';
      const dotsWrap = document.createElement('div');
      dotsWrap.style.cssText = 'display:flex;align-items:center;gap:6px;';
      const dotEls = SLIDES.map((_, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.style.cssText = 'height:6px;border-radius:999px;border:none;padding:0;cursor:pointer;transition:width 0.3s ease,background 0.3s ease;';
        d.onclick = (e) => { e.stopPropagation(); if (active !== i || zoomed) { zoomed = false; active = i; sync(true); } };
        dotsWrap.appendChild(d);
        return d;
      });
      footer.append(counter, dotsWrap);

      wrap.append(stage3d, footer);
      stage.appendChild(wrap);

      // Estado de zoom y de inclinación 3D al cursor
      let zoomed = false;
      let tx = 0, ty = 0, cx = 0, cy = 0, hovering = false;

      wrap.onclick = () => {
        if (zoomed) {
          zoomed = false;
          sync(false);
        }
      };

      function sync(withSheen = false) {
        const n = SLIDES.length;
        const spreadX = innerWidth < 640 ? 118 : 178;
        cardObjs.forEach(({ card, inner, img, glare, caption }, i) => {
          // Posición relativa circular: 0 = centro, 1 = derecha, -1 = izquierda
          let rel = (i - active + n) % n;
          if (rel > n / 2) rel -= n;
          if (rel === 0) {
            card.style.transform = zoomed
              ? 'translate3d(0, 0, 210px) rotateY(0deg) scale(1.24)'
              : 'translate3d(0, 0, 90px) rotateY(0deg) scale(1)';
            card.style.zIndex = zoomed ? '80' : '30';
            card.style.filter = 'blur(0px) brightness(1)';
            card.style.opacity = '1';
            card.style.cursor = zoomed ? 'zoom-out' : 'zoom-in';
          } else {
            const x = rel > 0 ? spreadX : -spreadX;
            const rotY = rel > 0 ? -22 : 22;
            card.style.transform = zoomed
              ? `translate3d(${x * 1.12}px, 0, -240px) rotateY(${rotY}deg) scale(0.7)`
              : `translate3d(${x}px, 0, -140px) rotateY(${rotY}deg) scale(0.76)`;
            card.style.zIndex = '10';
            card.style.filter = zoomed ? 'blur(8px) brightness(0.26)' : 'blur(2.5px) brightness(0.55)';
            card.style.opacity = zoomed ? '0.2' : '0.92';
            card.style.cursor = 'pointer';
            inner.style.transform = 'rotateX(0deg) rotateY(0deg)';
            img.style.transform = 'scale(1.06) translate3d(0,0,0)';
            caption.style.transform = 'translate3d(0,0,0)';
            glare.style.opacity = '0';
          }
        });
        prevBtn.style.opacity = zoomed ? '0' : '1';
        nextBtn.style.opacity = zoomed ? '0' : '1';
        prevBtn.style.pointerEvents = zoomed ? 'none' : 'auto';
        nextBtn.style.pointerEvents = zoomed ? 'none' : 'auto';
        footer.style.opacity = zoomed ? '0' : '1';
        footer.style.pointerEvents = zoomed ? 'none' : 'auto';

        counter.textContent = `0${active + 1} / 0${n}`;
        dotEls.forEach((d, i) => {
          const isAct = i === active;
          d.style.width = isAct ? '22px' : '6px';
          d.style.background = isAct ? '#ffffff' : 'rgba(255,255,255,0.28)';
        });
        if (withSheen) triggerSheen(active, 160);
      }
      sync(true);

      const onMove = (e) => {
        const rect = cardObjs[active].card.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        if (Math.abs(nx) <= 1.35 && Math.abs(ny) <= 1.35) {
          tx = Math.max(-1, Math.min(1, nx));
          ty = Math.max(-1, Math.min(1, ny));
          hovering = true;
        } else {
          tx = 0; ty = 0; hovering = false;
        }
      };
      const onLeave = () => { tx = 0; ty = 0; hovering = false; };
      wrap.addEventListener('mousemove', onMove);
      wrap.addEventListener('mouseleave', onLeave);

      let raf = 0;
      const tick = () => {
        cx += (tx - cx) * 0.1;
        cy += (ty - cy) * 0.1;
        const act = cardObjs[active];
        if (act) {
          const k = zoomed ? 0.45 : 1;
          act.inner.style.transform = `rotateX(${(-cy * 11 * k).toFixed(2)}deg) rotateY(${(cx * 13 * k).toFixed(2)}deg)`;
          act.img.style.transform = `scale(1.09) translate3d(${(-cx * 14 * k).toFixed(2)}px, ${(-cy * 11 * k).toFixed(2)}px, 0)`;
          act.caption.style.transform = `translate3d(${(cx * 6 * k).toFixed(2)}px, ${(cy * 5 * k).toFixed(2)}px, 0)`;
          act.glare.style.background = `radial-gradient(circle at ${(50 + cx * 35).toFixed(1)}% ${(50 + cy * 35).toFixed(1)}%, rgba(255,255,255,0.16), transparent 62%)`;
          act.glare.style.opacity = hovering ? '1' : '0';
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (zoomed) {
          zoomed = false;
          sync(false);
          return;
        }
        if (Math.abs(e.deltaY) > 16) {
          active = (active + (e.deltaY > 0 ? 1 : -1) + SLIDES.length) % SLIDES.length;
          sync(true);
        }
      };
      const onKey = (e) => {
        if (e.key === 'Escape' && zoomed) {
          zoomed = false;
          sync(false);
        }
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      addEventListener('keydown', onKey);

      return () => {
        cancelAnimationFrame(raf);
        wrap.removeEventListener('mousemove', onMove);
        wrap.removeEventListener('mouseleave', onLeave);
        stage.removeEventListener('wheel', onWheel);
        removeEventListener('keydown', onKey);
        wrap.remove();
      };
    },
  },
];
