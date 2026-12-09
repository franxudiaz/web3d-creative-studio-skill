// Pack modular: 14 Botones & Micro-interacciones 1:1 (WebGL Torus, Canvas Particles, Tactical, Wave, Magnetic, Bloom, Shader, Fluid, NovaGlow, GlassBack, CamoLiquid, LiquidMetal Chrome, EyeGlow Iris & Newsletter Pulse)
import { LANDSCAPE_PHOTOS } from './gallery-media.js';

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

  // 2. Particle Disintegrate Button (Codrops 1:1)
  {
    id: 'particle-disintegrate-btn',
    name: 'Particle Disintegrate Button',
    category: 'buttons',
    catLabel: 'Botón · Partículas Canvas 2D',
    author: 'Luis Manuel (Codrops)',
    desc: 'Al hacer clic, el botón se desintegra en una ráfaga de partículas Canvas 2D (círculos, triángulos o cuadrados) con barrido progresivo y se reconstruye automáticamente.',
    mount({ stage, extraControls }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'CANVAS 2D · DISINTEGRATION',
        'Particle Disintegrate Button',
        'Haz clic en el botón para desintegrarlo en partículas y cambia la forma abajo'
      );

      let shape = 'circle';
      let color = '#34d399';
      const holder = document.createElement('div');
      holder.style.cssText = 'position:relative;width:360px;height:180px;display:flex;align-items:center;justify-content:center;';
      const cv = document.createElement('canvas');
      cv.width = 720; cv.height = 360;
      cv.style.cssText = 'position:absolute;inset:0;width:360px;height:180px;pointer-events:none;z-index:4;';
      const ctx = cv.getContext('2d');

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Disintegrate Me';
      btn.style.cssText = `position:relative;z-index:2;padding:16px 38px;border-radius:12px;border:none;background:${color};color:#051014;font-size:17px;font-weight:800;letter-spacing:-0.01em;cursor:pointer;box-shadow:0 16px 40px rgba(52,211,153,0.32);transition:transform 0.2s ease,opacity 0.25s ease;`;
      holder.append(btn, cv);
      slot.appendChild(holder);

      const particles = [];
      let animating = false, progress = 0, raf = 0;

      const trigger = () => {
        if (animating) return;
        animating = true;
        progress = 0;
        particles.length = 0;
        const bw = btn.offsetWidth, bh = btn.offsetHeight;
        const bx = (360 - bw) / 2, by = (180 - bh) / 2;

        const step = () => {
          progress += 0.032;
          const wipe = Math.min(1, progress);
          btn.style.clipPath = `inset(0 0 0 ${(wipe * 100).toFixed(1)}%)`;

          if (wipe < 1) {
            const emitX = bx + wipe * bw;
            for (let i = 0; i < 9; i++) {
              particles.push({
                x: emitX + (Math.random() - 0.5) * 8,
                y: by + Math.random() * bh,
                vx: (Math.random() - 0.35) * 4.2,
                vy: (Math.random() - 0.5) * 3.8,
                r: 2.5 + Math.random() * 5,
                life: 1,
                rot: Math.random() * Math.PI * 2,
                vr: (Math.random() - 0.5) * 0.2,
              });
            }
          }

          ctx.setTransform(2, 0, 0, 2, 0, 0);
          ctx.clearRect(0, 0, 360, 180);
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy + Math.sin(p.life * 10) * 0.35;
            p.rot += p.vr;
            p.life -= 0.022;
            if (p.life <= 0) { particles.splice(i, 1); continue; }
            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = color;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            const sz = p.r * p.life;
            if (shape === 'circle') {
              ctx.beginPath(); ctx.arc(0, 0, sz, 0, Math.PI * 2); ctx.fill();
            } else if (shape === 'square') {
              ctx.fillRect(-sz, -sz, sz * 2, sz * 2);
            } else {
              ctx.beginPath();
              ctx.moveTo(0, -sz * 1.2); ctx.lineTo(sz * 1.1, sz); ctx.lineTo(-sz * 1.1, sz);
              ctx.closePath(); ctx.fill();
            }
            ctx.restore();
          }

          if (wipe < 1 || particles.length > 0) {
            raf = requestAnimationFrame(step);
          } else {
            setTimeout(() => {
              btn.style.transition = 'clip-path 0.55s cubic-bezier(0.22,1,0.36,1)';
              btn.style.clipPath = 'inset(0 0 0 0%)';
              setTimeout(() => {
                btn.style.transition = 'transform 0.2s ease,opacity 0.25s ease';
                animating = false;
              }, 560);
            }, 350);
          }
        };
        raf = requestAnimationFrame(step);
      };
      btn.onclick = trigger;

      if (extraControls) {
        [
          { n: '● Círculos', s: 'circle', c: '#34d399' },
          { n: '▲ Triángulos', s: 'triangle', c: '#38bdf8' },
          { n: '■ Cuadrados', s: 'square', c: '#f43f5e' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.onclick = () => {
            shape = m.s; color = m.c;
            btn.style.background = color;
            extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      return () => { cancelAnimationFrame(raf); wrap.remove(); };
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

  // 4. Wave Reveal Button (Ola líquida ascendente + flecha cinética)
  {
    id: 'wave-reveal-btn',
    name: 'Wave Reveal Button',
    category: 'buttons',
    catLabel: 'Botón · Ola Líquida CSS/SVG',
    desc: 'Botón pill con ola líquida orgánica que sube desde la base al hacer hover invirtiendo el contraste del texto y deslizando la flecha.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'LIQUID FILL · WAVE REVEAL',
        'Wave Reveal Button',
        'Pasa el cursor por encima para activar la ola ascendente'
      );

      const style = document.createElement('style');
      style.textContent = `
        .wv-btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:12px;padding:16px 32px;border-radius:999px;border:1.5px solid rgba(255,255,255,0.28);background:#0b0f17;color:#f8fafc;font-size:16px;font-weight:700;cursor:pointer;transition:border-color 0.4s,transform 0.25s;}
        .wv-btn:active{transform:scale(0.96);}
        .wv-fill{position:absolute;left:-15%;right:-15%;top:115%;height:240%;border-radius:42%;background:#34d399;transition:top 0.65s cubic-bezier(0.22,1,0.36,1),transform 0.65s ease;pointer-events:none;}
        .wv-btn:hover .wv-fill{top:-45%;transform:rotate(14deg);}
        .wv-btn:hover{border-color:#34d399;color:#05130f;}
        .wv-txt,.wv-arr{position:relative;z-index:2;transition:color 0.35s,transform 0.4s cubic-bezier(0.22,1,0.36,1);}
        .wv-btn:hover .wv-arr{transform:translateX(5px);}
      `;
      document.head.appendChild(style);

      [
        { t: 'Start a Project', c: '#34d399' },
        { t: 'View Case Study', c: '#f8fafc' },
      ].forEach((item) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'wv-btn';
        b.innerHTML = `<span class="wv-fill" style="background:${item.c}"></span><span class="wv-txt">${item.t}</span><span class="wv-arr">→</span>`;
        slot.appendChild(b);
      });

      return () => { style.remove(); wrap.remove(); };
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

  // 8. Fluid Pulse Button (Onda fluida que nace exactamente en el punto de entrada del cursor)
  {
    id: 'fluid-pulse-btn',
    name: 'Fluid Pulse Button',
    category: 'buttons',
    catLabel: 'Botón · Fluido Reactivo',
    desc: 'Botón fluido cuya onda de color nace en la coordenada exacta donde entra el cursor y late orgánicamente al pasar por encima.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'ORIGIN-AWARE RIPPLE · PULSE',
        'Fluid Pulse Button',
        'Entra por cualquier borde del botón: el fluido se expande desde el punto exacto del cursor'
      );

      const style = document.createElement('style');
      style.textContent = `
        .fl-btn{position:relative;overflow:hidden;padding:18px 38px;border-radius:999px;border:1.5px solid rgba(255,255,255,0.22);background:#0c1018;color:#f8fafc;font-size:17px;font-weight:700;cursor:pointer;transition:transform 0.3s cubic-bezier(0.22,1,0.36,1),color 0.35s,border-color 0.35s;}
        .fl-btn:hover{transform:scale(1.05);color:#05070b;border-color:#f8fafc;}
        .fl-blob{position:absolute;width:12px;height:12px;border-radius:50%;background:#f8fafc;transform:translate(-50%,-50%) scale(0);transition:transform 0.6s cubic-bezier(0.22,1,0.36,1);pointer-events:none;}
        .fl-btn:hover .fl-blob{transform:translate(-50%,-50%) scale(34);}
        .fl-lbl{position:relative;z-index:2;pointer-events:none;}
      `;
      document.head.appendChild(style);

      ['Book a Call', 'Watch Demo'].forEach((t, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'fl-btn';
        const col = idx === 0 ? '#f8fafc' : '#34d399';
        b.innerHTML = `<span class="fl-blob" style="background:${col}"></span><span class="fl-lbl">${t}</span>`;
        const blob = b.querySelector('.fl-blob');
        b.onpointerenter = (e) => {
          const r = b.getBoundingClientRect();
          blob.style.left = `${e.clientX - r.left}px`;
          blob.style.top = `${e.clientY - r.top}px`;
        };
        slot.appendChild(b);
      });

      return () => { style.remove(); wrap.remove(); };
    },
  },

  // 9. Nova Glow Button (1:1 Borde cónico giratorio triple acento + aura + brillo diagonal)
  {
    id: 'nova-glow-btn',
    name: 'Nova Glow Button',
    category: 'buttons',
    catLabel: 'Botón · Aura Cónica 1:1',
    desc: 'Port 1:1 de NovaGlowButton: cápsula oscura con borde cónico giratorio en 3 tonos (#9C43FE, #4CC2E9, #111499), halo difuso exterior y destello diagonal al hover.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'ROTATING CONIC AURA · SHINE',
        'Nova Glow Button',
        'Borde cónico rotatorio 1:1 con halo exterior y barrido especular al pasar el cursor'
      );

      const outer = document.createElement('div');
      outer.style.cssText = 'position:relative;display:inline-block;';

      const aura = document.createElement('div');
      aura.style.cssText = 'position:absolute;inset:-4px;border-radius:999px;filter:blur(18px);opacity:0.85;pointer-events:none;';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;display:inline-flex;align-items:center;justify-content:center;padding:2px;border-radius:999px;border:none;background:transparent;cursor:pointer;overflow:hidden;isolation:isolate;transition:transform 0.25s cubic-bezier(.2,.8,.2,1);';

      const borderLayer = document.createElement('span');
      borderLayer.style.cssText = 'position:absolute;inset:0;border-radius:999px;pointer-events:none;';

      const inner = document.createElement('span');
      inner.style.cssText = 'position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;padding:16px 36px;border-radius:999px;background:#070711;color:#ffffff;font-size:16px;font-weight:700;overflow:hidden;';

      const shine = document.createElement('span');
      shine.style.cssText = 'position:absolute;inset:0;background:linear-gradient(110deg,transparent 0%,rgba(255,255,255,0.03) 35%,rgba(255,255,255,0.16) 50%,rgba(255,255,255,0.03) 65%,transparent 100%);transform:translateX(-42%);opacity:0.45;pointer-events:none;transition:transform 650ms cubic-bezier(.2,.8,.2,1),opacity 220ms ease;';

      const txt = document.createElement('span');
      txt.textContent = 'Explore now';
      txt.style.cssText = 'position:relative;z-index:2;';

      inner.append(shine, txt);
      btn.append(borderLayer, inner);
      outer.append(aura, btn);
      slot.appendChild(outer);

      btn.onmouseenter = () => { btn.style.transform = 'scale(1.03)'; shine.style.transform = 'translateX(42%)'; shine.style.opacity = '1'; };
      btn.onmouseleave = () => { btn.style.transform = 'none'; shine.style.transform = 'translateX(-42%)'; shine.style.opacity = '0.45'; };

      let raf = 0, rot = 0, last = performance.now();
      const loop = (now) => {
        raf = requestAnimationFrame(loop);
        const dt = (now - last) / 1000; last = now;
        rot = (rot + dt * 120) % 360;
        const g1 = `conic-gradient(from ${rot.toFixed(1)}deg, #111499 0deg, #9C43FE 70deg, #4CC2E9 135deg, transparent 190deg, #111499 260deg, #9C43FE 360deg)`;
        const g2 = `conic-gradient(from ${rot.toFixed(1)}deg, transparent 0deg, #9C43FE 72deg, #4CC2E9 135deg, transparent 210deg, #111499 290deg, transparent 360deg)`;
        borderLayer.style.background = g1;
        aura.style.background = g2;
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 10. Glass Back Button (Apple Frosted Back Pill 1:1)
  {
    id: 'glass-back-btn',
    name: 'Glass Back Button (Apple)',
    category: 'buttons',
    catLabel: 'Botón · Apple Glass Back 1:1',
    desc: 'Port 1:1 de LiquidGlassBackButton: botón de retorno estilo Apple con cristal esmerilado direccional, borde iluminado por ángulo de luz y pulsación táctil sobre fondo fotográfico.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'APPLE GLASSMORPHISM · DIRECTIONAL RIM',
        'Glass Back Button',
        'Pasa el cursor y haz clic para sentir la compresión táctil y el brillo direccional',
        '#08090d'
      );

      const bg = document.createElement('img');
      bg.src = LANDSCAPE_PHOTOS[1];
      bg.alt = '';
      bg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(0.55) saturate(1.1);pointer-events:none;z-index:0;';
      wrap.prepend(bg);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;display:inline-flex;align-items:center;gap:10px;padding:14px 24px 14px 18px;border-radius:999px;border:1px solid rgba(255,255,255,0.22);background:linear-gradient(135deg,rgba(255,255,255,0.18) 0%,rgba(255,255,255,0.05) 55%,rgba(255,255,255,0.12) 100%);backdrop-filter:blur(20px) saturate(160%);-webkit-backdrop-filter:blur(20px) saturate(160%);color:#ffffff;font-size:15px;font-weight:600;cursor:pointer;box-shadow:0 14px 36px rgba(0,0,0,0.45),inset 0 1px 1px rgba(255,255,255,0.45),inset 0 -1px 1px rgba(0,0,0,0.25);transition:transform 0.22s cubic-bezier(0.22,1,0.36,1),background 0.25s,box-shadow 0.25s;';
      btn.innerHTML = `<svg class="gb-arr" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="transition:transform 0.25s ease;"><polyline points="15 18 9 12 15 6"/></svg><span>Back to Gallery</span>`;
      const arr = btn.querySelector('.gb-arr');
      btn.onmouseenter = () => { btn.style.transform = 'scale(1.04)'; arr.style.transform = 'translateX(-3px)'; };
      btn.onmouseleave = () => { btn.style.transform = 'none'; arr.style.transform = 'none'; };
      btn.onmousedown = () => { btn.style.transform = 'scale(0.95)'; };
      btn.onmouseup = () => { btn.style.transform = 'scale(1.04)'; };
      slot.appendChild(btn);

      return () => { wrap.remove(); };
    },
  },

  // 11. Camo Liquid Glass Button (Ondas topo líquidas + cristal + puntos searching)
  {
    id: 'camo-liquid-btn',
    name: 'Camo Liquid Glass Button',
    category: 'buttons',
    catLabel: 'Botón · Camo Líquido & Glass',
    desc: 'Botón con textura líquida camuflaje animada en Canvas bajo una cápsula de cristal esmerilado y puntos pulsantes de búsqueda.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'LIQUID CAMO · FROSTED SHELL',
        'Camo Liquid Button',
        'Patrón orgánico líquido en tiempo real bajo cristal esmerilado'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes camoDot { 0%,80%,100%{transform:scale(0.6);opacity:0.35} 40%{transform:scale(1.15);opacity:1} }
        .cm-d{width:6px;height:6px;border-radius:50%;background:#d9f99d;animation:camoDot 1.2s infinite ease-in-out;}
      `;
      document.head.appendChild(style);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;overflow:hidden;display:inline-flex;align-items:center;gap:14px;padding:16px 30px;border-radius:18px;border:1px solid rgba(217,249,157,0.3);background:#121712;color:#f7fee7;font-size:16px;font-weight:700;cursor:pointer;box-shadow:0 20px 50px rgba(0,0,0,0.6);transition:transform 0.25s ease;';

      const cv = document.createElement('canvas');
      cv.width = 260; cv.height = 80;
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0.75;pointer-events:none;';
      const ctx = cv.getContext('2d');

      const glass = document.createElement('span');
      glass.style.cssText = 'position:absolute;inset:0;backdrop-filter:blur(8px);background:linear-gradient(180deg,rgba(255,255,255,0.12),rgba(0,0,0,0.32));pointer-events:none;';

      const txt = document.createElement('span');
      txt.textContent = 'Scanning Sector';
      txt.style.cssText = 'position:relative;z-index:2;';
      const dots = document.createElement('span');
      dots.style.cssText = 'position:relative;z-index:2;display:inline-flex;gap:4px;';
      dots.innerHTML = '<span class="cm-d"></span><span class="cm-d" style="animation-delay:0.2s"></span><span class="cm-d" style="animation-delay:0.4s"></span>';

      btn.append(cv, glass, txt, dots);
      slot.appendChild(btn);

      btn.onmouseenter = () => { btn.style.transform = 'scale(1.04)'; };
      btn.onmouseleave = () => { btn.style.transform = 'none'; };

      let raf = 0, t = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        t += 0.025;
        ctx.fillStyle = '#182419';
        ctx.fillRect(0, 0, 260, 80);
        const blobs = [
          { x: 60 + Math.sin(t) * 40, y: 40 + Math.cos(t * 0.8) * 18, r: 52, c: '#365314' },
          { x: 165 + Math.cos(t * 1.1) * 45, y: 36 + Math.sin(t * 0.9) * 20, r: 58, c: '#4d7c0f' },
          { x: 215 + Math.sin(t * 0.7) * 30, y: 50 + Math.cos(t * 1.2) * 16, r: 44, c: '#84cc16' },
        ];
        blobs.forEach((b) => {
          const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
          g.addColorStop(0, b.c); g.addColorStop(1, 'transparent');
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
        });
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); style.remove(); wrap.remove(); };
    },
  },

  // 12. Liquid Metal Chrome Pill (Borde mercurio líquido animado + bisel metálico)
  {
    id: 'liquid-metal-chrome-btn',
    name: 'Liquid Metal Chrome Pill',
    category: 'buttons',
    catLabel: 'Botón · Mercurio Cromado',
    desc: 'Cápsula cromada con borde de mercurio líquido en movimiento continuo, bisel metálico pulido y flecha derecha cinética.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'LIQUID MERCURY · CHROME BEVEL',
        'Liquid Metal Chrome Pill',
        'Borde de mercurio fluido con reflejo metálico especular al hover'
      );

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;padding:3px;border-radius:999px;border:none;cursor:pointer;overflow:hidden;box-shadow:0 22px 54px rgba(0,0,0,0.75);transition:transform 0.25s cubic-bezier(0.22,1,0.36,1);';

      const mercury = document.createElement('span');
      mercury.style.cssText = 'position:absolute;inset:-120%;pointer-events:none;';

      const core = document.createElement('span');
      core.style.cssText = 'position:relative;z-index:2;display:inline-flex;align-items:center;gap:14px;padding:16px 32px;border-radius:999px;background:linear-gradient(180deg,#262930 0%,#121418 52%,#1c1f26 100%);color:#f8fafc;font-size:17px;font-weight:700;letter-spacing:-0.015em;box-shadow:inset 0 1px 1px rgba(255,255,255,0.45),inset 0 -2px 4px rgba(0,0,0,0.7);';
      core.innerHTML = `<span>Get Early Access</span><span class="lm-a" style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#ffffff,#94a3b8);color:#090b10;font-size:15px;font-weight:900;transition:transform 0.3s ease;">→</span>`;
      const arr = core.querySelector('.lm-a');

      btn.append(mercury, core);
      slot.appendChild(btn);

      let spd = 1;
      btn.onmouseenter = () => { spd = 2.6; btn.style.transform = 'scale(1.03)'; arr.style.transform = 'translateX(4px)'; };
      btn.onmouseleave = () => { spd = 1; btn.style.transform = 'none'; arr.style.transform = 'none'; };

      let raf = 0, a = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        a = (a + 0.9 * spd) % 360;
        mercury.style.background = `conic-gradient(from ${a.toFixed(1)}deg,#1e293b 0deg,#f8fafc 45deg,#94a3b8 95deg,#0f172a 160deg,#e2e8f0 225deg,#64748b 290deg,#1e293b 360deg)`;
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); wrap.remove(); };
    },
  },

  // 13. Eye Glow Iris Button (1:1 botón obsidiana con visor iris que sigue al ratón + haz orbital)
  {
    id: 'eye-glow-iris-btn',
    name: 'Eye Glow Iris Button',
    category: 'buttons',
    catLabel: 'Botón · Iris Tracker 1:1',
    desc: 'Port 1:1 de EyeGlowButton: botón obsidiana con lente/visor incrustado cuya pupila sigue suavemente al ratón, haz cónico orbital y foco especular al hover.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'IRIS TRACKER · ORBITAL BEAM',
        'Eye Glow Iris Button',
        'Mueve el cursor por toda la pantalla: el visor del botón te sigue con la mirada'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes irisOrbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .eg-beam{position:absolute;inset:-140%;background:conic-gradient(from 90deg,transparent 0deg,transparent 240deg,#A9D7F5 300deg,#FFFFFF 326deg,transparent 345deg);animation:irisOrbit 4.2s linear infinite;pointer-events:none;}
      `;
      document.head.appendChild(style);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'position:relative;padding:1.5px;border-radius:999px;border:none;background:rgba(255,255,255,0.12);cursor:pointer;overflow:hidden;box-shadow:0 20px 55px rgba(0,0,0,0.7),0 0 28px rgba(169,215,245,0.18);transition:transform 0.28s cubic-bezier(0.22,1,0.36,1);';

      const beam = document.createElement('span');
      beam.className = 'eg-beam';

      const core = document.createElement('span');
      core.style.cssText = 'position:relative;z-index:2;display:inline-flex;align-items:center;gap:22px;padding:10px 12px 10px 26px;border-radius:999px;background:#16191F;color:#F3F5F7;font-size:15.5px;font-weight:600;letter-spacing:-0.02em;overflow:hidden;';

      const spot = document.createElement('span');
      spot.style.cssText = 'position:absolute;inset:0;opacity:0;transition:opacity 0.25s ease;pointer-events:none;';

      const lbl = document.createElement('span');
      lbl.textContent = 'Explore more';
      lbl.style.cssText = 'position:relative;z-index:2;';

      // Visor con ojo/pupila interactiva
      const visor = document.createElement('span');
      visor.style.cssText = 'position:relative;z-index:2;width:40px;height:40px;border-radius:50%;background:#12171E;border:1px solid rgba(169,215,245,0.35);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 2px 8px rgba(0,0,0,0.8),0 0 16px rgba(169,215,245,0.22);';

      const eye = document.createElement('span');
      eye.style.cssText = 'width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 38% 35%,#ffffff,#E7EAE6 65%,#b9c4cf);display:flex;align-items:center;justify-content:center;overflow:hidden;';

      const pupil = document.createElement('span');
      pupil.style.cssText = 'width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 35% 32%,#4f6d8a 0%,#161B21 55%,#07090c 100%);box-shadow:0 0 6px rgba(169,215,245,0.45);will-change:transform;';

      eye.appendChild(pupil);
      visor.appendChild(eye);
      core.append(spot, lbl, visor);
      btn.append(beam, core);
      slot.appendChild(btn);

      let tx = 0, ty = 0, cx = 0, cy = 0;
      const onMove = (e) => {
        const r = visor.getBoundingClientRect();
        const vx = r.left + r.width / 2, vy = r.top + r.height / 2;
        const ang = Math.atan2(e.clientY - vy, e.clientX - vx);
        const dist = Math.min(6, Math.hypot(e.clientX - vx, e.clientY - vy) * 0.04);
        tx = Math.cos(ang) * dist;
        ty = Math.sin(ang) * dist;

        const br = core.getBoundingClientRect();
        const sx = e.clientX - br.left, sy = e.clientY - br.top;
        spot.style.background = `radial-gradient(140px circle at ${sx}px ${sy}px, rgba(169,215,245,0.22), transparent 70%)`;
      };
      btn.onmouseenter = () => { btn.style.transform = 'translateY(-1px) scale(1.02)'; spot.style.opacity = '1'; };
      btn.onmouseleave = () => { btn.style.transform = 'none'; spot.style.opacity = '0'; };
      btn.onmousedown = () => { btn.style.transform = 'scale(0.98)'; };
      btn.onmouseup = () => { btn.style.transform = 'translateY(-1px) scale(1.02)'; };
      addEventListener('mousemove', onMove, { passive: true });

      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        cx += (tx - cx) * 0.16;
        cy += (ty - cy) * 0.16;
        pupil.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); style.remove(); wrap.remove(); };
    },
  },

  // 14. Newsletter Pulse Input & Send Button (Campo interactivo con pulso + estado enviado)
  {
    id: 'newsletter-pulse-btn',
    name: 'Newsletter Pulse Input & Send',
    category: 'buttons',
    catLabel: 'Botón · Newsletter Pulse',
    desc: 'Barra interactiva de suscripción con anillo pulsante reactivo al foco, botón Send cinético y morph automático a confirmación ✓ Subscribed.',
    mount({ stage }) {
      const { wrap, slot } = createBtnStage(
        stage,
        'MICRO-FORM · PULSE GLOW',
        'Newsletter Pulse Button',
        'Escribe cualquier correo y pulsa Subscribe para ver la transición de confirmación'
      );

      const style = document.createElement('style');
      style.textContent = `
        @keyframes nlPulse { 0%,100%{box-shadow:0 0 0 0 rgba(52,211,153,0.35),0 18px 46px rgba(0,0,0,0.55)} 50%{box-shadow:0 0 0 6px rgba(52,211,153,0.08),0 18px 46px rgba(0,0,0,0.55)} }
        .nl-form{display:flex;align-items:center;gap:8px;padding:6px 6px 6px 20px;border-radius:999px;background:rgba(15,23,42,0.86);border:1px solid rgba(148,163,184,0.28);width:min(90vw,440px);transition:border-color 0.25s,box-shadow 0.25s;}
        .nl-form:focus-within{border-color:#34d399;animation:nlPulse 2s infinite;}
        .nl-inp{flex:1;min-width:0;border:none;background:transparent;color:#f8fafc;font-size:14.5px;outline:none;}
        .nl-inp::placeholder{color:#64748b;}
        .nl-send{padding:12px 22px;border-radius:999px;border:none;background:#34d399;color:#05140f;font-size:14px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:transform 0.2s,background 0.25s,color 0.25s;white-space:nowrap;}
        .nl-send:hover{transform:scale(1.04);background:#6ee7b7;}
        .nl-send:active{transform:scale(0.96);}
      `;
      document.head.appendChild(style);

      const form = document.createElement('form');
      form.className = 'nl-form';
      form.innerHTML = `
        <input class="nl-inp" type="email" placeholder="hola@franxudiaz.es" required />
        <button class="nl-send" type="submit"><span>Subscribe</span><span>→</span></button>
      `;
      const inp = form.querySelector('.nl-inp');
      const btn = form.querySelector('.nl-send');

      let resetT = 0;
      form.onsubmit = (e) => {
        e.preventDefault();
        btn.style.background = '#f8fafc';
        btn.style.color = '#05140f';
        btn.innerHTML = '<span>✓ Subscribed!</span>';
        inp.value = '';
        clearTimeout(resetT);
        resetT = setTimeout(() => {
          btn.style.background = '#34d399';
          btn.innerHTML = '<span>Subscribe</span><span>→</span>';
        }, 2200);
      };
      slot.appendChild(form);

      return () => { clearTimeout(resetT); style.remove(); wrap.remove(); };
    },
  },
];
