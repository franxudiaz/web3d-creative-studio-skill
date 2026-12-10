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
        precision highp float; varying vec2 vUv;
        uniform float u_time, u_progress, u_click_time; uniform vec2 u_pointer, u_click, u_res;
        #define TWO_PI 6.28318530718
        #define PI 3.14159265358979323846
        float rand(vec2 n){vec3 p3=fract(vec3(n.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
        float noise(vec2 n){const vec2 d=vec2(0.0,1.0);vec2 b=floor(n),f=smoothstep(vec2(0.0),vec2(1.0),fract(n));return mix(mix(rand(b),rand(b+d.yx),f.x),mix(rand(b+d.xy),rand(b+d.yy),f.x),f.y);}
        float fbm(vec2 n){float t=0.0,a=0.42;for(int i=0;i<8;i++){t+=noise(n)*a;n+=n;a*=0.6;}return t;}
        float get_ring(vec2 uv,float ir,float or){float d=length(uv),lw=max(0.001,or-ir);return clamp(smoothstep(ir,ir+lw,d)-smoothstep(or,or+lw,d),0.0,1.0);}
        float get_dot(vec2 uv,vec2 c,float p){return pow(clamp(1.0-length(uv-c),0.0,1.0),p)*0.22;}
        float get_sym(float v,float p){return 1.0-pow(1.0-pow(2.0*v-1.0,4.0),p);}
        void main(){
          float asp = u_res.x / max(1.0, u_res.y);
          vec2 aspScale = asp >= 1.0 ? vec2(asp, 1.0) : vec2(1.0, 1.0 / max(0.25, asp));
          vec2 uv = (vUv * 2.0 - 1.0) * aspScale;
          uv *= (asp >= 1.0 ? 1.45 : 1.32);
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
          vec2 pt = (u_pointer * 2.0 - 1.0) * aspScale; pt *= (asp >= 1.0 ? 1.45 : 1.32);
          vec2 cl = (u_click * 2.0 - 1.0) * aspScale; cl *= (asp >= 1.0 ? 1.45 : 1.32);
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

      stage.insertAdjacentHTML('beforeend', `<div class="no-pointer" style="position:absolute;inset:0;"><div id="polarExactPct" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:34px;font-weight:800;letter-spacing:0.12em;color:#ecfdf5;font-variant-numeric:tabular-nums;">0%</div><p class="demo-sub" style="position:absolute;left:50%;bottom:132px;transform:translateX(-50%);width:min(90vw,520px);text-align:center;">Mueve el cursor cerca del anillo y haz clic para lanzar las 5 chispas orbitales</p></div>`);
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
        float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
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
    desc: 'Simulación Navier-Stokes 2D en GPU (18 iteraciones Jacobi) con corte líquido nítido, inspirada en homiot.es. Requiere una imagen de fondo personalizada para revelar.',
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
        'Pasa el cursor sobre <strong style="color:#fff">Hom<span style="color:#00d1ff">iOT</span></strong> para revelar la imagen oculta con fluido Navier-Stokes 2D.<br><span style="color:#38bdf8;font-size:12px">Inspirado en <a href="https://homiot.es/" target="_blank" rel="noreferrer" style="color:#7dd3fc;text-decoration:underline;pointer-events:auto">homiot.es ↗</a> · Personalizable con tu propia imagen de fondo.</span>';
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

  // 8. 3D Bevel Particle Logo from PNG (Three.js Instanced + Chamfer Distance Relief)
  {
    id: 'particle-logo-3d',
    name: '3D Bevel Particle Logo (PNG)',
    category: 'transitions',
    catLabel: 'Logo 3D · Three.js Partículas',
    author: 'Filip Zrnzevic / Franxu Diaz',
    desc: 'Convierte cualquier logo PNG transparente sin fondo en una escultura 3D interactiva de partículas con relieve abombado (Chamfer Distance Transform), iluminación direccional claroscuro y repulsión al cursor/dedo. ⚠️ Requiere PNG sin fondo.',
    mount({ stage, extraControls }) {
      const PARTICLE_VERTEX = `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        attribute float pindex;
        attribute vec3 offset;
        attribute float angle;
        attribute float shade;

        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uTime, uRandom, uDepth, uSize;
        uniform vec2 uTextureSize, uMouse;
        uniform sampler2D uTouch;
        uniform float uMouseSize, uMouseForce, uIdleMovement, uIdleSpeed, uIdleIntensity;

        varying vec2 vUv;
        varying float vGrey;
        varying float vDistance;

        float random(float n) { return fract(sin(n) * 43758.5453123); }
        vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
        vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

        float snoise_1_2(vec2 v) {
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i = floor(v + dot(v, C.yy));
          vec2 x0 = v - i + dot(i, C.xx);
          vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod289(i);
          vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
          vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
          m = m * m; m = m * m;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
          vec3 g;
          g.x = a0.x * x0.x + h.x * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        float easeExpoOut(float t) { return t == 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * t); }

        void main() {
          vUv = uv;
          vGrey = shade;

          vec2 puv = offset.xy / uTextureSize;
          vec3 displaced = offset;

          displaced.xy += vec2(random(pindex) - 0.5, random(offset.x + pindex) - 0.5) * uRandom;
          float rndz = random(pindex) + snoise_1_2(vec2(pindex * 0.1, uTime * 0.1));
          displaced.z += rndz * (random(pindex) * 1.4 * uDepth);

          float t = texture2D(uTouch, puv).r;
          displaced.z += t * 14.0 * rndz;
          displaced.x += cos(angle) * t * 14.0 * rndz;
          displaced.y += sin(angle) * t * 14.0 * rndz;

          if (uIdleMovement > 0.0) {
            float idleTime = uTime * uIdleSpeed;
            float n1 = snoise_1_2(vec2(pindex * 0.01, idleTime * 0.1));
            float n2 = snoise_1_2(vec2(pindex * 0.02, idleTime * 0.15 + 100.0));
            float n3 = snoise_1_2(vec2(pindex * 0.03, idleTime * 0.05 + 300.0));
            float breathe = sin(idleTime * 0.2 + pindex * 0.01) * 0.5 + 0.5;
            float calmMask = 1.0 - min(1.0, t * 2.0);
            displaced.x += n1 * uIdleIntensity * uIdleMovement * calmMask;
            displaced.y += n2 * uIdleIntensity * uIdleMovement * calmMask;
            displaced.z += n3 * uIdleIntensity * 2.0 * uIdleMovement * breathe * calmMask;
          }

          vec2 mousePx = uMouse * uTextureSize;
          float dist = distance(offset.xy, mousePx);
          vDistance = dist;

          if (dist < uMouseSize) {
            float forceFactor = 1.0 - dist / uMouseSize;
            float easedForce = easeExpoOut(forceFactor) * uMouseForce;
            vec2 diff = offset.xy - mousePx;
            vec2 dir = length(diff) > 0.001 ? normalize(diff) : vec2(cos(angle), sin(angle));
            float uniqueness = snoise_1_2(vec2(pindex * 0.1, uTime * 0.2));
            float organicFactor = 0.8 + uniqueness * 0.4;
            displaced.x += dir.x * easedForce * 11.0 * organicFactor;
            displaced.y += dir.y * easedForce * 11.0 * organicFactor;
            float zForce = easedForce * 18.0 * rndz * organicFactor;
            float centerFactor = 1.0 - min(1.0, dist / (uMouseSize * 0.5));
            displaced.z += zForce * (0.5 + centerFactor * 0.5);
          }

          float sizePulse = snoise_1_2(vec2(uTime * 0.32, pindex) * 0.4) * 0.14 + 1.0;
          float psize = mix(0.28, 1.38, pow(shade, 1.2)) * sizePulse * uSize;

          vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
          mvPosition.xyz += position * psize;
          gl_Position = projectionMatrix * mvPosition;
        }
      `;

      const PARTICLE_FRAGMENT = `
        precision highp float;
        uniform float uMouseSize, uGlowStrength;
        varying vec2 vUv;
        varying float vGrey;
        varying float vDistance;
        void main() {
          float dist = 0.5 - distance(vUv, vec2(0.5));
          float circle = smoothstep(0.0, 0.09, dist);
          if (circle < 0.02) discard;
          float lum = vGrey;
          float mouseProximity = 1.0 - min(1.0, vDistance / uMouseSize);
          lum = clamp(lum + mouseProximity * uGlowStrength * 0.18, 0.0, 1.0);
          gl_FragColor = vec4(vec3(lum), circle * clamp(0.45 + lum * 0.55, 0.0, 1.0));
        }
      `;

      function computeBevelShading(alphaData, w, h, threshold) {
        const total = w * h;
        const dist = new Float32Array(total);
        const INF = 1e6;
        for (let i = 0; i < total; i++) dist[i] = alphaData[i * 4 + 3] > threshold ? INF : 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            let d = dist[idx];
            if (d === 0) continue;
            if (x > 0) d = Math.min(d, dist[idx - 1] + 1);
            if (y > 0) d = Math.min(d, dist[idx - w] + 1);
            if (x > 0 && y > 0) d = Math.min(d, dist[idx - w - 1] + 1.414);
            if (x < w - 1 && y > 0) d = Math.min(d, dist[idx - w + 1] + 1.414);
            dist[idx] = d;
          }
        }
        for (let y = h - 1; y >= 0; y--) {
          for (let x = w - 1; x >= 0; x--) {
            const idx = y * w + x;
            let d = dist[idx];
            if (d === 0) continue;
            if (x < w - 1) d = Math.min(d, dist[idx + 1] + 1);
            if (y < h - 1) d = Math.min(d, dist[idx + w] + 1);
            if (x < w - 1 && y < h - 1) d = Math.min(d, dist[idx + w + 1] + 1.414);
            if (x > 0 && y < h - 1) d = Math.min(d, dist[idx + w - 1] + 1.414);
            dist[idx] = d;
          }
        }

        let maxDist = 1;
        for (let i = 0; i < total; i++) if (dist[i] < INF && dist[i] > maxDist) maxDist = dist[i];
        const heightMap = new Float32Array(total);
        for (let i = 0; i < total; i++) {
          const norm = Math.min(1, dist[i] / Math.max(maxDist * 0.72, 2.5));
          heightMap[i] = Math.sqrt(Math.max(0, 1 - (1 - norm) * (1 - norm)));
        }

        const lLen = Math.hypot(-0.58, 0.68, 0.45);
        const Lx = -0.58 / lLen, Ly = 0.68 / lLen, Lz = 0.45 / lLen;
        const hLen = Math.hypot(Lx, Ly, Lz + 1);
        const Hx = Lx / hLen, Hy = Ly / hLen, Hz = (Lz + 1) / hLen;
        const shadeMap = new Float32Array(total);
        const slopeStrength = 3.2;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = y * w + x;
            if (alphaData[idx * 4 + 3] <= threshold) continue;
            const hL = x > 0 ? heightMap[idx - 1] : 0;
            const hR = x < w - 1 ? heightMap[idx + 1] : 0;
            const hD = y > 0 ? heightMap[idx - w] : 0;
            const hU = y < h - 1 ? heightMap[idx + w] : 0;
            let nx = (hL - hR) * slopeStrength, ny = (hD - hU) * slopeStrength, nz = 1.0;
            const nLen = Math.hypot(nx, ny, nz) || 1;
            nx /= nLen; ny /= nLen; nz /= nLen;
            const u = x / Math.max(w - 1, 1), v = y / Math.max(h - 1, 1);
            const spot = Math.max(0.22, Math.min(1.0, 1.12 - Math.hypot(u - 0.34, v - 0.68) * 1.05));
            const diff = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
            const spec = Math.pow(Math.max(0, nx * Hx + ny * Hy + nz * Hz), 10.0) * 0.45;
            const lit = (0.12 + diff * 0.72 + spec) * (0.45 + 0.55 * spot) * (0.52 + 0.48 * heightMap[idx]);
            shadeMap[idx] = Math.max(0.14, Math.min(1.0, lit * 1.18));
          }
        }
        return { heightMap, shadeMap };
      }

      // Silueta demo transparente por defecto (monograma FX + anillo)
      function createDefaultLogoCanvas() {
        const off = document.createElement('canvas');
        off.width = 520;
        off.height = 320;
        const c = off.getContext('2d');
        c.clearRect(0, 0, off.width, off.height);
        c.strokeStyle = '#ffffff';
        c.lineWidth = 22;
        c.beginPath();
        c.arc(260, 160, 126, 0, Math.PI * 2);
        c.stroke();
        c.fillStyle = '#ffffff';
        c.font = '800 132px "Playfair Display", Georgia, serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('FX', 260, 168);
        return off;
      }

      const isMobile = innerWidth < 640;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.setClearColor(0x05070b, 1);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);

      const note = document.createElement('div');
      note.className = 'no-pointer';
      note.style.cssText = 'position:absolute;left:50%;bottom:135px;transform:translateX(-50%);text-align:center;font-size:12px;color:rgba(226,232,240,0.78);background:rgba(9,13,21,0.72);border:1px solid rgba(52,211,153,0.35);padding:7px 14px;border-radius:999px;backdrop-filter:blur(10px);max-width:90vw;';
      note.innerHTML = '⚠️ <strong>Requiere PNG transparente sin fondo</strong> · Mueve el cursor/dedo o sube tu logo abajo';
      stage.appendChild(note);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 1, 1000);
      camera.position.set(0, 0, 240);

      const touchCanvas = document.createElement('canvas');
      const touchCtx = touchCanvas.getContext('2d');
      let touchTexture = null;
      let particlesMesh = null;
      let uniforms = null;
      let imageWidth = isMobile ? 145 : 195;
      let imageHeight = 120;

      function buildParticlesFromSource(src) {
        if (particlesMesh) {
          scene.remove(particlesMesh);
          particlesMesh.geometry.dispose();
          particlesMesh.material.dispose();
          particlesMesh = null;
        }
        if (touchTexture) { touchTexture.dispose(); touchTexture = null; }

        const srcW = src.naturalWidth || src.width || 520;
        const srcH = src.naturalHeight || src.height || 320;
        const aspect = srcW / Math.max(1, srcH);

        imageWidth = isMobile ? 140 : 195;
        imageHeight = Math.max(60, Math.min(220, Math.round(imageWidth / aspect)));

        const fitDistH = (imageHeight * 1.65) / (2 * Math.tan(THREE.MathUtils.degToRad(21)));
        const fitDistW = (imageWidth * 1.45) / (2 * Math.tan(THREE.MathUtils.degToRad(21)) * (camera.aspect || 1));
        camera.position.z = Math.max(fitDistH, fitDistW, 180);

        const sampleCanvas = document.createElement('canvas');
        sampleCanvas.width = imageWidth;
        sampleCanvas.height = imageHeight;
        const sctx = sampleCanvas.getContext('2d');
        sctx.scale(1, -1);
        sctx.drawImage(src, 0, 0, imageWidth, -imageHeight);
        const data = sctx.getImageData(0, 0, imageWidth, imageHeight).data;

        touchCanvas.width = imageWidth;
        touchCanvas.height = imageHeight;
        touchCtx.fillStyle = 'black';
        touchCtx.fillRect(0, 0, imageWidth, imageHeight);
        touchTexture = new THREE.Texture(touchCanvas);
        touchTexture.minFilter = THREE.LinearFilter;
        touchTexture.magFilter = THREE.LinearFilter;
        touchTexture.needsUpdate = true;

        const total = imageWidth * imageHeight;
        const alphaThreshold = 42;
        const { heightMap, shadeMap } = computeBevelShading(data, imageWidth, imageHeight, alphaThreshold);

        let numVisible = 0;
        for (let i = 0; i < total; i++) if (data[i * 4 + 3] > alphaThreshold) numVisible++;

        // Si el usuario subió un PNG opaco sin fondo transparente, avisamos visualmente
        const opaqueRatio = numVisible / Math.max(1, total);
        if (opaqueRatio > 0.92) {
          note.innerHTML = '⚠️ <strong>Esta imagen no tiene fondo transparente</strong> — usa un PNG recortado sin fondo para ver el relieve 3D';
          note.style.borderColor = 'rgba(245, 158, 11, 0.7)';
        } else {
          note.innerHTML = '⚠️ <strong>Requiere PNG transparente sin fondo</strong> · Mueve el cursor/dedo para repeler las partículas 3D';
          note.style.borderColor = 'rgba(52, 211, 153, 0.35)';
        }

        const geometry = new THREE.InstancedBufferGeometry();
        const positions = new THREE.BufferAttribute(new Float32Array([-0.5, 0.5, 0, 0.5, 0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 0]), 3);
        const uvs = new THREE.BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2);
        geometry.setAttribute('position', positions);
        geometry.setAttribute('uv', uvs);
        geometry.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 2, 1, 2, 3, 1]), 1));

        const indices = new Uint16Array(numVisible);
        const offsets = new Float32Array(numVisible * 3);
        const angles = new Float32Array(numVisible);
        const shades = new Float32Array(numVisible);

        for (let i = 0, j = 0; i < total; i++) {
          if (data[i * 4 + 3] <= alphaThreshold) continue;
          offsets[j * 3 + 0] = i % imageWidth;
          offsets[j * 3 + 1] = Math.floor(i / imageWidth);
          offsets[j * 3 + 2] = heightMap[i] * 8.5;
          indices[j] = i;
          angles[j] = Math.random() * Math.PI * 2;
          shades[j] = shadeMap[i];
          j++;
        }

        geometry.setAttribute('pindex', new THREE.InstancedBufferAttribute(indices, 1, false));
        geometry.setAttribute('offset', new THREE.InstancedBufferAttribute(offsets, 3, false));
        geometry.setAttribute('angle', new THREE.InstancedBufferAttribute(angles, 1, false));
        geometry.setAttribute('shade', new THREE.InstancedBufferAttribute(shades, 1, false));

        uniforms = {
          uTime: { value: 0 },
          uRandom: { value: 0.18 },
          uDepth: { value: 2.8 },
          uSize: { value: isMobile ? 1.15 : 1.08 },
          uTextureSize: { value: new THREE.Vector2(imageWidth, imageHeight) },
          uTouch: { value: touchTexture },
          uMouse: { value: new THREE.Vector2(-5, -5) },
          uMouseSize: { value: isMobile ? 34 : 42 },
          uMouseForce: { value: 0.92 },
          uIdleMovement: { value: 0.65 },
          uIdleSpeed: { value: 0.85 },
          uIdleIntensity: { value: 0.68 },
          uGlowStrength: { value: 0.35 },
        };

        const material = new THREE.RawShaderMaterial({
          uniforms,
          vertexShader: PARTICLE_VERTEX,
          fragmentShader: PARTICLE_FRAGMENT,
          depthTest: false,
          transparent: true,
          blending: THREE.NormalBlending,
        });

        particlesMesh = new THREE.Mesh(geometry, material);
        particlesMesh.position.set(-imageWidth / 2, -imageHeight / 2, 0);
        scene.add(particlesMesh);
      }

      const loadDefaultSangraciaLogo = () => {
        const img = new Image();
        img.onload = () => buildParticlesFromSource(img);
        img.onerror = () => buildParticlesFromSource(createDefaultLogoCanvas());
        img.src = './assets/sangracia-logo.png';
      };
      loadDefaultSangraciaLogo();

      // Botón para cargar cualquier PNG transparente sin fondo
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/png,image/webp,image/svg+xml';
      fileInput.style.display = 'none';
      stage.appendChild(fileInput);

      const onFileChange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
          buildParticlesFromSource(img);
          URL.revokeObjectURL(url);
        };
        img.src = url;
      };
      fileInput.addEventListener('change', onFileChange);

      if (extraControls) {
        const uploadBtn = document.createElement('button');
        uploadBtn.textContent = '🖼 Subir PNG sin fondo';
        uploadBtn.onclick = () => fileInput.click();
        const resetBtn = document.createElement('button');
        resetBtn.textContent = '↺ Logo Sangracia';
        resetBtn.onclick = () => loadDefaultSangraciaLogo();
        extraControls.append(uploadBtn, resetBtn);
      }

      const targetMouse = new THREE.Vector2(-5, -5);
      const mouse = new THREE.Vector2(-5, -5);
      const lastMouse = new THREE.Vector2(-5, -5);
      const raycaster = new THREE.Raycaster();
      const zPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      const ndc = new THREE.Vector2();
      let isHovering = false, isMouseMoving = false, moveTimeout = null;

      const projectPointer = (clientX, clientY) => {
        const rect = renderer.domElement.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(zPlane, hit)) {
          targetMouse.set((hit.x + imageWidth / 2) / imageWidth, (hit.y + imageHeight / 2) / imageHeight);
          isHovering = true;
          isMouseMoving = true;
          if (moveTimeout) clearTimeout(moveTimeout);
          moveTimeout = setTimeout(() => { isMouseMoving = false; }, 120);
        }
      };

      let clickBurst = 0;
      const onMouseMove = (e) => projectPointer(e.clientX, e.clientY);
      const onPointerDown = (e) => {
        if (e.target.closest('aside, header, button')) return;
        projectPointer(e.clientX, e.clientY);
        clickBurst = 1.0;
      };
      const onLeave = () => { isHovering = false; isMouseMoving = false; targetMouse.set(-5, -5); };
      addEventListener('mousemove', onMouseMove, { passive: true });
      addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('mouseleave', onLeave);

      const onResize = () => {
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 640 ? 1.5 : 2));
        renderer.setSize(innerWidth, innerHeight);
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
      };
      addEventListener('resize', onResize);

      let time = 0, raf = 0;
      const animate = () => {
        raf = requestAnimationFrame(animate);
        if (!uniforms || !touchTexture) return;
        time += 0.05;

        const mouseSpeed = Math.hypot(targetMouse.x - lastMouse.x, targetMouse.y - lastMouse.y);
        lastMouse.copy(targetMouse);

        if (isHovering) {
          const smooth = 0.14 * (1 - Math.min(0.75, mouseSpeed * 4));
          if (mouse.x < -2) mouse.copy(targetMouse);
          else { mouse.x += (targetMouse.x - mouse.x) * smooth; mouse.y += (targetMouse.y - mouse.y) * smooth; }
        } else {
          mouse.set(-5, -5);
        }

        touchCtx.fillStyle = 'rgba(0, 0, 0, 0.075)';
        touchCtx.fillRect(0, 0, imageWidth, imageHeight);

        if (isHovering && mouse.x >= -0.2 && mouse.x <= 1.2 && mouse.y >= -0.2 && mouse.y <= 1.2) {
          const tx = mouse.x * imageWidth;
          // Three.js Texture tiene flipY = true por defecto, así que Y=0 del canvas es la parte superior (v=1)
          const ty = (1.0 - mouse.y) * imageHeight;
          const radius = uniforms.uMouseSize.value * (1 + clickBurst * 0.45);
          const intensity = Math.min(1, (isMouseMoving ? 0.65 + Math.min(1, mouseSpeed * 14) * 0.35 : 0.4) + clickBurst * 0.55);
          const grad = touchCtx.createRadialGradient(tx, ty, 0, tx, ty, radius);
          grad.addColorStop(0, `rgba(255,255,255,${intensity})`);
          grad.addColorStop(0.35, `rgba(255,255,255,${intensity * 0.55})`);
          grad.addColorStop(0.75, `rgba(255,255,255,${intensity * 0.15})`);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          touchCtx.fillStyle = grad;
          touchCtx.beginPath();
          touchCtx.arc(tx, ty, radius, 0, Math.PI * 2);
          touchCtx.fill();
        }
        clickBurst *= 0.86;
        touchTexture.needsUpdate = true;

        uniforms.uTime.value = time;
        uniforms.uMouse.value.copy(mouse);
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(raf);
        if (moveTimeout) clearTimeout(moveTimeout);
        removeEventListener('mousemove', onMouseMove);
        removeEventListener('pointerdown', onPointerDown);
        document.removeEventListener('mouseleave', onLeave);
        removeEventListener('resize', onResize);
        fileInput.removeEventListener('change', onFileChange);
        if (particlesMesh) {
          particlesMesh.geometry.dispose();
          particlesMesh.material.dispose();
        }
        if (touchTexture) touchTexture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        note.remove();
        fileInput.remove();
      };
    },
  },
];
