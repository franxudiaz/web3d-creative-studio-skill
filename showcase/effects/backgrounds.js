export const BACKGROUNDS_EFFECTS = [
  // 1. Halcyon Flow Gradient (Framer 1:1)
  {
    id: 'halcyon-gradient',
    name: 'Halcyon Flow Gradient',
    category: 'backgrounds',
    catLabel: 'Fondo · WebGL 1:1',
    source: 'https://framer.com/m/Halcyon-90NMFu.js',
    desc: 'Degradado líquido fBm de 5 octavas con sombreado volumétrico, grano cinematográfico y paletas curadas (Framer Halcyon 1:1).',
    mount({ createFullCanvas, compileQuadGL, hexToRgb, extraControls }) {
      const PRESETS = {
        'Midnight Aurora': ['#05060A', '#0EA5E9', '#6366F1', '#22D3EE'],
        'Acid Lime': ['#060807', '#0C1A08', '#74A30C', '#CCFF00'],
        'Neon Magenta': ['#0A0510', '#7C3AED', '#DB2777', '#06B6D4'],
        'Sunset Drive': ['#1A0B2E', '#F97316', '#DB2777', '#FACC15'],
        'Vaporwave': ['#2A0A4A', '#FF2E97', '#00E5FF', '#B14EFF'],
        'Soft Bloom': ['#FDE7F3', '#C7D2FE', '#A7F3D0', '#FBCFE8'],
      };
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; void main(){ gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; uniform float u_time; uniform vec2 u_resolution;
        uniform vec3 u_c0,u_c1,u_c2,u_c3;
        float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
        float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.0;a*=0.5;}return v;}
        vec3 pal(float t){float s=clamp(t,0.0,1.0)*3.0;if(s<=1.0)return mix(u_c0,u_c1,smoothstep(0.0,1.0,s));if(s<=2.0)return mix(u_c1,u_c2,smoothstep(0.0,1.0,s-1.0));return mix(u_c2,u_c3,smoothstep(0.0,1.0,s-2.0));}
        void main(){
          vec2 uv=gl_FragCoord.xy/u_resolution.xy;
          vec2 p=vec2(uv.x*(u_resolution.x/u_resolution.y),uv.y)*1.6; float t=u_time*0.1;
          vec2 q=vec2(fbm(p+vec2(0,t)),fbm(p+vec2(5.2,1.3-t)));
          vec2 r=vec2(fbm(p+2.2*q+vec2(1.7,9.2)+0.15*t),fbm(p+2.2*q+vec2(8.3,2.8)-0.12*t));
          vec3 col=pal(clamp(fbm(p+2.2*r)*1.5,0.0,1.0))*(0.74+0.40*r.x);
          col=(col-0.5)*1.08+0.5+(hash(gl_FragCoord.xy+fract(u_time))-0.5)*0.035;
          gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
        }
      `;
      const prog = compileQuadGL(gl, vs, fs);
      const uTime = gl.getUniformLocation(prog,'u_time'), uRes = gl.getUniformLocation(prog,'u_resolution');
      const applyP = (n) => PRESETS[n].forEach((hx,i)=>{ const c=hexToRgb(hx); gl.uniform3f(gl.getUniformLocation(prog,'u_c'+i),c[0],c[1],c[2]); });
      Object.keys(PRESETS).forEach((n,i)=>{
        const b=document.createElement('button'); b.textContent=n; if(i===0) b.classList.add('active');
        b.onclick=()=>{ applyP(n); extraControls.querySelectorAll('button').forEach((x)=>x.classList.remove('active')); b.classList.add('active'); };
        extraControls.appendChild(b);
      });
      applyP('Midnight Aurora');
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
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
    source: 'https://domenicobrz.github.io/webgl/projects/Marble%20noise%20experiment/',
    desc: 'Vetas minerales de mármol / ágata líquida generadas en tiempo real con múltiples octavas y contraste cristalino.',
    mount({ createFullCanvas, compileQuadGL }) {
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform vec2 uRes;
        float hash(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+19.19);return fract(p.x*p.y);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
        void main(){
          vec2 uv = (vUv - 0.5) * vec2(uRes.x/max(1.0,uRes.y), 1.0) * 2.2;
          float acc = 0.0, amp = 0.55, sc = 1.6;
          for(int i=1;i<=12;i++){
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
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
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
    source: 'https://codepen.io/ksenia-k/pen/vYwgrWv',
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

  // 5. Storm Rain WebGL (Framer RainEffect 1:1)
  {
    id: 'storm-rain',
    name: 'Storm Rain WebGL',
    category: 'backgrounds',
    catLabel: 'Fondo · Atmósfera 1:1',
    source: 'https://framer.com/m/RainEffect-apBdZO.js',
    desc: 'Lluvia WebGL con gotas en profundidad, paralaje, salpicaduras con gravedad, farola del cursor y relámpagos de doble destello.',
    mount({ createFullCanvas }) {
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl', { alpha: true });
      const vs = `attribute vec2 a_pos,a_vel; attribute float a_life,a_type,a_depth; uniform vec2 u_mouse; varying float v_life,v_type,v_depth; varying vec2 v_vel,v_wp; void main(){ vec2 p=a_pos+u_mouse*((1.5-a_depth)*0.15); gl_Position=vec4(p,0,1); gl_PointSize=a_type>0.5?(3.0*a_depth+1.5):(25.0*a_depth+10.0); v_life=a_life;v_type=a_type;v_vel=a_vel;v_depth=a_depth;v_wp=p; }`;
      const fs = `precision mediump float; uniform vec3 u_rCol,u_sCol,u_lCol,u_bCol; uniform vec2 u_lPos; uniform float u_bolt; varying float v_life,v_type,v_depth; varying vec2 v_vel,v_wp; void main(){ float ld=distance(v_wp,u_lPos); float le=1.2/(1.0+(ld*ld)/0.30); float fe=u_bolt*0.8; if(v_type<0.5){ vec2 c=gl_PointCoord-0.5; float ang=atan(v_vel.y,v_vel.x)-1.5708; vec2 r=vec2(c.x*cos(ang)-c.y*sin(ang),c.x*sin(ang)+c.y*cos(ang)); float th=25.0+(1.0-v_depth)*15.0, dl=length(v_vel)*60.0; float d=length(vec2(r.x*th/(smoothstep(0.4,-0.4,r.y)+0.15),(r.y+0.15)/dl)); float a=smoothstep(1.0,0.1,d)*(1.0-smoothstep(-0.4,0.4,r.y)*0.9); float g=exp(-length(vec2(r.x*th*0.8,(r.y+0.2)/(dl*0.4)))*6.0)*0.8; a=max(a,g)*(0.15+0.85*v_depth); vec3 col=mix(u_rCol,clamp(u_rCol*1.5+vec3(0.1,0.2,0.25),0.0,1.0),g*1.2)*(1.0+u_lCol*le*1.5)+u_bCol*fe*0.6; gl_FragColor=vec4(clamp(col,0.0,1.0),a*(1.0+le*0.5+fe*0.3)); } else { float d=length(gl_PointCoord-0.5); float a=max(0.0,1.0-d*2.0)*v_life*1.5*(0.3+0.7*v_depth); vec3 col=u_sCol*(1.0+u_lCol*le*2.0)+u_bCol*fe*0.8; gl_FragColor=vec4(clamp(col,0.0,1.0),a*(1.0+le*0.8+fe*0.5)); } }`;
      const cS=(t,s)=>{const sh=gl.createShader(t);gl.shaderSource(sh,s);gl.compileShader(sh);return sh;};
      const prog=gl.createProgram(); gl.attachShader(prog,cS(gl.VERTEX_SHADER,vs)); gl.attachShader(prog,cS(gl.FRAGMENT_SHADER,fs)); gl.linkProgram(prog); gl.useProgram(prog);
      const N=600, MAX=N*2;
      const pos=new Float32Array(MAX*2), vel=new Float32Array(MAX*2), life=new Float32Array(MAX), type=new Float32Array(MAX), dep=new Float32Array(MAX);
      for(let i=0;i<MAX;i++){ if(i<N){dep[i]=Math.random();pos[i*2]=Math.random()*2-1;pos[i*2+1]=1+Math.random()*2;vel[i*2]=(Math.random()-0.5)*0.002;vel[i*2+1]=-(0.01+dep[i]*0.02)*1.2-Math.random()*0.005;life[i]=1;type[i]=0;} else {pos[i*2]=-2;pos[i*2+1]=-2;life[i]=0;type[i]=1;} }
      const mk=(n,sz)=>{const l=gl.getAttribLocation(prog,n),b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,0,0);return b;};
      const bP=mk('a_pos',2), bV=mk('a_vel',2), bL=mk('a_life',1), bT=mk('a_type',1), bD=mk('a_depth',1);
      const uM=gl.getUniformLocation(prog,'u_mouse'), uLP=gl.getUniformLocation(prog,'u_lPos'), uB=gl.getUniformLocation(prog,'u_bolt');
      gl.uniform3f(gl.getUniformLocation(prog,'u_rCol'),0.61,0.72,0.84); gl.uniform3f(gl.getUniformLocation(prog,'u_sCol'),0.80,0.90,1.0); gl.uniform3f(gl.getUniformLocation(prog,'u_lCol'),1.0,0.87,0.53); gl.uniform3f(gl.getUniformLocation(prog,'u_bCol'),0.93,0.96,1.0);
      const tm={x:0,y:0}, cm={x:0,y:0}; const onMove=(e)=>{tm.x=(e.clientX/innerWidth)*2-1;tm.y=-(e.clientY/innerHeight)*2+1;}; addEventListener('mousemove',onMove);
      const resize=()=>{const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;gl.viewport(0,0,canvas.width,canvas.height);}; resize(); addEventListener('resize',resize);
      let bolt={on:false,val:0,t:0,d:1600}, last=performance.now(), raf=0;
      const loop=(now)=>{
        const dt=now-last; last=now; cm.x+=(tm.x-cm.x)*0.08; cm.y+=(tm.y-cm.y)*0.08;
        if(!bolt.on){bolt.d-=dt;if(bolt.d<=0){bolt.on=true;bolt.val=1;bolt.t=0;}}else{bolt.t+=dt;bolt.val=bolt.t<100?1:bolt.t<150?0:bolt.t<200?0.6:0;if(bolt.t>=250){bolt.on=false;bolt.d=2600+Math.random()*3000;}}
        gl.clearColor(0.02+bolt.val*0.3,0.04+bolt.val*0.32,0.07+bolt.val*0.36,1); gl.clear(gl.COLOR_BUFFER_BIT);
        for(let i=0;i<MAX;i++){ if(type[i]===0){pos[i*2]+=vel[i*2];pos[i*2+1]+=vel[i*2+1];if(pos[i*2+1]<-1){let k=0;for(let j=N;j<MAX&&k<4;j++)if(life[j]<=0){dep[j]=dep[i];pos[j*2]=pos[i*2];pos[j*2+1]=-1;const a=Math.random()*Math.PI,s=(0.01+Math.random()*0.02)*(0.5+dep[i]*0.5);vel[j*2]=Math.cos(a)*s;vel[j*2+1]=Math.sin(a)*s*0.5;life[j]=1;k++;}dep[i]=Math.random();pos[i*2]=Math.random()*2-1;pos[i*2+1]=1+Math.random();}} else if(life[i]>0){pos[i*2]+=vel[i*2];pos[i*2+1]+=vel[i*2+1];vel[i*2+1]-=0.0015;life[i]-=0.03;if(life[i]<=0){pos[i*2]=-2;pos[i*2+1]=-2;}} }
        gl.bindBuffer(gl.ARRAY_BUFFER,bP);gl.bufferData(gl.ARRAY_BUFFER,pos,gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,bV);gl.bufferData(gl.ARRAY_BUFFER,vel,gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,bL);gl.bufferData(gl.ARRAY_BUFFER,life,gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,bT);gl.bufferData(gl.ARRAY_BUFFER,type,gl.DYNAMIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER,bD);gl.bufferData(gl.ARRAY_BUFFER,dep,gl.DYNAMIC_DRAW);
        gl.uniform2f(uM,cm.x,cm.y);gl.uniform2f(uLP,cm.x*0.8,cm.y*0.5+0.35);gl.uniform1f(uB,bolt.val);
        gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.POINTS,0,MAX);
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 6. Quantum Nodes (Framer Marketplace)
  {
    id: 'quantum-nodes',
    name: 'Quantum Nodes Network',
    category: 'backgrounds',
    catLabel: 'Fondo · Red Interactiva',
    source: 'https://www.framer.com/marketplace/components/quantum-nodes/',
    desc: 'Red cuántica de nodos brillantes con enlaces dinámicos por proximidad y repulsión/atracción magnética al puntero.',
    mount({ createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:-999,y:-999}; const onMove=(e)=>{ptr.x=e.clientX;ptr.y=e.clientY;}; addEventListener('mousemove',onMove);
      const nodes = Array.from({length:95},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-0.5)*0.8,vy:(Math.random()-0.5)*0.8,r:1.8+Math.random()*2}));
      let raf=0;
      const loop=()=>{
        ctx.fillStyle='#050811'; ctx.fillRect(0,0,w,h);
        for(const n of nodes){
          const dx=n.x-ptr.x, dy=n.y-ptr.y, d=Math.hypot(dx,dy);
          if(d<150 && d>1){ n.vx+=(dx/d)*0.12; n.vy+=(dy/d)*0.12; }
          n.vx*=0.98; n.vy*=0.98; n.x+=n.vx; n.y+=n.vy;
          if(n.x<0||n.x>w) n.vx*=-1; if(n.y<0||n.y>h) n.vy*=-1;
        }
        for(let i=0;i<nodes.length;i++){
          for(let j=i+1;j<nodes.length;j++){
            const d=Math.hypot(nodes[i].x-nodes[j].x, nodes[i].y-nodes[j].y);
            if(d<140){
              ctx.strokeStyle=`rgba(56,189,248,${(1-d/140)*0.45})`; ctx.lineWidth=1;
              ctx.beginPath(); ctx.moveTo(nodes[i].x,nodes[i].y); ctx.lineTo(nodes[j].x,nodes[j].y); ctx.stroke();
            }
          }
        }
        for(const n of nodes){
          ctx.fillStyle='#67e8f9'; ctx.shadowColor='#22d3ee'; ctx.shadowBlur=10;
          ctx.beginPath(); ctx.arc(n.x,n.y,n.r,0,6.28); ctx.fill();
        }
        ctx.shadowBlur=0;
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 7. Warp Starfield (Framer + franxudiaz.es Scene 5)
  {
    id: 'warp-starfield',
    name: 'Warp Starfield Tunnel',
    category: 'backgrounds',
    catLabel: 'Fondo · Sci-Fi',
    source: 'https://www.framer.com/marketplace/components/warpstarfield/',
    desc: 'Campo estelar en túnel radial de hiperespacio con aceleración al hacer scroll o mantener pulsado el clic.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">WARP STARFIELD</h1><p class="demo-sub">Haz scroll o mantén pulsado el clic para acelerar al hiperespacio</p></div>`);
      let w=0, h=0, boost=0, holding=false;
      const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const onWheel=()=>{ boost=Math.min(1,boost+0.45); }; const onDown=()=>{holding=true;}; const onUp=()=>{holding=false;};
      addEventListener('wheel',onWheel,{passive:true}); addEventListener('mousedown',onDown); addEventListener('mouseup',onUp);
      const stars = Array.from({length:450},()=>({x:(Math.random()-0.5)*2000,y:(Math.random()-0.5)*1400,z:Math.random()*1200+50}));
      let raf=0;
      const loop=()=>{
        boost = holding ? Math.min(1,boost+0.06) : boost*0.94;
        const spd = 10 + boost*58;
        ctx.fillStyle=`rgba(3,6,12,${0.36-boost*0.2})`; ctx.fillRect(0,0,w,h);
        const cx=w*0.56, cy=h*0.5;
        for(const s of stars){
          const pz=s.z; s.z-=spd;
          if(s.z<=10){ s.x=(Math.random()-0.5)*2000; s.y=(Math.random()-0.5)*1400; s.z=1200; continue; }
          const sx=cx+(s.x/s.z)*320, sy=cy+(s.y/s.z)*320, px=cx+(s.x/pz)*320, py=cy+(s.y/pz)*320;
          const a=Math.min(1,(1200-s.z)/800);
          ctx.strokeStyle=boost>0.35?`rgba(52,211,153,${a})`:`rgba(210,240,255,${a})`;
          ctx.lineWidth=(1-s.z/1200)*(1.8+boost*2.2);
          ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(sx,sy); ctx.stroke();
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('wheel',onWheel); removeEventListener('mousedown',onDown); removeEventListener('mouseup',onUp); };
    },
  },

  // 8. Starfall (shubniggurath / QVrJjM)
  {
    id: 'starfall-streaks',
    name: 'Starfall Meteor Streaks',
    category: 'backgrounds',
    catLabel: 'Fondo · Estrellas',
    source: 'https://codepen.io/shubniggurath/pen/QVrJjM',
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
    source: 'https://codepen.io/loktar00/pen/njPvwM',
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

  // 10. Neon Hex Cyber Grid (thebabydino / zGmdep)
  {
    id: 'neon-hex-grid',
    name: 'Neon Hex Cyber Grid',
    category: 'backgrounds',
    catLabel: 'Fondo · Hexagonal Neón',
    source: 'https://codepen.io/thebabydino/pen/zGmdep',
    desc: 'Malla hexagonal ciber-neón con onda de energía que reacciona al puntero y cicla el tono.',
    mount({ createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:w*0.55,y:h*0.5}; const onMove=(e)=>{ptr.x=e.clientX;ptr.y=e.clientY;}; addEventListener('mousemove',onMove);
      let raf=0, t=0;
      const drawHex=(cx,cy,r,glow,hue)=>{
        ctx.beginPath();
        for(let i=0;i<6;i++){ const a=Math.PI/3*i+Math.PI/6; const x=cx+Math.cos(a)*r, y=cy+Math.sin(a)*r; i===0?ctx.moveTo(x,y):ctx.lineTo(x,y); }
        ctx.closePath();
        ctx.strokeStyle=`hsla(${hue},95%,58%,${0.12+glow*0.85})`;
        ctx.lineWidth=1+glow*2.2; ctx.stroke();
      };
      const loop=()=>{
        t+=0.02; ctx.fillStyle='#05070c'; ctx.fillRect(0,0,w,h);
        const R=34, dx=R*1.732, dy=R*1.5;
        for(let row=-1;row<h/dy+2;row++){
          for(let col=-1;col<w/dx+2;col++){
            const cx=col*dx+(row%2?dx/2:0), cy=row*dy;
            const d=Math.hypot(cx-ptr.x,cy-ptr.y);
            const g=Math.max(0,1-d/220)+Math.max(0,Math.sin(d*0.02-t*3))*0.22;
            const hue=(160+d*0.25+t*25)%360;
            drawHex(cx,cy,R-2,Math.min(1,g),hue);
          }
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 11. Volumetric Spectral Wraith (filipz)
  {
    id: 'spectral-wraith',
    name: 'Spectral Wraith Volumetric',
    category: 'backgrounds',
    catLabel: 'Fondo · WebGL Fresnel',
    source: 'https://codepen.io/editor/filipz/pen/01a11819-b2c2-77e9-b313-9e65a0108d36',
    desc: 'Shader espectral volumétrico con resplandor Fresnel, ectoplasma ondeante y brasas flotantes.',
    mount({ createFullCanvas, compileQuadGL }) {
      const canvas = createFullCanvas(); const gl = canvas.getContext('webgl');
      const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
      const fs = `
        precision highp float; varying vec2 vUv; uniform float uTime; uniform vec2 uRes;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
        float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.05;a*=0.5;}return v;}
        void main(){
          vec2 uv = (vUv - vec2(0.56, 0.5)) * vec2(uRes.x/max(1.0,uRes.y), 1.0);
          float w = fbm(uv*3.2 + vec2(0.0, -uTime*0.45));
          vec2 p = uv + vec2((w-0.5)*0.22, sin(uv.x*4.0+uTime)*0.04);
          float body = length(p * vec2(1.45, 0.85));
          float rim = pow(clamp(1.0 - abs(body - 0.28) * 4.5, 0.0, 1.0), 2.4);
          float mist = smoothstep(0.42, 0.08, body) * fbm(p*5.0 - vec2(0, uTime*0.8));
          vec3 col = vec3(0.02,0.03,0.06) + vec3(0.28,0.85,0.95)*rim*0.9 + vec3(0.45,0.22,0.95)*mist*0.9;
          gl_FragColor = vec4(col, 1.0);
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
];
