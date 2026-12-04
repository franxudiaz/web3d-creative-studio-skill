export const SCROLL_GALLERIES_TEXT_EFFECTS = [
  // 1. 3D Image Transition on Wheel (soju22 / zYqNEKp)
  {
    id: 'wheel-3d-image',
    name: '3D Wheel Image Transition',
    category: 'scroll',
    catLabel: 'Scroll · Transición 3D',
    source: 'https://codepen.io/soju22/pen/zYqNEKp',
    desc: 'Transición 3D por rueda de ratón donde una rejilla de teselas se eleva en espiral y gira para revelar la siguiente diapositiva.',
    mount({ stage, extraControls }) {
      const slides = [
        { title: '01 · ORBITAL', grad: 'linear-gradient(135deg,#064e3b,#0ea5e9)' },
        { title: '02 · CYBER LAB', grad: 'linear-gradient(135deg,#312e81,#ec4899)' },
        { title: '03 · SOLAR FLARE', grad: 'linear-gradient(135deg,#7c2d12,#f59e0b)' },
      ];
      let idx = 0, busy = false;
      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.innerHTML = `<div id="tileCard" style="width:min(540px,56vw);height:320px;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(4,1fr);gap:4px;perspective:900px"></div><p class="demo-sub">Gira la rueda del ratón o pulsa "Siguiente" para ver la transición 3D por teselas</p>`;
      stage.appendChild(wrap);
      const grid = wrap.querySelector('#tileCard');
      const tiles = [];
      for (let i = 0; i < 24; i++) {
        const d = document.createElement('div');
        d.style.cssText = 'border-radius:6px;transition:transform 0.65s cubic-bezier(0.22,1,0.36,1),opacity 0.45s;background:' + slides[0].grad;
        grid.appendChild(d); tiles.push(d);
      }
      const go = (dir) => {
        if (busy) return; busy = true;
        idx = (idx + dir + slides.length) % slides.length;
        tiles.forEach((t, i) => {
          const delay = ((i % 6) + Math.floor(i / 6)) * 32;
          setTimeout(() => { t.style.transform = 'rotateY(90deg) translateZ(40px) scale(0.82)'; t.style.opacity = '0.2'; }, delay);
          setTimeout(() => { t.style.background = slides[idx].grad; t.style.transform = 'rotateY(0deg) translateZ(0) scale(1)'; t.style.opacity = '1'; }, delay + 260);
        });
        setTimeout(() => { busy = false; }, 750);
      };
      const onWheel = (e) => go(e.deltaY > 0 ? 1 : -1);
      addEventListener('wheel', onWheel, { passive: true });
      const b = document.createElement('button'); b.textContent = 'Siguiente slide →'; b.onclick = () => go(1);
      extraControls.appendChild(b);
      return () => removeEventListener('wheel', onWheel);
    },
  },

  // 2. Hyper Z-Depth Scroll Tunnel (aleksa-rakocevic: pvbboZx / bNeeGMa / Beyond Reality)
  {
    id: 'hyper-z-scroll',
    name: 'Hyper Z-Depth Scroll Tunnel',
    category: 'scroll',
    catLabel: 'Scroll · Túnel Z-3D',
    source: 'https://codepen.io/aleksa-rakocevic/pen/pvbboZx',
    desc: 'Capítulos y tarjetas flotando a lo largo del eje Z: al hacer scroll viajas a través del túnel con perspectiva y velocidad.',
    mount({ stage }) {
      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.style.perspective = '900px';
      wrap.innerHTML = `<div id="zTunnel" style="position:relative;width:460px;height:280px;transform-style:preserve-3d"></div><p class="demo-sub">Haz scroll con la rueda para atravesar las tarjetas en profundidad Z</p>`;
      stage.appendChild(wrap);
      const tunnel = wrap.querySelector('#zTunnel');
      const labels = ['01 · BEYOND REALITY', '02 · HYPER SCROLL', '03 · VOID VELOCITY', '04 · QUANTUM DEPTH', '05 · INFINITE LOOP'];
      const cards = labels.map((lb, i) => {
        const c = document.createElement('div');
        c.style.cssText = `position:absolute;inset:0;border-radius:20px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;letter-spacing:0.06em;border:1px solid rgba(52,211,153,0.45);background:rgba(10,18,28,0.82);backdrop-filter:blur(8px);color:#ecfdf5;box-shadow:0 20px 50px rgba(0,0,0,0.5)`;
        c.textContent = lb;
        tunnel.appendChild(c);
        return { el: c, baseZ: -i * 420 };
      });
      let zPos = 0, targetZ = 0;
      const onWheel = (e) => { targetZ += e.deltaY * 1.4; };
      addEventListener('wheel', onWheel, { passive: true });
      let raf = 0;
      const loop = () => {
        zPos += (targetZ - zPos) * 0.1;
        const span = cards.length * 420;
        cards.forEach((c) => {
          let z = ((c.baseZ + zPos) % span + span) % span - span + 320;
          const op = z > 180 ? Math.max(0, 1 - (z - 180) / 140) : Math.max(0, 1 + z / 1600);
          c.el.style.transform = `translate3d(0,0,${z.toFixed(1)}px)`;
          c.el.style.opacity = op.toFixed(3);
        });
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('wheel', onWheel); };
    },
  },

  // 3. Void Velocity Stars Scroll (aleksa-rakocevic / QwEEWam)
  {
    id: 'stars-scroll-velocity',
    name: 'Void Velocity Stars Scroll',
    category: 'scroll',
    catLabel: 'Scroll · Estrellas Z',
    source: 'https://codepen.io/aleksa-rakocevic/pen/QwEEWam',
    desc: 'Campo estelar que estira las estrellas en rayos largos proporcionales a la velocidad real de tu rueda de scroll.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">VOID VELOCITY</h1><p class="demo-sub">Haz scroll arriba o abajo: la longitud de los rayos reacciona a la velocidad</p></div>`);
      let w=0, h=0, vel=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const onWheel=(e)=>{ vel = Math.max(-70, Math.min(70, vel + e.deltaY * 0.14)); }; addEventListener('wheel',onWheel,{passive:true});
      const stars = Array.from({length:320},()=>({x:(Math.random()-0.5)*1800,y:(Math.random()-0.5)*1200,z:Math.random()*1000+50}));
      let raf=0;
      const loop=()=>{
        vel *= 0.92;
        ctx.fillStyle='rgba(4,7,12,0.38)'; ctx.fillRect(0,0,w,h);
        const cx=w*0.56, cy=h*0.5, spd=vel;
        for(const s of stars){
          const pz=s.z; s.z -= spd + 1.2;
          if(s.z<15) s.z=1000; if(s.z>1050) s.z=20;
          const sx=cx+(s.x/s.z)*300, sy=cy+(s.y/s.z)*300;
          const px=cx+(s.x/pz)*300, py=cy+(s.y/pz)*300;
          ctx.strokeStyle=`rgba(165,243,252,${Math.min(1,(1000-s.z)/700)})`;
          ctx.lineWidth=Math.max(1,(1-s.z/1000)*2.5);
          ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(sx,sy); ctx.stroke();
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('wheel',onWheel); };
    },
  },

  // 4. Accordion Zoom Gallery (yudizsolutions / RNbXKNe)
  {
    id: 'accordion-gallery',
    name: 'Accordion Zoom Gallery',
    category: 'scroll',
    catLabel: 'Galería · 100% CSS',
    source: 'https://codepen.io/yudizsolutions/pen/RNbXKNe',
    desc: 'Galería horizontal en acordeón donde la tarjeta activa se expande suavemente (flex: 3.4) mientras las demás se recogen.',
    mount({ stage }) {
      const cards = [
        { t: '01 · Arquitectura', g: 'linear-gradient(160deg,#064e3b,#0f172a)' },
        { t: '02 · WebGL 3D', g: 'linear-gradient(160deg,#1e3a8a,#0f172a)' },
        { t: '03 · Shaders GLSL', g: 'linear-gradient(160deg,#581c87,#0f172a)' },
        { t: '04 · Motion UI', g: 'linear-gradient(160deg,#9a3412,#0f172a)' },
        { t: '05 · Audio FX', g: 'linear-gradient(160deg,#0f766e,#0f172a)' },
      ];
      stage.innerHTML = `<div class="center-demo"><div class="accordion-gallery">${cards.map((c)=>`<div class="acc-card" style="background:${c.g}">${c.t}</div>`).join('')}</div><p class="demo-sub">Pasa el ratón por las tarjetas (0 JavaScript)</p></div>`;
      return () => {};
    },
  },

  // 5. Focus-Blur :has() Gallery
  {
    id: 'focus-blur-gallery',
    name: 'Focus-Blur :has() Gallery',
    category: 'scroll',
    catLabel: 'Galería · CSS :has()',
    desc: 'Al pasar el ratón por una tarjeta, CSS :has() desenfoca y atenúa automáticamente todas las tarjetas vecinas sin JavaScript.',
    mount({ stage }) {
      const cards = [
        { t: 'Spirit', g: 'linear-gradient(145deg,#10b981,#064e3b)' },
        { t: 'Halcyon', g: 'linear-gradient(145deg,#3b82f6,#1e1b4b)' },
        { t: 'Storm', g: 'linear-gradient(145deg,#0ea5e9,#0f172a)' },
        { t: 'Neon', g: 'linear-gradient(145deg,#ec4899,#3b0764)' },
      ];
      stage.innerHTML = `<div class="center-demo"><div class="blur-gallery">${cards.map((c)=>`<div class="blur-card" style="background:${c.g}">${c.t}</div>`).join('')}</div><p class="demo-sub">Selector CSS moderno :has(.blur-card:hover)</p></div>`;
      return () => {};
    },
  },

  // 6. 3D Spherical Tagcloud (NiklasKnaack / RwOvxKa)
  {
    id: 'tagcloud-3d-sphere',
    name: '3D Spherical Tagcloud (CSS)',
    category: 'typography',
    catLabel: 'Tipografía · CSS 3D',
    source: 'https://codepen.io/NiklasKnaack/pen/RwOvxKa',
    desc: 'Esfera Fibonacci 3D de etiquetas en CSS puro (se pausa automáticamente al pasar el ratón para pulsar cualquier tag).',
    mount({ stage }) {
      const tags = ['Three.js','WebGL','GLSL','React','TypeScript','GSAP','Lenis','Tailwind','Vite','Shaders','FBO','Canvas','CSS 3D','Audio API','Blender','Meshopt','WebP','Git'];
      const N = tags.length;
      const items = tags.map((t, i) => {
        const phi = Math.acos(1 - 2 * (i + 0.5) / N) - Math.PI / 2;
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        return `<div class="tagcloud-item" style="--th:${(theta * 180 / Math.PI).toFixed(1)}deg;--ph:${(phi * 180 / Math.PI).toFixed(1)}deg">${t}</div>`;
      }).join('');
      stage.innerHTML = `<div class="center-demo"><div class="tagcloud-scene"><div class="tagcloud-sphere">${items}</div></div><p class="demo-sub">Esfera Fibonacci 3D sin WebGL · Pasa el ratón encima para pausar</p></div>`;
      return () => {};
    },
  },

  // 7. Hand-Drawing SVG Signature (ksenia-k / roOVmm)
  {
    id: 'svg-hand-draw',
    name: 'Hand-Drawing SVG Signature',
    category: 'typography',
    catLabel: 'Tipografía · SVG Stroke',
    source: 'https://codepen.io/ksenia-k/pen/roOVmm',
    desc: 'Trazado caligráfico progresivo sobre paths SVG usando stroke-dasharray + getTotalLength().',
    mount({ stage, extraControls }) {
      const wrap = document.createElement('div');
      wrap.className = 'center-demo';
      wrap.innerHTML = `
        <svg id="sigSvg" width="460" height="150" viewBox="0 0 460 150" fill="none">
          <path d="M 35 110 C 45 30, 85 20, 95 75 C 105 120, 140 40, 165 55 C 190 70, 170 115, 210 105 C 245 95, 255 45, 290 55 C 320 65, 305 112, 345 102 C 375 95, 395 48, 425 58" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 55 128 Q 230 112 415 125" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <p class="demo-sub">Animación de firma caligráfica pura con stroke-dashoffset</p>
      `;
      stage.appendChild(wrap);
      const paths = Array.from(wrap.querySelectorAll('path'));
      const run = () => {
        paths.forEach((p, i) => {
          const len = p.getTotalLength();
          p.style.transition = 'none';
          p.style.strokeDasharray = String(len);
          p.style.strokeDashoffset = String(len);
          p.getBoundingClientRect();
          p.style.transition = `stroke-dashoffset ${i === 0 ? 1.8 : 0.9}s cubic-bezier(0.4,0,0.2,1) ${i === 0 ? 0 : 1.5}s`;
          p.style.strokeDashoffset = '0';
        });
      };
      run();
      const b = document.createElement('button'); b.textContent = '↻ Volver a escribir'; b.onclick = run;
      extraControls.appendChild(b);
      return () => {};
    },
  },

  // 8. Elastic Strings Typography (shubniggurath / ZYpjorm)
  {
    id: 'elastic-strings',
    name: 'Elastic Strings Interactive',
    category: 'typography',
    catLabel: 'Tipografía · Cuerdas Elásticas',
    source: 'https://codepen.io/shubniggurath/pen/ZYpjorm',
    desc: 'Cuerdas tensas con oscilador armónico amortiguado: al cruzarlas con el cursor vibran y rebotan como cuerdas de guitarra.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><p class="demo-sub" style="margin-top:260px">Cruza las cuerdas horizontales con el cursor para hacerlas vibrar</p></div>`);
      let w=0, h=0; const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const strings = Array.from({length:7},(_,i)=>({ y: 0, cy: 0, vy: 0, idx: i }));
      const ptr = { x: w*0.5, y: -999, py: -999 };
      const onMove = (e) => { ptr.py = ptr.y; ptr.x = e.clientX; ptr.y = e.clientY; };
      addEventListener('mousemove', onMove);
      let raf=0;
      const loop=()=>{
        ctx.fillStyle='#05070b'; ctx.fillRect(0,0,w,h);
        const startX = 290, endX = w - 60, topY = h*0.26, gap = (h*0.48)/6;
        strings.forEach((s, i) => {
          s.y = topY + i*gap;
          if (ptr.x > startX && ptr.x < endX && ((ptr.py <= s.y && ptr.y >= s.y) || (ptr.py >= s.y && ptr.y <= s.y))) {
            s.vy += (ptr.y - ptr.py) * 1.4;
          }
          s.vy += -0.14 * s.cy; s.vy *= 0.88; s.cy += s.vy;
          ctx.strokeStyle = `hsl(${155 + i*14}, 85%, 60%)`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(startX, s.y); ctx.quadraticCurveTo((startX+endX)/2, s.y + s.cy*2.2, endX, s.y); ctx.stroke();
        });
        ptr.py = ptr.y;
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 9. Spotlight Text Reveal (Framer CursorReveal 1:1)
  {
    id: 'spotlight-text',
    name: 'Spotlight Text Reveal',
    category: 'typography',
    catLabel: 'Tipografía · CSS Mask 1:1',
    source: 'https://framer.com/m/CursorReveal-L9RMwO.js',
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
    source: 'https://framer.com/m/eyes-ZYGv.js',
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
];
