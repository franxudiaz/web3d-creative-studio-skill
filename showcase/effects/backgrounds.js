export const BACKGROUNDS_EFFECTS = [
  // 1. Halcyon Flow Gradient (Framer 1:1)
  {
    id: 'halcyon-gradient',
    name: 'Halcyon Flow Gradient',
    category: 'backgrounds',
    catLabel: 'Fondo · WebGL 1:1',
    desc: 'Degradado líquido fBm de 5 octavas con sombreado volumétrico, grano cinematográfico y paletas curadas (Framer Halcyon 1:1).',
    mount({ createFullCanvas, compileQuadGL, hexToRgb, extraControls, activePreset }) {
      const PRESETS = {
        'Midnight Aurora': ['#05060A', '#0EA5E9', '#6366F1', '#22D3EE'],
        'Warm Terracotta': ['#FAF6F0', '#F1E8DC', '#E2A87E', '#C86D44'],
        'Acid Lime': ['#060807', '#0C1A08', '#74A30C', '#CCFF00'],
        'Neon Magenta': ['#0A0510', '#7C3AED', '#DB2777', '#06B6D4'],
        'Sunset Drive': ['#1A0B2E', '#F97316', '#DB2777', '#FACC15'],
        'Vaporwave': ['#2A0A4A', '#FF2E97', '#00E5FF', '#B14EFF'],
        'Soft Bloom': ['#FDE7F3', '#C7D2FE', '#A7F3D0', '#FBCFE8'],
      };
      const isMob = innerWidth < 768 || matchMedia('(pointer: coarse)').matches;
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; void main(){ gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; uniform float u_time; uniform vec2 u_resolution;
        uniform vec3 u_c0,u_c1,u_c2,u_c3;
        float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
        float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<${isMob ? 4 : 5};i++){v+=a*noise(p);p*=2.0;a*=0.5;}return v;}
        vec3 pal(float t){float s=clamp(t,0.0,1.0)*3.0;if(s<=1.0)return mix(u_c0,u_c1,smoothstep(0.0,1.0,s));if(s<=2.0)return mix(u_c1,u_c2,smoothstep(0.0,1.0,s-1.0));return mix(u_c2,u_c3,smoothstep(0.0,1.0,s-2.0));}
        void main(){
          vec2 uv=gl_FragCoord.xy/u_resolution.xy;
          vec2 p=vec2(uv.x*(u_resolution.x/u_resolution.y),uv.y)*1.6; float t=u_time*0.1;
          vec2 q=vec2(fbm(p+vec2(0.0,t)),fbm(p+vec2(5.2,1.3-t)));
          vec2 r=vec2(fbm(p+2.2*q+vec2(1.7,9.2)+0.15*t),fbm(p+2.2*q+vec2(8.3,2.8)-0.12*t));
          vec3 col=pal(clamp(fbm(p+2.2*r)*1.5,0.0,1.0))*(0.74+0.40*r.x);
          col=(col-0.5)*1.08+0.5+(hash(gl_FragCoord.xy+fract(u_time)*17.0)-0.5)*0.03;
          gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
        }
      `;
      const prog = compileQuadGL(gl, vs, fs);
      const uTime = gl.getUniformLocation(prog,'u_time'), uRes = gl.getUniformLocation(prog,'u_resolution');
      const applyP = (n) => PRESETS[n].forEach((hx,i)=>{ const c=hexToRgb(hx); gl.uniform3f(gl.getUniformLocation(prog,'u_c'+i),c[0],c[1],c[2]); });
      const initialPresetName = activePreset?.id === 'warm-organic' ? 'Warm Terracotta' : 'Midnight Aurora';
      Object.keys(PRESETS).forEach((n)=>{
        const b=document.createElement('button'); b.textContent=n; if(n===initialPresetName) b.classList.add('active');
        b.onclick=()=>{ applyP(n); extraControls.querySelectorAll('button').forEach((x)=>x.classList.remove('active')); b.classList.add('active'); };
        extraControls.appendChild(b);
      });
      applyP(initialPresetName);
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1, isMob ? 1.25 : 2); canvas.width=Math.round(innerWidth*dpr); canvas.height=Math.round(innerHeight*dpr); gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize',resize);
      let raf=0; const loop=(now)=>{ gl.uniform1f(uTime,now*0.001); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(loop); }; raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); };
    },
  },

  // 2. 19-Octave Marble Noise (domenicobrz)
  {
    id: 'marble-noise',
    name: 'Marble Noise 19-Octave',
    category: 'backgrounds',
    catLabel: 'Fondo · WebGL Mármol',
    author: 'Domenico Barresi',
    desc: 'Vetas minerales de mármol / ágata líquida generadas en tiempo real con múltiples octavas y contraste cristalino.',
    mount({ createFullCanvas, compileQuadGL }) {
      const isMob = innerWidth < 768 || matchMedia('(pointer: coarse)').matches;
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform vec2 uRes;
        float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*0.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x),u.y);}
        void main(){
          vec2 uv = (vUv - 0.5) * vec2(uRes.x/max(1.0,uRes.y), 1.0) * 2.2;
          float acc = 0.0, amp = 0.55, sc = 1.6;
          for(int i=1;i<=${isMob ? 7 : 12};i++){
            acc += noise(uv * sc + vec2(uTime*0.08*float(i)*0.2, -uTime*0.06)) * amp;
            sc *= 1.48; amp *= 0.62;
          }
          float vein = abs(sin((uv.x * 3.5 + uv.y * 2.1) + acc * 6.5));
          vein = pow(1.0 - vein, 4.5);
          vec3 base = mix(vec3(0.05,0.06,0.08), vec3(0.16,0.20,0.25), acc);
          vec3 gold = mix(vec3(0.85,0.72,0.50), vec3(0.96,0.98,1.0), vein);
          gl_FragColor = vec4(mix(base, gold, vein * 0.85), 1.0);
        }
      `;
      const prog = compileQuadGL(gl, vs, fs);
      const uTime = gl.getUniformLocation(prog,'uTime'), uRes = gl.getUniformLocation(prog,'uRes');
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1, isMob ? 1.25 : 2); canvas.width=Math.round(innerWidth*dpr); canvas.height=Math.round(innerHeight*dpr); gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize',resize);
      let raf=0; const loop=(now)=>{ gl.uniform1f(uTime,now*0.001); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(loop); }; raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); };
    },
  },

  // 3. Neuro Noise Space (franxudiaz.es)
  {
    id: 'neuro-noise-space',
    name: 'Neuro Noise Space',
    category: 'backgrounds',
    catLabel: 'Fondo · WebGL',
    author: 'Ksenia Kondrashova',
    source: 'https://franxudiaz.es/',
    desc: 'Red neuronal espacial lenta y reactiva al cursor (12 octavas rotacionales en tonos esmeralda y cian, usado en franxudiaz.es).',
    mount({ createFullCanvas, compileQuadGL }) {
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision mediump float; varying vec2 vUv; uniform float uTime; uniform vec2 uPtr, uRes;
        vec2 rot2(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
        float neuro(vec2 uv,float t,float p){vec2 a=vec2(0),r=vec2(0);float sc=7.5;for(int j=0;j<12;j++){uv=rot2(uv,1.0);a=rot2(a,1.0);vec2 l=uv*sc+float(j)+a-t;a+=sin(l);r+=(0.5+0.5*cos(l))/sc;sc*=(1.2-0.06*p);}return r.x+r.y;}
        void main(){
          float asp=uRes.x/max(1.0,uRes.y); vec2 uv=0.62*vUv; uv.x*=asp;
          float p=0.45*pow(1.0-clamp(length((vUv-uPtr)*vec2(asp,1.0)),0.0,1.0),2.0);
          float t=uTime*0.22; float n=max(0.0,1.25*pow(neuro(uv,t,p),3.0)+pow(neuro(uv,t,p),9.0)-0.35);
          vec3 col=mix(vec3(0.05,0.78,0.54),vec3(0.10,0.68,0.94),0.45+0.45*sin(t+vUv.x*2.2));
          gl_FragColor=vec4(vec3(0.015,0.025,0.035)+col*n*0.55,1.0);
        }
      `;
      const prog=compileQuadGL(gl,vs,fs);
      const uTime=gl.getUniformLocation(prog,'uTime'), uPtr=gl.getUniformLocation(prog,'uPtr'), uRes=gl.getUniformLocation(prog,'uRes');
      const ptr=[0.5,0.5]; const onMove=(e)=>{ptr[0]=e.clientX/innerWidth;ptr[1]=1-e.clientY/innerHeight;}; addEventListener('mousemove',onMove);
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize',resize);
      let raf=0; const loop=(now)=>{ gl.uniform1f(uTime,now*0.001); gl.uniform2f(uPtr,ptr[0],ptr[1]); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(loop); }; raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 4. Luxury Neuro Silk (San Gracia)
  {
    id: 'luxury-neuro-silk',
    name: 'Luxury Neuro Silk',
    category: 'backgrounds',
    catLabel: 'Fondo · Editorial Lujo',
    desc: 'Variante cálida editorial de Neuro Noise: obsidiana + filamentos de seda en oro, perla y rosa empolvado.',
    mount({ createFullCanvas, compileQuadGL }) {
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision mediump float; varying vec2 vUv; uniform float uTime; uniform vec2 uRes;
        vec2 rot2(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
        float neuro(vec2 uv,float t){vec2 a=vec2(0),r=vec2(0);float sc=7.0;for(int j=0;j<14;j++){uv=rot2(uv,1.0);a=rot2(a,1.0);vec2 l=uv*sc+float(j)+a-t;a+=sin(l);r+=(0.5+0.5*cos(l))/sc;sc*=1.19;}return r.x+r.y;}
        void main(){
          vec2 uv=0.56*vUv; uv.x*=uRes.x/max(1.0,uRes.y); float t=uTime*0.14;
          float n=max(0.0,1.15*pow(neuro(uv,t),3.0)+pow(neuro(uv,t),8.0)-0.35);
          vec3 silk=mix(vec3(0.84,0.70,0.49),vec3(0.79,0.61,0.56),0.5+0.5*sin(t+vUv.x*2.5));
          silk=mix(silk,vec3(0.98,0.94,0.88),smoothstep(0.8,1.8,n));
          gl_FragColor=vec4(vec3(0.051,0.043,0.039)+silk*n*0.42,1.0);
        }
      `;
      const prog=compileQuadGL(gl,vs,fs);
      const uTime=gl.getUniformLocation(prog,'uTime'), uRes=gl.getUniformLocation(prog,'uRes');
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize',resize);
      let raf=0; const loop=(now)=>{ gl.uniform1f(uTime,now*0.001); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(loop); }; raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); };
    },
  },

  // 5. Storm Rain WebGL (Framer RainEffect 1:1) + Neon Puddle Ripples (natewiley / NNgqVJ 1:1)
  {
    id: 'storm-rain',
    name: 'Storm Rain WebGL',
    category: 'backgrounds',
    catLabel: 'Fondo · Atmósfera 1:1',
    author: 'Nate Wiley',
    desc: 'Dos modos de lluvia 1:1: (1) Storm Rain WebGL con gotas en profundidad, farola del cursor y relámpagos; (2) Neon Puddle Ripples (natewiley/NNgqVJ) con gotas cian y ondas elípticas Bézier.',
    mount({ stage, extraControls }) {
      let activeCleanup = null;

      const mountStormWebGL = () => {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
        stage.appendChild(canvas);
        const gl = canvas.getContext('webgl', { alpha: true });
        const vs = `attribute vec2 a_pos,a_vel; attribute float a_life,a_type,a_depth; uniform vec2 u_mouse; varying float v_life,v_type,v_depth; varying vec2 v_vel,v_wp; void main(){ vec2 p=a_pos+u_mouse*((1.5-a_depth)*0.15); gl_Position=vec4(p,0.0,1.0); gl_PointSize=a_type>0.5?(3.0*a_depth+1.5):(25.0*a_depth+10.0); v_life=a_life;v_type=a_type;v_vel=a_vel;v_depth=a_depth;v_wp=p; }`;
        const fs = `precision mediump float; uniform vec3 u_rCol,u_sCol,u_lCol,u_bCol; uniform vec2 u_lPos; uniform float u_bolt; varying float v_life,v_type,v_depth; varying vec2 v_vel,v_wp; void main(){ float ld=distance(v_wp,u_lPos); float le=1.2/(1.0+(ld*ld)/0.30); float fe=u_bolt*0.8; if(v_type<0.5){ vec2 c=gl_PointCoord-0.5; float ang=atan(v_vel.y,v_vel.x)-1.5708; vec2 r=vec2(c.x*cos(ang)-c.y*sin(ang),c.x*sin(ang)+c.y*cos(ang)); float th=25.0+(1.0-v_depth)*15.0, dl=length(v_vel)*60.0; float d=length(vec2(r.x*th/(smoothstep(0.4,-0.4,r.y)+0.15),(r.y+0.15)/dl)); float a=smoothstep(1.0,0.1,d)*(1.0-smoothstep(-0.4,0.4,r.y)*0.9); float g=exp(-length(vec2(r.x*th*0.8,(r.y+0.2)/(dl*0.4)))*6.0)*0.8; a=max(a,g)*(0.15+0.85*v_depth); vec3 col=mix(u_rCol,clamp(u_rCol*1.5+vec3(0.1,0.2,0.25),0.0,1.0),g*1.2)*(1.0+u_lCol*le*1.5)+u_bCol*fe*0.6; gl_FragColor=vec4(clamp(col,0.0,1.0),a*(1.0+le*0.5+fe*0.3)); } else { float d=length(gl_PointCoord-0.5); float a=max(0.0,1.0-d*2.0)*v_life*1.5*(0.3+0.7*v_depth); vec3 col=u_sCol*(1.0+u_lCol*le*2.0)+u_bCol*fe*0.8; gl_FragColor=vec4(clamp(col,0.0,1.0),a*(1.0+le*0.8+fe*0.5)); } }`;
        const cS = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
        const prog = gl.createProgram();
        gl.attachShader(prog, cS(gl.VERTEX_SHADER, vs));
        gl.attachShader(prog, cS(gl.FRAGMENT_SHADER, fs));
        gl.linkProgram(prog);
        gl.useProgram(prog);
        const N = 600, MAX = N * 2;
        const pos = new Float32Array(MAX * 2), vel = new Float32Array(MAX * 2), life = new Float32Array(MAX), type = new Float32Array(MAX), dep = new Float32Array(MAX);
        for (let i = 0; i < MAX; i++) {
          if (i < N) { dep[i] = Math.random(); pos[i * 2] = Math.random() * 2 - 1; pos[i * 2 + 1] = 1 + Math.random() * 2; vel[i * 2] = (Math.random() - 0.5) * 0.002; vel[i * 2 + 1] = -(0.01 + dep[i] * 0.02) * 1.2 - Math.random() * 0.005; life[i] = 1; type[i] = 0; }
          else { pos[i * 2] = -2; pos[i * 2 + 1] = -2; life[i] = 0; type[i] = 1; }
        }
        const mk = (n, sz) => { const l = gl.getAttribLocation(prog, n), b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, gl.FLOAT, false, 0, 0); return b; };
        const bP = mk('a_pos', 2), bV = mk('a_vel', 2), bL = mk('a_life', 1), bT = mk('a_type', 1), bD = mk('a_depth', 1);
        const uM = gl.getUniformLocation(prog, 'u_mouse'), uLP = gl.getUniformLocation(prog, 'u_lPos'), uB = gl.getUniformLocation(prog, 'u_bolt');
        gl.uniform3f(gl.getUniformLocation(prog, 'u_rCol'), 0.61, 0.72, 0.84);
        gl.uniform3f(gl.getUniformLocation(prog, 'u_sCol'), 0.80, 0.90, 1.0);
        gl.uniform3f(gl.getUniformLocation(prog, 'u_lCol'), 1.0, 0.87, 0.53);
        gl.uniform3f(gl.getUniformLocation(prog, 'u_bCol'), 0.93, 0.96, 1.0);
        const tm = { x: 0, y: 0 }, cm = { x: 0, y: 0 };
        const onMove = (e) => { tm.x = (e.clientX / innerWidth) * 2 - 1; tm.y = -(e.clientY / innerHeight) * 2 + 1; };
        addEventListener('mousemove', onMove);
        const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; gl.viewport(0, 0, canvas.width, canvas.height); };
        resize(); addEventListener('resize', resize);
        let bolt = { on: false, val: 0, t: 0, d: 1600 }, last = performance.now(), raf = 0;
        const loop = (now) => {
          const dt = now - last; last = now; cm.x += (tm.x - cm.x) * 0.08; cm.y += (tm.y - cm.y) * 0.08;
          if (!bolt.on) { bolt.d -= dt; if (bolt.d <= 0) { bolt.on = true; bolt.val = 1; bolt.t = 0; } }
          else { bolt.t += dt; bolt.val = bolt.t < 100 ? 1 : bolt.t < 150 ? 0 : bolt.t < 200 ? 0.6 : 0; if (bolt.t >= 250) { bolt.on = false; bolt.d = 2600 + Math.random() * 3000; } }
          gl.clearColor(0.02 + bolt.val * 0.3, 0.04 + bolt.val * 0.32, 0.07 + bolt.val * 0.36, 1); gl.clear(gl.COLOR_BUFFER_BIT);
          for (let i = 0; i < MAX; i++) {
            if (type[i] === 0) {
              pos[i * 2] += vel[i * 2]; pos[i * 2 + 1] += vel[i * 2 + 1];
              if (pos[i * 2 + 1] < -1) {
                let k = 0;
                for (let j = N; j < MAX && k < 4; j++) if (life[j] <= 0) {
                  dep[j] = dep[i]; pos[j * 2] = pos[i * 2]; pos[j * 2 + 1] = -1;
                  const a = Math.random() * Math.PI, s = (0.01 + Math.random() * 0.02) * (0.5 + dep[i] * 0.5);
                  vel[j * 2] = Math.cos(a) * s; vel[j * 2 + 1] = Math.sin(a) * s * 0.5; life[j] = 1; k++;
                }
                dep[i] = Math.random(); pos[i * 2] = Math.random() * 2 - 1; pos[i * 2 + 1] = 1 + Math.random();
              }
            } else if (life[i] > 0) {
              pos[i * 2] += vel[i * 2]; pos[i * 2 + 1] += vel[i * 2 + 1]; vel[i * 2 + 1] -= 0.0015; life[i] -= 0.03;
              if (life[i] <= 0) { pos[i * 2] = -2; pos[i * 2 + 1] = -2; }
            }
          }
          gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferData(gl.ARRAY_BUFFER, pos, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bV); gl.bufferData(gl.ARRAY_BUFFER, vel, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bL); gl.bufferData(gl.ARRAY_BUFFER, life, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bT); gl.bufferData(gl.ARRAY_BUFFER, type, gl.DYNAMIC_DRAW);
          gl.bindBuffer(gl.ARRAY_BUFFER, bD); gl.bufferData(gl.ARRAY_BUFFER, dep, gl.DYNAMIC_DRAW);
          gl.uniform2f(uM, cm.x, cm.y); gl.uniform2f(uLP, cm.x * 0.8, cm.y * 0.5 + 0.35); gl.uniform1f(uB, bolt.val);
          gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.drawArrays(gl.POINTS, 0, MAX);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); canvas.remove(); };
      };

      const mountNeonRipples = () => {
        const canvas = document.createElement('canvas');
        canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000;';
        stage.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        let w = 0, h = 0;
        const resize = () => {
          w = canvas.width = innerWidth;
          h = canvas.height = innerHeight;
          ctx.fillStyle = '#000';
          ctx.fillRect(0, 0, w, h);
        };
        resize();
        addEventListener('resize', resize);

        const clearColor = 'rgba(0, 0, 0, .1)';
        const max = 30;
        const drops = [];
        const timers = [];
        const random = (min, maxVal) => Math.random() * (maxVal - min) + min;

        function O() {}
        O.prototype = {
          init() {
            this.x = random(0, w);
            this.y = 0;
            this.color = 'hsl(180, 100%, 50%)';
            this.w = 2;
            this.h = 1;
            this.vy = random(4, 5);
            this.vw = 3;
            this.vh = 1;
            this.size = 2;
            this.hit = random(h * 0.8, h * 0.9);
            this.a = 1;
            this.va = 0.96;
          },
          draw() {
            if (this.y > this.hit) {
              ctx.beginPath();
              ctx.moveTo(this.x, this.y - this.h / 2);
              ctx.bezierCurveTo(
                this.x + this.w / 2, this.y - this.h / 2,
                this.x + this.w / 2, this.y + this.h / 2,
                this.x, this.y + this.h / 2
              );
              ctx.bezierCurveTo(
                this.x - this.w / 2, this.y + this.h / 2,
                this.x - this.w / 2, this.y - this.h / 2,
                this.x, this.y - this.h / 2
              );
              ctx.strokeStyle = `hsla(180, 100%, 50%, ${this.a})`;
              ctx.stroke();
              ctx.closePath();
            } else {
              ctx.fillStyle = this.color;
              ctx.fillRect(this.x, this.y, this.size, this.size * 5);
            }
            this.update();
          },
          update() {
            if (this.y < this.hit) {
              this.y += this.vy;
            } else if (this.a > 0.03) {
              this.w += this.vw;
              this.h += this.vh;
              if (this.w > 100) {
                this.a *= this.va;
                this.vw *= 0.98;
                this.vh *= 0.98;
              }
            } else {
              this.init();
            }
          },
        };

        for (let i = 0; i < max; i++) {
          timers.push(
            setTimeout(() => {
              const o = new O();
              o.init();
              drops.push(o);
            }, i * 200)
          );
        }

        let raf = 0;
        const anim = () => {
          ctx.fillStyle = clearColor;
          ctx.fillRect(0, 0, w, h);
          for (let i = 0; i < drops.length; i++) drops[i].draw();
          raf = requestAnimationFrame(anim);
        };
        raf = requestAnimationFrame(anim);

        return () => {
          cancelAnimationFrame(raf);
          timers.forEach((id) => clearTimeout(id));
          removeEventListener('resize', resize);
          canvas.remove();
        };
      };

      const switchMode = (fn, btn) => {
        if (activeCleanup) { activeCleanup(); activeCleanup = null; }
        extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        activeCleanup = fn();
      };

      const modes = [
        { n: 'Storm Rain WebGL', fn: mountStormWebGL },
        { n: 'Neon Ripples (NNgqVJ)', fn: mountNeonRipples },
      ];
      modes.forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        b.onclick = (e) => { e.stopPropagation(); switchMode(m.fn, b); };
        extraControls.appendChild(b);
        if (idx === 0) switchMode(m.fn, b);
      });

      return () => {
        if (activeCleanup) { activeCleanup(); activeCleanup = null; }
      };
    },
  },

  // 6a. Homiot Constellation Grid (1:1 HomiotV3 ParticleBackground.tsx — Atracción / Repulsión)
  {
    id: 'homiot-constellation',
    name: 'Homiot Constellation Grid',
    category: 'backgrounds',
    catLabel: 'Fondo · Homiot 1:1',
    source: 'https://homiot.es/',
    desc: 'Constelación interactiva de 150 partículas inspirada en homiot.es (paralaje suave 0.05, enlaces blancos 0.15 y conexiones azul hielo al puntero) con modos Atracción y Repulsión.',
    mount({ createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      let mode = 'attract';

      [
        { n: 'Atracción (Homiot)', m: 'attract' },
        { n: 'Repulsión', m: 'repel' },
      ].forEach((item, idx) => {
        const b = document.createElement('button');
        b.textContent = item.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          mode = item.m;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      const PARTICLE_COUNT = 150;
      const CONNECT_DISTANCE = 150;
      const MOUSE_CONNECT_DISTANCE = 250;

      let particles = [];
      let targetMouseX = -1000, targetMouseY = -1000;
      let currentMouseX = -1000, currentMouseY = -1000;

      const initParticles = () => {
        particles = [];
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.8,
            vy: (Math.random() - 0.5) * 0.8,
            ix: 0,
            iy: 0,
            size: Math.random() * 2 + 1,
            baseAlpha: Math.random() * 0.5 + 0.1,
          });
        }
      };

      const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
      };

      const handleMouseMove = (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
        if (currentMouseX === -1000) {
          currentMouseX = e.clientX;
          currentMouseY = e.clientY;
        }
      };

      const handleMouseLeave = () => {
        targetMouseX = -1000;
        targetMouseY = -1000;
        currentMouseX = -1000;
        currentMouseY = -1000;
      };

      window.addEventListener('resize', resizeCanvas);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseleave', handleMouseLeave);
      resizeCanvas();

      let raf = 0;
      const animate = () => {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (targetMouseX !== -1000) {
          currentMouseX += (targetMouseX - currentMouseX) * 0.05;
          currentMouseY += (targetMouseY - currentMouseY) * 0.05;
        }

        let parallaxX = 0;
        let parallaxY = 0;
        if (currentMouseX !== -1000) {
          parallaxX = (currentMouseX - canvas.width / 2) * 0.05;
          parallaxY = (currentMouseY - canvas.height / 2) * 0.05;
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (currentMouseX !== -1000) {
            const drawX = p.x + parallaxX;
            const drawY = p.y + parallaxY;
            const dx = drawX - currentMouseX;
            const dy = drawY - currentMouseY;
            const dist = Math.hypot(dx, dy);
            if (mode === 'repel' && dist < 170 && dist > 1) {
              const f = (1 - dist / 170) * 0.22;
              p.ix += (dx / dist) * f;
              p.iy += (dy / dist) * f;
            } else if (mode === 'attract' && dist < MOUSE_CONNECT_DISTANCE && dist > 28) {
              // Ultra-subtle Homiot magnetic whisper
              const f = (1 - dist / MOUSE_CONNECT_DISTANCE) * 0.035;
              p.ix -= (dx / dist) * f;
              p.iy -= (dy / dist) * f;
            }
          }

          p.ix *= 0.92;
          p.iy *= 0.92;
          p.x += p.vx + p.ix;
          p.y += p.vy + p.iy;

          if (p.x < -50) p.x = canvas.width + 50;
          if (p.x > canvas.width + 50) p.x = -50;
          if (p.y < -50) p.y = canvas.height + 50;
          if (p.y > canvas.height + 50) p.y = -50;
        }

        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];
          const p1DrawX = p1.x + parallaxX;
          const p1DrawY = p1.y + parallaxY;

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const p2DrawX = p2.x + parallaxX;
            const p2DrawY = p2.y + parallaxY;
            const dx = p1DrawX - p2DrawX;
            const dy = p1DrawY - p2DrawY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < CONNECT_DISTANCE) {
              const opacity = 1 - distance / CONNECT_DISTANCE;
              ctx.beginPath();
              ctx.moveTo(p1DrawX, p1DrawY);
              ctx.lineTo(p2DrawX, p2DrawY);
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.15})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          if (currentMouseX !== -1000) {
            const dx = p1DrawX - currentMouseX;
            const dy = p1DrawY - currentMouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < MOUSE_CONNECT_DISTANCE) {
              const opacity = 1 - distance / MOUSE_CONNECT_DISTANCE;
              ctx.beginPath();
              ctx.moveTo(p1DrawX, p1DrawY);
              ctx.lineTo(currentMouseX, currentMouseY);
              ctx.strokeStyle = `rgba(150, 200, 255, ${opacity * 0.25})`;
              ctx.lineWidth = 1.5;
              ctx.stroke();
            }
          }
        }

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          ctx.beginPath();
          ctx.arc(p.x + parallaxX, p.y + parallaxY, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.baseAlpha})`;
          ctx.fill();
        }

        raf = requestAnimationFrame(animate);
      };
      raf = requestAnimationFrame(animate);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resizeCanvas);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      };
    },
  },

  // 6b. Quantum Nodes Grid (1:1 Framer Marketplace quantum-nodes.framer.website)
  {
    id: 'quantum-nodes',
    name: 'Quantum Nodes Grid (Framer)',
    category: 'backgrounds',
    catLabel: 'Fondo · Grid Interactivo 1:1',
    desc: 'Port 1:1 de quantum-nodes.framer.website: retícula uniforme de nodos tenues que se iluminan y trazan radios luminosos desde el puntero con retorno elástico.',
    mount({ createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');

      const COLORS = [
        { n: 'Yellow Original', rgb: [255, 232, 36] },
        { n: 'Emerald', rgb: [16, 255, 98] },
        { n: 'Cyan', rgb: [34, 211, 238] },
        { n: 'Pink', rgb: [244, 63, 94] },
      ];
      let activeCol = COLORS[0].rgb;

      COLORS.forEach((c, idx) => {
        const b = document.createElement('button');
        b.textContent = c.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          activeCol = c.rgb;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      const SPACING = 48;
      const RADIUS = 172;
      let w = 0, h = 0;
      let dots = [];

      const buildGrid = () => {
        dots = [];
        const cols = Math.ceil(w / SPACING) + 1;
        const rows = Math.ceil(h / SPACING) + 1;
        const offX = (w - (cols - 1) * SPACING) * 0.5;
        const offY = (h - (rows - 1) * SPACING) * 0.5;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const ax = offX + c * SPACING;
            const ay = offY + r * SPACING;
            dots.push({ ax, ay, x: ax, y: ay, vx: 0, vy: 0 });
          }
        }
      };

      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildGrid();
      };
      resize();
      addEventListener('resize', resize);

      const ptr = { x: -999, y: -999, active: false };
      const onMove = (e) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.active = true; };
      const onLeave = () => { ptr.active = false; ptr.x = -999; ptr.y = -999; };
      addEventListener('mousemove', onMove);
      addEventListener('mouseleave', onLeave);

      let raf = 0;
      const loop = () => {
        ctx.fillStyle = '#040506';
        ctx.fillRect(0, 0, w, h);

        const [cr, cg, cb] = activeCol;

        // First pass: radial lines from cursor to active dots
        if (ptr.active) {
          for (let i = 0; i < dots.length; i++) {
            const d = dots[i];
            const dx = d.x - ptr.x;
            const dy = d.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS) {
              const t = 1 - dist / RADIUS;
              ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${(t * 0.58).toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.beginPath();
              ctx.moveTo(ptr.x, ptr.y);
              ctx.lineTo(d.x, d.y);
              ctx.stroke();
            }
          }
        }

        // Second pass: update elastic spring & draw dots
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          let prox = 0;
          if (ptr.active) {
            const dx = d.ax - ptr.x;
            const dy = d.ay - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS && dist > 0.5) {
              prox = 1 - dist / RADIUS;
              const push = prox * 6.5;
              d.vx += ((dx / dist) * push + d.ax - d.x) * 0.14;
              d.vy += ((dy / dist) * push + d.ay - d.y) * 0.14;
            } else {
              d.vx += (d.ax - d.x) * 0.14;
              d.vy += (d.ay - d.y) * 0.14;
            }
          } else {
            d.vx += (d.ax - d.x) * 0.14;
            d.vy += (d.ay - d.y) * 0.14;
          }
          d.vx *= 0.72;
          d.vy *= 0.72;
          d.x += d.vx;
          d.y += d.vy;

          if (prox > 0.01) {
            const r = 1.45 + prox * 1.15;
            const alpha = 0.24 + prox * 0.76;
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
            ctx.beginPath();
            ctx.arc(d.x, d.y, 1.35, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Bright cursor hub core
        if (ptr.active) {
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = `rgb(${cr}, ${cg}, ${cb})`;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(ptr.x, ptr.y, 2.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('mousemove', onMove);
        removeEventListener('mouseleave', onLeave);
      };
    },
  },

  // 7. Starfall (shubniggurath / QVrJjM)
  {
    id: 'starfall-streaks',
    name: 'Starfall Meteor Streaks',
    category: 'backgrounds',
    catLabel: 'Fondo · Estrellas',
    author: 'Liam Egan',
    desc: 'Lluvia diagonal de estrellas fugaces con paralaje de profundidad y estelas luminosas suaves.',
    mount({ createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const meteors = Array.from({length:75},()=>({x:Math.random()*w*1.4,y:Math.random()*h,z:0.25+Math.random()*0.85}));
      let raf=0;
      const loop=()=>{
        ctx.fillStyle='rgba(4,7,14,0.22)'; ctx.fillRect(0,0,w,h);
        for(const m of meteors){
          const vx=-5*m.z, vy=7*m.z;
          ctx.strokeStyle=`rgba(186,230,253,${m.z*0.85})`; ctx.lineWidth=m.z*2.2; ctx.lineCap='round';
          ctx.beginPath(); ctx.moveTo(m.x,m.y); ctx.lineTo(m.x-vx*4.5,m.y-vy*4.5); ctx.stroke();
          m.x+=vx; m.y+=vy;
          if(m.y>h+60||m.x<-60){ m.x=Math.random()*w*1.4; m.y=-40; }
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); };
    },
  },

  // 9. Snowfall Parallax (loktar00 / njPvwM)
  {
    id: 'snowfall-parallax',
    name: 'Snowfall Parallax',
    category: 'backgrounds',
    catLabel: 'Fondo · Nieve',
    author: 'Loktar',
    desc: 'Nevada orgánica con capas de profundidad, viento sinusoidal y suave desvío al pasar el ratón.',
    mount({ createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:-999,y:-999}; const onMove=(e)=>{ptr.x=e.clientX;ptr.y=e.clientY;}; addEventListener('mousemove',onMove);
      const flakes = Array.from({length:190},()=>({x:Math.random()*w,y:Math.random()*h,z:0.3+Math.random()*0.9,s:Math.random()*6.28}));
      let raf=0, t=0;
      const loop=()=>{
        t+=0.015; ctx.fillStyle='#060b14'; ctx.fillRect(0,0,w,h);
        for(const f of flakes){
          f.y+=1.5*f.z; f.x+=Math.sin(t+f.s)*0.6*f.z;
          const dx=f.x-ptr.x, dy=f.y-ptr.y, d=Math.hypot(dx,dy);
          if(d<90 && d>1){ f.x+=(dx/d)*2.5; f.y+=(dy/d)*1.5; }
          if(f.y>h+10){ f.y=-10; f.x=Math.random()*w; }
          ctx.fillStyle=`rgba(235,245,255,${f.z*0.8})`;
          ctx.beginPath(); ctx.arc(f.x,f.y,f.z*3.2,0,6.28); ctx.fill();
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 10. REAL 1:1 Neon Hex Cyber Grid (thebabydino / zGmdep — sin blink, brillo constante)
  {
    id: 'neon-hex-grid',
    name: 'Neon Hex Cyber Grid',
    category: 'backgrounds',
    catLabel: 'Fondo · Hexagonal Neón 1:1',
    author: 'Ana Tudor',
    desc: 'Port EXACTO 1:1 de thebabydino/pen/zGmdep con doble canvas (foco neón inferior + baldosas hexagonales #171717 con bisel #2a2a2a arriba), ajustado a luz constante sin parpadeo.',
    mount({ stage, extraControls }) {
      const cLight = document.createElement('canvas');
      const cHex = document.createElement('canvas');
      cLight.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000;';
      cHex.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
      stage.appendChild(cLight);
      stage.appendChild(cHex);

      const ctx0 = cLight.getContext('2d');
      const ctx1 = cHex.getContext('2d');

      const HEX_CRAD = 32;
      const HEX_BG = '#171717';
      const HEX_HL = '#2a2a2a';
      const HEX_HLW = 2;
      const HEX_GAP = 4;
      const NEON_PALETE = [
        '#cb3301', '#ff0066',
        '#ff6666', '#feff99',
        '#ffff67', '#ccff66',
        '#99fe00', '#fe99ff',
        '#ff99cb', '#fe349a',
        '#cc99fe', '#6599ff',
        '#00ccff', '#ffffff',
      ];
      const T_SWITCH = 90;
      const f = 1 / T_SWITCH;
      const SQRT3 = Math.sqrt(3);
      const unit_x = 3 * HEX_CRAD + HEX_GAP * SQRT3;
      const unit_y = HEX_CRAD * SQRT3 * 0.5 + 0.5 * HEX_GAP;
      const off_x = 1.5 * HEX_CRAD + HEX_GAP * SQRT3 * 0.5;

      const parseHex = (c) => {
        const num = parseInt(c.replace('#', ''), 16);
        return { r: (num >> 16) & 0xff, g: (num >> 8) & 0xff, b: num & 0xff };
      };
      const wp = NEON_PALETE.map(parseHex);
      const nwp = wp.length;

      let lockedRgb = null;
      [
        { n: 'Ciclo Neón', c: null },
        { n: 'Cian', c: '#00ccff' },
        { n: 'Esmeralda', c: '#10ff62' },
        { n: 'Magenta', c: '#ff0066' },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          lockedRgb = m.c ? parseHex(m.c) : null;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      class GridItem {
        constructor(x, y) {
          this.x = x || 0;
          this.y = y || 0;
          this.points = { hex: [], hl: [] };
          const ba = Math.PI / 3;
          const ri = HEX_CRAD - 0.5 * HEX_HLW;
          for (let i = 0; i < 6; i++) {
            const a = i * ba;
            this.points.hex.push({ x: this.x + HEX_CRAD * Math.cos(a), y: this.y + HEX_CRAD * Math.sin(a) });
            if (i > 2) {
              this.points.hl.push({ x: this.x + ri * Math.cos(a), y: this.y + ri * Math.sin(a) });
            }
          }
        }
        draw(ct) {
          for (let i = 0; i < 6; i++) {
            ct[i === 0 ? 'moveTo' : 'lineTo'](this.points.hex[i].x, this.points.hex[i].y);
          }
        }
        highlight(ct) {
          for (let i = 0; i < 3; i++) {
            ct[i === 0 ? 'moveTo' : 'lineTo'](this.points.hl[i].x, this.points.hl[i].y);
          }
        }
      }

      class Grid {
        constructor(rows, cols) {
          this.items = [];
          for (let row = 0; row < rows; row++) {
            const y = row * unit_y;
            for (let col = 0; col < cols; col++) {
              const x = (row % 2 === 0 ? 0 : off_x) + col * unit_x;
              this.items.push(new GridItem(x, y));
            }
          }
        }
        draw(ct) {
          ct.clearRect(0, 0, w, h);
          ct.fillStyle = HEX_BG;
          ct.beginPath();
          for (let i = 0; i < this.items.length; i++) this.items[i].draw(ct);
          ct.closePath();
          ct.fill();

          ct.strokeStyle = HEX_HL;
          ct.lineWidth = HEX_HLW;
          ct.beginPath();
          for (let i = 0; i < this.items.length; i++) this.items[i].highlight(ct);
          ct.stroke();
        }
      }

      let w = 0, h = 0, _min = 0;
      let source = null;
      let csi = 0, t = 0, raf = 0;

      const init = () => {
        w = innerWidth;
        h = innerHeight;
        _min = 0.75 * Math.min(w, h);
        cLight.width = w; cLight.height = h;
        cHex.width = w; cHex.height = h;
        ctx0.fillStyle = '#000';
        ctx0.fillRect(0, 0, w, h);
        const rows = ~~(h / unit_y) + 2;
        const cols = ~~(w / unit_x) + 2;
        new Grid(rows, cols).draw(ctx1);
        if (!source) source = { x: ~~(w / 2), y: ~~(h / 2) };
      };
      init();

      const onMove = (e) => { source = { x: e.clientX, y: e.clientY }; };
      addEventListener('resize', init);
      addEventListener('mousemove', onMove);

      const neon = () => {
        let rgb;
        if (lockedRgb) {
          rgb = lockedRgb;
        } else {
          const k = (t % T_SWITCH) * f;
          rgb = {
            r: ~~(wp[csi].r * (1 - k) + wp[(csi + 1) % nwp].r * k),
            g: ~~(wp[csi].g * (1 - k) + wp[(csi + 1) % nwp].g * k),
            b: ~~(wp[csi].b * (1 - k) + wp[(csi + 1) % nwp].b * k),
          };
          t++;
          if (t % T_SWITCH === 0) {
            csi = (csi + 1) % nwp;
            t = 0;
          }
        }

        const rgbStr = `rgb(${rgb.r},${rgb.g},${rgb.b})`;
        const light = ctx0.createRadialGradient(source.x, source.y, 0, source.x, source.y, 0.875 * _min);
        // Brillo constante y suave (sin blink/parpadeo mareante)
        light.addColorStop(0, rgbStr);
        light.addColorStop(0.55, 'rgba(0,0,0,0.03)');
        light.addColorStop(1, 'rgba(0,0,0,0)');

        ctx0.fillStyle = 'rgba(0,0,0,0.08)';
        ctx0.fillRect(0, 0, w, h);
        ctx0.fillStyle = light;
        ctx0.fillRect(0, 0, w, h);

        raf = requestAnimationFrame(neon);
      };
      raf = requestAnimationFrame(neon);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', init);
        removeEventListener('mousemove', onMove);
        cLight.remove();
        cHex.remove();
      };
    },
  },

  // 11. REAL 1:1 Spectral Ghost by Filip Zrnzevic (Custom 3D Text: "FRANXU, MAKE IT EASY")
  {
    id: 'spectral-wraith',
    name: 'Spectral Wraith Volumetric',
    category: 'backgrounds',
    catLabel: 'Escena 3D · Three.js 1:1',
    author: 'Filip Zrnzevic',
    desc: 'Escena original 1:1 de Filip Zrnzevic personalizada con texto 3D fracturable "FRANXU, MAKE IT EASY": fantasma con tela a 360 Hz (Blender GLB), suelo Reflector húmedo, rayos volumétricos y Bloom.',
    mount({ stage }) {
      const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
      if (!isLocal) {
        const notice = document.createElement('div');
        notice.className = 'center-demo';
        notice.innerHTML = `<h1 class="demo-h1" style="font-size:clamp(28px,4vw,52px)">SPECTRAL WRAITH 3D</h1><p class="demo-sub" style="max-width:520px;line-height:1.6">Esta escena volumétrica requiere el proxy local de desarrollo.<br>Ejecuta <code style="background:rgba(255,255,255,0.1);padding:2px 8px;border-radius:6px">npm run showcase</code> en local para probarla en vivo a 60 FPS.</p>`;
        stage.appendChild(notice);
        return () => { notice.remove(); };
      }
      const iframe = document.createElement('iframe');
      iframe.src = '/proxy/spectral-ghost/';
      iframe.allow = 'autoplay; fullscreen';
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#0a0605;';
      stage.appendChild(iframe);

      return () => {
        iframe.src = 'about:blank';
        iframe.remove();
      };
    },
  },

  // 11. Omega Centauri 3D Star Cluster (Nate Wiley 1:1)
  {
    id: 'omega-centauri-cluster',
    name: 'Omega Centauri 3D Cluster',
    category: 'backgrounds',
    catLabel: 'Fondo · Galaxia 3D 1:1',
    author: 'Nate Wiley',
    desc: 'Cúmulo globular 3D de 800 estrellas luminosas en órbita con proyección de cámara en perspectiva y paralaje orbital reactivo al cursor o tacto.',
    mount({ createFullCanvas }) {
      const c = createFullCanvas();
      c.style.backgroundImage = 'radial-gradient(ellipse farthest-corner at center top, hsla(230, 100%, 5%, 1) 0%, hsla(231, 90%, 1%, 1) 100%)';
      c.style.cursor = 'move';
      const ctx = c.getContext('2d');

      let w = (c.width = window.innerWidth);
      let h = (c.height = window.innerHeight);

      const num = 800;
      const dtr = (d) => (d * Math.PI) / 180;
      const rnd = () => Math.sin(Math.floor(Math.random() * 360) * Math.PI / 180);

      const cam = {
        prime: { x: 0, y: 0, z: 200 },
        sub: { x: 0, y: 0, z: 1 },
        dst: { x: 0, y: 0, z: 200 },
        ang: { phic: 0, phis: 0, thetac: 0, thetas: 0 },
        zoom: 1,
        disp: { x: w / 2, y: h / 2, z: 0 },
        upd() {
          cam.dst.x = cam.sub.x - cam.prime.x;
          cam.dst.y = cam.sub.y - cam.prime.y;
          cam.dst.z = cam.sub.z - cam.prime.z;
          const xz = Math.sqrt(cam.dst.x * cam.dst.x + cam.dst.z * cam.dst.z) || 1;
          const xyz = Math.sqrt(cam.dst.x * cam.dst.x + cam.dst.y * cam.dst.y + cam.dst.z * cam.dst.z) || 1;
          cam.ang.phic = -cam.dst.z / xz;
          cam.ang.phis = cam.dst.x / xz;
          cam.ang.thetac = xz / xyz;
          cam.ang.thetas = -cam.dst.y / xyz;
        },
      };

      const trans = {
        calc(obj, sz, rot, pos, disp) {
          let x = obj.x * sz.x, y = obj.y * sz.y, z = obj.z * sz.z;
          // rot x
          let cx = Math.cos(dtr(rot.x)), sx = Math.sin(dtr(rot.x));
          let ny = y * cx - z * sx, nz = y * sx + z * cx; y = ny; z = nz;
          // rot y
          let cy = Math.cos(dtr(rot.y)), sy = Math.sin(dtr(rot.y));
          let nx = x * cy + z * sy; nz = -x * sy + z * cy; x = nx; z = nz;
          // rot z
          let cz = Math.cos(dtr(rot.z)), szr = Math.sin(dtr(rot.z));
          nx = x * cz - y * szr; ny = x * szr + y * cz; x = nx; y = ny;
          // pos
          x += pos.x; y += pos.y; z += pos.z;
          // vp phi
          nx = x * cam.ang.phic + z * cam.ang.phis;
          nz = x * -cam.ang.phis + z * cam.ang.phic;
          x = nx; z = nz;
          // vp theta
          ny = y * cam.ang.thetac - z * cam.ang.thetas;
          nz = y * cam.ang.thetas + z * cam.ang.thetac;
          y = ny; z = nz;
          // resvp
          x -= cam.prime.x; y -= cam.prime.y; z -= cam.prime.z;
          // persp + disp
          const p = cam.dst.z / (z || 0.0001);
          return {
            x: x * p * cam.zoom + disp.x,
            y: -(y * p * cam.zoom) + disp.y,
            z: z * cam.zoom + disp.z,
            p,
          };
        },
      };

      const vel = 0.04;
      const maxt = 360;
      const diff = 200;
      let tx = 0, ty = 0;

      const verts = [];
      const reps = [];
      for (let i = 0; i < num; i++) {
        verts.push({
          vtx: { x: rnd(), y: rnd(), z: rnd() },
          pos: {
            x: diff * Math.sin(360 * Math.random() * Math.PI / 180),
            y: diff * Math.sin(360 * Math.random() * Math.PI / 180),
            z: diff * Math.sin(360 * Math.random() * Math.PI / 180),
          },
        });
        reps.push({
          x: 360 * Math.random(),
          y: 360 * Math.random(),
          z: 360 * Math.random(),
        });
      }

      const rots = { x: 0, y: 0, z: 0 };
      const size = { x: w / 5, y: h / 5, z: w / 5 };

      const onResize = () => {
        w = c.width = window.innerWidth;
        h = c.height = window.innerHeight;
        cam.disp.x = w / 2;
        cam.disp.y = h / 2;
        size.x = w / 5;
        size.y = h / 5;
        size.z = w / 5;
      };
      const onMove = (e) => {
        tx = (e.clientX - w / 2) * -0.8;
        ty = (e.clientY - h / 2) * 0.8;
      };
      const onTouch = (e) => {
        if (!e.touches[0]) return;
        tx = (e.touches[0].clientX - w / 2) * -0.8;
        ty = (e.touches[0].clientY - h / 2) * 0.8;
      };

      window.addEventListener('resize', onResize);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onTouch, { passive: true });

      let raf = 0;
      const loop = () => {
        cam.prime.x += (tx - cam.prime.x) * 0.05;
        cam.prime.y += (ty - cam.prime.y) * 0.05;
        ctx.clearRect(0, 0, w, h);
        cam.upd();
        rots.x += 0.1;
        rots.y += 0.1;
        rots.z += 0.1;

        for (let i = 0; i < verts.length; i++) {
          const r = reps[i];
          r.x = (r.x + vel) % maxt;
          r.y = (r.y + vel) % maxt;
          r.z = (r.z + vel) % maxt;

          const pos = {
            x: diff * Math.cos((r.x * Math.PI) / 180),
            y: diff * Math.sin((r.y * Math.PI) / 180),
            z: diff * Math.sin((r.z * Math.PI) / 180),
          };
          const out = trans.calc(verts[i].vtx, size, rots, pos, cam.disp);
          if (out.p < 0 || out.p > 25) continue;

          const rad = out.p * 2;
          const g = ctx.createRadialGradient(out.x, out.y, 0, out.x, out.y, rad);
          g.addColorStop(0, 'hsla(218, 95%, 85%, 1)');
          g.addColorStop(1, 'hsla(218, 100%, 85%, 0.4)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(out.x, out.y, rad, 0, Math.PI * 2, false);
          ctx.fill();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('touchmove', onTouch);
      };
    },
  },
];
