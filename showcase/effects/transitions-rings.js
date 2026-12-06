import * as THREE from 'three';

export const TRANSITIONS_RINGS_EFFECTS = [
  // 1. Exact franxudiaz.es Polar fBm Ring Preloader (1:1 PolarRingCanvas.tsx)
  {
    id: 'polar-fbm-ring-exact',
    name: 'Polar fBm Ring Preloader (franxudiaz.es)',
    category: 'transitions',
    catLabel: 'Preloader · WebGL 1:1',
    author: 'Ksenia Kondrashova',
    source: 'https://franxudiaz.es/',
    desc: 'Anillo de carga EXACTO de franxudiaz.es: fBm polar 8 octavas, arco progresivo 0→100%, reacción al cursor y explosión en 5 chispas al hacer clic.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const gl = canvas.getContext('webgl', { alpha: true });
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=0.5*(a_pos+1.0); gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision mediump float; varying vec2 vUv;
        uniform float u_time, u_progress, u_click_time; uniform vec2 u_pointer, u_click, u_res;
        #define TWO_PI 6.28318530718
        #define PI 3.14159265358979323846
        float rand(vec2 n){return fract(cos(dot(n,vec2(12.9898,4.1414)))*43758.5453);}
        float noise(vec2 n){const vec2 d=vec2(0.0,1.0);vec2 b=floor(n),f=smoothstep(vec2(0.0),vec2(1.0),fract(n));return mix(mix(rand(b),rand(b+d.yx),f.x),mix(rand(b+d.xy),rand(b+d.yy),f.x),f.y);}
        float fbm(vec2 n){float t=0.0,a=0.42;for(int i=0;i<8;i++){t+=noise(n)*a;n+=n;a*=0.6;}return t;}
        float get_ring(vec2 uv,float ir,float or){float d=length(uv),lw=max(0.001,or-ir);return clamp(smoothstep(ir,ir+lw,d)-smoothstep(or,or+lw,d),0.0,1.0);}
        float get_dot(vec2 uv,vec2 c,float p){return pow(clamp(1.0-length(uv-c),0.0,1.0),p)*0.22;}
        float get_sym(float v,float p){return 1.0-pow(1.0-pow(2.0*v-1.0,4.0),p);}
        void main(){
          float asp = u_res.x / max(1.0, u_res.y);
          vec2 uv = (vUv * 2.0 - 1.0) * vec2(asp, 1.0);
          uv.x -= 0.14;
          uv *= 1.45;
          float t = 0.00038 * u_time, tc = 0.001 * u_click_time;
          float expl = pow(max(0.0, (1.0 - step(3.2, tc)) * tc), 0.6);
          float atg = atan(uv.y, uv.x), angle = (atg + PI) / TWO_PI;
          float cwAngle = fract(atan(uv.x, uv.y) / TWO_PI + 1.0);
          vec2 puv = vec2(atg, t + 2.0 / pow(max(0.05, length(uv)), 0.5)) * 4.0;
          float nl = fbm(puv); puv.x = mod(puv.x, 4.0 * TWO_PI); float nr = fbm(puv);
          float n = mix(nr, nl, smoothstep(-0.2, 0.2, uv.x));
          // Bordes orgánicos ahumados tanto en el inicio (12h) como en la punta, sin corte recto
          float noiseWarp = (n - 0.5) * 0.055;
          float headMask = smoothstep(u_progress + 0.045, u_progress - 0.025, cwAngle + noiseWarp);
          float tailFade = smoothstep(0.0, 0.09, cwAngle + noiseWarp);
          float closeBlend = smoothstep(0.86, 0.995, u_progress);
          float progMask = mix(headMask * tailFade, 1.0, closeBlend);
          float angDist = min(abs(cwAngle - u_progress), 1.0 - abs(cwAngle - u_progress));
          float tipGlow = exp(-pow(angDist * 24.0, 2.0)) * 0.85 * (1.0 - closeBlend) * smoothstep(0.0, 0.05, u_progress);
          vec2 pt = (u_pointer * 2.0 - 1.0) * vec2(asp, 1.0); pt.x -= 0.14; pt *= 1.45;
          vec2 cl = (u_click * 2.0 - 1.0) * vec2(asp, 1.0); cl.x -= 0.14; cl *= 1.45;
          float ps = 0.0;
          for(int i=0;i<5;i++){
            float a = float(i)/5.0 * TWO_PI + 4.0 * t;
            float sp = 2.6 * expl * max(0.25, rand(vec2(float(i))));
            ps += get_dot(uv, cl + vec2(sp*cos(a), -sp*sin(a)), 2.0);
          }
          ps = (ps / 5.0) * min(5.0, 14.0 * expl) + get_dot(uv, pt, 3.6);
          ps *= 1.0 - pow(smoothstep(1.6, 0.0, length(uv)), 36.0);
          float rad = 0.70 + 0.26 * ps, th = 0.085 + 0.42 * pow(max(0.0, ps), 0.65);
          float rf = get_ring(uv * (0.92 + 0.34 * n), rad - 0.8 * th, rad + 0.22 * th);
          float rs = rf * (0.16 + 0.84 * progMask + tipGlow);
          vec3 rc = mix(vec3(0.08, 0.98, 0.58), vec3(0.18, 0.86, 1.0), get_sym(fract(angle + 0.22 * t), 5.0));
          vec3 pc = rc * (1.1 + 14.0 * pow(ps, 1.8)) * ps;
          vec3 col = mix(vec3(0.88, 1.0, 0.96), rc, 0.42) * rs * 1.05 + pc * 1.1;
          gl_FragColor = vec4(vec3(0.012, 0.024, 0.036) + col, 1.0);
        }
      `;
      const cS=(t,s)=>{const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh;};
      const prog=gl.createProgram(); gl.attachShader(prog,cS(gl.VERTEX_SHADER,vs)); gl.attachShader(prog,cS(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(prog); gl.useProgram(prog);
      const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const loc=gl.getAttribLocation(prog,'a_pos'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      const uTime=gl.getUniformLocation(prog,'u_time'), uProg=gl.getUniformLocation(prog,'u_progress'), uClickT=gl.getUniformLocation(prog,'u_click_time'), uPtr=gl.getUniformLocation(prog,'u_pointer'), uClk=gl.getUniformLocation(prog,'u_click'), uRes=gl.getUniformLocation(prog,'u_res');

      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><div id="polarExactPct" style="font-size:34px;font-weight:800;letter-spacing:0.12em;color:#ecfdf5">0%</div><p class="demo-sub">Mueve el cursor cerca del anillo y haz clic para lanzar las 5 chispas orbitales</p></div>`);
      let p = 0, clickTime = 99999;
      const ptr = [0.55, 0.5], clk = [0.55, 0.5];
      const onMove = (e) => { ptr[0] = e.clientX / innerWidth; ptr[1] = 1 - e.clientY / innerHeight; };
      const onDown = (e) => { clk[0] = e.clientX / innerWidth; clk[1] = 1 - e.clientY / innerHeight; clickTime = 0; };
      addEventListener('mousemove', onMove); addEventListener('mousedown', onDown);

      const replay = document.createElement('button'); replay.textContent = '↻ Reiniciar 0% → 100%'; replay.onclick = () => { p = 0; };
      extraControls.appendChild(replay);

      const resize = () => { const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize', resize);

      let raf=0, last=performance.now();
      const loop = (now) => {
        const dt = now - last; last = now;
        p = Math.min(1, p + dt * 0.00035);
        clickTime += dt;
        const el = document.getElementById('polarExactPct'); if (el) el.textContent = Math.round(p*100) + '%';
        gl.uniform1f(uTime, now); gl.uniform1f(uProg, p); gl.uniform1f(uClickT, clickTime);
        gl.uniform2f(uPtr, ptr[0], ptr[1]); gl.uniform2f(uClk, clk[0], clk[1]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); removeEventListener('mousedown', onDown); };
    },
  },

  // 2. Exact franxudiaz.es Ink-Smoke Dissolve Transition
  {
    id: 'ink-smoke-dissolve',
    name: 'Ink-Smoke Dissolve (franxudiaz.es)',
    category: 'transitions',
    catLabel: 'Transición · WebGL 1:1',
    source: 'https://franxudiaz.es/',
    desc: 'Transición EXACTA de franxudiaz.es: humo negro tinta con bordes verde esmeralda (Domain-Warped fBm) que invade y descubre la siguiente escena.',
    mount({ stage, createFullCanvas, compileQuadGL, extraControls }) {
      const scenes = [
        { title: 'ESCENA A', bg: 'radial-gradient(circle at 60% 45%, #0f2922 0%, #07111a 65%, #03060a 100%)' },
        { title: 'ESCENA B', bg: 'radial-gradient(circle at 40% 55%, #1d1236 0%, #090d1c 65%, #03040a 100%)' },
      ];
      let sceneIdx = 0;

      const bg = document.createElement('div');
      bg.className = 'center-demo';
      bg.style.background = scenes[0].bg;
      bg.innerHTML = `<h1 class="demo-h1" id="smokeSceneLabel">ESCENA A</h1><p class="demo-sub">Haz scroll con la rueda, usa el deslizador o pulsa "Simular transición" para cruzar el humo negro-esmeralda</p>`;
      stage.appendChild(bg);

      const canvas = createFullCanvas(); canvas.style.pointerEvents = 'none';
      const gl = canvas.getContext('webgl', { alpha: true });
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0.0,1.0); }`;
      const fs = `
        precision highp float; varying vec2 vUv; uniform float uTime, uCover; uniform vec2 uRes;
        float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
        const mat2 rot=mat2(0.8,0.6,-0.6,0.8);
        float fbm(vec2 p){float v=0.0,a=0.52;for(int i=0;i<5;i++){v+=a*noise(p);p=rot*p*2.03+vec2(17.1,31.7);a*=0.5;}return v;}
        void main(){
          float c=clamp(uCover,0.0,1.0); if(c<=0.001){gl_FragColor=vec4(0.0);return;}
          vec2 uv=(vUv-0.5)*vec2(uRes.x/max(1.0,uRes.y),1.0); float t=uTime*0.55; vec2 bp=uv*2.35;
          vec2 q=vec2(fbm(bp+vec2(t*0.28,-t*0.22)),fbm(bp+vec2(-t*0.24+5.2,t*0.19+1.3)));
          vec2 r=vec2(fbm(bp+3.1*q+vec2(1.7,9.2)+t*0.34),fbm(bp+3.1*q+vec2(8.3,2.8)-t*0.29));
          float sf=fbm(bp+2.6*r), dw=fbm(bp*2.2-1.9*r+vec2(t*0.45,-t*0.35)), ed=length(vUv-0.5)*1.42;
          float dens=sf*0.68+dw*0.32+ed*0.62-mix(1.42,-0.18,smoothstep(0.0,1.0,c));
          float a=max(smoothstep(0.0,0.68,dens),smoothstep(0.86,0.97,c));
          float cr=smoothstep(0.25,0.82,length(r)*0.80+dw*0.45);
          float fw=smoothstep(0.02,0.40,a)*(1.0-smoothstep(0.50,0.92,a));
          vec3 col=mix(vec3(0.0),vec3(0.015,0.085,0.06),cr*0.85);
          col=mix(col,vec3(0.063,0.54,0.37),fw*(0.45+0.55*dw));
          gl_FragColor=vec4(col,clamp(a,0.0,1.0));
        }
      `;
      const prog = compileQuadGL(gl, vs, fs);
      const uTime = gl.getUniformLocation(prog, 'uTime');
      const uCover = gl.getUniformLocation(prog, 'uCover');
      const uRes = gl.getUniformLocation(prog, 'uRes');

      const setSceneVisual = (idx) => {
        sceneIdx = idx;
        bg.style.background = scenes[sceneIdx].bg;
        const el = document.getElementById('smokeSceneLabel');
        if (el) el.textContent = scenes[sceneIdx].title;
      };

      // scrollPos in [0..1]: 0 = Scene A clear, 0.5 = full smoke cover, 1 = Scene B clear
      let scrollTarget = 0.22;
      let scrollCurrent = 0.22;
      let cover = Math.sin(scrollCurrent * Math.PI);
      let autoAnim = false;
      let animElapsed = 0;
      const ANIM_DURATION = 3.0; // 3 seconds cinematic crossfade
      let swapped = false;

      const lbl = document.createElement('label');
      lbl.innerHTML = `<span>Densidad humo</span><span id="smkVal">${Math.round(cover * 100)}%</span>`;
      const sl = document.createElement('input');
      sl.type = 'range'; sl.min = '0'; sl.max = '1'; sl.step = '0.01'; sl.value = cover.toFixed(2);
      sl.oninput = () => {
        autoAnim = false;
        cover = Number(sl.value);
        scrollTarget = scrollCurrent = Math.asin(Math.min(1, Math.max(0, cover))) / Math.PI;
        const vEl = document.getElementById('smkVal');
        if (vEl) vEl.textContent = Math.round(cover * 100) + '%';
      };
      const btn = document.createElement('button');
      btn.textContent = '▶ Simular transición completa (3s)';
      btn.onclick = () => {
        autoAnim = true;
        animElapsed = 0;
        swapped = false;
      };
      extraControls.append(lbl, sl, btn);

      let manualSlider = false;
      sl.addEventListener('pointerdown', () => { manualSlider = true; });
      sl.addEventListener('pointerup', () => { manualSlider = false; });

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        autoAnim = false;
        manualSlider = false;
        scrollTarget = Math.max(0, Math.min(1, scrollTarget + e.deltaY * 0.00075));
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        canvas.width = innerWidth * dpr;
        canvas.height = innerHeight * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(uRes, canvas.width, canvas.height);
      };
      resize();
      addEventListener('resize', resize);

      let raf = 0;
      let prev = performance.now();
      const loop = (now) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - prev) * 0.001));
        prev = now;

        if (autoAnim) {
          animElapsed += dt;
          const p = Math.min(1, animElapsed / ANIM_DURATION);
          // Smooth bell curve: gentle fade-in, lush hold at peak cover, gentle dissolve-out
          const eased = Math.sin(p * Math.PI);
          cover = Math.pow(Math.max(0, eased), 0.85);
          sl.value = cover.toFixed(2);
          const vEl = document.getElementById('smkVal');
          if (vEl) vEl.textContent = Math.round(cover * 100) + '%';
          if (p >= 0.5 && !swapped) {
            swapped = true;
            setSceneVisual(sceneIdx === 0 ? 1 : 0);
          }
          if (p >= 1) {
            autoAnim = false;
            scrollTarget = scrollCurrent = sceneIdx;
          }
        } else if (!manualSlider) {
          scrollCurrent += (scrollTarget - scrollCurrent) * (1 - Math.exp(-8 * dt));
          cover = Math.sin(scrollCurrent * Math.PI);
          sl.value = cover.toFixed(2);
          const vEl = document.getElementById('smkVal');
          if (vEl) vEl.textContent = Math.round(cover * 100) + '%';
          const wantIdx = scrollCurrent >= 0.5 ? 1 : 0;
          if (wantIdx !== sceneIdx) setSceneVisual(wantIdx);
        }

        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uTime, now * 0.001);
        gl.uniform1f(uCover, cover);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        stage.removeEventListener('wheel', onWheel);
      };
    },
  },

  // 3. REAL 1:1 Homiot Contact: Liquid Ink-Blot Wordmark Reveal (FluidRevealCanvas.tsx Navier-Stokes 2D)
  {
    id: 'homiot-liquid-reveal',
    name: 'Liquid Ink-Blot Wordmark (Homiot)',
    category: 'transitions',
    catLabel: 'Revelado · Navier-Stokes 1:1',
    source: 'https://homiot.es/',
    desc: 'Port EXACTO 1:1 de HomiotV3 (FluidRevealCanvas.tsx): simulación Navier-Stokes 2D en GPU (18 iteraciones Jacobi) con corte líquido nítido. ⚠️ Requiere una imagen de fondo personalizada (revealImageUrl) para revelar.',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div');
      wrap.style.cssText =
        'position:absolute;inset:0;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px 3vw;gap:18px;user-select:none;';
      const container = document.createElement('div');
      container.style.cssText =
        'position:relative;width:min(94%, 1180px);aspect-ratio:3/1;overflow:hidden;touch-action:none;cursor:crosshair;';
      const caption = document.createElement('div');
      caption.style.cssText =
        'font:500 13px/1.5 Inter,system-ui,sans-serif;color:rgba(226,232,240,0.72);text-align:center;max-width:640px;pointer-events:none;';
      caption.innerHTML =
        'Pasa el cursor sobre <strong style="color:#fff">Hom<span style="color:#00d1ff">iOT</span></strong> para revelar la imagen oculta con fluido Navier-Stokes 2D.<br><span style="color:#38bdf8;font-size:12px">⚠️ Nota: Este efecto requiere proporcionar una imagen de fondo (<code>revealImageUrl</code>) — aquí usa <code>homiot_iot.png</code> de HomiotV3.</span>';
      wrap.append(container, caption);
      stage.appendChild(wrap);

      const BASE_VERTEX = `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = vec4(position, 1.0); }
      `;
      const SPLAT_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uTarget; uniform float uAspect; uniform vec2 uPoint; uniform vec3 uColor; uniform float uRadius;
        void main() {
          vec2 p = vUv - uPoint; p.x *= uAspect;
          vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
          vec3 base = texture2D(uTarget, vUv).xyz;
          gl_FragColor = vec4(base + splat, 1.0);
        }
      `;
      const ADVECTION_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uVelocity, uSource; uniform vec2 uTexelSize; uniform float uDt, uDissipation;
        void main() {
          vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
          gl_FragColor = uDissipation * texture2D(uSource, coord);
        }
      `;
      const DIVERGENCE_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uVelocity; uniform vec2 uTexelSize;
        void main() {
          float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
          float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
          float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
          float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
          gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
        }
      `;
      const PRESSURE_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uPressure, uDivergence; uniform vec2 uTexelSize;
        void main() {
          float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
          float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
          float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).y;
          float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).y;
          float div = texture2D(uDivergence, vUv).x;
          gl_FragColor = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
        }
      `;
      const GRADIENT_SUBTRACT_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uPressure, uVelocity; uniform vec2 uTexelSize;
        void main() {
          float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
          float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
          float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).y;
          float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).y;
          vec2 vel = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B);
          gl_FragColor = vec4(vel, 0.0, 1.0);
        }
      `;
      const COMPOSITE_FRAGMENT = `
        precision highp float; varying vec2 vUv;
        uniform sampler2D uBaseTexture, uRevealTexture, uDyeTexture;
        void main() {
          vec4 baseColor = texture2D(uBaseTexture, vUv);
          vec4 revealColor = texture2D(uRevealTexture, vUv);
          float dye = texture2D(uDyeTexture, vUv).r;
          float mask = smoothstep(0.50, 0.515, dye * 4.5);
          gl_FragColor = mix(baseColor, revealColor, mask);
        }
      `;

      const createBaseWordmarkTexture = (width, height) => {
        const c = document.createElement('canvas');
        c.width = width; c.height = height;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, width, height);
        const baseFontSize = Math.round(height * 0.84);
        ctx.font = `700 ${baseFontSize}px Inter, system-ui, -apple-system, sans-serif`;
        ctx.textBaseline = 'middle';
        const homText = 'Hom', iotText = 'iOT';
        const rawHomW = ctx.measureText(homText).width;
        const rawTotalW = rawHomW + ctx.measureText(iotText).width;
        const scaleX = (width * 0.918) / Math.max(rawTotalW, 1);
        ctx.save();
        ctx.translate(width * 0.048, height * 0.535);
        ctx.scale(scaleX, 1.0);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(homText, 0, 0);
        ctx.fillStyle = '#00d1ff';
        ctx.fillText(iotText, rawHomW, 0);
        ctx.restore();
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        return tex;
      };

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(Math.max(container.clientWidth, 1), Math.max(container.clientHeight, 1));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);

      const isFloat = renderer.capabilities.isWebGL2
        ? !!renderer.extensions.get('EXT_color_buffer_float')
        : !!renderer.extensions.get('OES_texture_float');
      const texType = isFloat ? THREE.HalfFloatType : THREE.UnsignedByteType;

      const createDoubleFBO = (w, h) => {
        const opts = {
          type: texType, format: THREE.RGBAFormat,
          minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
          wrapS: THREE.ClampToEdgeWrapping, wrapT: THREE.ClampToEdgeWrapping,
          depthBuffer: false, stencilBuffer: false,
        };
        return {
          read: new THREE.WebGLRenderTarget(w, h, opts),
          write: new THREE.WebGLRenderTarget(w, h, opts),
          swap() { const tmp = this.read; this.read = this.write; this.write = tmp; },
          dispose() { this.read.dispose(); this.write.dispose(); },
        };
      };

      const SIM_RES = 192, DYE_RES = 512;
      const velocity = createDoubleFBO(SIM_RES, SIM_RES);
      const pressure = createDoubleFBO(SIM_RES, SIM_RES);
      const dye = createDoubleFBO(DYE_RES, DYE_RES);
      const divergence = new THREE.WebGLRenderTarget(SIM_RES, SIM_RES, {
        type: texType, format: THREE.RGBAFormat,
        minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter,
        depthBuffer: false, stencilBuffer: false,
      });

      const quadScene = new THREE.Scene();
      const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const quadGeo = new THREE.PlaneGeometry(2, 2);
      const quadMesh = new THREE.Mesh(quadGeo);
      quadScene.add(quadMesh);

      const splatMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: SPLAT_FRAGMENT,
        uniforms: { uTarget: { value: null }, uAspect: { value: 3 }, uPoint: { value: new THREE.Vector2() }, uColor: { value: new THREE.Vector3() }, uRadius: { value: 0.0022 } },
        depthTest: false, depthWrite: false,
      });
      const advectionMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: ADVECTION_FRAGMENT,
        uniforms: { uVelocity: { value: null }, uSource: { value: null }, uTexelSize: { value: new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES) }, uDt: { value: 0.016 }, uDissipation: { value: 0.962 } },
        depthTest: false, depthWrite: false,
      });
      const divergenceMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: DIVERGENCE_FRAGMENT,
        uniforms: { uVelocity: { value: null }, uTexelSize: { value: new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES) } },
        depthTest: false, depthWrite: false,
      });
      const pressureMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: PRESSURE_FRAGMENT,
        uniforms: { uPressure: { value: null }, uDivergence: { value: divergence.texture }, uTexelSize: { value: new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES) } },
        depthTest: false, depthWrite: false,
      });
      const gradSubMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: GRADIENT_SUBTRACT_FRAGMENT,
        uniforms: { uPressure: { value: null }, uVelocity: { value: null }, uTexelSize: { value: new THREE.Vector2(1 / SIM_RES, 1 / SIM_RES) } },
        depthTest: false, depthWrite: false,
      });

      const baseTex = createBaseWordmarkTexture(1920, 640);
      let customRevealTex = null;
      const compositeMat = new THREE.ShaderMaterial({
        vertexShader: BASE_VERTEX, fragmentShader: COMPOSITE_FRAGMENT,
        uniforms: { uBaseTexture: { value: baseTex }, uRevealTexture: { value: baseTex }, uDyeTexture: { value: dye.read.texture } },
        depthTest: false, depthWrite: false,
      });

      let disposed = false;
      const loadRevealImage = (url) => {
        new THREE.TextureLoader().load(url, (loadedTex) => {
          if (disposed) { loadedTex.dispose(); return; }
          loadedTex.colorSpace = THREE.SRGBColorSpace;
          loadedTex.minFilter = loadedTex.magFilter = THREE.LinearFilter;
          if (customRevealTex) customRevealTex.dispose();
          customRevealTex = loadedTex;
          compositeMat.uniforms.uRevealTexture.value = loadedTex;
        });
      };
      loadRevealImage('./assets/homiot_iot.png');

      // Allow testing with any local custom image as well
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.style.display = 'none';
      let objectUrl = null;
      fileInput.onchange = () => {
        const f = fileInput.files?.[0];
        if (!f) return;
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(f);
        loadRevealImage(objectUrl);
      };
      const uploadBtn = document.createElement('button');
      uploadBtn.textContent = '🖼 Probar con otra imagen';
      uploadBtn.onclick = () => fileInput.click();
      extraControls.append(fileInput, uploadBtn);

      const blit = (target, mat) => {
        quadMesh.material = mat;
        renderer.setRenderTarget(target);
        renderer.render(quadScene, quadCam);
        renderer.setRenderTarget(null);
      };

      const splat = (x, y, dx, dy) => {
        const aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
        splatMat.uniforms.uAspect.value = aspect;
        splatMat.uniforms.uPoint.value.set(x, y);

        splatMat.uniforms.uTarget.value = velocity.read.texture;
        splatMat.uniforms.uColor.value.set(dx * 5400, dy * 5400, 0);
        splatMat.uniforms.uRadius.value = 0.0046;
        blit(velocity.write, splatMat);
        velocity.swap();

        splatMat.uniforms.uTarget.value = dye.read.texture;
        splatMat.uniforms.uColor.value.set(1.0, 1.0, 1.0);
        splatMat.uniforms.uRadius.value = 0.0072;
        blit(dye.write, splatMat);
        dye.swap();
      };

      let lastPtrX = -1, lastPtrY = -1;
      const handlePointer = (clientX, clientY) => {
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const x = (clientX - rect.left) / rect.width;
        const y = 1.0 - (clientY - rect.top) / rect.height;
        if (x < 0 || x > 1 || y < 0 || y > 1) { lastPtrX = -1; lastPtrY = -1; return; }
        if (lastPtrX < 0) { lastPtrX = x; lastPtrY = y; splat(x, y, 0.001, 0.001); return; }
        const dx = x - lastPtrX, dy = y - lastPtrY;
        lastPtrX = x; lastPtrY = y;
        if (Math.abs(dx) > 0.0002 || Math.abs(dy) > 0.0002) splat(x, y, dx, dy);
      };
      const onPointerMove = (e) => handlePointer(e.clientX, e.clientY);
      const onPointerDown = (e) => {
        const rect = container.getBoundingClientRect();
        const x = (e.clientX - rect.left) / Math.max(rect.width, 1);
        const y = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
        if (x >= 0 && x <= 1 && y >= 0 && y <= 1) { lastPtrX = x; lastPtrY = y; splat(x, y, 0.004, 0.002); }
      };
      const onPointerLeave = () => { lastPtrX = -1; lastPtrY = -1; };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      container.addEventListener('pointerdown', onPointerDown, { passive: true });
      container.addEventListener('pointerleave', onPointerLeave, { passive: true });

      const onResize = () => {
        renderer.setSize(Math.max(container.clientWidth, 1), Math.max(container.clientHeight, 1));
      };
      const ro = new ResizeObserver(onResize);
      ro.observe(container);

      let rafId = 0, lastTime = performance.now();
      const tick = (now) => {
        rafId = requestAnimationFrame(tick);
        const dt = Math.min(0.016, Math.max(0.004, (now - lastTime) * 0.001));
        lastTime = now;

        divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
        blit(divergence, divergenceMat);

        pressureMat.uniforms.uDivergence.value = divergence.texture;
        for (let i = 0; i < 18; i++) {
          pressureMat.uniforms.uPressure.value = pressure.read.texture;
          blit(pressure.write, pressureMat);
          pressure.swap();
        }

        gradSubMat.uniforms.uPressure.value = pressure.read.texture;
        gradSubMat.uniforms.uVelocity.value = velocity.read.texture;
        blit(velocity.write, gradSubMat);
        velocity.swap();

        advectionMat.uniforms.uVelocity.value = velocity.read.texture;
        advectionMat.uniforms.uSource.value = velocity.read.texture;
        advectionMat.uniforms.uTexelSize.value.set(1 / SIM_RES, 1 / SIM_RES);
        advectionMat.uniforms.uDt.value = dt;
        advectionMat.uniforms.uDissipation.value = 0.962;
        blit(velocity.write, advectionMat);
        velocity.swap();

        advectionMat.uniforms.uVelocity.value = velocity.read.texture;
        advectionMat.uniforms.uSource.value = dye.read.texture;
        advectionMat.uniforms.uTexelSize.value.set(1 / DYE_RES, 1 / DYE_RES);
        advectionMat.uniforms.uDissipation.value = 0.985;
        blit(dye.write, advectionMat);
        dye.swap();

        compositeMat.uniforms.uDyeTexture.value = dye.read.texture;
        blit(null, compositeMat);
      };
      rafId = requestAnimationFrame(tick);

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        ro.disconnect();
        window.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerdown', onPointerDown);
        container.removeEventListener('pointerleave', onPointerLeave);
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        velocity.dispose(); pressure.dispose(); dye.dispose(); divergence.dispose();
        quadGeo.dispose(); splatMat.dispose(); advectionMat.dispose();
        divergenceMat.dispose(); pressureMat.dispose(); gradSubMat.dispose(); compositeMat.dispose();
        baseTex.dispose();
        customRevealTex?.dispose();
        renderer.dispose();
        wrap.remove();
      };
    },
  },

  // 4. Dots & Ring Loader (josetxu / gOEYMyQ)
  {
    id: 'dots-ring-loader',
    name: 'Dots & Ring Orbit Loader',
    category: 'transitions',
    catLabel: 'Anillo · 100% CSS',
    author: 'Josetxu',
    desc: 'Anillo de 12 puntos orbitales con onda escalonada de escala y brillo.',
    mount({ stage }) {
      const dots = Array.from({ length: 12 }, (_, i) => `<span style="--a:${i * 30}deg;--d:${(-i * 0.1).toFixed(2)}s"></span>`).join('');
      stage.innerHTML = `<div class="center-demo"><div class="ring-dots">${dots}</div><p class="demo-sub">Onda circular escalonada 100% CSS</p></div>`;
      return () => {};
    },
  },

  // 7. Fracture Ring (daniel-mu-oz / dPpgdPo)
  {
    id: 'fracture-ring',
    name: 'Fracture Ring Loader',
    category: 'transitions',
    catLabel: 'Anillo · 100% CSS',
    author: 'Daniel Muñoz',
    desc: 'Anillo segmentado que se fractura radialmente hacia afuera y se recompone con ritmo orgánico.',
    mount({ stage }) {
      const segs = Array.from({ length: 16 }, (_, i) => `<span style="--a:${i * 22.5}deg;--d:${(-i * 0.1).toFixed(2)}s"></span>`).join('');
      stage.innerHTML = `<div class="center-demo"><div class="ring-fracture">${segs}</div><p class="demo-sub">16 segmentos radiales con expansión y recomposición</p></div>`;
      return () => {};
    },
  },

  // 8. 3D Rotating Text Ring (jkantner / qBdBJxY)
  {
    id: 'text-ring-3d',
    name: '3D Rotating Text Ring',
    category: 'transitions',
    catLabel: 'Anillo · CSS 3D',
    author: 'Jon Kantner',
    desc: 'Cilindro 3D de caracteres girando en preserve-3d alrededor de un eje central (cero WebGL).',
    mount({ stage }) {
      const txt = 'LOADING • WEB3D STUDIO • ';
      const spans = txt.split('').map((ch, i) => `<span style="--a:${(i * 360 / txt.length).toFixed(1)}deg">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      stage.innerHTML = `<div class="center-demo"><div class="text-ring-scene"><div class="text-ring">${spans}</div></div><p class="demo-sub">Tipografía cilíndrica 3D pura con transform-style: preserve-3d</p></div>`;
      return () => {};
    },
  },

  // 7. REAL 1:1 Skateboard-Like Halfpipe Preloader (jkantner / abEoyeK)
  {
    id: 'skateboard-hop-loader',
    name: 'Skateboard Hop Preloader',
    category: 'transitions',
    catLabel: 'Preloader · SVG 1:1',
    author: 'Jon Kantner',
    desc: 'Port EXACTO 1:1 de jkantner/pen/abEoyeK: gusano degradado naranja-rojo deslizándose en halfpipe con saltos y giros de 360° en cada extremo (100% SVG + CSS).',
    mount({ stage, extraControls }) {
      stage.innerHTML = `
        <div class="center-demo" id="skateStage" style="background:hsl(223,10%,10%);transition:background 0.3s">
          <svg class="pl-skate" viewBox="0 0 176 160" width="176px" height="160px" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="pl-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="hsl(33,90%,55%)" />
                <stop offset="30%" stop-color="hsl(33,90%,55%)" />
                <stop offset="100%" stop-color="hsl(3,90%,55%)" />
              </linearGradient>
            </defs>
            <g fill="none" stroke-width="16" stroke-linecap="round">
              <circle class="pl__ring" r="56" cx="88" cy="96" />
              <path class="pl__worm1" d="M144,96A56,56,0,0,1,32,96" stroke="url(#pl-grad)" stroke-dasharray="43.98 307.87" />
              <path class="pl__worm2" d="M32,136V96s-.275-25.725,14-40" stroke="hsl(33,90%,55%)" stroke-dasharray="0 40 0 44" stroke-dashoffset="0.001" visibility="hidden" />
              <path class="pl__worm3" d="M144,136V96s.275-25.725-14-40" stroke="hsl(33,90%,55%)" stroke-dasharray="0 40 0 44" stroke-dashoffset="0.001" visibility="hidden" />
            </g>
          </svg>
          <p class="demo-sub">Port exacto 1:1 de jkantner/abEoyeK · 0 JS, 100% SVG + CSS</p>
        </div>`;

      [
        { n: 'Modo Oscuro', bg: 'hsl(223,10%,10%)', light: false },
        { n: 'Modo Claro', bg: 'hsl(223,10%,90%)', light: true },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = () => {
          const el = document.getElementById('skateStage');
          if (el) {
            el.style.background = m.bg;
            el.classList.toggle('pl-skate-light', m.light);
            const sub = el.querySelector('.demo-sub');
            if (sub) sub.style.color = m.light ? 'rgba(15,23,42,0.68)' : 'rgba(226,232,240,0.72)';
          }
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      return () => {};
    },
  },
];
