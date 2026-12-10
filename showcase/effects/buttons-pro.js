// Pack modular: 14 Botones & Micro-interacciones 1:1 (WebGL Torus, Canvas Particles, Tactical, Wave, Magnetic, Bloom, Shader, Fluid, NovaGlow, GlassBack, CamoLiquid, LiquidMetal Chrome, EyeGlow Iris & Newsletter Pulse)
import { LANDSCAPE_PHOTOS, PORTRAIT_PHOTOS } from './gallery-media.js';

function createBtnStage(stage, badgeText, titleText, subText, bgCss = 'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 72%)') {
  const wrap = document.createElement('div');
  wrap.style.cssText = `position:absolute;inset:0;background:${bgCss};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:24px;overflow:hidden;user-select:none;font-family:Inter,system-ui,-apple-system,sans-serif;`;
  const head = document.createElement('div');
  head.style.cssText = 'text-align:center;pointer-events:none;z-index:2;';
  head.innerHTML = `
    <div style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:0.22em;text-transform:uppercase;color:#a1a1aa;margin-bottom:6px;">${badgeText}</div>
    <h2 style="font-size:clamp(24px,3.6vw,40px);font-weight:800;letter-spacing:-0.03em;color:#f4f3ef;margin:0;">${titleText}</h2>
    <p style="font-size:12.5px;color:#8e9099;margin:6px 0 0;">${subText}</p>
  `;
  const slot = document.createElement('div');
  slot.style.cssText = 'position:relative;z-index:3;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:22px;';
  wrap.append(head, slot);
  stage.appendChild(wrap);
  return { wrap, head, slot };
}

