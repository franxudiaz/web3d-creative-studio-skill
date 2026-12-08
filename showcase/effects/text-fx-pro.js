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
  // 1. Text Motion Pack (Port 1:1 EXACTO con los 37 presets oficiales, motor SVG Liquid/Dissolve/Melt, Wipe poligonal, Chaos Explode/Vortex y barra de 37 puntos)
  {
    id: 'text-motion-pack',
    name: 'Text Motion Pack (37 Presets)',
    category: 'typography',
    catLabel: 'Tipografía · 37 Presets 1:1',
    desc: 'Port 1:1 exacto con los 37 presets oficiales (Fade, Rise, Drop, Slide, Split, Blur, Focus, Mask, Curtain, Unfold, Wipe, Roll, Pop, Punch, Zoom, Shrink, Stretch, Flip, Swivel, Tilt, Spin, Shear, Glitch, Wave, Cascade, Scatter, Scramble, Type, Liquid, Dissolve, Chroma, Shine, Neon, Explode, Vortex, Warp y Melt).',
    mount({ stage, extraControls }) {
      const DEFAULTS = {
        splitBy: 'word', effect: 'transform', amount: 0, detail: 10, settle: 1.8, chaos: 0,
        z: 0, x: 0, y: 0, opacity: 0, blur: 0, scale: 1, scaleX: 1, scaleY: 1,
        rotate: 0, rotateX: 0, rotateY: 0, skewX: 0, origin: 'center',
        clip: false, order: 'forward', duration: 0.7, stagger: 0.03, easing: 'smooth',
      };

      const PRESET_DEFS = {
        fade: { y: 18, duration: 0.6, stagger: 0.04 },
        rise: { splitBy: 'line', y: 80, duration: 0.8, stagger: 0.12, easing: 'spring' },
        drop: { splitBy: 'character', y: -60, duration: 0.7, stagger: 0.02, easing: 'spring' },
        slide: { x: -60, duration: 0.7, stagger: 0.05 },
        split: { splitBy: 'character', y: 48, blur: 8, duration: 0.7, stagger: 0.02, easing: 'spring' },
        blur: { blur: 14, duration: 0.9, stagger: 0.06 },
        focus: { splitBy: 'character', blur: 18, scale: 1.15, duration: 0.8, stagger: 0.02 },
        mask: { splitBy: 'line', clip: true, y: 100, duration: 0.9, stagger: 0.12, easing: 'snappy' },
        curtain: { clip: true, y: 100, duration: 0.7, stagger: 0.05, easing: 'snappy' },
        unfold: { splitBy: 'line', rotateX: -80, origin: 'top', duration: 0.9, stagger: 0.1, easing: 'gentle' },
        wipe: { splitBy: 'line', effect: 'wipe', amount: 22, opacity: 1, duration: 0.9, stagger: 0.12, easing: 'snappy' },
        roll: { splitBy: 'character', clip: true, y: 100, rotateX: -90, origin: 'bottom', duration: 0.7, stagger: 0.03, easing: 'snappy' },
        pop: { splitBy: 'character', scale: 0.4, duration: 0.6, stagger: 0.025, easing: 'snappy' },
        punch: { splitBy: 'line', scale: 0.8, y: 20, duration: 0.5, stagger: 0.08, easing: 'bounce' },
        zoom: { splitBy: 'line', scale: 1.6, blur: 10, duration: 0.9, stagger: 0.1 },
        shrink: { splitBy: 'character', scale: 2.2, duration: 0.6, stagger: 0.02, easing: 'snappy' },
        stretch: { splitBy: 'character', scaleX: 0.3, scaleY: 1.8, duration: 0.7, stagger: 0.025, easing: 'spring' },
        flip: { rotateX: 90, duration: 0.8, stagger: 0.06, easing: 'gentle' },
        swivel: { rotateY: 90, duration: 0.8, stagger: 0.06, easing: 'gentle' },
        tilt: { splitBy: 'character', rotate: -12, y: 30, duration: 0.7, stagger: 0.025, easing: 'spring' },
        spin: { splitBy: 'character', rotate: 180, scale: 0.5, duration: 0.7, stagger: 0.03, easing: 'snappy' },
        shear: { skewX: 20, x: 30, duration: 0.6, stagger: 0.05, easing: 'snappy' },
        glitch: { splitBy: 'character', x: 14, skewX: -18, duration: 0.35, stagger: 0.012, easing: 'snappy', order: 'random' },
        wave: { splitBy: 'character', y: 30, duration: 0.7, stagger: 0.035, easing: 'spring', order: 'center' },
        cascade: { splitBy: 'character', y: 40, duration: 0.7, stagger: 0.025, order: 'reverse' },
        scatter: { splitBy: 'character', y: 40, x: 20, rotate: 20, duration: 0.8, stagger: 0.03, easing: 'spring', order: 'random' },
        scramble: { splitBy: 'character', effect: 'scramble', opacity: 1, duration: 0.4, stagger: 0.035 },
        type: { splitBy: 'character', effect: 'type', opacity: 1, duration: 0.01, stagger: 0.045 },
        liquid: { splitBy: 'line', effect: 'liquid', amount: 70, detail: 10, settle: 1.3, duration: 2.4, stagger: 0.18 },
        dissolve: { effect: 'dissolve', amount: 150, detail: 76, settle: 2.2, duration: 1.2, stagger: 0.06 },
        chroma: { splitBy: 'character', effect: 'chroma', amount: 14, duration: 0.7, stagger: 0.02, easing: 'snappy' },
        shine: { splitBy: 'character', effect: 'shine', amount: 2.8, duration: 0.5, stagger: 0.03 },
        neon: { effect: 'neon', amount: 18, duration: 0.9, stagger: 0.07 },
        explode: { splitBy: 'character', chaos: 1, scale: 0.3, blur: 4, duration: 1.1, stagger: 0.015, easing: 'spring', order: 'random' },
        vortex: { splitBy: 'character', chaos: 0.55, rotate: 720, scale: 0, duration: 1.2, stagger: 0.03, easing: 'spring' },
        warp: { z: -900, rotateY: 65, blur: 12, duration: 1.0, stagger: 0.08, origin: 'left' },
        melt: { splitBy: 'line', effect: 'melt', amount: 95, detail: 6, settle: 1.2, duration: 2.3, stagger: 0.15 },
      };

      const PRESETS = Object.keys(PRESET_DEFS);
      const EASINGS = {
        spring: 'cubic-bezier(0.22, 1, 0.36, 1)',
        bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
        snappy: 'cubic-bezier(0.16, 1, 0.3, 1)',
        gentle: 'cubic-bezier(0.4, 0, 0.2, 1)',
      };
      const ORIGINS = { center: '50% 50%', top: '50% 0%', bottom: '50% 100%', left: '0% 50%', right: '100% 50%' };
      const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/\\[]{}';
      const hash01 = (n) => { const v = Math.sin((n + 1) * 12.9898) * 43758.5453; return v - Math.floor(v); };
      const orderIdx = (idx, total, ord) => {
        if (ord === 'reverse') return total - 1 - idx;
        if (ord === 'center') return Math.abs(idx - (total - 1) / 2);
        if (ord === 'random') return hash01(idx) * total;
        return idx;
      };
      const isSvgDistort = (eff) => eff === 'liquid' || eff === 'dissolve' || eff === 'melt';
      const freqOf = (detail, eff) => {
        const n = Math.max((detail / 100) ** 2 * 1.2, 0.0005);
        if (eff === 'liquid') return `${n.toFixed(4)} ${(n * 1.8).toFixed(4)}`;
        if (eff === 'melt') return `${(n * 0.25).toFixed(4)} ${(n * 6).toFixed(4)}`;
        return `${n.toFixed(4)} ${n.toFixed(4)}`;
      };
      const filterStr = (blur, bright, glow) => `blur(${blur}px) brightness(${bright}) drop-shadow(0 0 ${glow}px #ffffff)`;
      const chromaStr = (amt, a) => `${amt}px 0 0 rgba(255,0,80,${a}), ${-amt}px 0 0 rgba(0,255,255,${a})`;
      const wipePoly = (done, amt) => (done ? `polygon(0% 0%, ${100 + amt}% 0%, 100% 100%, 0% 100%)` : `polygon(0% 0%, 0% 0%, ${-amt}% 100%, 0% 100%)`);
      const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

      let currentIdx = 0;
      let phrase = 'Text animations that\nyou’re gonna remember.';
      let autoPlay = true;
      let raf = 0, autoId = 0;
      const filterId = `tmf-${Math.random().toString(36).slice(2, 8)}`;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#000000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;overflow:hidden;user-select:none;';

      // Filtro SVG dinámico para Liquid / Dissolve / Melt
      const svgNS = 'http://www.w3.org/2000/svg';
      const svgEl = document.createElementNS(svgNS, 'svg');
      svgEl.setAttribute('aria-hidden', 'true');
      svgEl.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none;';
      const filterEl = document.createElementNS(svgNS, 'filter');
      filterEl.setAttribute('id', filterId);
      filterEl.setAttribute('color-interpolation-filters', 'sRGB');
      const turbEl = document.createElementNS(svgNS, 'feTurbulence');
      turbEl.setAttribute('type', 'fractalNoise');
      turbEl.setAttribute('seed', '7');
      turbEl.setAttribute('result', 'noise');
      const dispEl = document.createElementNS(svgNS, 'feDisplacementMap');
      dispEl.setAttribute('in', 'SourceGraphic');
      dispEl.setAttribute('in2', 'noise');
      dispEl.setAttribute('xChannelSelector', 'R');
      dispEl.setAttribute('yChannelSelector', 'G');
      dispEl.setAttribute('scale', '0');
      filterEl.append(turbEl, dispEl);
      svgEl.appendChild(filterEl);
      wrap.appendChild(svgEl);

      // Etiqueta discreta del preset activo arriba
      const topLabel = document.createElement('div');
      topLabel.style.cssText = 'position:absolute;top:28px;left:50%;transform:translateX(-50%);font-family:"JetBrains Mono",monospace;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.58);padding:5px 14px;border-radius:999px;border:1px solid rgba(255,255,255,0.14);background:rgba(255,255,255,0.04);';
      wrap.appendChild(topLabel);

      // Escenario de texto central (clic para repetir animación)
      const textHost = document.createElement('div');
      textHost.style.cssText = 'font-family:Inter,system-ui,-apple-system,sans-serif;font-size:clamp(30px,5.6vw,74px);font-weight:700;letter-spacing:-0.03em;color:#ffffff;text-align:center;line-height:1.12;max-width:min(90vw,920px);cursor:pointer;perspective:800px;';
      textHost.title = 'Clic para repetir animación';
      textHost.onclick = () => runPreset(currentIdx);
      wrap.appendChild(textHost);

      // Barra de 37 puntos exactamente como en la web original (role="group" aria-label="Preset demo")
      const dotsBar = document.createElement('div');
      dotsBar.setAttribute('role', 'group');
      dotsBar.setAttribute('aria-label', 'Preset demo');
      dotsBar.style.cssText = 'position:absolute;bottom:clamp(108px,14vh,148px);left:50%;transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:5px;max-width:90vw;';

      const dotBtns = PRESETS.map((key, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', cap(key));
        b.title = `${String(idx + 1).padStart(2, '0')} · ${cap(key)}`;
        b.style.cssText = 'display:block;flex-shrink:0;width:11px;height:11px;padding:0;margin:0;border:none;border-radius:50%;background:#ffffff;opacity:0.16;cursor:pointer;transition:opacity 0.2s ease,transform 0.2s ease;';
        b.onmouseenter = () => { if (idx !== currentIdx) b.style.opacity = '0.55'; };
        b.onmouseleave = () => { if (idx !== currentIdx) b.style.opacity = '0.16'; };
        b.onclick = () => {
          autoPlay = false;
          if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF';
          clearInterval(autoId);
          runPreset(idx);
        };
        dotsBar.appendChild(b);
        return b;
      });
      wrap.appendChild(dotsBar);

      stage.appendChild(wrap);

      let selectEl = null;
      let autoBtnEl = null;

      function runPreset(idx) {
        currentIdx = (idx + PRESETS.length) % PRESETS.length;
        const key = PRESETS[currentIdx];
        const D = { ...DEFAULTS, ...PRESET_DEFS[key] };
        cancelAnimationFrame(raf);

        topLabel.textContent = `${String(currentIdx + 1).padStart(2, '0')} / ${PRESETS.length} · ${cap(key)}`;
        dotBtns.forEach((b, i) => {
          const act = i === currentIdx;
          b.setAttribute('aria-pressed', String(act));
          b.style.opacity = act ? '1' : '0.16';
          b.style.transform = act ? 'scale(1.22)' : 'scale(1)';
        });
        if (selectEl) selectEl.value = String(currentIdx);

        // Configurar filtro SVG si es Liquid / Dissolve / Melt
        const useDistort = isSvgDistort(D.effect);
        if (useDistort) {
          turbEl.setAttribute('baseFrequency', freqOf(D.detail, D.effect));
          turbEl.setAttribute('numOctaves', D.effect === 'liquid' ? '2' : '1');
          dispEl.setAttribute('scale', String(D.amount));
          textHost.style.filter = `url(#${filterId})`;
        } else {
          dispEl.setAttribute('scale', '0');
          textHost.style.filter = 'none';
        }

        // Dividir texto en líneas -> unidades (línea, palabra o carácter)
        textHost.innerHTML = '';
        const lines = phrase.split('\n');
        const unitObjs = [];
        let unitCounter = 0;

        const isChroma = D.effect === 'chroma';
        const isShine = D.effect === 'shine';
        const isNeon = D.effect === 'neon';
        const isWipe = D.effect === 'wipe';
        const isScramble = D.effect === 'scramble';
        const isType = D.effect === 'type';

        const makeUnit = (txt) => {
          const seed = unitCounter++;
          const span = document.createElement('span');
          span.style.display = 'inline-block';
          span.style.transformOrigin = ORIGINS[D.origin] || '50% 50%';
          span.style.willChange = 'transform, filter, opacity';
          span.textContent = txt;
          unitObjs.push({ span, text: txt, seed });
          if (D.clip) {
            const mask = document.createElement('span');
            mask.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:0.15em;margin-bottom:-0.15em;';
            mask.appendChild(span);
            return mask;
          }
          return span;
        };

        lines.forEach((line) => {
          const lineDiv = document.createElement('div');
          lineDiv.style.cssText = 'display:block;white-space:pre-wrap;';
          if (D.splitBy === 'line') {
            lineDiv.appendChild(makeUnit(line));
          } else {
            const parts = line.split(/(\s+)/).filter((p) => p.length > 0);
            parts.forEach((part) => {
              if (/^\s+$/.test(part)) {
                const sp = document.createElement('span');
                sp.textContent = part;
                lineDiv.appendChild(sp);
              } else if (D.splitBy === 'character') {
                const wordWrap = document.createElement('span');
                wordWrap.style.cssText = 'display:inline-block;white-space:nowrap;';
                for (const ch of [...part]) wordWrap.appendChild(makeUnit(ch));
                lineDiv.appendChild(wordWrap);
              } else {
                lineDiv.appendChild(makeUnit(part));
              }
            });
          }
          textHost.appendChild(lineDiv);
        });

        const total = unitObjs.length;
        const easeCss = EASINGS[D.easing] || EASINGS.smooth;

        // Estado inicial ("hidden") exacto por unidad
        unitObjs.forEach((u) => {
          u.ord = orderIdx(u.seed, total, D.order);
          const jitter = (k) => (hash01(u.seed * 3 + k) - 0.5) * 2;
          const x = D.x + (D.chaos && !D.clip ? jitter(1) * D.chaos * 240 : 0);
          const yVal = D.clip ? `${D.y}%` : `${D.y + (D.chaos ? jitter(2) * D.chaos * 200 : 0)}px`;
          const rot = D.rotate + (D.chaos ? jitter(3) * D.chaos * 160 : 0);

          u.span.style.transition = 'none';
          u.span.style.opacity = String(D.opacity);
          u.span.style.transform = `perspective(800px) translate3d(${x}px, ${yVal}, ${D.z}px) scale(${D.scale}) scaleX(${D.scaleX}) scaleY(${D.scaleY}) rotate(${rot}deg) rotateX(${D.rotateX}deg) rotateY(${D.rotateY}deg) skewX(${D.skewX}deg)`;
          if (D.blur || isShine || isNeon) {
            u.span.style.filter = filterStr(D.blur, isShine ? D.amount : 1, isNeon ? D.amount : 0);
          }
          if (isChroma) u.span.style.textShadow = chromaStr(D.amount, 0.9);
          if (isWipe) u.span.style.clipPath = wipePoly(false, D.amount);
          if (isType) u.span.style.visibility = 'hidden';
        });

        // Forzar reflow y lanzar estado final ("visible")
        void textHost.offsetWidth;
        requestAnimationFrame(() => {
          unitObjs.forEach((u) => {
            const delayMs = Math.round(u.ord * D.stagger * 1000);
            const durMs = Math.max(10, Math.round(D.duration * 1000));
            u.span.style.transition = `transform ${durMs}ms ${easeCss} ${delayMs}ms, opacity ${durMs}ms ${easeCss} ${delayMs}ms, filter ${durMs}ms ${easeCss} ${delayMs}ms, text-shadow ${durMs}ms ${easeCss} ${delayMs}ms, clip-path ${durMs}ms ${easeCss} ${delayMs}ms`;
            u.span.style.opacity = '1';
            u.span.style.transform = 'perspective(800px) translate3d(0px, 0px, 0px) scale(1) scaleX(1) scaleY(1) rotate(0deg) rotateX(0deg) rotateY(0deg) skewX(0deg)';
            if (D.blur || isShine || isNeon) u.span.style.filter = filterStr(0, 1, 0);
            if (isChroma) u.span.style.textShadow = chromaStr(0, 0);
            if (isWipe) u.span.style.clipPath = wipePoly(true, D.amount);
          });
        });

        // Bucle rAF para Scramble, Type y SVG Liquid/Dissolve/Melt
        if (isScramble || isType || useDistort) {
          const t0 = performance.now();
          const totalDur = D.duration + D.stagger * total;
          const tick = () => {
            const elapsed = (performance.now() - t0) / 1000;
            if (useDistort) {
              const p = Math.min(elapsed / Math.max(totalDur, 0.01), 1);
              dispEl.setAttribute('scale', String((D.amount * ((1 - p) ** D.settle)).toFixed(2)));
            }
            if (isScramble || isType) {
              unitObjs.forEach((u) => {
                const revealAt = u.ord * D.stagger;
                if (elapsed >= revealAt) {
                  u.span.style.visibility = 'visible';
                  if (u.span.textContent !== u.text) u.span.textContent = u.text;
                } else if (isType) {
                  u.span.style.visibility = 'hidden';
                } else {
                  const r = Math.floor(elapsed / 0.045) + u.ord;
                  u.span.textContent = SCRAMBLE_CHARS[Math.floor(hash01(r) * SCRAMBLE_CHARS.length)];
                }
              });
            }
            if (elapsed < totalDur + 0.15) raf = requestAnimationFrame(tick);
            else if (useDistort) dispEl.setAttribute('scale', '0');
          };
          raf = requestAnimationFrame(tick);
        }
      }

      const startAuto = () => {
        clearInterval(autoId);
        if (!autoPlay) return;
        autoId = setInterval(() => runPreset(currentIdx + 1), 2400);
      };

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.value = phrase.replace(/\n/g, ' / ');
        inp.placeholder = 'Escribe tu frase (usa / para salto de línea)';
        inp.style.cssText = 'width:100%;padding:6px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => {
          const raw = inp.value.trim();
          phrase = raw ? raw.replace(/\s*\/\s*/g, '\n') : 'Text animations that\nyou’re gonna remember.';
          runPreset(currentIdx);
        };
        extraControls.appendChild(inp);

        // Selector desplegable con los 37 presets por nombre
        selectEl = document.createElement('select');
        selectEl.style.cssText = 'width:100%;padding:6px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:#0f172a;color:#f8fafc;font-size:11.5px;outline:none;cursor:pointer;';
        PRESETS.forEach((k, i) => {
          const opt = document.createElement('option');
          opt.value = String(i);
          opt.textContent = `${String(i + 1).padStart(2, '0')} · ${cap(k)}`;
          selectEl.appendChild(opt);
        });
        selectEl.onchange = () => {
          autoPlay = false;
          if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF';
          clearInterval(autoId);
          runPreset(Number(selectEl.value));
        };
        extraControls.appendChild(selectEl);

        const prevB = document.createElement('button');
        prevB.textContent = '‹ Anterior';
        prevB.onclick = () => { autoPlay = false; if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF'; clearInterval(autoId); runPreset(currentIdx - 1); };
        const nextB = document.createElement('button');
        nextB.textContent = 'Siguiente ›';
        nextB.onclick = () => { autoPlay = false; if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF'; clearInterval(autoId); runPreset(currentIdx + 1); };
        const repB = document.createElement('button');
        repB.textContent = '↻ Repetir';
        repB.onclick = () => runPreset(currentIdx);
        autoBtnEl = document.createElement('button');
        autoBtnEl.textContent = '▶ Auto-Play: ON';
        autoBtnEl.onclick = () => {
          autoPlay = !autoPlay;
          autoBtnEl.textContent = autoPlay ? '▶ Auto-Play: ON' : '⏸ Auto-Play: OFF';
          startAuto();
        };
        extraControls.append(prevB, nextB, repB, autoBtnEl);
      }

      const onKey = (e) => {
        if (document.activeElement?.tagName === 'INPUT') return;
        if (e.key === 'ArrowRight') { autoPlay = false; if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF'; clearInterval(autoId); runPreset(currentIdx + 1); }
        else if (e.key === 'ArrowLeft') { autoPlay = false; if (autoBtnEl) autoBtnEl.textContent = '⏸ Auto-Play: OFF'; clearInterval(autoId); runPreset(currentIdx - 1); }
      };
      addEventListener('keydown', onKey);

      runPreset(0);
      startAuto();
      return () => {
        clearInterval(autoId);
        cancelAnimationFrame(raf);
        removeEventListener('keydown', onKey);
        wrap.remove();
      };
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

  // 6. Animated ASCII Art (Port 1:1 exacto de Animated ASCII Generator: color real por buckets, distorsión orgánica al cursor, flicker vivo y titular amarillo)
  {
    id: 'animated-ascii-art',
    name: 'Animated ASCII Art',
    category: 'typography',
    catLabel: 'Tipografía · ASCII Vivo 1:1',
    desc: 'Port 1:1 de Animated ASCII Generator: convierte fotos reales en una matriz ASCII viva a todo color con distorsión fluida al pasar el cursor, flicker orgánico y subida de imagen propia.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      const CHARS = ' .:-=+*#%@';
      const maxCharIdx = CHARS.length - 1;
      const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

      let charSize = 13;
      let useSourceColor = true;
      let flickerIntensity = 0.22;
      let flickerSpeed = 1.0;
      let contrast = 1.18;
      let brightness = 1.08;
      let distortSpread = 320;
      let distortStrength = 1.55;
      let distortSoftness = 0.6;
      let pointerSmoothing = 0.16;

      const PHOTO_LIST = [LANDSCAPE_PHOTOS[6], LANDSCAPE_PHOTOS[1], LANDSCAPE_PHOTOS[5], LANDSCAPE_PHOTOS[8], LANDSCAPE_PHOTOS[3], LANDSCAPE_PHOTOS[0]];
      let photoIdx = 0;
      let activeImg = null;
      const loadPhoto = (url) => {
        const im = new Image();
        im.onload = () => { activeImg = im; };
        im.src = url;
      };
      loadPhoto(PHOTO_LIST[photoIdx]);

      // Titular amarillo editorial superpuesto como en el vídeo original (toggleable)
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;z-index:4;text-align:center;padding:24px;';
      overlay.innerHTML = `
        <div style="font-family:Impact,'Arial Narrow','Inter',sans-serif;font-weight:900;font-size:clamp(40px,7.2vw,108px);line-height:0.94;letter-spacing:-0.015em;color:#E9C200;text-transform:uppercase;text-shadow:0 8px 34px rgba(0,0,0,0.72);">
          ANIMATED<br/>ASCII GENERATOR
        </div>
      `;
      stage.appendChild(overlay);

      const off = document.createElement('canvas');
      const octx = off.getContext('2d', { willReadFrequently: true });
      const colorBuckets = new Map();

      const fileInput = document.createElement('input');
      fileInput.type = 'file'; fileInput.accept = 'image/*'; fileInput.style.display = 'none';
      stage.appendChild(fileInput);
      fileInput.onchange = (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        const url = URL.createObjectURL(f);
        const im = new Image();
        im.onload = () => { activeImg = im; URL.revokeObjectURL(url); };
        im.src = url;
      };

      const ptrTarget = { x: innerWidth * 0.5, y: innerHeight * 0.5, active: false };
      const ptrCur = { x: innerWidth * 0.5, y: innerHeight * 0.5, influence: 0 };
      const onMove = (e) => { ptrTarget.x = e.clientX; ptrTarget.y = e.clientY; ptrTarget.active = true; };
      const onLeave = () => { ptrTarget.active = false; };
      addEventListener('mousemove', onMove, { passive: true });
      document.addEventListener('mouseleave', onLeave);

      let w = innerWidth, h = innerHeight, dpr = 1;
      const resize = () => {
        w = Math.max(1, innerWidth);
        h = Math.max(1, innerHeight);
        dpr = Math.max(1, Math.min(1.5, devicePixelRatio || 1));
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      };
      resize();
      addEventListener('resize', resize);

      if (extraControls) {
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '↻ Otra foto';
        nextBtn.onclick = () => { photoIdx = (photoIdx + 1) % PHOTO_LIST.length; loadPhoto(PHOTO_LIST[photoIdx]); };

        const upBtn = document.createElement('button');
        upBtn.textContent = '🖼 Subir imagen';
        upBtn.onclick = () => fileInput.click();

        const colBtn = document.createElement('button');
        colBtn.textContent = '🎨 Color Foto';
        colBtn.classList.add('active');
        colBtn.onclick = () => {
          useSourceColor = !useSourceColor;
          colBtn.textContent = useSourceColor ? '🎨 Color Foto' : '🟡 Monocromo';
          colBtn.classList.toggle('active', useSourceColor);
        };

        let showTitle = true;
        const ttlBtn = document.createElement('button');
        ttlBtn.textContent = '✦ Título: ON';
        ttlBtn.classList.add('active');
        ttlBtn.onclick = () => {
          showTitle = !showTitle;
          overlay.style.opacity = showTitle ? '1' : '0';
          ttlBtn.textContent = showTitle ? '✦ Título: ON' : '✦ Título: OFF';
          ttlBtn.classList.toggle('active', showTitle);
        };
        extraControls.append(nextBtn, upBtn, colBtn, ttlBtn);
      }

      let raf = 0, lastNow = 0;
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dt = lastNow > 0 ? clamp((now - lastNow) / 1000, 1 / 120, 0.1) : 1 / 30;
        lastNow = now;

        const cellW = Math.max(1, charSize * 0.62);
        const cellH = Math.max(1, charSize);
        const cols = Math.max(1, Math.floor(w / cellW));
        const rows = Math.max(1, Math.floor(h / cellH));

        if (off.width !== cols || off.height !== rows) {
          off.width = cols;
          off.height = rows;
        }

        // Muestrear imagen real (cover-crop) o patrón de ondas si aún carga
        if (activeImg && activeImg.naturalWidth > 0) {
          const iw = activeImg.naturalWidth, ih = activeImg.naturalHeight;
          const ia = iw / ih, ca = cols / rows;
          let sx = 0, sy = 0, sw = iw, sh = ih;
          if (ia > ca) { sw = ih * ca; sx = (iw - sw) * 0.5; }
          else if (ia < ca) { sh = iw / ca; sy = (ih - sh) * 0.5; }
          octx.drawImage(activeImg, sx, sy, sw, sh, 0, 0, cols, rows);
        } else {
          const tt = now * 0.001 * flickerSpeed;
          const imgData = octx.createImageData(cols, rows);
          for (let i = 0; i < cols * rows; i++) {
            const cx = i % cols, cy = Math.floor(i / cols);
            const v = 0.5 + 0.5 * Math.sin(cx * 0.31 + cy * 0.21 + tt * 0.85 + Math.sin((cx + cy) * 0.07 + tt));
            const b = Math.round(v * 255);
            const p4 = i * 4;
            imgData.data[p4] = b * 0.7; imgData.data[p4 + 1] = b * 0.55; imgData.data[p4 + 2] = b; imgData.data[p4 + 3] = 255;
          }
          octx.putImageData(imgData, 0, 0);
        }

        const data = octx.getImageData(0, 0, cols, rows).data;

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = '#07070c';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.font = `700 ${charSize}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';

        // Suavizado del cursor y parámetros exactos de distorsión radial + remolino sinusoidal
        const smoothPos = 1 - (1 - pointerSmoothing) ** (dt * 60);
        const smoothInf = 1 - (1 - pointerSmoothing * 0.8) ** (dt * 60);
        ptrCur.influence += ((ptrTarget.active ? 1 : 0) - ptrCur.influence) * smoothInf;
        ptrCur.x += (ptrTarget.x - ptrCur.x) * smoothPos;
        ptrCur.y += (ptrTarget.y - ptrCur.y) * smoothPos;

        const spread = Math.max(cellW * 2, distortSpread);
        const spreadSq = spread * spread;
        const strength = distortStrength * ptrCur.influence;
        const hasDistort = strength > 0.002;
        const innerCut = Math.max(0, 1 - distortSoftness);
        const invRange = 1 / Math.max(1e-4, 1 - innerCut);
        const gaussK = 1 / (0.35 + distortSoftness * 0.65);

        const tSec = now * 0.001 * flickerSpeed;
        const px = ptrCur.x, py = ptrCur.y;

        if (useSourceColor) colorBuckets.forEach((arr) => { arr.length = 0; });
        else ctx.fillStyle = '#E9C200';

        for (let r = 0; r < rows; r++) {
          const baseY = r * cellH;
          for (let c = 0; c < cols; c++) {
            const p4 = (r * cols + c) * 4;
            const cr = data[p4], cg = data[p4 + 1], cb = data[p4 + 2];
            let lum = (0.2126 * cr + 0.7152 * cg + 0.0722 * cb) / 255;
            lum = clamp(((lum - 0.5) * contrast + 0.5) * brightness, 0, 1);

            const baseX = c * cellW;
            let drawX = baseX, drawY = baseY;

            if (hasDistort) {
              const dx = baseX + cellW * 0.5 - px;
              const dy = baseY + cellH * 0.5 - py;
              const dSq = dx * dx + dy * dy;
              if (dSq < spreadSq) {
                const dist = Math.sqrt(dSq);
                const nr = dist / spread;
                const ss = clamp((nr - innerCut) * invRange, 0, 1);
                const fade = 1 - ss * ss * (3 - 2 * ss);
                const gd = nr * gaussK;
                const f = fade * Math.exp(-(gd * gd));
                const ux = dist > 1e-4 ? dx / dist : 0;
                const uy = dist > 1e-4 ? dy / dist : 0;
                const push = f * strength * cellW * 1.15;
                const swirl = Math.sin(tSec * 1.2 + c * 0.16 - r * 0.14) * f * strength;
                drawX += ux * push - uy * swirl * cellW * 0.4;
                drawY += uy * push + ux * swirl * cellH * 0.4;
              }
            }

            // Onda de luminancia + micro-flicker orgánico
            const wave = Math.sin(tSec * 0.9 + c * 0.37 + r * 0.23) * 0.5 + 0.5;
            lum = clamp(lum + (wave - 0.5) * 0.14 * flickerIntensity, 0, 1);
            const hVal = Math.sin((c + 1) * 12.9898 + (r + 1) * 78.233 + tSec * 3.11) * 43758.5453;
            const noise = hVal - Math.floor(hVal);
            lum = clamp(lum + (noise - 0.5) * 0.09 * flickerIntensity, 0, 1);

            let ci = Math.floor(lum * maxCharIdx);
            if (Math.random() < flickerIntensity * 0.015) ci = clamp(ci + (noise > 0.5 ? 1 : -1), 0, maxCharIdx);
            const ch = CHARS[ci] || ' ';
            if (ch === ' ') continue;

            if (useSourceColor) {
              const gain = 1 + (wave - 0.5) * 0.12 * flickerIntensity;
              // Realce sutil de tonos oscuros para que la matriz ASCII nunca quede vacía
              const qr = Math.round(clamp(Math.round(cr * gain + 26), 0, 255) / 32) * 32;
              const qg = Math.round(clamp(Math.round(cg * gain + 22), 0, 255) / 32) * 32;
              const qb = Math.round(clamp(Math.round(cb * gain + 44), 0, 255) / 32) * 32;
              const key = `${qr},${qg},${qb}`;
              let bucket = colorBuckets.get(key);
              if (!bucket) { bucket = []; colorBuckets.set(key, bucket); }
              bucket.push(ch, drawX, drawY);
            } else {
              ctx.fillText(ch, drawX, drawY);
            }
          }
        }

        if (useSourceColor) {
          colorBuckets.forEach((arr, key) => {
            if (arr.length === 0) return;
            ctx.fillStyle = `rgb(${key})`;
            for (let i = 0; i < arr.length; i += 3) {
              ctx.fillText(arr[i], arr[i + 1], arr[i + 2]);
            }
          });
        }
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseleave', onLeave);
        overlay.remove();
        fileInput.remove();
      };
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
