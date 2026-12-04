export const TRANSITIONS_RINGS_EFFECTS = [
  // 1. Exact franxudiaz.es Polar fBm Ring Preloader (1:1 PolarRingCanvas.tsx)
  {
    id: 'polar-fbm-ring-exact',
    name: 'Polar fBm Ring Preloader (franxudiaz.es)',
    category: 'transitions',
    catLabel: 'Preloader · WebGL 1:1',
    source: 'https://codepen.io/ksenia-k/pen/zYyqRWE',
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
          float progMask = u_progress >= 0.995 ? 1.0 : smoothstep(u_progress + 0.035, u_progress - 0.015, cwAngle);
          float tipGlow = u_progress < 0.995 ? exp(-pow((cwAngle - u_progress) * 26.0, 2.0)) * 0.85 : 0.0;
          vec2 puv = vec2(atg, t + 2.0 / pow(max(0.05, length(uv)), 0.5)) * 4.0;
          float nl = fbm(puv); puv.x = mod(puv.x, 4.0 * TWO_PI); float nr = fbm(puv);
          float n = mix(nr, nl, smoothstep(-0.2, 0.2, uv.x));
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
    source: 'https://vandanar.design/',
    desc: 'Transición EXACTA de franxudiaz.es: humo negro tinta con bordes verde esmeralda (Domain-Warped fBm) que invade y descubre la siguiente escena.',
    mount({ stage, createFullCanvas, compileQuadGL, extraControls }) {
      const bg = document.createElement('div');
      bg.className = 'center-demo';
      bg.style.background = 'radial-gradient(circle at 60% 45%, #0f2922 0%, #07111a 65%, #03060a 100%)';
      bg.innerHTML = `<h1 class="demo-h1" id="smokeSceneLabel">ESCENA A</h1><p class="demo-sub">Usa el deslizador o pulsa "Simular transición" para probar la cortina de humo negro-esmeralda</p>`;
      stage.appendChild(bg);

      const canvas = createFullCanvas(); canvas.style.pointerEvents = 'none';
      const gl = canvas.getContext('webgl', { alpha: true });
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; varying vec2 vUv; uniform float uTime, uCover; uniform vec2 uRes;
        float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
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
      const prog=compileQuadGL(gl,vs,fs);
      const uTime=gl.getUniformLocation(prog,'uTime'), uCover=gl.getUniformLocation(prog,'uCover'), uRes=gl.getUniformLocation(prog,'uRes');
      let cover=0.52, autoAnim=false, animT=0, swapped=false;
      const lbl=document.createElement('label'); lbl.innerHTML=`<span>Densidad humo</span><span id="smkVal">52%</span>`;
      const sl=document.createElement('input'); sl.type='range'; sl.min='0'; sl.max='1'; sl.step='0.01'; sl.value='0.52';
      sl.oninput=()=>{ autoAnim=false; cover=Number(sl.value); document.getElementById('smkVal').textContent=Math.round(cover*100)+'%'; };
      const btn=document.createElement('button'); btn.textContent='▶ Simular transición completa'; btn.onclick=()=>{ autoAnim=true; animT=0; swapped=false; };
      extraControls.append(lbl, sl, btn);
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,1.5); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize',resize);
      let raf=0;
      const loop=(now)=>{
        if(autoAnim){
          animT+=0.012; cover=Math.sin(Math.min(1,animT)*Math.PI); sl.value=cover.toFixed(2);
          document.getElementById('smkVal').textContent=Math.round(cover*100)+'%';
          if(animT>=0.5&&!swapped){ swapped=true; document.getElementById('smokeSceneLabel').textContent='ESCENA B'; }
          if(animT>=1){ autoAnim=false; setTimeout(()=>{ const el=document.getElementById('smokeSceneLabel'); if(el&&!autoAnim) el.textContent='ESCENA A'; },1100); }
        }
        gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uTime,now*0.001); gl.uniform1f(uCover,cover); gl.drawArrays(gl.TRIANGLES,0,3);
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); };
    },
  },

  // 3. Homiot Contact: Liquid Ink-Blot Wordmark Reveal (FluidRevealCanvas)
  {
    id: 'homiot-liquid-reveal',
    name: 'Liquid Ink-Blot Wordmark (Homiot)',
    category: 'transitions',
    catLabel: 'Revelado · Fluido Homiot',
    desc: 'Efecto de la sección Contacto de Homiot: al pasar el cursor, una mancha líquida con borde nítido revela la obra oculta tras el wordmark monumental.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      let w=0, h=0;
      const artCanvas = document.createElement('canvas'); const actx = artCanvas.getContext('2d');
      const maskCanvas = document.createElement('canvas'); const mctx = maskCanvas.getContext('2d');

      const buildArt = () => {
        artCanvas.width = w; artCanvas.height = h;
        const grad = actx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#042f2e'); grad.addColorStop(0.45, '#0f766e'); grad.addColorStop(0.8, '#0284c7'); grad.addColorStop(1, '#312e81');
        actx.fillStyle = grad; actx.fillRect(0, 0, w, h);
        // Patrón geométrico luminoso oculto bajo el wordmark
        actx.strokeStyle = 'rgba(110, 231, 183, 0.35)'; actx.lineWidth = 2;
        for (let i = 0; i < 14; i++) {
          actx.beginPath(); actx.arc(w*0.58, h*0.5, 60 + i*48, 0, 6.28); actx.stroke();
        }
        actx.fillStyle = 'rgba(255,255,255,0.92)';
        actx.font = `900 ${Math.min(130, w*0.11)}px Inter, sans-serif`;
        actx.textAlign = 'center'; actx.textBaseline = 'middle';
        actx.fillText('HOMIOT', w*0.56, h*0.5);
      };

      const resize = () => {
        w = canvas.width = maskCanvas.width = innerWidth;
        h = canvas.height = maskCanvas.height = innerHeight;
        buildArt();
      };
      resize(); addEventListener('resize', resize);

      const blobs = [];
      const onMove = (e) => {
        for (let i = 0; i < 2; i++) {
          blobs.push({ x: e.clientX+(Math.random()-0.5)*22, y: e.clientY+(Math.random()-0.5)*22, r: 42+Math.random()*36, vx: (Math.random()-0.5)*1.4, vy: (Math.random()-0.5)*1.4, life: 1 });
        }
      };
      addEventListener('mousemove', onMove);

      let raf = 0;
      const loop = () => {
        // Base oscura con wordmark monumental en contorno
        ctx.fillStyle = '#06090f'; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'; ctx.lineWidth = 2;
        ctx.font = `900 ${Math.min(130, w*0.11)}px Inter, sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.strokeText('HOMIOT', w*0.56, h*0.5);
        ctx.fillStyle = '#64748b'; ctx.font = '500 14px Inter, sans-serif';
        ctx.fillText('Arrastra el ratón sobre el wordmark para descubrir la imagen oculta con recorte líquido', w*0.56, h*0.66);

        // Actualizar manchas líquidas
        mctx.clearRect(0, 0, w, h);
        mctx.fillStyle = '#fff';
        for (let i = blobs.length - 1; i >= 0; i--) {
          const b = blobs[i];
          b.x += b.vx; b.y += b.vy; b.life -= 0.012;
          if (b.life <= 0) { blobs.splice(i, 1); continue; }
          const r = b.r * Math.min(1, b.life * 2.2);
          mctx.beginPath(); mctx.arc(b.x, b.y, r, 0, 6.28); mctx.fill();
        }

        // Componer obra revelada dentro de la máscara líquida
        mctx.globalCompositeOperation = 'source-in';
        mctx.drawImage(artCanvas, 0, 0);
        mctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(maskCanvas, 0, 0);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); };
    },
  },

  // 4. Homiot Hero Background (Ambient Smart-Home Glow & Architectural Grid)
  {
    id: 'homiot-hero-bg',
    name: 'Homiot Hero Ambient Grid',
    category: 'transitions',
    catLabel: 'Fondo Hero · Homiot',
    desc: 'Fondo arquitectónico del Hero de Homiot: rejilla técnica sutil con aura radial inteligente reactiva al ratón y pulso domótico.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">HOMIOT HERO</h1><p class="demo-sub">Rejilla técnica de precisión + iluminación ambiental reactiva</p></div>`);
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:w*0.55,y:h*0.5,tx:w*0.55,ty:h*0.5};
      const onMove=(e)=>{ptr.tx=e.clientX;ptr.ty=e.clientY;}; addEventListener('mousemove',onMove);
      let raf=0, t=0;
      const loop=()=>{
        t+=0.015; ptr.x+=(ptr.tx-ptr.x)*0.08; ptr.y+=(ptr.ty-ptr.y)*0.08;
        ctx.fillStyle='#05080d'; ctx.fillRect(0,0,w,h);
        const g=ctx.createRadialGradient(ptr.x,ptr.y,10,ptr.x,ptr.y,380);
        g.addColorStop(0,'rgba(16,185,129,0.22)'); g.addColorStop(0.5,'rgba(14,165,233,0.08)'); g.addColorStop(1,'rgba(5,8,13,0)');
        ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
        ctx.strokeStyle='rgba(52,211,153,0.07)'; ctx.lineWidth=1;
        const step=44;
        for(let x=0;x<w;x+=step){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,h); ctx.stroke(); }
        for(let y=0;y<h;y+=step){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(w,y); ctx.stroke(); }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 5. Pure CSS Neon Conic Ring
  {
    id: 'css-conic-ring',
    name: 'Neon Conic Ring (CSS)',
    category: 'transitions',
    catLabel: 'Anillo · 100% CSS',
    desc: 'Anillo neón ultra-limpio usando conic-gradient + mask sin una sola línea de JavaScript.',
    mount({ stage }) {
      stage.innerHTML = `<div class="center-demo"><div class="ring-conic"></div><p class="demo-sub">0 JS · 60 FPS en GPU mediante transform: rotate()</p></div>`;
      return () => {};
    },
  },

  // 6. Dots & Ring Loader (josetxu / gOEYMyQ)
  {
    id: 'dots-ring-loader',
    name: 'Dots & Ring Orbit Loader',
    category: 'transitions',
    catLabel: 'Anillo · 100% CSS',
    source: 'https://codepen.io/josetxu/pen/gOEYMyQ',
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
    source: 'https://codepen.io/daniel-mu-oz/pen/dPpgdPo',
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
    source: 'https://codepen.io/jkantner/pen/qBdBJxY',
    desc: 'Cilindro 3D de caracteres girando en preserve-3d alrededor de un eje central (cero WebGL).',
    mount({ stage }) {
      const txt = 'LOADING • WEB3D STUDIO • ';
      const spans = txt.split('').map((ch, i) => `<span style="--a:${(i * 360 / txt.length).toFixed(1)}deg">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
      stage.innerHTML = `<div class="center-demo"><div class="text-ring-scene"><div class="text-ring">${spans}</div></div><p class="demo-sub">Tipografía cilíndrica 3D pura con transform-style: preserve-3d</p></div>`;
      return () => {};
    },
  },

  // 9. Skateboard-Like Hop Preloader (jkantner / abEoyeK)
  {
    id: 'skateboard-hop-loader',
    name: 'Skateboard Hop Preloader',
    category: 'transitions',
    catLabel: 'Preloader · SVG Squash',
    source: 'https://codepen.io/jkantner/pen/abEoyeK',
    desc: 'Preloader juguetón en SVG con salto elástico, rotación en el aire y squash-and-stretch al aterrizar.',
    mount({ stage }) {
      stage.innerHTML = `
        <div class="center-demo">
          <div style="display:flex;flex-direction:column;align-items:center;gap:14px">
            <svg width="130" height="80" viewBox="0 0 130 80" style="animation:skateHop 1.15s cubic-bezier(0.65,0,0.35,1) infinite">
              <rect x="15" y="42" width="100" height="10" rx="5" fill="#34d399"/>
              <path d="M15 47 Q5 42 4 36" stroke="#34d399" stroke-width="8" stroke-linecap="round" fill="none"/>
              <path d="M115 47 Q125 42 126 36" stroke="#34d399" stroke-width="8" stroke-linecap="round" fill="none"/>
              <circle cx="36" cy="60" r="8" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
              <circle cx="94" cy="60" r="8" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
            </svg>
            <div style="width:120px;height:4px;border-radius:99px;background:rgba(52,211,153,0.35)"></div>
          </div>
          <p class="demo-sub">Animación SVG con curva elástica y squash-and-stretch</p>
        </div>`;
      return () => {};
    },
  },
];