export const BUTTONS_PRO_EFFECTS = [
  // 1. Liquid Metal Orbit Button (WebGL Analytic Torus + Animated Chrome Edge 1:1)
  {
    id: 'liquid-metal-orbit-btn',
    name: 'Liquid Metal Orbit Button (WebGL)',
    category: 'buttons',
    catLabel: 'Botón · WebGL Metal Líquido 1:1',
    desc: 'Port 1:1 de LiquidMetalButton+: anillo toroidal de cromo líquido en WebGL alrededor del medallón, borde perimetral de mercurio animado con grosor fluido, estela especular reactiva al cursor y onda de liberación al soltar el clic.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'WEBGL ANALYTIC TORUS · LIQUID CHROME EDGE',
        'Liquid Metal Orbit Button',
        'Pasa el cursor para atraer el mercurio y la estela especular · Haz clic para lanzar la onda de liberación',
        'radial-gradient(circle at 50% 45%, #161820 0%, #090a0e 76%)'
      );
      slot.style.flexDirection = 'column';
      slot.style.gap = '28px';

      const styleEl = document.createElement('style');
      styleEl.textContent = `
        .mo-orbit{appearance:none;-webkit-appearance:none;text-decoration:none;isolation:isolate;-webkit-tap-highlight-color:transparent;touch-action:manipulation;position:relative;display:inline-flex;width:max-content;min-height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer;border-radius:100px;font-family:Inter,system-ui,-apple-system,sans-serif;}
        .mo-orbit *{box-sizing:border-box;}
        .mo-orbit .orb-face{isolation:isolate;display:flex;flex:1;min-width:0;align-items:center;justify-content:center;gap:14px;padding:8px 26px 8px 8px;position:relative;border-radius:100px;box-shadow:0 14px 30px -12px rgba(0,0,0,0.42);backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);transform:translateY(0);transition:transform 180ms cubic-bezier(.2,.8,.2,1),filter 180ms ease;}
        .mo-orbit[data-pressed=true] .orb-face{transform:translateY(1px) scale(.988);}
        .mo-orbit .orb-medallion{width:62px;height:62px;flex-shrink:0;position:relative;display:grid;place-items:center;border-radius:50%;transform:scale(1);transition:transform 160ms cubic-bezier(.2,.8,.2,1);}
        .mo-orbit[data-pressed=true] .orb-medallion{transform:scale(.975);}
        .mo-orbit .orb-layer{position:absolute;inset:0;border-radius:inherit;pointer-events:none;}
        .mo-orbit .orb-wake{opacity:0;transition:opacity 260ms ease;background:radial-gradient(ellipse 42% 120% at var(--orb-wake-x,50%) var(--orb-wake-y,50%),var(--orb-hover-core,rgba(240,249,255,.30)),var(--orb-hover-mid,rgba(167,203,255,.10)) 42%,transparent 76%);box-shadow:inset 0 0 16px var(--orb-hover-shadow,rgba(216,233,255,.10));}
        .mo-orbit[data-active=true] .orb-wake{opacity:.72;}
        .mo-orbit .orb-edge{padding:var(--orb-edge-top,3.2px) var(--orb-edge-right,3.2px) var(--orb-edge-bottom,3.2px) var(--orb-edge-left,3.2px);background:radial-gradient(ellipse at var(--orb-light-x,24%) var(--orb-light-y,14%),rgba(255,255,255,.88),transparent 38%),conic-gradient(from var(--orb-phase,-55deg) at var(--orb-pool-x,48%) var(--orb-pool-y,52%),#8995a6 0deg,#e6f0ff 21deg,#101621 42deg,#445268 56deg,#fff 68deg,#fff 80deg,#80b8ff 88deg,#181e2b 99deg,#cbd7e8 137deg,#69788e 163deg,#0a111b 183deg,#eff8ff 210deg,#fff 224deg,#f4b777 232deg,#283a54 242deg,#a6b6cc 275deg,#e9f3ff 300deg,#192434 327deg,#8995a6 360deg);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;}
        .mo-orbit .orb-edge-glow{filter:blur(3.5px);opacity:.42;}
        .mo-orbit .orb-edge-ridge{padding:.8px;background:conic-gradient(from var(--orb-counter,75deg),#fff 0deg,#d6e3f5 24deg,#0c1524 70deg,#fff 112deg,#80b8ff 131deg,#112034 166deg,#fff 205deg,#fff 239deg,#f4b777 252deg,#131c2d 284deg,#bacadd 334deg,#fff 360deg);opacity:1;}
        .mo-orbit .orb-hover-edge{padding:var(--orb-edge-top,3.2px) var(--orb-edge-right,3.2px) var(--orb-edge-bottom,3.2px) var(--orb-edge-left,3.2px);background:radial-gradient(ellipse 64% 170% at var(--orb-wake-x,50%) var(--orb-wake-y,50%),var(--orb-hover-edge,rgba(255,255,255,.98)),transparent 56%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;opacity:0;transition:opacity 220ms ease;}
        .mo-orbit[data-active=true] .orb-hover-edge{opacity:.76;}
      `;
      wrap.appendChild(styleEl);

      const vs = 'attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}';
      const fs = `
        precision highp float;
        varying vec2 uv;
        uniform float time, pixels, tube, flow, dispersion, glow, warmth, hover, hoverTone, hoverIntensity, press, response, release;
        uniform vec2 pointer;
        const float PI=3.14159265;
        float pool(float a,float b,float sharp){return exp((cos(a-b)-1.)*sharp);}
        float studio(vec3 r,float a,float q,float shift){
          float f=sin(a*2.-time*.53)+.28*sin(3.*a+time*.31)+q*.52+r.z*.12+shift;
          float main=smoothstep(-.5,-.28,f)-smoothstep(.37,.57,f);
          float strip=smoothstep(.84,.95,f);
          float curve=.5+.5*r.z;
          return .12+.75*main+.65*strip+.12*curve;
        }
        void main(){
          vec2 p=(vec2(uv.x,1.-uv.y)*2.-1.)*1.2;
          float r=max(length(p),.0001);
          float a=atan(p.y,p.x);
          float phase=time*.65;
          float aim=atan(pointer.y+.0001,pointer.x+.0001);
          float attraction=pool(a,aim,2.8)*hover;
          float wave=sin(3.*a-release*11.)*sin(PI*release)*exp(-release*2.7);
          float rip=flow*(.010*sin(3.*a-phase*1.3)+.006*sin(5.*a+phase*.8));
          float radius=.81+rip+attraction*.018*response-press*.012*response+wave*.035*response;
          float width=tube*(1.+flow*.16*sin(2.*a-phase)+attraction*.19*response+press*.24*response);
          float q=(r-radius)/max(width,.018);
          float aa=2.64/max(pixels,1.);
          float coverage=1.-smoothstep(width-aa,width+aa,abs(r-radius));
          float z=sqrt(max(.0001,1.-clamp(q*q,0.,1.)));
          vec2 tangent=vec2(-p.y,p.x)/r;
          vec3 normal=normalize(vec3(p/r*clamp(q,-1.,1.)+tangent*(.10*flow*sin(3.*a-phase)+wave*.35),z));
          vec3 reflected=reflect(vec3(0.,0.,-1.),normal);
          float shift=dispersion*(.08+.13*pool(a,phase+.7,2.));
          vec3 chrome=vec3(studio(reflected,a,q,shift),studio(reflected,a,q,0.),studio(reflected,a,q,-shift));
          float hot=pool(a,phase-1.9,12.)+pool(a,-phase*.71+1.2,20.)*.7;
          chrome+=vec3(.75,.87,1.)*hot*pow(z,2.)*.72;
          float hoverCore=attraction*pow(z,4.)*hoverIntensity;
          vec3 hoverTarget=mix(vec3(.08,.12,.19),vec3(1.),step(0.,hoverTone));
          chrome=mix(chrome,hoverTarget,hoverCore*mix(.50,.46,step(0.,hoverTone)));
          chrome*=mix(vec3(1.),vec3(1.14,.96,.72),max(0.,warmth));
          chrome*=mix(vec3(1.),vec3(.78,.93,1.13),max(0.,-warmth));
          chrome=mix(chrome,vec3(.94,.98,1.),pow(abs(clamp(q,-1.,1.)),14.)*.38);
          float halo=exp(-pow((r-radius)/(width*2.8),2.))*hot*glow*.21*(1.-smoothstep(1.08,1.2,r));
          vec3 haloColor=mix(vec3(.65,.79,1.),vec3(1.,.88,.65),.5+.5*sin(a+phase));
          float alpha=coverage+(1.-coverage)*halo;
          vec3 col=clamp(chrome,0.,1.)*coverage+haloColor*(1.-coverage)*halo;
          gl_FragColor=vec4(col,alpha);
        }
      `;

      let warmth = 0;
      const instances = [];

      function buildOrbitBtn(variant, labelText, uid) {
        const isPearl = variant === 'pearl';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mo-orbit';
        btn.style.color = isPearl ? '#262C34' : '#F6F8FC';
        btn.style.setProperty('--orb-hover-core', isPearl ? 'rgba(24,36,58,.34)' : 'rgba(240,249,255,.30)');
        btn.style.setProperty('--orb-hover-mid', isPearl ? 'rgba(66,96,138,.16)' : 'rgba(167,203,255,.10)');
        btn.style.setProperty('--orb-hover-shadow', isPearl ? 'rgba(26,46,78,.18)' : 'rgba(216,233,255,.10)');
        btn.style.setProperty('--orb-hover-edge', isPearl ? 'rgba(21,34,57,.96)' : 'rgba(255,255,255,.98)');

        const gradId = `mo-chrome-${uid}`;
        const defsSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        defsSvg.setAttribute('width', '0');
        defsSvg.setAttribute('height', '0');
        defsSvg.style.cssText = 'position:absolute;pointer-events:none;';
        defsSvg.innerHTML = `<defs><linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(45 .5 .5)"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="28%" stop-color="#7A879B"/><stop offset="43%" stop-color="#D7E4F5"/><stop offset="54%" stop-color="#FFFFFF"/><stop offset="65%" stop-color="#FFFFFF"/><stop offset="84%" stop-color="#7A879B"/><stop offset="100%" stop-color="#FFFFFF"/></linearGradient></defs>`;
        const gradEl = defsSvg.querySelector('linearGradient');

        const face = document.createElement('span');
        face.className = 'orb-face';
        face.style.background = isPearl ? 'rgba(246,249,252,.94)' : 'rgba(21,24,30,.92)';

        const wake = document.createElement('span');
        wake.className = 'orb-layer orb-wake';
        const bevel = document.createElement('span');
        bevel.className = 'orb-layer';
        bevel.style.cssText = `opacity:.7;border:1px solid ${isPearl ? 'rgba(255,255,255,.92)' : 'rgba(234,241,255,.16)'};background:linear-gradient(145deg,rgba(255,255,255,.15),transparent 37%,rgba(255,255,255,.025) 70%,rgba(255,255,255,.09));box-shadow:inset 0 1px 2px rgba(255,255,255,.22),inset 0 -1px 3px rgba(0,0,0,.10);`;
        const edgeGlow = document.createElement('span');
        edgeGlow.className = 'orb-layer orb-edge orb-edge-glow';
        const edgeMain = document.createElement('span');
        edgeMain.className = 'orb-layer orb-edge';
        const edgeRidge = document.createElement('span');
        edgeRidge.className = 'orb-layer orb-edge orb-edge-ridge';
        const hoverEdge = document.createElement('span');
        hoverEdge.className = 'orb-layer orb-hover-edge';

        const med = document.createElement('span');
        med.className = 'orb-medallion';
        const disc = document.createElement('span');
        disc.style.cssText = 'position:absolute;inset:9.5%;border-radius:50%;background:linear-gradient(140deg,rgba(255,255,255,.12),transparent 48%,rgba(0,0,0,.18)),#353B43;box-shadow:inset 0 1px 3px rgba(255,255,255,.25),inset 0 -1px 3px rgba(0,0,0,.6),0 5px 8px -3px rgba(0,0,0,.38);';

        const canvas = document.createElement('canvas');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(74 * dpr);
        canvas.height = Math.round(74 * dpr);
        canvas.style.cssText = 'position:absolute;top:-10%;left:-10%;width:120%;height:120%;pointer-events:none;';

        const glyph = document.createElement('span');
        glyph.style.cssText = 'position:relative;display:grid;place-items:center;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4));';
        glyph.innerHTML = `<svg width="25" height="25" viewBox="0 0 24 24" fill="none"><path d="M12 1.8C14.2 8.7 15.3 9.8 22.2 12 15.3 14.2 14.2 15.3 12 22.2 9.8 15.3 8.7 14.2 1.8 12 8.7 9.8 9.8 8.7 12 1.8Z" fill="url(#${gradId})"/></svg>`;

        med.append(disc, canvas, glyph);

        const lbl = document.createElement('span');
        lbl.textContent = labelText;
        lbl.style.cssText = 'font-size:19px;font-weight:500;letter-spacing:-0.025em;line-height:1.2em;position:relative;white-space:nowrap;';

        face.append(wake, bevel, edgeGlow, edgeMain, edgeRidge, hoverEdge, med, lbl);
        btn.append(defsSvg, face);
        slot.appendChild(btn);

        const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
        let u = {};
        if (gl) {
          const cS = (t, src) => { const sh = gl.createShader(t); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
          const prog = gl.createProgram();
          gl.attachShader(prog, cS(gl.VERTEX_SHADER, vs));
          gl.attachShader(prog, cS(gl.FRAGMENT_SHADER, fs));
          gl.linkProgram(prog);
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'position');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          ['time', 'pixels', 'tube', 'flow', 'dispersion', 'glow', 'warmth', 'hover', 'hoverTone', 'hoverIntensity', 'press', 'response', 'release', 'pointer'].forEach((k) => {
            u[k] = gl.getUniformLocation(prog, k);
          });
        }

        const st = {
          hover: 0, hoverT: 0, press: 0, pressT: 0, release: 1,
          x: -0.5, y: -0.5, tx: -0.5, ty: -0.5,
          sx: 0.5, sy: 0.5, tsx: 0.5, tsy: 0.5,
          phase: isPearl ? 2.6 : 1.4,
        };

        const updatePointer = (e) => {
          const cb = canvas.getBoundingClientRect();
          const px = ((e.clientX - cb.left) / Math.max(1, cb.width)) * 2 - 1;
          const py = ((e.clientY - cb.top) / Math.max(1, cb.height)) * 2 - 1;
          const len = Math.max(1, Math.hypot(px, py));
          st.tx = px / len;
          st.ty = py / len;
          const fb = btn.getBoundingClientRect();
          st.tsx = Math.min(1, Math.max(0, (e.clientX - fb.left) / Math.max(1, fb.width)));
          st.tsy = Math.min(1, Math.max(0, (e.clientY - fb.top) / Math.max(1, fb.height)));
        };

        btn.onpointerenter = (e) => { st.hoverT = 1; btn.setAttribute('data-active', 'true'); updatePointer(e); };
        btn.onpointermove = updatePointer;
        btn.onpointerleave = () => { st.hoverT = 0; st.pressT = 0; btn.setAttribute('data-active', 'false'); btn.setAttribute('data-pressed', 'false'); };
        btn.onpointerdown = (e) => { updatePointer(e); st.pressT = 1; btn.setAttribute('data-pressed', 'true'); };
        btn.onpointerup = () => { st.pressT = 0; st.release = 0; btn.setAttribute('data-pressed', 'false'); };

        instances.push({ btn, canvas, gl, u, st, gradEl, isPearl });
      }

      buildOrbitBtn('obsidian', 'Make it flow', 'dark');
      buildOrbitBtn('pearl', 'Make it flow', 'light');

      let lightBg = false;
      const applyBg = () => {
        if (lightBg) {
          wrap.style.background = '#e5e7ef';
          head.querySelector('h2').style.color = '#18181b';
          head.querySelector('p').style.color = '#52525b';
          head.querySelector('div').style.color = '#71717a';
        } else {
          wrap.style.background = 'radial-gradient(circle at 50% 45%, #161820 0%, #090a0e 76%)';
          head.querySelector('h2').style.color = '#f4f3ef';
          head.querySelector('p').style.color = '#8e9099';
          head.querySelector('div').style.color = '#a1a1aa';
        }
      };

      if (extraControls) {
        const bgBtn = document.createElement('button');
        bgBtn.textContent = '☀️ Fondo Claro';
        bgBtn.onclick = () => {
          lightBg = !lightBg;
          bgBtn.textContent = lightBg ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
          bgBtn.classList.toggle('active', lightBg);
          applyBg();
        };
        extraControls.appendChild(bgBtn);

        [
          { n: '❄️ Cromo Frío', w: -0.6 },
          { n: '⚪ Plata Neutro', w: 0 },
          { n: '✨ Oro Cálido', w: 0.85 },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 1) b.classList.add('active');
          b.onclick = () => {
            warmth = m.w;
            extraControls.querySelectorAll('button').forEach((x) => { if (x !== bgBtn) x.classList.remove('active'); });
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0, last = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dt = Math.min(0.05, (now - last) * 0.001);
        last = now;
        const k = 1 - Math.exp(-dt * 10);
        const kp = 1 - Math.exp(-dt * 18);

        for (const inst of instances) {
          const { btn, canvas, gl, u, st, gradEl, isPearl } = inst;
          st.hover += (st.hoverT - st.hover) * k;
          st.press += (st.pressT - st.press) * kp;
          st.x += (st.tx - st.x) * k;
          st.y += (st.ty - st.y) * k;
          st.sx += (st.tsx - st.sx) * k;
          st.sy += (st.tsy - st.sy) * k;
          if (st.release < 1) st.release = Math.min(1, st.release + dt * 1.35);
          st.phase += dt * 0.8;

          if (gl) {
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform1f(u.time, st.phase);
            gl.uniform1f(u.pixels, canvas.width);
            gl.uniform1f(u.tube, 5.2 / 62);
            gl.uniform1f(u.flow, 0.65);
            gl.uniform1f(u.dispersion, 0.65);
            gl.uniform1f(u.glow, 0.5);
            gl.uniform1f(u.warmth, warmth);
            gl.uniform1f(u.hover, st.hover * 0.7);
            gl.uniform1f(u.hoverTone, isPearl ? -1 : 1);
            gl.uniform1f(u.hoverIntensity, 0.72);
            gl.uniform1f(u.press, st.press);
            gl.uniform1f(u.response, 0.65);
            gl.uniform1f(u.release, st.release);
            gl.uniform2f(u.pointer, st.x, st.y);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
          }

          const edgePhase = st.phase;
          btn.style.setProperty('--orb-phase', `${edgePhase * 46 - 85}deg`);
          btn.style.setProperty('--orb-counter', `${-edgePhase * 31 + 75}deg`);
          btn.style.setProperty('--orb-pool-x', `${50 + Math.sin(edgePhase * 0.73) * 16 * 0.75}%`);
          btn.style.setProperty('--orb-pool-y', `${50 + Math.cos(edgePhase * 0.57) * 22 * 0.75}%`);
          const pull = st.hover * 0.7 * 0.72;
          const lightX = 50 + Math.cos(edgePhase * 0.91) * 48;
          const lightY = 50 + Math.sin(edgePhase * 0.91) * 48;
          btn.style.setProperty('--orb-light-x', `${lightX + (st.sx * 100 - lightX) * pull}%`);
          btn.style.setProperty('--orb-light-y', `${lightY + (st.sy * 100 - lightY) * pull}%`);
          btn.style.setProperty('--orb-wake-x', `${st.sx * 100}%`);
          btn.style.setProperty('--orb-wake-y', `${st.sy * 100}%`);
          ['top', 'right', 'bottom', 'left'].forEach((side, idx) => {
            const pooling = 1 + Math.sin(edgePhase * 1.13 + idx * Math.PI * 0.5) * 0.28 * 0.75;
            btn.style.setProperty(`--orb-edge-${side}`, `${3.2 * pooling}px`);
          });
          const shift = Math.sin(st.phase * 0.8) * 35;
          gradEl?.setAttribute('gradientTransform', `rotate(${45 + shift * 0.45} .5 .5)`);
        }
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 2. Particle Disintegrate Button (Codrops 1:1 — 12 Presets Grid)
  {
    id: 'particle-disintegrate-btn',
    name: 'Particle Disintegrate Button',
    category: 'buttons',
    catLabel: 'Botón · Partículas Canvas 2D 1:1',
    desc: 'Port 1:1 de los 12 presets de desintegración y reconstrucción en partículas Canvas 2D (Circles, Triangles & Squares · Fill & Stroke) con barrido por doble transformación y curvas Codrops.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'CANVAS 2D · 12 PRESETS DISINTEGRATION',
        'Particle Disintegrate Button',
        'Haz clic en cualquier botón (o varios a la vez) para desintegrarlo y verlo reconstruirse desde partículas',
        'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 76%)'
      );
      wrap.style.gap = '22px';

      const baseP = { shape: 'circle', drawStyle: 'fill', duration: 1000, easing: 'easeInOutCubic', size: 3, speed: 4, randomSpeed: true, amount: 3, oscillation: 20 };
      const GRID_PRESETS = [
        // Row 1
        { label: 'Circles · Classic', ...baseP },
        { label: 'Circles · Wave', ...baseP, duration: 500, easing: 'easeOutQuad', speed: 0.1, randomSpeed: false, amount: 10, oscillation: 80 },
        { label: 'Triangles · Drift', ...baseP, shape: 'triangle', drawStyle: 'stroke', duration: 1400, size: 5, speed: 1.5, randomSpeed: false, oscillation: 15 },
        // Row 2
        { label: 'Circles · Calm', ...baseP, size: 4, speed: 1, randomSpeed: false, amount: 1.5, oscillation: 1 },
        { label: 'Circles · Stream', ...baseP, duration: 1200, easing: 'easeInCubic', size: 4, speed: 0.4, randomSpeed: false, amount: 8, oscillation: 1 },
        { label: 'Triangles · Fast', ...baseP, shape: 'triangle', duration: 800, easing: 'easeOutSine', size: 3, speed: 3, randomSpeed: false, amount: 7, oscillation: 1 },
        // Row 3
        { label: 'Circles · Burst', ...baseP, duration: 1300, easing: 'easeInExpo', size: 3, speed: 1, randomSpeed: false, amount: 10, oscillation: 1 },
        { label: 'Circles · Rings', ...baseP, drawStyle: 'stroke', duration: 1200, easing: 'easeOutSine', speed: 0.7, randomSpeed: false, amount: 3, oscillation: 5 },
        { label: 'Squares · Blocks', ...baseP, shape: 'rectangle', duration: 500, easing: 'easeOutQuad', size: 8 },
        // Row 4
        { label: 'Circles · Expo', ...baseP, duration: 1000, easing: 'easeInExpo' },
        { label: 'Triangles · Bold', ...baseP, shape: 'triangle', easing: 'easeOutQuart', size: 6, amount: 4, oscillation: 2 },
        { label: 'Squares · Frames', ...baseP, shape: 'rectangle', drawStyle: 'stroke', duration: 600, easing: 'codropsBezier', size: 15, amount: 2, oscillation: 5 },
      ];

      const clamp01 = (v) => Math.max(0, Math.min(1, v));
      const rand = (a, b) => a + Math.random() * (b - a);
      const bez = (t, p1, p2) => { const inv = 1 - t; return 3 * inv * inv * t * p1 + 3 * inv * t * t * p2 + t * t * t; };
      const cubicBez = (p, x1, y1, x2, y2) => {
        let lo = 0, hi = 1, t = p;
        for (let i = 0; i < 12; i++) { if (bez(t, x1, x2) < p) lo = t; else hi = t; t = (lo + hi) / 2; }
        return bez(t, y1, y2);
      };
      const easeFn = (name, p) => {
        const t = clamp01(p);
        if (name === 'easeOutQuart') return 1 - Math.pow(1 - t, 4);
        if (name === 'easeOutQuad') return 1 - (1 - t) * (1 - t);
        if (name === 'easeInExpo') return t === 0 ? 0 : Math.pow(2, 10 * t - 10);
        if (name === 'easeInCubic') return t * t * t;
        if (name === 'easeOutSine') return Math.sin((t * Math.PI) / 2);
        if (name === 'codropsBezier') return cubicBez(t, 0.2, 1, 0.7, 1);
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      };

      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(min(148px,41vw),1fr));gap:14px 16px;width:min(760px,92vw);max-height:52dvh;overflow-y:auto;padding:6px 4px;align-items:center;justify-content:center;';
      slot.appendChild(grid);

      let lightMode = false;
      let direction = 'left';
      const activeRafs = new Set();
      const activeTimers = new Set();
      const pillRefs = [];

      const getColors = () => lightMode
        ? { btnBg: '#121019', btnFg: '#ffffff', particle: '#121019' }
        : { btnBg: '#f4f3ef', btnFg: '#0c0c0f', particle: '#f4f3ef' };

      function drawParticle(ctx, pt, cfg, now) {
        const age = now - pt.born;
        const lifeP = clamp01(age / pt.life);
        const frameDist = age / (1000 / 60);
        const travel = pt.speed * frameDist;
        const wave = cfg.oscillation * Math.sin(frameDist * ((Math.PI * 2) / 100));
        const c = Math.cos(pt.angle), s = Math.sin(pt.angle);
        const x = pt.startX + c * travel - s * wave;
        const y = pt.startY + s * travel + c * wave;
        const sz = pt.size;
        ctx.save();
        ctx.globalAlpha = 1 - lifeP;
        ctx.translate(x, y);
        ctx.rotate(pt.angle);
        ctx.fillStyle = pt.color;
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = Math.max(1, sz * 0.18);
        ctx.beginPath();
        if (cfg.shape === 'circle') ctx.arc(0, 0, sz, 0, Math.PI * 2);
        else if (cfg.shape === 'triangle') { ctx.moveTo(-sz, sz); ctx.lineTo(sz, sz); ctx.lineTo(sz, -sz); ctx.closePath(); }
        else ctx.rect(-sz / 2, -sz / 2, sz, sz);
        if (cfg.drawStyle === 'stroke') ctx.stroke();
        else ctx.fill();
        ctx.restore();
      }

      GRID_PRESETS.forEach((preset) => {
        const root = document.createElement('div');
        root.style.cssText = 'position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:54px;overflow:visible;isolation:isolate;';

        const cv = document.createElement('canvas');
        cv.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate3d(-50%,-50%,0);pointer-events:none;z-index:5;display:none;';

        const hit = document.createElement('button');
        hit.type = 'button';
        hit.setAttribute('aria-label', preset.label);
        hit.style.cssText = 'position:absolute;inset:0;z-index:3;cursor:pointer;background:transparent;border:none;padding:0;margin:0;';

        const clip = document.createElement('div');
        clip.style.cssText = 'position:relative;width:100%;height:100%;overflow:hidden;will-change:transform;z-index:1;';

        const face = document.createElement('div');
        face.textContent = preset.label;
        const col0 = getColors();
        face.style.cssText = `width:100%;height:100%;display:flex;align-items:center;justify-content:center;border-radius:40px;background:${col0.btnBg};color:${col0.btnFg};font-size:14.5px;font-weight:600;letter-spacing:-0.01em;white-space:nowrap;pointer-events:none;will-change:transform;`;
        pillRefs.push(face);

        clip.appendChild(face);
        root.append(cv, hit, clip);
        grid.appendChild(root);

        let running = false;
        let particles = [];
        const pad = 135;

        const applySweep = (prog, dir) => {
          const sp = prog * 101;
          const pos = dir === 'left' || dir === 'top';
          const val = pos ? sp : -sp;
          const ax = dir === 'left' || dir === 'right' ? 'X' : 'Y';
          clip.style.transform = `translate${ax}(${val}%)`;
          face.style.transform = `translate${ax}(${-val}%)`;
        };

        const runPhase = (disintegrating, cfg, dir, onDone) => {
          const rect = root.getBoundingClientRect();
          const bw = Math.max(1, rect.width), bh = Math.max(1, rect.height);
          const cw = bw + pad * 2, ch = bh + pad * 2;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          cv.style.width = `${cw}px`; cv.style.height = `${ch}px`;
          if (cv.width !== Math.round(cw * dpr) || cv.height !== Math.round(ch * dpr)) {
            cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
          }
          const ctx = cv.getContext('2d');
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          cv.style.display = 'block';
          clip.style.visibility = 'visible';
          clip.style.opacity = '1';
          particles = [];

          const startT = performance.now();
          let lastP = disintegrating ? 0 : 1;
          let sweepDone = false;
          applySweep(lastP, dir);
          const pColor = getColors().particle;

          const frame = (now) => {
            const elapsed = now - startT;
            const tProg = clamp01(elapsed / cfg.duration);
            const eProg = easeFn(cfg.easing, tProg);
            const prog = disintegrating ? eProg : 1 - eProg;
            const diff = Math.abs(prog - lastP);

            if (!sweepDone) {
              applySweep(prog, dir);
              if (diff > 0) {
                const horiz = dir === 'left' || dir === 'right';
                const x0 = pad + (horiz ? (dir === 'left' ? bw * prog : bw * (1 - prog)) : 0);
                const y0 = pad + (!horiz ? (dir === 'top' ? bh * prog : bh * (1 - prog)) : 0);
                const req = Math.max(1, Math.floor(cfg.amount * (diff * 100 + 1)));
                const cnt = Math.min(req, Math.max(0, 1200 - particles.length));
                for (let i = 0; i < cnt; i++) {
                  const spd = cfg.randomSpeed ? rand(-cfg.speed / 2, cfg.speed / 2) : cfg.speed;
                  particles.push({
                    startX: horiz ? x0 : pad + Math.random() * bw,
                    startY: horiz ? pad + Math.random() * bh : y0,
                    angle: Math.random() * Math.PI * 2,
                    born: now,
                    life: cfg.duration * rand(0.65, 1.05),
                    speed: spd,
                    size: cfg.randomSpeed ? rand(1, Math.max(2, cfg.size)) : cfg.size,
                    color: pColor,
                  });
                }
              }
              lastP = prog;
              if (tProg >= 1) {
                sweepDone = true;
                applySweep(disintegrating ? 1 : 0, dir);
                if (disintegrating) clip.style.opacity = '0';
              }
            }

            ctx.clearRect(0, 0, cw, ch);
            particles = particles.filter((pt) => now - pt.born < pt.life);
            for (let i = 0; i < particles.length; i++) drawParticle(ctx, particles[i], cfg, now);

            if (!sweepDone || particles.length > 0) {
              const id = requestAnimationFrame((t) => { activeRafs.delete(id); frame(t); });
              activeRafs.add(id);
            } else {
              cv.style.display = 'none';
              onDone();
            }
          };
          const id = requestAnimationFrame((t) => { activeRafs.delete(id); frame(t); });
          activeRafs.add(id);
        };

        hit.onclick = () => {
          if (running) return;
          running = true;
          const dir = direction;
          runPhase(true, preset, dir, () => {
            const tm = setTimeout(() => {
              activeTimers.delete(tm);
              runPhase(false, { ...preset, duration: Math.min(800, preset.duration), easing: 'easeOutSine' }, dir, () => {
                clip.style.opacity = '1';
                clip.style.transform = 'translate3d(0,0,0)';
                face.style.transform = 'translate3d(0,0,0)';
                running = false;
              });
            }, 350);
            activeTimers.add(tm);
          });
        };
      });

      const applyTheme = () => {
        const c = getColors();
        pillRefs.forEach((el) => { el.style.background = c.btnBg; el.style.color = c.btnFg; });
        if (lightMode) {
          wrap.style.background = '#f6f5f2';
          head.querySelector('h2').style.color = '#121019';
          head.querySelector('p').style.color = '#52525b';
          head.querySelector('div').style.color = '#71717a';
        } else {
          wrap.style.background = 'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 76%)';
          head.querySelector('h2').style.color = '#f4f3ef';
          head.querySelector('p').style.color = '#8e9099';
          head.querySelector('div').style.color = '#a1a1aa';
        }
      };

      if (extraControls) {
        const thBtn = document.createElement('button');
        thBtn.textContent = '☀️ Fondo Claro';
        thBtn.onclick = () => {
          lightMode = !lightMode;
          thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
          thBtn.classList.toggle('active', lightMode);
          applyTheme();
        };
        extraControls.appendChild(thBtn);

        [
          { n: '← Left', d: 'left' },
          { n: '→ Right', d: 'right' },
          { n: '↑ Top', d: 'top' },
          { n: '↓ Bottom', d: 'bottom' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            direction = m.d;
            extraControls.querySelectorAll('button').forEach((x) => { if (x !== thBtn) x.classList.remove('active'); });
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      return () => {
        activeRafs.forEach((id) => cancelAnimationFrame(id));
        activeTimers.forEach((tm) => clearTimeout(tm));
        wrap.remove();
      };
    },
  },

  // 3. Tactical Scramble Button (HUD esquinas L-brackets + scramble al hover)
  {
    id: 'tactical-scramble-btn',
    name: 'Tactical HUD Scramble Button',
    category: 'buttons',
    catLabel: 'Botón · HUD & Scramble',
    desc: 'Botón táctico con retículas de esquina en L que se expanden al pasar el cursor, escaneo luminoso interno y descifrado tipográfico scramble en tiempo real.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'TACTICAL HUD · SCRAMBLE',
        'Tactical Scramble Button',
        'Pasa el ratón por encima para desplegar las retículas y descifrar el texto'
      );

      const style = document.createElement('style');
      style.textContent = `
        .tac-btn{position:relative;padding:16px 34px;border:1px solid rgba(52,211,153,0.28);background:rgba(10,16,22,0.85);color:#ecfdf5;font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;cursor:pointer;transition:background 0.25s,border-color 0.25s,color 0.25s;}
        .tac-btn:hover{background:rgba(52,211,153,0.14);border-color:rgba(52,211,153,0.75);color:#6ee7b7;}
        .tac-c{position:absolute;width:10px;height:10px;border-color:#34d399;border-style:solid;transition:transform 0.28s cubic-bezier(0.22,1,0.36,1);}
        .tac-tl{top:-4px;left:-4px;border-width:2px 0 0 2px;}
        .tac-tr{top:-4px;right:-4px;border-width:2px 2px 0 0;}
        .tac-bl{bottom:-4px;left:-4px;border-width:0 0 2px 2px;}
        .tac-br{bottom:-4px;right:-4px;border-width:0 2px 2px 0;}
        .tac-btn:hover .tac-tl{transform:translate(-5px,-5px);}
        .tac-btn:hover .tac-tr{transform:translate(5px,-5px);}
        .tac-btn:hover .tac-bl{transform:translate(-5px,5px);}
        .tac-btn:hover .tac-br{transform:translate(5px,5px);}
      `;
      document.head.appendChild(style);

      const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';
      const LABELS = ['DEPLOY SYSTEM', 'ACCESS TERMINAL'];
      let timers = [];

      LABELS.forEach((orig) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tac-btn';
        btn.innerHTML = `<span class="tac-c tac-tl"></span><span class="tac-c tac-tr"></span><span class="tac-c tac-bl"></span><span class="tac-c tac-br"></span><span class="tac-txt">${orig}</span>`;
        const txtEl = btn.querySelector('.tac-txt');
        btn.onmouseenter = () => {
          let frame = 0;
          const iv = setInterval(() => {
            frame++;
            const rev = Math.floor(frame / 2);
            txtEl.textContent = [...orig].map((c, i) => (c === ' ' ? ' ' : i < rev ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
            if (rev >= orig.length) { txtEl.textContent = orig; clearInterval(iv); }
          }, 26);
          timers.push(iv);
        };
        slot.appendChild(btn);
      });

      return () => { timers.forEach(clearInterval); style.remove(); wrap.remove(); };
    },
  },

  // 5. Magnetic Interaction Button (Carcasa fija + texto/icono magnéticos al cursor 1:1)
  {
    id: 'magnetic-interaction-btn',
    name: 'Magnetic Interaction Button',
    category: 'buttons',
    catLabel: 'Botón · Magnético Spring 1:1',
    desc: 'Port 1:1 de Magnetic Interaction: el fondo del botón permanece firme mientras su texto e icono se desplazan magnéticamente hacia el cursor con física spring.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'SPRING PHYSICS · MAGNETIC PULL',
        'Magnetic Interaction',
        'Acerca el ratón alrededor del botón: el contenedor se queda fijo y el contenido te sigue'
      );

      const ITEMS = [
        { label: 'Get in Touch', bg: '#f8fafc', fg: '#090d14', bd: 'transparent' },
        { label: 'Explore Works', bg: 'rgba(255,255,255,0.04)', fg: '#f8fafc', bd: 'rgba(255,255,255,0.22)' },
      ];

      const states = ITEMS.map((it) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = `position:relative;padding:22px 44px;border-radius:999px;border:1px solid ${it.bd};background:${it.bg};color:${it.fg};font-size:17px;font-weight:700;cursor:pointer;overflow:hidden;box-shadow:0 18px 46px rgba(0,0,0,0.45);`;
        const inner = document.createElement('span');
        inner.style.cssText = 'display:inline-flex;align-items:center;gap:10px;pointer-events:none;will-change:transform;';
        inner.innerHTML = `<span>${it.label}</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
        btn.appendChild(inner);
        slot.appendChild(btn);
        return { btn, inner, tx: 0, ty: 0, cx: 0, cy: 0 };
      });

      const onMove = (e) => {
        states.forEach((s) => {
          const r = s.btn.getBoundingClientRect();
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          const dx = e.clientX - cx, dy = e.clientY - cy;
          const dist = Math.hypot(dx, dy);
          const rad = 165;
          if (dist < rad) {
            const k = (1 - dist / rad) * 18;
            s.tx = (dx / Math.max(1, dist)) * k;
            s.ty = (dy / Math.max(1, dist)) * k;
          } else {
            s.tx = 0; s.ty = 0;
          }
        });
      };
      addEventListener('mousemove', onMove, { passive: true });

      let raf = 0;
      const loop = () => {
        states.forEach((s) => {
          s.cx += (s.tx - s.cx) * 0.14;
          s.cy += (s.ty - s.cy) * 0.14;
          s.inner.style.transform = `translate3d(${s.cx.toFixed(2)}px, ${s.cy.toFixed(2)}px, 0)`;
        });
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); wrap.remove(); };
    },
  },

  // 6. Bloom Precision Light Button (Anillo prismático multicapa + morph de paleta al hover)
  {
    id: 'bloom-precision-btn',
    name: 'Bloom Precision Light Button',
    category: 'buttons',
    catLabel: 'Botón · Luz Prismática 1:1',
    desc: 'Port 1:1 de Bloom Button: motor de luz prismática cónica multicapa con sombra proyectada bajo la placa, brillo superior de cristal y morph de paleta al pasar el cursor.',
    mount({ stage, extraControls }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'PRECISION LIGHT ENGINE · PRISM',
        'Bloom Light Button',
        'Pasa el ratón para acelerar el anillo de luz y hacer morph de paleta cromática'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes bloomSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .blm-wrap{position:relative;display:inline-block;}
        .blm-under{position:absolute;inset:-6px;border-radius:999px;filter:blur(22px);opacity:0.55;pointer-events:none;transition:opacity 0.35s,filter 0.35s;}
        .blm-wrap:hover .blm-under{opacity:0.9;filter:blur(28px);}
        .blm-btn{position:relative;padding:2px;border-radius:999px;border:none;background:transparent;cursor:pointer;overflow:hidden;isolation:isolate;transition:transform 0.25s cubic-bezier(0.22,1,0.36,1);}
        .blm-btn:hover{transform:translateY(-2px) scale(1.02);}
        .blm-btn:active{transform:scale(0.97);}
        .blm-ring{position:absolute;inset:-140%;animation:bloomSpin 4.2s linear infinite;pointer-events:none;transition:opacity 0.45s ease;}
        .blm-btn:hover .blm-ring{animation-duration:1.8s;}
        .blm-core{position:relative;z-index:2;display:inline-flex;align-items:center;gap:10px;padding:17px 36px;border-radius:999px;background:linear-gradient(180deg,#161926 0%,#0b0d14 100%);color:#ffffff;font-size:16px;font-weight:700;letter-spacing:-0.01em;box-shadow:inset 0 1px 1px rgba(255,255,255,0.45);}
      `;
      document.head.appendChild(style);

      const PALETTES = [
        { n: 'Aurora', g: 'conic-gradient(from 0deg,#0b0d14,#38bdf8 30deg,#ffffff 36deg,#818cf8 70deg,#0b0d14 130deg,#ec4899 180deg,#ffffff 186deg,#34d399 250deg,#0b0d14 360deg)', under: 'linear-gradient(90deg,#38bdf8,#818cf8,#ec4899)' },
        { n: 'Solar', g: 'conic-gradient(from 0deg,#0b0d14,#f59e0b 30deg,#ffffff 36deg,#ef4444 90deg,#0b0d14 150deg,#facc15 220deg,#ffffff 226deg,#fb923c 290deg,#0b0d14 360deg)', under: 'linear-gradient(90deg,#f59e0b,#ef4444,#facc15)' },
        { n: 'Emerald', g: 'conic-gradient(from 0deg,#0b0d14,#10b981 30deg,#ffffff 36deg,#06b6d4 90deg,#0b0d14 150deg,#34d399 230deg,#ffffff 236deg,#22d3ee 300deg,#0b0d14 360deg)', under: 'linear-gradient(90deg,#10b981,#22d3ee,#34d399)' },
      ];

      const box = document.createElement('div');
      box.className = 'blm-wrap';
      box.innerHTML = `
        <div class="blm-under"></div>
        <button type="button" class="blm-btn">
          <span class="blm-ring"></span>
          <span class="blm-core"><span>Generate Magic</span><span>✦</span></span>
        </button>
      `;
      slot.appendChild(box);
      const under = box.querySelector('.blm-under');
      const ring = box.querySelector('.blm-ring');

      const applyPal = (p) => { ring.style.background = p.g; under.style.background = p.under; };
      applyPal(PALETTES[0]);

      if (extraControls) {
        PALETTES.forEach((p, i) => {
          const b = document.createElement('button');
          b.textContent = p.n;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            applyPal(p);
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }
      return () => { style.remove(); wrap.remove(); };
    },
  },

  // 7. Shader Liquid Gradient Button (WebGL shader vivo dentro del botón)
  {
    id: 'shader-gradient-btn',
    name: 'Shader Liquid Gradient Button',
    category: 'buttons',
    catLabel: 'Botón · WebGL Shader',
    desc: 'Botón con shader WebGL de gradiente líquido en movimiento real a 60 FPS dentro de la cápsula e icono de flecha cinética al hover.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'LIVE WEBGL SHADER · LIQUID GRADIENT',
        'Shader Liquid Button',
        'Shader GLSL en vivo dentro del propio botón con aceleración al pasar el ratón'
      );

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:14px;padding:18px 34px;border-radius:999px;border:1px solid rgba(255,255,255,0.24);background:#0b0f19;color:#ffffff;font-size:17px;font-weight:700;cursor:pointer;box-shadow:0 22px 55px rgba(56,189,248,0.28);transition:transform 0.25s cubic-bezier(0.22,1,0.36,1);';

      const cv = document.createElement('canvas');
      cv.width = 320; cv.height = 96;
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
      const lbl = document.createElement('span');
      lbl.textContent = 'Explore Shaders';
      lbl.style.cssText = 'position:relative;z-index:2;text-shadow:0 2px 10px rgba(0,0,0,0.45);';
      const arr = document.createElement('span');
      arr.textContent = '↗';
      arr.style.cssText = 'position:relative;z-index:2;font-size:18px;transition:transform 0.3s ease;';
      btn.append(cv, lbl, arr);
      slot.appendChild(btn);

      const gl = cv.getContext('webgl');
      const vs = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
      const fs = `
        precision mediump float; varying vec2 v; uniform float t;
        void main(){
          vec2 uv=v*2.-1.;
          float w1=sin(uv.x*2.4+t*1.3+cos(uv.y*2.1-t*.9));
          float w2=cos(uv.y*2.8-t*1.1+sin(uv.x*1.9+t*.7));
          vec3 c1=vec3(0.06,0.12,0.36);
          vec3 c2=vec3(0.42,0.14,0.85);
          vec3 c3=vec3(0.10,0.78,0.72);
          vec3 col=mix(c1,c2,smoothstep(-1.,1.,w1));
          col=mix(col,c3,smoothstep(-.4,1.,w2)*.75);
          gl_FragColor=vec4(col,1.);
        }
      `;
      let uT = null;
      if (gl) {
        const cS = (tp, s) => { const sh = gl.createShader(tp); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        const pr = gl.createProgram();
        gl.attachShader(pr, cS(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, cS(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(pr); gl.useProgram(pr);
        const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const l = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
        uT = gl.getUniformLocation(pr, 't');
      }

      let speed = 1;
      btn.onmouseenter = () => { speed = 2.4; btn.style.transform = 'scale(1.04)'; arr.style.transform = 'translate(3px,-3px)'; };
      btn.onmouseleave = () => { speed = 1; btn.style.transform = 'none'; arr.style.transform = 'none'; };

      let raf = 0, acc = 0, last = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        acc += ((now - last) * 0.001) * speed; last = now;
        if (gl && uT) { gl.uniform1f(uT, acc); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 8. Fluid Pulse Button (1:1 Domo fluido ascendente + texto dual deslizable + pulse)
  {
    id: 'fluid-pulse-btn',
    name: 'Fluid Pulse Button',
    category: 'buttons',
    catLabel: 'Botón · Domo Fluido 1:1',
    desc: 'Port 1:1 de Fluid Button: píldora con borde fino de 2px cuyo domo blanco curvo (border-radius 50% → 0%) asciende desde la base al hover mientras el texto hace roll vertical blanco → negro y late suavemente.',
    mount({ stage, extraControls }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'RISING DOME · DUAL LABEL ROLL · PULSE',
        'Fluid Pulse Button',
        'Pasa el cursor por encima para ver el domo líquido subir y el cambio vertical de tipografía',
        'radial-gradient(ellipse 75% 65% at 38% 58%, rgba(124, 58, 237, 0.34), transparent 62%), radial-gradient(ellipse 60% 55% at 68% 42%, rgba(88, 28, 135, 0.28), transparent 60%), #050508'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes flPulseIdle {
          0%, 100% { transform: scale(1.05); }
          50% { transform: scale(1.025); }
        }
        .fl-btn{
          position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;
          padding:24px 52px;border-radius:100px;border:2px solid rgb(250,250,250);
          background:transparent;cursor:pointer;user-select:none;isolation:isolate;
          font-family:Inter,system-ui,-apple-system,sans-serif;
          transition:transform 0.5s cubic-bezier(0.4,0,0.2,1);
        }
        .fl-btn:hover{ transform:scale(1.05); }
        .fl-btn.has-pulse:hover{ animation:flPulseIdle 1.6s ease-in-out 0.45s infinite; }
        .fl-btn:active{ transform:scale(0.985) !important; animation:none !important; }

        .fl-overlay{
          position:absolute;left:-8%;right:-8%;bottom:-125%;height:125%;
          background:rgb(250,250,250);border-radius:50%;pointer-events:none;z-index:0;
          transition:bottom 0.5s cubic-bezier(0.4,0,0.2,1), border-radius 0.5s cubic-bezier(0.4,0,0.2,1);
        }
        .fl-btn:hover .fl-overlay{ bottom:0; border-radius:0%; }

        .fl-viewport{
          position:relative;z-index:2;height:22px;overflow:hidden;
          display:flex;flex-direction:column;align-items:center;pointer-events:none;
        }
        .fl-stack{
          display:flex;flex-direction:column;align-items:center;
          transition:transform 0.5s cubic-bezier(0.4,0,0.2,1);
        }
        .fl-btn:hover .fl-stack{ transform:translateY(-22px); }
        .fl-lbl{
          height:22px;line-height:22px;font-size:18px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap;
        }
        .fl-lbl-top{ color:rgb(250,250,250); }
        .fl-lbl-bot{ color:rgb(5,5,8); }
      `;
      document.head.appendChild(style);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'fl-btn has-pulse';
      btn.innerHTML = `
        <span class="fl-overlay" aria-hidden="true"></span>
        <span class="fl-viewport">
          <span class="fl-stack">
            <span class="fl-lbl fl-lbl-top">Get in touch</span>
            <span class="fl-lbl fl-lbl-bot" aria-hidden="true">Get in touch</span>
          </span>
        </span>
      `;
      slot.appendChild(btn);

      if (extraControls) {
        const pBtn = document.createElement('button');
        pBtn.textContent = '💓 Pulse ON';
        pBtn.classList.add('active');
        pBtn.onclick = () => {
          const on = btn.classList.toggle('has-pulse');
          pBtn.textContent = on ? '💓 Pulse ON' : '⏸️ Pulse OFF';
          pBtn.classList.toggle('active', on);
        };
        extraControls.appendChild(pBtn);
      }

      return () => { style.remove(); wrap.remove(); };
    },
  },

  // 9. Nova Glow Button (1:1 Borde cónico giratorio + aurora interior difusa + shine)
  {
    id: 'nova-glow-btn',
    name: 'Nova Glow Button',
    category: 'buttons',
    catLabel: 'Botón · Aura Cónica 1:1',
    desc: 'Port 1:1 de NovaGlowButton: cápsula oscura con aurora cónica interior difusa (#9C43FE, #4CC2E9, #111499), borde luminoso con máscara exclude y destello diagonal al pasar el cursor.',
    mount({ stage, extraControls }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'ROTATING CONIC AURORA · SHINE',
        'Nova Glow Button',
        'Aurora cónica rotatoria interior 1:1 con borde luminoso y barrido especular al hover',
        '#000000'
      );

      let pal = { a1: '#9C43FE', a2: '#4CC2E9', a3: '#111499', shadow: 'rgba(124, 92, 255,' };
      let hovered = false;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;width:240px;height:62px;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;isolation:isolate;cursor:pointer;border:1px solid rgba(255,255,255,0.14);border-radius:999px;background:#070711;color:#FFFFFF;font-size:17px;font-weight:600;letter-spacing:-0.01em;line-height:1;padding:0 28px;user-select:none;outline:none;-webkit-clip-path:inset(0 round 999px);clip-path:inset(0 round 999px);box-shadow:0 0 10px rgba(124,92,255,0.16),inset 0 1px 0 rgba(255,255,255,0.08);transition:transform 0.22s ease,box-shadow 220ms ease,border-color 220ms ease;';

      // Layer 0: Blurred internal ambient conic aurora (clipped inside pill)
      const glowLayer = document.createElement('span');
      glowLayer.setAttribute('aria-hidden', 'true');
      glowLayer.style.cssText = 'position:absolute;inset:-18px;border-radius:calc(999px + 18px);opacity:0.5;filter:blur(18px);pointer-events:none;transition:opacity 220ms ease,filter 220ms ease;z-index:0;';

      // Layer 1: Crisp 2px conic border ring (mask-composite: exclude)
      const borderLayer = document.createElement('span');
      borderLayer.setAttribute('aria-hidden', 'true');
      borderLayer.style.cssText = 'position:absolute;inset:0;border-radius:999px;padding:2px;opacity:0.9;pointer-events:none;transition:opacity 220ms ease;z-index:1;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;';

      // Layer 2: Diagonal glass shine sweep
      const shine = document.createElement('span');
      shine.setAttribute('aria-hidden', 'true');
      shine.style.cssText = 'position:absolute;inset:2px;border-radius:997px;background:linear-gradient(110deg,transparent 0%,rgba(255,255,255,0.03) 35%,rgba(255,255,255,0.13) 50%,rgba(255,255,255,0.03) 65%,transparent 100%);transform:translateX(-38%);opacity:0.45;pointer-events:none;transition:transform 650ms cubic-bezier(.2,.8,.2,1),opacity 220ms ease;z-index:2;';

      // Layer 3: Text
      const txt = document.createElement('span');
      txt.textContent = 'Explore now';
      txt.style.cssText = 'position:relative;z-index:3;display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;';

      btn.append(glowLayer, borderLayer, shine, txt);
      slot.appendChild(btn);

      const syncHover = () => {
        btn.style.transform = hovered ? 'translateY(-1px) scale(1.02)' : 'none';
        btn.style.boxShadow = hovered
          ? `0 0 23px ${pal.shadow}0.34), inset 0 1px 0 rgba(255,255,255,0.14)`
          : `0 0 10px ${pal.shadow}0.16), inset 0 1px 0 rgba(255,255,255,0.08)`;
        glowLayer.style.opacity = hovered ? '0.92' : '0.50';
        borderLayer.style.opacity = hovered ? '1' : '0.90';
        shine.style.transform = hovered ? 'translateX(38%)' : 'translateX(-38%)';
        shine.style.opacity = hovered ? '1' : '0.45';
      };

      btn.onmouseenter = () => { hovered = true; syncHover(); };
      btn.onmouseleave = () => { hovered = false; syncHover(); };

      if (extraControls) {
        [
          { n: '🌌 Nova Original', a1: '#9C43FE', a2: '#4CC2E9', a3: '#111499', shadow: 'rgba(124, 92, 255,' },
          { n: '🔥 Solar Ember', a1: '#f97316', a2: '#facc15', a3: '#991b1b', shadow: 'rgba(249, 115, 22,' },
          { n: '❄️ Arctic Ice', a1: '#38bdf8', a2: '#e0f2fe', a3: '#1e3a8a', shadow: 'rgba(56, 189, 248,' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            pal = m;
            syncHover();
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0, rot = 0, last = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dt = (now - last) / 1000;
        last = now;
        rot = (rot + dt * 5 * 24) % 360;
        const deg = `${rot.toFixed(2)}deg`;
        borderLayer.style.background = `conic-gradient(from ${deg}, ${pal.a3} 0deg, ${pal.a1} 70deg, ${pal.a2} 135deg, transparent 190deg, ${pal.a3} 260deg, ${pal.a1} 360deg)`;
        glowLayer.style.background = `conic-gradient(from ${deg}, transparent 0deg, ${pal.a1} 72deg, ${pal.a2} 135deg, transparent 210deg, ${pal.a3} 290deg, transparent 360deg)`;
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 10. Camo Liquid Glass Button (1:1 Shader Camo Diagonal + Liquid Glass + Borde Glow + Medallón)
  {
    id: 'camo-liquid-btn',
    name: 'Camo Liquid Glass Button',
    category: 'buttons',
    catLabel: 'Botón · Camo Líquido & Glass 1:1',
    desc: 'Port 1:1 de Camo Liquid Button: cápsula de cristal líquido con brillo perimetral verde giratorio, medallón circular con shader camo diagonal animado e icono planeta; al hover el camo fluido inunda toda la cápsula bajo el cristal.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'WEBGL CAMO SHADER · LIQUID GLASS SHELL',
        'Camo Liquid Glass Button',
        'Pasa el cursor para inundar la cápsula de cristal con el shader camo líquido animado',
        'radial-gradient(circle at 50% 45%, #191d16 0%, #090b08 76%)'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes camoSearchDot {
          0%, 100% { opacity: 0.32; transform: translateY(0); }
          35% { opacity: 1; transform: translateY(-2px); }
          70% { opacity: 0.32; transform: translateY(0); }
        }
        .cm-pill{
          position:relative;display:inline-flex;align-items:center;gap:22px;height:88px;
          padding:0 40px 0 6px;border-radius:100px;border:none;cursor:pointer;overflow:hidden;
          isolation:isolate;background:rgba(184,194,156,0.14);
          box-shadow:0 24px 44px -8px rgba(36,42,28,0.42), 0 4px 10px rgba(36,42,28,0.18);
          transition:transform 0.55s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease;
        }
        .cm-pill:active{ transform:scale(0.98); }
        .cm-reveal{
          position:absolute;inset:0;border-radius:100px;overflow:hidden;opacity:0;z-index:0;
          transition:opacity 0.5s cubic-bezier(0.4,0,0.2,1);pointer-events:none;
        }
        .cm-pill:hover .cm-reveal{ opacity:1; }
        .cm-glass{
          position:absolute;inset:0;border-radius:100px;z-index:1;pointer-events:none;
          background:linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.06) 24%, rgba(184,194,156,0.08) 60%, rgba(255,255,255,0.26) 100%);
          backdrop-filter:blur(12px) saturate(1.18);-webkit-backdrop-filter:blur(12px) saturate(1.18);
          box-shadow:inset 0 2px 3px rgba(255,255,255,0.72), inset 0 -3px 6px rgba(30,36,22,0.24), inset 0 0 0 1px rgba(255,255,255,0.35);
          transition:background 0.45s ease;
        }
        .cm-pill:hover .cm-glass{
          background:linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.04) 22%, rgba(184,194,156,0.12) 60%, rgba(255,255,255,0.22) 100%);
          backdrop-filter:blur(2px) saturate(1.22);-webkit-backdrop-filter:blur(2px) saturate(1.22);
        }
        .cm-stroke{
          position:absolute;inset:0;border-radius:100px;padding:3px;z-index:2;pointer-events:none;
          -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite:exclude;
        }
        .cm-bezel{
          position:relative;z-index:3;width:76px;height:76px;border-radius:100px;overflow:hidden;flex-shrink:0;
          border:3px solid rgba(242,246,228,0.9);
          box-shadow:0 6px 14px rgba(34,40,26,0.35), inset 0 2px 3px rgba(255,255,255,0.9), inset 0 -2px 4px rgba(30,36,22,0.35);
          display:flex;align-items:center;justify-content:center;
          transition:border-color 0.4s ease;
        }
        .cm-pill:hover .cm-bezel{ border-color:rgb(250,252,240); }
        .cm-icon{
          position:relative;z-index:4;width:34px;height:34px;display:grid;place-items:center;
          filter:drop-shadow(0 2px 4px rgba(20,24,18,0.45));pointer-events:none;
        }
        .cm-label-row{
          position:relative;z-index:3;display:inline-flex;align-items:flex-end;gap:6px;pointer-events:none;
        }
        .cm-label{
          font-size:30px;font-weight:500;letter-spacing:-0.3px;line-height:1;
          color:#fbfcfe;text-shadow:0 1px 3px rgba(20,24,32,0.32);
        }
        .cm-dots{
          display:inline-flex;align-items:center;gap:5px;padding-bottom:4px;
        }
        .cm-dot{
          width:6px;height:6px;border-radius:50%;background:#fbfcfe;
          box-shadow:0 1px 2px rgba(20,24,32,0.28);
          animation:camoSearchDot 2.2s ease-in-out infinite;
        }
      `;
      document.head.appendChild(style);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cm-pill';

      const reveal = document.createElement('span');
      reveal.className = 'cm-reveal';
      const cvFull = document.createElement('canvas');
      cvFull.width = 560; cvFull.height = 176;
      cvFull.style.cssText = 'width:100%;height:100%;display:block;';
      reveal.appendChild(cvFull);

      const glass = document.createElement('span');
      glass.className = 'cm-glass';

      const stroke = document.createElement('span');
      stroke.className = 'cm-stroke';

      const bezel = document.createElement('span');
      bezel.className = 'cm-bezel';
      const cvMed = document.createElement('canvas');
      cvMed.width = 160; cvMed.height = 160;
      cvMed.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      const icon = document.createElement('span');
      icon.className = 'cm-icon';
      icon.innerHTML = `<svg width="34" height="34" viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="8.2" fill="#fbfcfe"/><ellipse cx="18" cy="18" rx="15.5" ry="4.4" transform="rotate(-24 18 18)" stroke="#fbfcfe" stroke-width="2.6"/></svg>`;
      bezel.append(cvMed, icon);

      const labelRow = document.createElement('span');
      labelRow.className = 'cm-label-row';
      labelRow.innerHTML = `<span class="cm-label">Search</span><span class="cm-dots"><span class="cm-dot"></span><span class="cm-dot" style="animation-delay:0.34s"></span><span class="cm-dot" style="animation-delay:0.68s"></span></span>`;

      btn.append(reveal, glass, stroke, bezel, labelRow);
      slot.appendChild(btn);

      // WebGL diagonal wavy camo liquid shader (1:1 palette: #232a1a, #5a6b3b, #b4a878)
      const vs = 'attribute vec2 p; varying vec2 v; void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
      const fs = `
        precision highp float;
        varying vec2 v;
        uniform float t;
        uniform vec2 res;
        float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
        float noise(vec2 p){
          vec2 i=floor(p), f=fract(p);
          f=f*f*(3.-2.*f);
          return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
        }
        float fbm(vec2 p){
          float s=0., a=.5;
          for(int i=0;i<4;i++){s+=a*noise(p); p*=2.05; a*=.5;}
          return s;
        }
        vec3 camoAt(vec2 uv, float phase){
          vec2 p = uv * vec2(res.x/res.y, 1.0);
          float ang = 0.52; // ~30deg diagonal bands
          mat2 R = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
          vec2 q = R * (p * 2.2);
          float n1 = fbm(q * 2.1 + vec2(phase * 0.25, -phase * 0.18));
          float n2 = fbm(q * 4.4 - vec2(phase * 0.16, phase * 0.22));
          float band = sin((q.x * 5.2 + n1 * 2.4 + n2 * 0.9 - phase * 0.45) * 3.14159);
          float grain = (noise(q * 18.0 + phase * 0.3) - 0.5) * 0.18;
          float m = clamp(band * 0.5 + 0.5 + grain, 0.0, 1.0);
          vec3 darkCol = vec3(35./255., 42./255., 26./255.);
          vec3 midCol  = vec3(90./255., 107./255., 59./255.);
          vec3 litCol  = vec3(186./255., 176./255., 130./255.);
          vec3 c = mix(darkCol, midCol, smoothstep(0.18, 0.56, m));
          c = mix(c, litCol, smoothstep(0.62, 0.88, m));
          return c;
        }
        void main(){
          float r = camoAt(v + vec2(0.004, 0.0), t).r;
          float g = camoAt(v, t).g;
          float b = camoAt(v - vec2(0.004, 0.0), t).b;
          gl_FragColor = vec4(r, g, b, 1.0);
        }
      `;

      function initCamoGL(canvas) {
        const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
        if (!gl) return null;
        const cS = (tp, src) => { const s = gl.createShader(tp); gl.shaderSource(s, src); gl.compileShader(s); return s; };
        const pr = gl.createProgram();
        gl.attachShader(pr, cS(gl.VERTEX_SHADER, vs));
        gl.attachShader(pr, cS(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(pr);
        gl.useProgram(pr);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, 'p');
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        return { gl, uT: gl.getUniformLocation(pr, 't'), uRes: gl.getUniformLocation(pr, 'res'), w: canvas.width, h: canvas.height };
      }

      const glFull = initCamoGL(cvFull);
      const glMed = initCamoGL(cvMed);

      let lightMode = false;
      const applyTheme = () => {
        if (lightMode) {
          wrap.style.background = '#d8dcd0';
          head.querySelector('h2').style.color = '#1b2016';
          head.querySelector('p').style.color = '#4a5242';
          head.querySelector('div').style.color = '#5a6b3b';
        } else {
          wrap.style.background = 'radial-gradient(circle at 50% 45%, #191d16 0%, #090b08 76%)';
          head.querySelector('h2').style.color = '#f4f3ef';
          head.querySelector('p').style.color = '#8e9099';
          head.querySelector('div').style.color = '#a1a1aa';
        }
      };

      if (extraControls) {
        const thBtn = document.createElement('button');
        thBtn.textContent = '☀️ Fondo Claro';
        thBtn.onclick = () => {
          lightMode = !lightMode;
          thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
          thBtn.classList.toggle('active', lightMode);
          applyTheme();
        };
        extraControls.appendChild(thBtn);
      }

      let raf = 0, t0 = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const sec = (now - t0) * 0.001;
        const deg = (sec * 60) % 360;
        stroke.style.background = `conic-gradient(from ${deg.toFixed(1)}deg, transparent 0deg, transparent 210deg, #587e32 255deg, #aad260 295deg, #ffffff 322deg, transparent 352deg)`;
        if (glFull) {
          glFull.gl.viewport(0, 0, glFull.w, glFull.h);
          glFull.gl.uniform1f(glFull.uT, sec);
          glFull.gl.uniform2f(glFull.uRes, glFull.w, glFull.h);
          glFull.gl.drawArrays(glFull.gl.TRIANGLE_STRIP, 0, 4);
        }
        if (glMed) {
          glMed.gl.viewport(0, 0, glMed.w, glMed.h);
          glMed.gl.uniform1f(glMed.uT, sec);
          glMed.gl.uniform2f(glMed.uRes, glMed.w, glMed.h);
          glMed.gl.drawArrays(glMed.gl.TRIANGLE_STRIP, 0, 4);
        }
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); style.remove(); wrap.remove(); };
    },
  },

  // 11. Eye Glow Iris Button (1:1 botón obsidiana/perla con par de ojos que siguen al ratón + haz orbital + spotlight)
  {
    id: 'eye-glow-iris-btn',
    name: 'Eye Glow Iris Button',
    category: 'buttons',
    catLabel: 'Botón · Ojos Iris Tracker 1:1',
    desc: 'Port 1:1 de EyeGlowButton: cápsula Obsidian/Pearl con visor horizontal de doble ojo SVG que sigue suavemente al cursor con física tanh/spring, haz orbital idle y hover, y foco especular interior.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'DUAL EYE TRACKER · ORBITAL BEAM',
        'Eye Glow Iris Button',
        'Mueve el cursor por la pantalla: los dos ojos del visor siguen tu mirada y el haz orbital se activa al pasar encima',
        '#0c0d11'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes dsIrisOrbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .ds-iris-btn{
          position:relative;display:inline-flex;align-items:center;justify-content:space-between;
          gap:22px;padding:12px 14px 12px 26px;min-width:238px;min-height:64px;border-radius:999px;
          border:1px solid rgba(255,255,255,0.16);background:#171B21;color:#F3F5F7;
          font-family:Inter,system-ui,-apple-system,sans-serif;font-size:15.5px;font-weight:500;
          letter-spacing:-0.02em;cursor:pointer;user-select:none;isolation:isolate;
          box-shadow:0 2px 3px #00000050, 0 6px 18px #00000040, inset 0 1px 0 #FFFFFF22, inset 0 -1px 0 #00000055;
          transition:transform 0.14s ease, box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease;
        }
        .ds-iris-btn:hover{
          box-shadow:0 2px 3px #00000050, 0 12px 28px #00000055, inset 0 1px 0 #FFFFFF2a, inset 0 -1px 0 #00000055;
        }
        .ds-iris-btn:active{ transform:scale(0.98); }
        .ds-iris-btn.is-pearl{
          background:#EAECEE;color:#242B34;border-color:rgba(34,45,60,0.22);
          box-shadow:0 3px 8px #111C2D18, inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #6A768312;
        }
        .ds-iris-btn.is-pearl:hover{
          box-shadow:0 6px 16px #111C2D24, inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #6A768312;
        }
        .ds-iris-decor{ position:absolute;inset:0;border-radius:inherit;pointer-events:none; }
        .ds-iris-rim{
          padding:1px;z-index:0;opacity:0.48;transition:opacity 0.3s ease;
          background:linear-gradient(115deg,#A9D7F5 0%,#AD99CF 25%,rgba(255,255,255,0.12) 47%,#AD99CF 72%,#A9D7F5 100%);
          -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite:exclude;
        }
        .ds-iris-btn:hover .ds-iris-rim{ opacity:0.65; }
        .ds-iris-glow{
          inset:-2px;z-index:-1;filter:blur(10px);opacity:0.14;transition:opacity 0.3s ease;
          background:linear-gradient(115deg,#A9D7F5,transparent 40%,#AD99CF 75%,#A9D7F5);
        }
        .ds-iris-btn:hover .ds-iris-glow{ opacity:0.28; }
        .ds-iris-halo{
          z-index:-1;box-shadow:0 0 22px 1px #A9D7F5;opacity:0.06;transition:opacity 0.3s ease;
        }
        .ds-iris-btn:hover .ds-iris-halo{ opacity:0.22; }
        .ds-iris-orbit-wrap{
          overflow:hidden;padding:1px;z-index:0;transition:opacity 0.3s ease;
          -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite:exclude;
        }
        .ds-iris-idle-wrap{ opacity:0.55; }
        .ds-iris-btn:hover .ds-iris-idle-wrap{ opacity:0.18; }
        .ds-iris-hover-wrap{ opacity:0; }
        .ds-iris-btn:hover .ds-iris-hover-wrap{ opacity:0.92; }
        .ds-iris-beam{
          position:absolute;width:180%;aspect-ratio:1;left:-40%;top:50%;margin-top:-90%;
          animation:dsIrisOrbit 4s linear infinite;
        }
        .ds-iris-beam-idle{
          background:conic-gradient(from 90deg,transparent 0deg,#AD99CF 110deg,transparent 180deg,transparent 240deg,#A9D7F5 300deg,#FFFFFF 326deg,transparent 350deg);
          animation-duration:12s;
        }
        .ds-iris-beam-hover{
          background:conic-gradient(from 90deg,transparent 0deg,transparent 240deg,#A9D7F5 300deg,#FFFFFF 326deg,transparent 345deg);
        }
        .ds-iris-sheen{
          background:linear-gradient(165deg,#FFFFFF14 0%,#FFFFFF03 43%,transparent 55%,#00000028 100%);z-index:0;
        }
        .ds-iris-btn.is-pearl .ds-iris-sheen{
          background:linear-gradient(170deg,#FFFFFF80,transparent 52%,#6874850A);
        }
        .ds-iris-inner-rim{
          inset:1px;padding:1px;z-index:0;opacity:0.42;
          background:linear-gradient(110deg,transparent 13%,rgba(255,255,255,0.28) 34%,rgba(255,255,255,0.04) 66%,transparent 84%);
          -webkit-mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite:xor;mask:linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite:exclude;
        }
        .ds-iris-spot-wrap{ overflow:hidden;z-index:0; }
        .ds-iris-spot{
          position:absolute;left:50%;top:50%;width:180px;height:150px;margin-left:-90px;margin-top:-75px;
          background:radial-gradient(ellipse,rgba(220,235,250,0.16),transparent 72%);
          opacity:0;transition:opacity 0.3s ease;pointer-events:none;
        }
        .ds-iris-btn.is-pearl .ds-iris-spot{
          background:radial-gradient(ellipse,rgba(255,255,255,0.75),transparent 72%);
        }
        .ds-iris-btn:hover .ds-iris-spot{ opacity:1; }
        .ds-iris-visor{
          position:relative;flex:0 0 auto;width:58px;height:38px;border-radius:999px;
          display:grid;place-items:center;background:#12171E;z-index:1;
          border:1px solid rgba(255,255,255,0.2);
          box-shadow:inset 0 1px 4px #00000090, 0 1px 0 #FFFFFF14;
          transition:transform 0.3s cubic-bezier(0.22,1,0.36,1), border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .ds-iris-btn:hover .ds-iris-visor{
          transform:translateY(-1px);border-color:rgba(190,214,237,0.38);
          box-shadow:inset 0 1px 4px #00000070, inset 0 -1px 0 #FFFFFF12, 0 2px 5px #00000038;
        }
        .ds-iris-visor::before{
          content:"";position:absolute;inset:0;border-radius:inherit;
          background:linear-gradient(160deg,#FFFFFF0e,transparent 55%);pointer-events:none;
        }
      `;
      document.head.appendChild(style);

      const clipId = `iris-eye-clip-${Math.random().toString(36).slice(2, 8)}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ds-iris-btn';
      btn.innerHTML = `
        <span class="ds-iris-decor ds-iris-rim" aria-hidden="true"></span>
        <span class="ds-iris-decor ds-iris-glow" aria-hidden="true"></span>
        <span class="ds-iris-decor ds-iris-orbit-wrap ds-iris-idle-wrap" aria-hidden="true"><span class="ds-iris-beam ds-iris-beam-idle"></span></span>
        <span class="ds-iris-decor ds-iris-orbit-wrap ds-iris-hover-wrap" aria-hidden="true"><span class="ds-iris-beam ds-iris-beam-hover"></span></span>
        <span class="ds-iris-decor ds-iris-halo" aria-hidden="true"></span>
        <span class="ds-iris-decor ds-iris-sheen" aria-hidden="true"></span>
        <span class="ds-iris-decor ds-iris-spot-wrap" aria-hidden="true"><span class="ds-iris-spot"></span></span>
        <span class="ds-iris-decor ds-iris-inner-rim" aria-hidden="true"></span>
        <span style="position:relative;z-index:1;">Explore more</span>
        <span class="ds-iris-visor" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 56 36" style="overflow:visible;">
            <defs>
              <clipPath id="${clipId}">
                <rect x="12" y="8.5" width="14" height="19" rx="7"/>
                <rect x="30" y="8.5" width="14" height="19" rx="7"/>
              </clipPath>
            </defs>
            <g>
              <rect x="12" y="8.5" width="14" height="19" rx="7" fill="#E7EAE6"/>
              <rect x="30" y="8.5" width="14" height="19" rx="7" fill="#E7EAE6"/>
              <g clip-path="url(#${clipId})">
                <g class="ds-iris-gaze">
                  <rect x="15.75" y="13.5" width="6.5" height="9" rx="3.25" fill="#161B21"/>
                  <rect x="33.75" y="13.5" width="6.5" height="9" rx="3.25" fill="#161B21"/>
                </g>
              </g>
            </g>
          </svg>
        </span>
      `;
      slot.appendChild(btn);

      const visor = btn.querySelector('.ds-iris-visor');
      const gaze = btn.querySelector('.ds-iris-gaze');
      const spot = btn.querySelector('.ds-iris-spot');

      let tx = 0, ty = 0, cx = 0, cy = 0;
      let lx = 0, ly = 0, clx = 0, cly = 0;

      const onMove = (e) => {
        const r = visor.getBoundingClientRect();
        const b = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        tx = Math.tanh(dx / 115) * 3.1;
        ty = Math.tanh(dy / 140) * 2.9;
        lx = Math.max(-b.width / 2, Math.min(b.width / 2, e.clientX - b.left - b.width / 2));
        ly = Math.max(-b.height / 2, Math.min(b.height / 2, e.clientY - b.top - b.height / 2));
      };
      const onLeaveDoc = () => { tx = 0; ty = 0; lx = 0; ly = 0; };
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeaveDoc);

      if (extraControls) {
        [
          { n: '🌑 Obsidian', pearl: false },
          { n: '⚪ Pearl', pearl: true },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            btn.classList.toggle('is-pearl', m.pearl);
            wrap.style.background = m.pearl ? '#e5e7ec' : '#0c0d11';
            head.querySelector('h2').style.color = m.pearl ? '#171B21' : '#f4f3ef';
            head.querySelector('p').style.color = m.pearl ? '#52525b' : '#8e9099';
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        cx += (tx - cx) * 0.16;
        cy += (ty - cy) * 0.16;
        clx += (lx - clx) * 0.14;
        cly += (ly - cly) * 0.14;
        gaze.setAttribute('transform', `translate(${cx.toFixed(2)}, ${cy.toFixed(2)})`);
        spot.style.transform = `translate3d(${clx.toFixed(1)}px, ${cly.toFixed(1)}px, 0)`;
      };
      raf = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeaveDoc);
        style.remove();
        wrap.remove();
      };
    },
  },

  // 12. Newsletter Pulse Input & Send (1:1 PaperPlaneFlight Loop-the-Loop + Smoke Trail + Email Check)
  {
    id: 'newsletter-pulse-btn',
    name: 'Newsletter Pulse Input & Send',
    category: 'buttons',
    catLabel: 'Botón · Paper Plane Flight 1:1',
    desc: 'Port 1:1 de Newsletter Buttons + PaperPlaneFlight: barra de suscripción con validación ✓ en vivo; al enviar cambia a "Folding..." y el avión de papel despega haciendo un looping 360° con estela de humo difuminada.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'PAPER PLANE FLIGHT · LOOP-THE-LOOP',
        'Newsletter Paper Plane Button',
        'Escribe un correo (o pulsa Demo Vuelo) y haz clic en Subscribe para ver despegar el avión de papel',
        '#f4f3ef'
      );
      head.querySelector('h2').style.color = '#181614';
      head.querySelector('p').style.color = '#6b6863';
      head.querySelector('div').style.color = '#8a867f';

      const style = document.createElement('style');
      style.textContent = `
        .nl-pill{
          position:relative;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 10px;
          border-radius:100px;background:#ffffff;width:min(90vw,540px);
          box-shadow:0 16px 40px -16px rgba(24,22,20,0.22), 0 1px 3px rgba(24,22,20,0.06);
          overflow:visible;transition:background 0.3s ease, box-shadow 0.3s ease;
        }
        .nl-pill.is-dark{
          background:#16171d;box-shadow:0 20px 50px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .nl-inp-wrap{ position:relative;flex:1;min-width:0;display:flex;align-items:center; }
        .nl-inp{
          width:100%;height:48px;padding:0 42px 0 18px;border-radius:100px;
          border:1px solid rgba(136,136,136,0.14);background:transparent;
          color:#181614;font-family:Inter,system-ui,sans-serif;font-size:15.5px;outline:none;
          transition:border-color 0.2s ease, background 0.2s ease, color 0.25s ease;
        }
        .nl-pill.is-dark .nl-inp{ color:#f4f3ef;border-color:rgba(255,255,255,0.1); }
        .nl-inp::placeholder{ color:rgba(24,22,20,0.38); }
        .nl-pill.is-dark .nl-inp::placeholder{ color:rgba(244,243,239,0.38); }
        .nl-inp:focus{ border-color:#0099ff;background:rgba(24,22,20,0.03); }
        .nl-pill.is-dark .nl-inp:focus{ border-color:#38bdf8;background:rgba(255,255,255,0.04); }
        .nl-check{
          position:absolute;right:14px;width:20px;height:20px;display:grid;place-items:center;
          color:rgba(24,22,20,0.28);opacity:0;transform:scale(0.6);pointer-events:none;
          transition:opacity 0.25s ease, transform 0.3s cubic-bezier(0.22,1,0.36,1), color 0.25s ease;
        }
        .nl-check.is-valid{ opacity:1;transform:scale(1);color:rgba(24,22,20,0.58); }
        .nl-pill.is-dark .nl-check.is-valid{ color:rgba(244,243,239,0.75); }
        .nl-send{
          position:relative;height:48px;min-width:138px;padding:0 22px;border-radius:100px;border:none;
          background:#181614;color:#ffffff;font-family:Inter,system-ui,sans-serif;
          font-size:15px;font-weight:600;letter-spacing:-0.01em;cursor:pointer;
          display:inline-flex;align-items:center;justify-content:center;gap:9px;
          white-space:nowrap;overflow:visible;
          transition:background 0.22s ease, transform 0.18s ease, color 0.22s ease;
        }
        .nl-send:hover{ background:rgba(24,22,20,0.84); }
        .nl-send:active{ transform:scale(0.97); }
        .nl-pill.is-dark .nl-send{ background:#f4f3ef;color:#0c0c0f; }
        .nl-pill.is-dark .nl-send:hover{ background:#ffffff; }
        .nl-plane-anchor{
          position:relative;width:18px;height:18px;display:inline-flex;align-items:center;justify-content:center;
          overflow:visible;flex-shrink:0;
        }
      `;
      document.head.appendChild(style);

      const form = document.createElement('form');
      form.className = 'nl-pill';
      form.innerHTML = `
        <div class="nl-inp-wrap">
          <input class="nl-inp" type="email" placeholder="Enter your email to see it fly" autocomplete="email" required />
          <span class="nl-check" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>
          </span>
        </div>
        <button class="nl-send" type="submit">
          <span class="nl-lbl">Subscribe</span>
          <span class="nl-plane-anchor" aria-hidden="true"></span>
        </button>
      `;
      slot.appendChild(form);

      const inp = form.querySelector('.nl-inp');
      const chk = form.querySelector('.nl-check');
      const btn = form.querySelector('.nl-send');
      const lbl = form.querySelector('.nl-lbl');
      const anchor = form.querySelector('.nl-plane-anchor');

      let darkMode = false;
      let flying = false;
      let raf = 0;
      const timers = new Set();

      const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
      const smoothStep = (t) => t * t * (3 - 2 * t);
      const smootherStep = (t) => t * t * t * (t * (t * 6 - 15) + 10);
      const INTRINSIC_NOSE = (Math.atan2(9 - 26, 43 - 22) * 180) / Math.PI;
      const START_ROT = -8;

      function catmullRom(p0, p1, p2, p3, t) {
        const t2 = t * t, t3 = t2 * t;
        return {
          x: 0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
        };
      }
      function pointOnSpline(pts, u) {
        const segs = pts.length - 1;
        const s = clamp(u, 0, 1) * segs;
        const i = Math.min(segs - 1, Math.floor(s));
        return catmullRom(pts[Math.max(0, i - 1)], pts[i], pts[i + 1], pts[Math.min(pts.length - 1, i + 2)], s - i);
      }
      function remapProgress(t) {
        const a = 0.12 * smootherStep(t);
        const b = 0.5 * (t * t);
        const c = 1 - Math.pow(1 - t, 1.15);
        const m1 = smoothStep(clamp((t - 0.18) / 0.3, 0, 1));
        const ab = a * (1 - m1) + b * m1;
        const m2 = smoothStep(clamp((t - 0.56) / 0.34, 0, 1));
        return clamp(ab * (1 - m2) + c * m2, 0, 1);
      }
      function buildFlight(dist, size) {
        const d = clamp(dist, 260, 1400);
        const r = clamp(size * 1.85, 34, 62);
        const cx = Math.min(106, d * 0.32);
        const cy = -Math.min(72, d * 0.24);
        const glideRise = Math.min(d * 0.24, 150);
        const pts = [{ x: 0, y: 0 }, { x: -1, y: 1.2 }, { x: 11, y: -8.5 }, { x: cx - r * 0.95, y: cy + r * 0.48 }];
        const startA = (214 * Math.PI) / 180;
        const firstGlide = { x: d * 0.5, y: -glideRise * (0.32 / 0.22) };
        const angDiff = (a, b) => { let dl = a - b; while (dl > Math.PI) dl -= Math.PI * 2; while (dl < -Math.PI) dl += Math.PI * 2; return Math.abs(dl); };
        let bestTurns = 2 * Math.PI * 1.12, bestErr = Infinity;
        for (let m = 1.08; m <= 1.16; m += 0.002) {
          const tr = 2 * Math.PI * m, ea = startA - tr;
          const ex = cx + r * Math.cos(ea), ey = cy + r * Math.sin(ea);
          const err = angDiff(Math.atan2(-Math.cos(ea), Math.sin(ea)), Math.atan2(firstGlide.y - ey, firstGlide.x - ex));
          if (err < bestErr) { bestErr = err; bestTurns = tr; }
        }
        for (let i = 1; i <= 16; i++) {
          const a = startA - bestTurns * (i / 16);
          pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
        }
        const ea = startA - bestTurns;
        pts.push({ x: cx + r * Math.cos(ea) + Math.sin(ea) * r * 0.9, y: cy + r * Math.sin(ea) - Math.cos(ea) * r * 0.9 });
        pts.push(firstGlide, { x: d * 0.74, y: -glideRise * (0.25 / 0.22) }, { x: d, y: -glideRise });

        const N = 180, h = 0.0018;
        const xs = [], ys = [], rots = [], sxs = [], sys = [];
        let lastA = START_ROT;
        for (let i = 0; i < N; i++) {
          const t = i / (N - 1);
          const p = remapProgress(t);
          const pt = pointOnSpline(pts, p);
          const pr = pointOnSpline(pts, clamp(p - h, 0, 1));
          const nx = pointOnSpline(pts, clamp(p + h, 0, 1));
          let deg = (Math.atan2(nx.y - pr.y, nx.x - pr.x) * 180) / Math.PI - INTRINSIC_NOSE;
          while (deg - lastA > 180) deg -= 360;
          while (deg - lastA < -180) deg += 360;
          const blend = smoothStep(clamp(t / 0.14, 0, 1));
          deg = START_ROT * (1 - blend) + deg * blend;
          lastA = deg;
          const lp = Math.exp(-Math.pow((t - 0.17) / 0.07, 2)) * 0.018;
          const growth = smootherStep(clamp((t - 0.04) / 0.22, 0, 1));
          const glide = smootherStep(clamp((t - 0.62) / 0.38, 0, 1));
          const sc = 1 + 0.45 * growth - 0.32 * glide;
          xs.push(pt.x); ys.push(pt.y); rots.push(deg);
          sxs.push(sc * (1 + lp)); sys.push(sc * (1 - lp * 0.7));
        }
        return { xs, ys, rots, sxs, sys, N };
      }

      const renderIdlePlane = () => {
        const stroke = darkMode ? '#0c0c0f' : '#ffffff';
        const fill = darkMode ? '#0c0c0f' : '#ffffff';
        anchor.innerHTML = `<svg width="18" height="18" viewBox="0 0 48 48" style="display:block;transform:rotate(${START_ROT}deg);overflow:visible;">
          <path d="M8 26L43 9L25 30L8 26Z" fill="${fill}"/>
          <path d="M25 30L43 9L30.5 38L25 30Z" fill="${fill}" opacity="0.82"/>
          <path d="M8 26L25 30L30.5 38L19.8 31.7L8 26Z" fill="${fill}" opacity="0.62"/>
          <path d="M25 30L43 9" stroke="${stroke}" stroke-width="1.2" opacity="0.35"/>
        </svg>`;
      };
      renderIdlePlane();

      const validateEmail = () => {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
        chk.classList.toggle('is-valid', ok);
      };
      inp.addEventListener('input', validateEmail);

      // Full-stage canvas for fading smoke vapor trail + crisp folded plane
      const flightCv = document.createElement('canvas');
      flightCv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:10;';
      wrap.appendChild(flightCv);

      const launchFlight = () => {
        if (flying) return;
        flying = true;
        lbl.textContent = 'Folding...';
        anchor.style.opacity = '0';

        const wrapR = wrap.getBoundingClientRect();
        const anchR = anchor.getBoundingClientRect();
        const ox = anchR.left - wrapR.left + anchR.width / 2;
        const oy = anchR.top - wrapR.top + anchR.height / 2;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        flightCv.width = Math.round(wrapR.width * dpr);
        flightCv.height = Math.round(wrapR.height * dpr);
        const ctx = flightCv.getContext('2d');

        const dist = Math.max(380, wrapR.width - ox + 160);
        const fl = buildFlight(dist, 22);
        const dur = 2400;
        const t0 = performance.now();
        const trail = [];

        const drawOrigamiPlane = (x, y, rotDeg, sx, sy) => {
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate((rotDeg * Math.PI) / 180);
          ctx.scale((sx * 24) / 48, (sy * 24) / 48);
          ctx.translate(-24, -24);
          // Soft drop shadow
          ctx.save();
          ctx.translate(1.2, 2.2);
          ctx.fillStyle = 'rgba(0,0,0,0.18)';
          ctx.beginPath(); ctx.moveTo(8, 26); ctx.lineTo(43, 9); ctx.lineTo(30.5, 38); ctx.lineTo(19.8, 31.7); ctx.closePath(); ctx.fill();
          ctx.restore();
          // Folded wings
          ctx.fillStyle = darkMode ? '#ffffff' : '#ffffff';
          ctx.beginPath(); ctx.moveTo(8, 26); ctx.lineTo(43, 9); ctx.lineTo(25, 30); ctx.closePath(); ctx.fill();
          ctx.fillStyle = darkMode ? '#d4d4d8' : '#e6e4df';
          ctx.beginPath(); ctx.moveTo(25, 30); ctx.lineTo(43, 9); ctx.lineTo(30.5, 38); ctx.closePath(); ctx.fill();
          ctx.fillStyle = darkMode ? '#a1a1aa' : '#c9c6be';
          ctx.beginPath(); ctx.moveTo(8, 26); ctx.lineTo(25, 30); ctx.lineTo(30.5, 38); ctx.lineTo(19.8, 31.7); ctx.closePath(); ctx.fill();
          // Crisp origami outline
          ctx.strokeStyle = darkMode ? 'rgba(24,22,20,0.55)' : 'rgba(24,22,20,0.82)';
          ctx.lineWidth = 1.6; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(8, 26); ctx.lineTo(43, 9); ctx.lineTo(30.5, 38); ctx.lineTo(19.8, 31.7); ctx.closePath(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(25, 30); ctx.lineTo(43, 9); ctx.lineTo(20.9, 28.7); ctx.stroke();
          ctx.restore();
        };

        const step = (now) => {
          const el = now - t0;
          const u = clamp(el / dur, 0, 1);
          const fIdx = u * (fl.N - 1);
          const i0 = Math.floor(fIdx), i1 = Math.min(fl.N - 1, i0 + 1), fr = fIdx - i0;
          const px = ox + fl.xs[i0] + (fl.xs[i1] - fl.xs[i0]) * fr;
          const py = oy + fl.ys[i0] + (fl.ys[i1] - fl.ys[i0]) * fr;
          const rot = fl.rots[i0] + (fl.rots[i1] - fl.rots[i0]) * fr;
          const sx = fl.sxs[i0] + (fl.sxs[i1] - fl.sxs[i0]) * fr;
          const sy = fl.sys[i0] + (fl.sys[i1] - fl.sys[i0]) * fr;

          if (u < 1) trail.push({ x: px, y: py, born: now });

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, wrapR.width, wrapR.height);

          const smokeRGB = darkMode ? '244,243,239' : '24,22,20';
          const lifeMs = 1150;
          for (let i = 1; i < trail.length; i++) {
            const p0 = trail[i - 1], p1 = trail[i];
            const age = (now - p1.born) / lifeMs;
            if (age >= 1) continue;
            const fade = Math.pow(1 - age, 1.5);
            const driftY = -age * 6;
            // Soft outer smoke halo
            ctx.strokeStyle = `rgba(${smokeRGB},${(fade * 0.16).toFixed(3)})`;
            ctx.lineWidth = 4.2 + age * 2.5;
            ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y + driftY); ctx.lineTo(p1.x, p1.y + driftY); ctx.stroke();
            // Crisp inner ribbon
            ctx.strokeStyle = `rgba(${smokeRGB},${(fade * 0.42).toFixed(3)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(p0.x, p0.y + driftY); ctx.lineTo(p1.x, p1.y + driftY); ctx.stroke();
          }

          if (u < 1) drawOrigamiPlane(px, py, rot, sx, sy);

          const stillSmoke = trail.some((pt) => now - pt.born < lifeMs);
          if (u < 1 || stillSmoke) {
            raf = requestAnimationFrame(step);
          } else {
            ctx.clearRect(0, 0, wrapR.width, wrapR.height);
            lbl.textContent = 'Sent ✓';
            const tm = setTimeout(() => {
              timers.delete(tm);
              lbl.textContent = 'Subscribe';
              anchor.style.opacity = '1';
              inp.value = '';
              validateEmail();
              flying = false;
            }, 1300);
            timers.add(tm);
          }
        };
        raf = requestAnimationFrame(step);
      };

      form.onsubmit = (e) => {
        e.preventDefault();
        launchFlight();
      };

      if (extraControls) {
        const demoBtn = document.createElement('button');
        demoBtn.textContent = '✈️ Lanzar Avión';
        demoBtn.onclick = () => {
          if (!inp.value.trim()) { inp.value = 'hola@franxudiaz.es'; validateEmail(); }
          launchFlight();
        };
        extraControls.appendChild(demoBtn);

        const thBtn = document.createElement('button');
        thBtn.textContent = '🌑 Fondo Oscuro';
        thBtn.onclick = () => {
          darkMode = !darkMode;
          thBtn.textContent = darkMode ? '☀️ Fondo Claro' : '🌑 Fondo Oscuro';
          thBtn.classList.toggle('active', darkMode);
          form.classList.toggle('is-dark', darkMode);
          wrap.style.background = darkMode ? 'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 76%)' : '#f4f3ef';
          head.querySelector('h2').style.color = darkMode ? '#f4f3ef' : '#181614';
          head.querySelector('p').style.color = darkMode ? '#8e9099' : '#6b6863';
          head.querySelector('div').style.color = darkMode ? '#a1a1aa' : '#8a867f';
          renderIdlePlane();
        };
        extraControls.appendChild(thBtn);
      }

      return () => {
        cancelAnimationFrame(raf);
        timers.forEach((tm) => clearTimeout(tm));
        style.remove();
        wrap.remove();
      };
    },
  },

  // 13. Instagram Post Fan Button (1:1 3 mini-tarjetas de post emergiendo en abanico + gradiente Instagram)
  {
    id: 'instagram-post-fan-btn',
    name: 'Instagram Post Fan Button',
    category: 'buttons',
    catLabel: 'Botón · Social Post Fan 1:1',
    desc: 'Port 1:1 de Instagram Button: píldora minimalista (Dark & White) que al hover enciende el degradado oficial de Instagram y despliega en abanico 3 mini-tarjetas de post con foto e iconos.',
    mount({ stage, extraControls }) {
      const { wrap, head, slot } = createBtnStage(
        stage,
        'SPRING POST FAN · SOCIAL MICRO-UI',
        'Instagram Post Fan Button',
        'Pasa el cursor sobre cualquiera de los dos botones para desplegar las 3 mini-tarjetas de post',
        'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 76%)'
      );
      slot.style.gap = '48px';
      slot.style.paddingTop = '54px';

      const style = document.createElement('style');
      style.textContent = `
        .ig-btn{
          position:relative;display:inline-flex;align-items:center;justify-content:center;
          padding:13px 28px;border-radius:100px;border:none;cursor:pointer;overflow:visible;
          background:transparent;user-select:none;text-decoration:none;
          font-family:Inter,system-ui,-apple-system,sans-serif;
        }
        .ig-bg{
          position:absolute;inset:0;border-radius:100px;z-index:2;
          background:rgb(46,46,38);
          box-shadow:0 12px 28px -10px rgba(0,0,0,0.45);
          transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);
        }
        .ig-btn.is-white .ig-bg{ background:#ffffff;box-shadow:0 12px 28px -10px rgba(0,0,0,0.22); }
        .ig-grad{
          position:absolute;inset:0;border-radius:100px;z-index:3;opacity:0;
          background:linear-gradient(45deg, rgb(255,190,11) -9%, rgb(251,86,7) 22%, rgb(255,0,110) 51.6%, rgb(131,56,236) 95%, rgb(58,134,255) 147%);
          transition:opacity 0.36s cubic-bezier(0.22,1,0.36,1);
        }
        .ig-btn:hover .ig-grad{ opacity:1; }
        .ig-lbl{
          position:relative;z-index:4;font-size:15px;font-weight:600;letter-spacing:0.02em;
          color:#ffffff;transition:color 0.3s ease;
        }
        .ig-btn.is-white .ig-lbl{ color:#1a1a1a; }
        .ig-btn.is-white:hover .ig-lbl{ color:#ffffff; }

        .ig-fan{
          position:absolute;left:50%;bottom:50%;width:142px;height:78px;
          transform:translate(-50%, 10px) scale(0.86);
          opacity:0;pointer-events:none;z-index:1;
          transition:transform 0.45s cubic-bezier(0.22,1.18,0.36,1), opacity 0.32s ease;
        }
        .ig-btn:hover .ig-fan{
          transform:translate(-50%, -26px) scale(1);
          opacity:1;
        }
        .ig-card{
          position:absolute;width:54px;padding:2.5px 2.5px 4px;border-radius:5px;
          background:#ffffff;display:flex;flex-direction:column;gap:2.5px;
          box-shadow:0 1px 2px rgba(31,30,29,0.12), 0 4px 10px rgba(31,30,29,0.16), 0 10px 24px -4px rgba(31,30,29,0.28);
          transition:transform 0.48s cubic-bezier(0.22,1.22,0.36,1);
        }
        .ig-card-l{ left:6px;top:8px;z-index:1;transform:rotate(-4deg) translateX(10px); }
        .ig-card-m{ left:50%;top:0;z-index:2;transform:translateX(-50%) translateY(6px); }
        .ig-card-r{ right:6px;top:8px;z-index:1;transform:rotate(4deg) translateX(-10px); }
        .ig-btn:hover .ig-card-l{ transform:rotate(-10deg) translate(-6px, 2px); }
        .ig-btn:hover .ig-card-m{ transform:translateX(-50%) translateY(-5px); }
        .ig-btn:hover .ig-card-r{ transform:rotate(10deg) translate(6px, 2px); }

        .ig-img{
          width:100%;height:52px;border-radius:3.5px;object-fit:cover;display:block;
        }
        .ig-icons{
          display:flex;align-items:center;gap:2.5px;padding:0 1px;color:#111111;
        }
        .ig-cap{
          width:72%;height:2.5px;border-radius:2px;background:#e4e4e7;margin-left:1px;
        }
      `;
      document.head.appendChild(style);

      const miniIcons = `
        <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>
        <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
      `;

      const photosA = [PORTRAIT_PHOTOS[0], PORTRAIT_PHOTOS[1], PORTRAIT_PHOTOS[2]];
      const photosB = [PORTRAIT_PHOTOS[3], PORTRAIT_PHOTOS[4], PORTRAIT_PHOTOS[5]];

      [
        { white: false, imgs: photosA },
        { white: true, imgs: photosB },
      ].forEach((cfg) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cfg.white ? 'ig-btn is-white' : 'ig-btn';
        btn.innerHTML = `
          <span class="ig-fan" aria-hidden="true">
            <span class="ig-card ig-card-l"><img class="ig-img" src="${cfg.imgs[0]}" alt=""/><span class="ig-icons">${miniIcons}</span><span class="ig-cap"></span></span>
            <span class="ig-card ig-card-m"><img class="ig-img" src="${cfg.imgs[1]}" alt=""/><span class="ig-icons">${miniIcons}</span><span class="ig-cap"></span></span>
            <span class="ig-card ig-card-r"><img class="ig-img" src="${cfg.imgs[2]}" alt=""/><span class="ig-icons">${miniIcons}</span><span class="ig-cap"></span></span>
          </span>
          <span class="ig-bg" aria-hidden="true"></span>
          <span class="ig-grad" aria-hidden="true"></span>
          <span class="ig-lbl">instagram</span>
        `;
        slot.appendChild(btn);
      });

      let lightMode = false;
      if (extraControls) {
        const thBtn = document.createElement('button');
        thBtn.textContent = '☀️ Fondo Claro';
        thBtn.onclick = () => {
          lightMode = !lightMode;
          thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
          thBtn.classList.toggle('active', lightMode);
          wrap.style.background = lightMode ? '#f4f3ef' : 'radial-gradient(circle at 50% 42%, #14151a 0%, #070709 76%)';
          head.querySelector('h2').style.color = lightMode ? '#181614' : '#f4f3ef';
          head.querySelector('p').style.color = lightMode ? '#6b6863' : '#8e9099';
          head.querySelector('div').style.color = lightMode ? '#8a867f' : '#a1a1aa';
        };
        extraControls.appendChild(thBtn);
      }

      return () => { style.remove(); wrap.remove(); };
    },
  },
];
