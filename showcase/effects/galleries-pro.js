import * as THREE from 'three';

// Proyectos demo editoriales adaptados a Franxu Studio (0 dependencias de imágenes externas)
const PROJECTS = [
  { id: '01', title: 'FRANXU.ES', cat: '3D WebGL Portfolio', year: '2026', c1: '#064e3b', c2: '#0f172a', accent: '#34d399' },
  { id: '02', title: 'HOMIOT IOT', cat: 'Navier-Stokes Identity', year: '2026', c1: '#1e3a8a', c2: '#090d16', accent: '#38bdf8' },
  { id: '03', title: 'OBSIDIAN LAB', cat: 'Shaders & Motion', year: '2026', c1: '#4c1d95', c2: '#0b0a10', accent: '#c084fc' },
  { id: '04', title: 'SOLAR STUDIO', cat: 'Interactive Campaign', year: '2025', c1: '#7c2d12', c2: '#120d0a', accent: '#fb923c' },
  { id: '05', title: 'CRIMSON GRID', cat: 'Brutalist Direction', year: '2025', c1: '#7f1d1d', c2: '#09090b', accent: '#f87171' },
  { id: '06', title: 'AURORA LUXE', cat: 'Editorial E-Commerce', year: '2025', c1: '#713f12', c2: '#0c0a09', accent: '#facc15' },
];

function createProjectCanvas(p, w = 640, h = 820) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0, p.c1); g.addColorStop(1, p.c2);
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  const rg = ctx.createRadialGradient(w * 0.35, h * 0.3, 10, w * 0.35, h * 0.3, w * 0.75);
  rg.addColorStop(0, p.accent + '66'); rg.addColorStop(1, 'transparent');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, w - 56, h - 56);
  ctx.beginPath(); ctx.arc(w * 0.5, h * 0.44, Math.min(w, h) * 0.24, 0, Math.PI * 2);
  ctx.strokeStyle = p.accent; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(`FRANXU // ${p.id} — ${p.year}`, 52, 82);
  ctx.fillStyle = '#ffffff'; ctx.font = '900 54px Inter, system-ui, sans-serif';
  ctx.fillText(p.title, 52, h - 115);
  ctx.fillStyle = p.accent; ctx.font = '600 24px Inter, system-ui, sans-serif';
  ctx.fillText(p.cat, 52, h - 68);
  return c;
}

function cardStyle(p) {
  return `background:linear-gradient(145deg,${p.c1},${p.c2});border:1px solid rgba(255,255,255,0.14);`;
}

export const GALLERIES_PRO_EFFECTS = [
  // 1. Alloy Accordion (Acordeón editorial minimalista)
  {
    id: 'alloy-accordion',
    name: 'Alloy Accordion (Editorial)',
    category: 'scroll',
    catLabel: 'UI · Acordeón Editorial',
    desc: 'Acordeón minimalista de precisión con bordes finos, transición suave de altura y micro-interacción en el indicador +/×.',
    mount({ stage }) {
      const ITEMS = [
        { q: '01 · Diseño Web 3D & Shaders GLSL', a: 'Construimos experiencias WebGL/Three.js optimizadas a 60 FPS tanto en PC como en móvil, con pausa automática fuera de pantalla.' },
        { q: '02 · Dirección de Arte sin Clichés IA', a: 'Tipografía expresiva, paletas 60-30-10 calibradas y jerarquía visual enfocada a conversión real desde el primer pantallazo.' },
        { q: '03 · Rendimiento, SEO y Accesibilidad', a: 'Presupuestos estrictos de GPU/RAM, DPR controlado, 100dvh en móvil y HTML semántico con JSON-LD listo para posicionar.' },
        { q: '04 · Entrega Modular & Escalable', a: 'Código React + TypeScript limpio, reutilizable y documentado para que tu proyecto crezca sin deuda técnica.' },
      ];
      let openIdx = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#06080d;display:flex;align-items:center;justify-content:center;padding:24px;';
      const box = document.createElement('div');
      box.style.cssText = 'width:min(92vw,720px);display:flex;flex-direction:column;';
      const header = document.createElement('div');
      header.innerHTML = `<div style="font-size:11px;letter-spacing:0.22em;color:#34d399;text-transform:uppercase;margin-bottom:8px;">FRANXU STUDIO · ALLOY</div><h2 style="font-size:clamp(24px,4vw,38px);font-weight:800;margin-bottom:18px;color:#f8fafc;">Cómo trabajamos</h2>`;
      box.appendChild(header);

      const rows = ITEMS.map((it, i) => {
        const row = document.createElement('div');
        row.style.cssText = 'border-top:1px solid rgba(148,163,184,0.22);padding:16px 4px;cursor:pointer;transition:background 0.2s;';
        if (i === ITEMS.length - 1) row.style.borderBottom = '1px solid rgba(148,163,184,0.22)';
        row.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <span style="font-size:16px;font-weight:700;color:#f8fafc;">${it.q}</span>
            <span class="al-icon" style="font-size:20px;color:#34d399;transition:transform 0.3s cubic-bezier(0.22,1,0.36,1);">+</span>
          </div>
          <div class="al-body" style="max-height:0;overflow:hidden;transition:max-height 0.38s cubic-bezier(0.22,1,0.36,1),opacity 0.3s ease;opacity:0;">
            <p style="padding-top:10px;font-size:13.5px;line-height:1.6;color:#94a3b8;">${it.a}</p>
          </div>
        `;
        row.onclick = () => { openIdx = openIdx === i ? -1 : i; sync(); };
        box.appendChild(row);
        return row;
      });
      function sync() {
        rows.forEach((r, i) => {
          const open = i === openIdx;
          r.querySelector('.al-body').style.maxHeight = open ? '140px' : '0px';
          r.querySelector('.al-body').style.opacity = open ? '1' : '0';
          r.querySelector('.al-icon').style.transform = open ? 'rotate(45deg)' : 'rotate(0deg)';
        });
      }
      sync();
      wrap.appendChild(box);
      stage.appendChild(wrap);
      return () => { wrap.remove(); };
    },
  },

  // 2. Arc Project Showcase (proyectos dispuestos en arco curvo interactivo)
  {
    id: 'arc-project-showcase',
    name: 'Arc Project Showcase',
    category: 'scroll',
    catLabel: 'Galería · Arco Curvo',
    desc: 'Carrusel de proyectos dispuestos sobre un arco geométrico suave que rota con la rueda del ratón o clic en cada obra.',
    mount({ stage }) {
      let target = 2, cur = 2;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 80%,#111827,#05070b 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;';
      const title = document.createElement('div');
      title.style.cssText = 'position:absolute;top:16%;text-align:center;pointer-events:none;';
      const cardsWrap = document.createElement('div');
      cardsWrap.style.cssText = 'position:relative;width:100%;height:360px;';
      wrap.append(title, cardsWrap);
      stage.appendChild(wrap);

      const els = PROJECTS.map((p, i) => {
        const el = document.createElement('div');
        el.style.cssText = `position:absolute;left:50%;top:50%;width:210px;height:270px;margin:-135px 0 0 -105px;border-radius:18px;padding:18px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;box-shadow:0 24px 60px rgba(0,0,0,0.6);${cardStyle(p)}`;
        el.innerHTML = `<span style="font-size:11px;font-family:monospace;color:${p.accent};">${p.id} / ${p.year}</span><div><div style="font-size:20px;font-weight:900;color:#fff;">${p.title}</div><div style="font-size:11.5px;color:rgba(255,255,255,0.72);margin-top:4px;">${p.cat}</div></div>`;
        el.onclick = () => { target = i; };
        cardsWrap.appendChild(el);
        return el;
      });

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        target = Math.max(0, Math.min(PROJECTS.length - 1, target + Math.sign(e.deltaY) * 0.45));
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      let raf = 0;
      const loop = () => {
        cur += (target - cur) * 0.1;
        const active = PROJECTS[Math.round(cur)] || PROJECTS[0];
        title.innerHTML = `<div style="font-size:11px;letter-spacing:0.22em;color:${active.accent};text-transform:uppercase;">${active.cat}</div><div style="font-size:clamp(26px,4.5vw,50px);font-weight:900;color:#fff;">${active.title}</div>`;
        els.forEach((el, i) => {
          const d = i - cur;
          const ang = d * 18;
          const x = d * 215;
          const y = d * d * 28;
          const s = Math.max(0.72, 1 - Math.abs(d) * 0.12);
          el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${ang}deg) scale(${s})`;
          el.style.zIndex = String(50 - Math.round(Math.abs(d) * 10));
          el.style.opacity = String(Math.max(0.25, 1 - Math.abs(d) * 0.28));
        });
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 3. Accordion Gallery Pro (Row / Column + Hover / Click)
  {
    id: 'accordion-gallery-pro',
    name: 'Accordion Gallery Pro',
    category: 'scroll',
    catLabel: 'Galería · Acordeón Pro',
    desc: 'Galería acordeón expandible con conmutador en vivo Horizontal/Vertical y disparo por Hover o Clic.',
    mount({ stage, extraControls }) {
      let dir = 'row', trigger = 'hover', active = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#05070b;display:flex;align-items:center;justify-content:center;padding:24px;';
      const deck = document.createElement('div');
      deck.style.cssText = 'width:min(90vw,940px);height:min(62vh,460px);display:flex;gap:10px;';
      wrap.appendChild(deck);
      stage.appendChild(wrap);

      const panels = PROJECTS.slice(0, 5).map((p, i) => {
        const el = document.createElement('div');
        el.style.cssText = `position:relative;border-radius:18px;overflow:hidden;cursor:pointer;transition:flex 0.55s cubic-bezier(0.22,1,0.36,1);display:flex;flex-direction:column;justify-content:flex-end;padding:20px;${cardStyle(p)}`;
        el.innerHTML = `<span style="font-size:11px;font-family:monospace;color:${p.accent};">${p.id} · ${p.year}</span><div style="font-size:22px;font-weight:900;color:#fff;white-space:nowrap;">${p.title}</div><div class="ag-cat" style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:4px;transition:opacity 0.3s;">${p.cat}</div>`;
        el.onmouseenter = () => { if (trigger === 'hover') { active = i; sync(); } };
        el.onclick = () => { active = i; sync(); };
        deck.appendChild(el);
        return el;
      });
      function sync() {
        deck.style.flexDirection = dir;
        panels.forEach((el, i) => {
          const isOpen = i === active;
          el.style.flex = isOpen ? '4.2' : '0.85';
          el.querySelector('.ag-cat').style.opacity = isOpen ? '1' : '0';
        });
      }
      sync();

      if (extraControls) {
        const dBtn = document.createElement('button'); dBtn.textContent = 'Dirección: Horizontal';
        dBtn.onclick = () => { dir = dir === 'row' ? 'column' : 'row'; dBtn.textContent = `Dirección: ${dir === 'row' ? 'Horizontal' : 'Vertical'}`; sync(); };
        const tBtn = document.createElement('button'); tBtn.textContent = 'Disparo: Hover';
        tBtn.onclick = () => { trigger = trigger === 'hover' ? 'click' : 'hover'; tBtn.textContent = `Disparo: ${trigger === 'hover' ? 'Hover' : 'Clic'}`; };
        extraControls.append(dBtn, tBtn);
      }
      return () => { wrap.remove(); };
    },
  },

  // 4. Nav in Motion (Curved 3D Sheet WebGL Gallery — shader shape(q) + dent al hover)
  {
    id: 'nav-in-motion-webgl',
    name: 'Nav in Motion (Curved Sheet WebGL)',
    category: 'scroll',
    catLabel: 'Galería · WebGL Curva 1:1',
    desc: 'Cinta horizontal curva en WebGL con deformación parabólica/S (shape + roll + dent al hover) y desplazamiento suave con rueda o arrastre.',
    mount({ stage }) {
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.setClearColor(0x05070b, 1);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(44, innerWidth / innerHeight, 0.1, 100);
      camera.position.set(0, 0, 6.2);

      const vs = `
        uniform float uCurve, uVel, uHover;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 p = position;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          float q = wp.x * 0.28;
          // Curva parabólica + torsión dinámica por velocidad (inspirada en Nav in Motion)
          wp.z += -uCurve * (1.0 - q * q) * exp(-q * q * 0.6) + uVel * q * 0.35;
          vec2 d = uv * 2.0 - 1.0;
          wp.z -= uHover * 0.22 * (1.0 - d.x * d.x) * (1.0 - d.y * d.y);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `;
      const fs = `
        uniform sampler2D uMap;
        varying vec2 vUv;
        void main() { gl_FragColor = texture2D(uMap, vUv); }
      `;

      const geo = new THREE.PlaneGeometry(1.7, 2.2, 20, 24);
      const group = new THREE.Group();
      scene.add(group);
      const spacing = 2.15;
      const items = PROJECTS.map((p, i) => {
        const tex = new THREE.CanvasTexture(createProjectCanvas(p, 512, 660));
        const mat = new THREE.ShaderMaterial({
          vertexShader: vs, fragmentShader: fs,
          uniforms: { uMap: { value: tex }, uCurve: { value: 0.75 }, uVel: { value: 0 }, uHover: { value: 0 } },
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.x = (i - (PROJECTS.length - 1) / 2) * spacing;
        group.add(mesh);
        return { mesh, mat, tex };
      });

      let scrollT = 0, scrollC = 0;
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        scrollT = Math.max(-5.5, Math.min(5.5, scrollT - e.deltaY * 0.004));
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      const onResize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
      addEventListener('resize', onResize);

      let raf = 0;
      const loop = () => {
        const prev = scrollC;
        scrollC += (scrollT - scrollC) * 0.09;
        const vel = (scrollC - prev) * 8;
        group.position.x = scrollC;
        items.forEach(({ mesh, mat }) => {
          const dist = Math.abs(mesh.position.x + scrollC);
          mat.uniforms.uVel.value = vel;
          mat.uniforms.uHover.value = Math.max(0, 1 - dist * 0.65);
        });
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); removeEventListener('resize', onResize);
        items.forEach(({ tex, mat }) => { tex.dispose(); mat.dispose(); });
        geo.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    },
  },

  // 5. Exhibit Gallery (KOJA Studios — fila arquitectónica con modo Open lightbox)
  {
    id: 'exhibit-gallery',
    name: 'Exhibit Gallery (KOJA)',
    category: 'scroll',
    catLabel: 'Galería · Exhibición 1:1',
    author: 'KOJA Studios',
    desc: 'Galería arquitectónica horizontal con desplazamiento por inercia y expansión limpia en modo exhibición al hacer clic en cualquier obra.',
    mount({ stage }) {
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#0a0b0e;display:flex;align-items:center;overflow-x:auto;gap:22px;padding:0 10vw;scrollbar-width:none;';
      const modal = document.createElement('div');
      modal.style.cssText = 'position:fixed;inset:0;z-index:60;background:rgba(5,7,11,0.9);backdrop-filter:blur(16px);display:none;align-items:center;justify-content:center;padding:24px;cursor:zoom-out;';
      modal.onclick = () => { modal.style.display = 'none'; };

      PROJECTS.forEach((p) => {
        const card = document.createElement('div');
        card.style.cssText = `flex:0 0 280px;height:380px;border-radius:14px;padding:20px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:transform 0.35s cubic-bezier(0.22,1,0.36,1);${cardStyle(p)}`;
        card.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11px;font-family:monospace;color:rgba(255,255,255,0.68);"><span>${p.id}</span><span>${p.year}</span></div><div><div style="font-size:24px;font-weight:900;color:#fff;">${p.title}</div><div style="font-size:12px;color:${p.accent};margin-top:4px;">${p.cat}</div></div>`;
        card.onmouseenter = () => { card.style.transform = 'translateY(-10px) scale(1.02)'; };
        card.onmouseleave = () => { card.style.transform = 'none'; };
        card.onclick = () => {
          modal.innerHTML = `<div style="width:min(88vw,520px);height:min(74vh,600px);border-radius:20px;padding:30px;display:flex;flex-direction:column;justify-content:space-between;${cardStyle(p)}"><div style="font-size:12px;font-family:monospace;color:${p.accent};">EXHIBIT // ${p.id} · ${p.year}</div><div><h2 style="font-size:42px;font-weight:900;color:#fff;">${p.title}</h2><p style="font-size:14px;color:rgba(255,255,255,0.8);margin-top:8px;">${p.cat} — Clic en cualquier parte para volver</p></div></div>`;
          modal.style.display = 'flex';
        };
        wrap.appendChild(card);
      });

      const onWheel = (e) => { if (e.target.closest('aside')) return; wrap.scrollLeft += e.deltaY; };
      wrap.addEventListener('wheel', onWheel, { passive: true });
      stage.append(wrap, modal);
      return () => { wrap.removeEventListener('wheel', onWheel); wrap.remove(); modal.remove(); };
    },
  },

  // 6. Infinite 3D Exhibition (1:1 Pasillo Infinito de Museo en Three.js — mx.bear)
  {
    id: 'infinite-exhibition-3d',
    name: 'Infinite 3D Exhibition Hall',
    category: 'scroll',
    catLabel: 'Galería · Museo 3D Three.js 1:1',
    author: 'mx.bear',
    desc: 'Pasillo infinito de museo 3D en Three.js con suelo de mármol reflectante, reflejos invertidos, 5 focos SpotLight, lienzos que ondean al hover y zoom cinematográfico de cámara al hacer clic.',
    mount({ stage }) {
      const W = 5, H = 3.6, STEP = 4.5, PW = 1.7, PH = 2.2, EYE = 1.6;
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color('#27292c');
      scene.fog = new THREE.Fog('#27292c', 6, 26);

      const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 80);
      camera.position.set(0, EYE, 0);
      camera.rotation.order = 'YXZ';

      const count = PROJECTS.length;
      const loopLen = count * STEP;
      const hallLen = loopLen * 3;
      const zOf = (i) => hallLen / 2 - STEP / 2 - i * STEP;
      const sideOf = (i) => (i % 2 === 0 ? -1 : 1);

      // Suelo de mármol procedimental + reflejo semitransparente
      const fCan = document.createElement('canvas'); fCan.width = fCan.height = 512;
      const fCtx = fCan.getContext('2d'); fCtx.fillStyle = '#e6e7e9'; fCtx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 16; i++) {
        fCtx.strokeStyle = 'rgba(120,120,124,0.08)'; fCtx.lineWidth = 1.2;
        fCtx.beginPath(); fCtx.moveTo(Math.random() * 512, Math.random() * 512);
        fCtx.quadraticCurveTo(Math.random() * 512, Math.random() * 512, Math.random() * 512, Math.random() * 512);
        fCtx.stroke();
      }
      const floorTex = new THREE.CanvasTexture(fCan);
      floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(2, hallLen / 4);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, hallLen), new THREE.MeshStandardMaterial({ map: floorTex, transparent: true, opacity: 0.88 }));
      floor.rotation.x = -Math.PI / 2; scene.add(floor);

      const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, hallLen), new THREE.MeshStandardMaterial({ color: '#d8dade' }));
      ceil.rotation.x = Math.PI / 2; ceil.position.y = H; scene.add(ceil);

      const wallGeo = new THREE.PlaneGeometry(hallLen, H);
      const wallMat = new THREE.MeshStandardMaterial({ color: '#ededef' });
      [-1, 1].forEach((s) => {
        const w = new THREE.Mesh(wallGeo, wallMat);
        w.position.set(s * W / 2, H / 2, 0); w.rotation.y = -s * Math.PI / 2; scene.add(w);
      });
      scene.add(new THREE.AmbientLight('#ffffff', 0.45));

      const spots = Array.from({ length: 5 }, () => {
        const sp = new THREE.SpotLight('#fff1dd', 55, 11, 0.5, 0.8, 1.4);
        scene.add(sp); scene.add(sp.target); return sp;
      });

      const textures = PROJECTS.map((p) => {
        const t = new THREE.CanvasTexture(createProjectCanvas(p, 512, 660));
        t.colorSpace = THREE.SRGBColorSpace; return t;
      });
      const frameGeo = new THREE.BoxGeometry(PW + 0.14, PH + 0.14, 0.07);
      const frameMat = new THREE.MeshStandardMaterial({ color: '#1b1c1e' });
      const works = [];

      for (let i = 0; i < count * 3; i++) {
        const z = zOf(i), s = sideOf(i), x = s * W / 2, rotY = -s * Math.PI / 2;
        const fr = new THREE.Mesh(frameGeo, frameMat);
        fr.position.set(x - s * 0.05, EYE, z); fr.rotation.y = rotY; scene.add(fr);

        const pGeo = new THREE.PlaneGeometry(PW, PH, 8, 10);
        const tex = textures[i % count];
        const pMat = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.15 });
        const mesh = new THREE.Mesh(pGeo, pMat);
        mesh.position.set(x - s * 0.09, EYE, z); mesh.rotation.y = rotY; scene.add(mesh);

        // Reflejo invertido en el suelo
        const refl = mesh.clone(); refl.position.y = -mesh.position.y; refl.scale.y = -1; scene.add(refl);
        works.push({ mesh, base: pGeo.attributes.position.array.slice(), hover: 0, phase: i * 1.5 });
      }

      let walkZ = 0, mode = 'walk', animT = 0;
      const fromP = new THREE.Vector3(), toP = new THREE.Vector3();
      const fromQ = new THREE.Quaternion(), toQ = new THREE.Quaternion();
      const ndc = new THREE.Vector2(-2, -2);
      const ray = new THREE.Raycaster();
      let hovered = null;

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        if (mode !== 'walk') {
          fromP.copy(camera.position); fromQ.copy(camera.quaternion);
          toP.set(0, EYE, walkZ); toQ.set(0, 0, 0, 1); animT = 0; mode = 'back';
        }
        walkZ -= e.deltaY * 0.008;
      };
      const onMove = (e) => {
        ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
      };
      const onClick = (e) => {
        if (e.target.closest('aside, header, section')) return;
        if (mode === 'in') {
          fromP.copy(camera.position); fromQ.copy(camera.quaternion);
          toP.set(0, EYE, walkZ); toQ.set(0, 0, 0, 1); animT = 0; mode = 'back';
        } else if (mode === 'walk' && hovered) {
          const n = new THREE.Vector3(0, 0, 1).applyEuler(hovered.mesh.rotation);
          toP.copy(hovered.mesh.position).addScaledVector(n, 2.55);
          toQ.setFromRotationMatrix(new THREE.Matrix4().lookAt(toP, hovered.mesh.position, new THREE.Vector3(0, 1, 0)));
          fromP.copy(camera.position); fromQ.copy(camera.quaternion); animT = 0; mode = 'to';
        }
      };
      stage.addEventListener('wheel', onWheel, { passive: false });
      addEventListener('mousemove', onMove);
      stage.addEventListener('click', onClick);
      const onResize = () => { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
      addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      let raf = 0;
      const loop = () => {
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        if (walkZ > loopLen / 2) { walkZ -= loopLen; camera.position.z -= loopLen; fromP.z -= loopLen; toP.z -= loopLen; }
        if (walkZ < -loopLen / 2) { walkZ += loopLen; camera.position.z += loopLen; fromP.z += loopLen; toP.z += loopLen; }

        if (mode === 'walk') {
          camera.position.z += (walkZ - camera.position.z) * (1 - Math.exp(-dt * 7));
        } else if (mode === 'to' || mode === 'back') {
          animT = Math.min(1, animT + dt / 0.85);
          const e = 1 - (1 - animT) ** 3;
          camera.position.lerpVectors(fromP, toP, e);
          camera.quaternion.slerpQuaternions(fromQ, toQ, e);
          if (animT === 1) { if (mode === 'back') camera.rotation.set(0, 0, 0); mode = mode === 'to' ? 'in' : 'walk'; }
        }

        const idx = Math.round((hallLen / 2 - STEP / 2 - camera.position.z) / STEP);
        spots.forEach((sp, k) => {
          const n = idx + k - 2, z = zOf(n), s = sideOf(n);
          sp.position.set(s * 1.9, 3.35, z); sp.target.position.set(s * W / 2, EYE, z);
        });

        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(works.map((w) => w.mesh), false)[0];
        hovered = hit && hit.distance < 13 ? works.find((w) => w.mesh === hit.object) || null : null;
        renderer.domElement.style.cursor = mode === 'in' ? 'zoom-out' : hovered ? 'pointer' : 'default';

        for (const w of works) {
          if (Math.abs(w.mesh.position.z - camera.position.z) > 18) continue;
          w.hover += ((hovered === w ? 1 : 0) - w.hover) * Math.min(1, dt * 6);
          const pos = w.mesh.geometry.attributes.position;
          const amp = 0.012 + w.hover * 0.05;
          for (let i = 0; i < pos.count; i++) {
            const x = w.base[i * 3], y = w.base[i * 3 + 1];
            const c = (PH / 2 - y) / PH;
            pos.setZ(i, c * c * amp * (Math.sin(x * 4.5 + elapsed * 2.1 + w.phase) + 1));
          }
          pos.needsUpdate = true;
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); removeEventListener('mousemove', onMove);
        stage.removeEventListener('click', onClick); removeEventListener('resize', onResize);
        textures.forEach((t) => t.dispose()); floorTex.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    },
  },

  // 7. CMS Spin Gallery (1:1 arquitectura exacta 3 capas z-index:1 atrás B&N / z-index:2 texto / z-index:3 frente color + 64 tiras curvas + drag con inercia)
  {
    id: 'cms-spin-gallery',
    name: 'CMS Spin Gallery (3D Ring)',
    category: 'scroll',
    catLabel: 'Galería · Cilindro 3D 1:1',
    desc: 'Port 1:1 exacto de CMS Spin Gallery: 3 capas sincronizadas (mitad trasera en B&N tras el texto, titular gigante en z-index:2, mitad delantera a todo color por delante), 64 tiras curvas y arrastre con inercia (cursor grab).',
    mount({ stage, extraControls }) {
      const IMAGES = 16;
      const SLICES_PER_IMG = 4;
      const TOTAL_SLICES = IMAGES * SLICES_PER_IMG; // 64 tiras curvas = cilindro suave sin aristas
      const RADIUS_CQW = 41;
      const HEIGHT_CQW = 15;
      const SLICE_ANGLE = 360 / TOTAL_SLICES; // 5.625 deg
      const FULL_IMG_W = (2 * Math.PI * RADIUS_CQW) / IMAGES; // ~16.1 cqw
      const SLICE_W = FULL_IMG_W / SLICES_PER_IMG;

      let angle = 0, vel = 0, dir = -1;
      let dragging = false, lastX = 0;
      let targetTiltX = 0, targetTiltZ = 0, curTiltX = 0, curTiltZ = 0;
      let textMode = 'between'; // 'behind' | 'between' | 'front'
      let titleText = 'Franxu';

      const PALETTES = [
        ['#0ea5e9', '#0f172a', '#bae6fd'],
        ['#ea580c', '#1c1917', '#fed7aa'],
        ['#10b981', '#022c22', '#a7f3d0'],
        ['#e11d48', '#18181b', '#fecdd3'],
        ['#eab308', '#1c1917', '#fef08a'],
        ['#6366f1', '#09090b', '#c7d2fe'],
        ['#14b8a6', '#042f2e', '#99f6e4'],
        ['#f97316', '#09090b', '#ffedd5'],
      ];

      const makeStripArt = (idx) => {
        const [c1, c2, c3] = PALETTES[idx % PALETTES.length];
        const c = document.createElement('canvas'); c.width = 400; c.height = 480;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, c.width, c.height);
        g.addColorStop(0, c3); g.addColorStop(0.45, c1); g.addColorStop(1, c2);
        ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.arc(c.width * 0.5, c.height * 0.4, 92, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(c.width * 0.5, c.height * 0.92, 160, 145, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(c.width * (0.35 + (idx % 3) * 0.15), c.height * 0.34, 56, 0, Math.PI * 2); ctx.stroke();
        return c.toDataURL('image/jpeg', 0.88);
      };
      const arts = Array.from({ length: IMAGES }, (_, i) => makeStripArt(i));

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#0b0b0b;overflow:hidden;container-type:size;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab;';

      const buildRingLayer = (isBack) => {
        const layer = document.createElement('div');
        layer.style.cssText = `position:absolute;inset:0;z-index:${isBack ? 1 : 3};perspective:170cqw;perspective-origin:50% 48%;pointer-events:none;${isBack ? 'opacity:0.62;filter:grayscale(100%) brightness(55%);' : ''}`;
        const pivot = document.createElement('div');
        pivot.style.cssText = 'position:absolute;left:50%;top:48%;width:0;height:0;transform-style:preserve-3d;';
        layer.appendChild(pivot);

        for (let imgIdx = 0; imgIdx < IMAGES; imgIdx++) {
          const url = arts[imgIdx];
          for (let s = 0; s < SLICES_PER_IMG; s++) {
            const sliceIdx = imgIdx * SLICES_PER_IMG + s;
            const deg = sliceIdx * SLICE_ANGLE;
            // Todas las 4 tiras internas se solapan (+0.25cqw) para cero costuras;
            // solo los bordes externos de cada imagen (s=0 y s=3) llevan clip-path para el hueco entre fotos.
            const w = SLICE_W + 0.25;
            const isLeft = isBack ? s === SLICES_PER_IMG - 1 : s === 0;
            const isRight = isBack ? s === 0 : s === SLICES_PER_IMG - 1;
            const clip = isLeft ? 'clip-path:inset(0 0 0 0.28cqw);' : isRight ? 'clip-path:inset(0 0.28cqw 0 0);' : '';
            const slice = document.createElement('div');
            slice.style.cssText = `position:absolute;left:${-w / 2}cqw;top:${-HEIGHT_CQW / 2}cqw;width:${w}cqw;height:${HEIGHT_CQW}cqw;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(${deg}deg) translateZ(${RADIUS_CQW}cqw)${isBack ? ' rotateY(180deg)' : ''};${clip}`;
            const inner = document.createElement('div');
            const leftOff = isBack ? -(SLICES_PER_IMG - 1 - s) * SLICE_W : -s * SLICE_W;
            inner.style.cssText = `position:absolute;top:0;height:100%;left:${leftOff}cqw;width:${FULL_IMG_W}cqw;background-image:url("${url}");background-size:cover;background-position:center;`;
            slice.appendChild(inner);
            pivot.appendChild(slice);
          }
        }
        return { layer, pivot };
      };

      const back = buildRingLayer(true);
      const front = buildRingLayer(false);

      const textLayer = document.createElement('div');
      textLayer.style.cssText = 'position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;transform:translateY(-2.5cqw);pointer-events:none;';
      const titleEl = document.createElement('div');
      titleEl.textContent = titleText;
      titleEl.style.cssText = 'font-family:"Inter",system-ui,sans-serif;font-size:24cqw;font-weight:400;letter-spacing:-0.05em;line-height:1em;color:#efeee8;white-space:pre;';
      textLayer.appendChild(titleEl);

      wrap.append(back.layer, textLayer, front.layer);
      stage.appendChild(wrap);

      function syncTextLayer() {
        textLayer.style.zIndex = textMode === 'behind' ? '0' : textMode === 'front' ? '4' : '2';
      }
      syncTextLayer();

      const onDown = (e) => {
        if (e.target.closest('aside, header, section')) return;
        dragging = true; lastX = e.clientX; vel = 0;
        wrap.style.cursor = 'grabbing';
        wrap.setPointerCapture?.(e.pointerId);
      };
      const onMove = (e) => {
        const nx = (e.clientX / Math.max(1, innerWidth) - 0.5) * 2;
        const ny = (e.clientY / Math.max(1, innerHeight) - 0.5) * 2;
        targetTiltX = -ny * 9;
        targetTiltZ = nx * 4.5;
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const delta = dx * 0.24;
        angle += delta;
        vel = delta;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        wrap.style.cursor = 'grab';
      };
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        vel -= e.deltaY * 0.012;
      };
      wrap.addEventListener('pointerdown', onDown);
      wrap.addEventListener('pointermove', onMove);
      wrap.addEventListener('pointerup', onUp);
      wrap.addEventListener('pointercancel', onUp);
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'text'; inp.value = titleText; inp.maxLength = 14;
        inp.style.cssText = 'width:100%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        inp.oninput = () => { titleText = inp.value || 'Franxu'; titleEl.textContent = titleText; };
        extraControls.appendChild(inp);

        const dBtn = document.createElement('button'); dBtn.textContent = '⇄ L → R';
        dBtn.onclick = () => { dir *= -1; dBtn.textContent = dir < 0 ? '⇄ L → R' : '⇄ R → L'; };
        extraControls.appendChild(dBtn);

        const lBtns = [];
        [['Behind', 'behind'], ['Between', 'between'], ['Front', 'front']].forEach(([lbl, m]) => {
          const b = document.createElement('button'); b.textContent = lbl; if (m === textMode) b.classList.add('active');
          b.onclick = () => { textMode = m; syncTextLayer(); lBtns.forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
          extraControls.appendChild(b); lBtns.push(b);
        });
      }

      let raf = 0;
      const loop = () => {
        curTiltX += (targetTiltX - curTiltX) * 0.08;
        curTiltZ += (targetTiltZ - curTiltZ) * 0.08;
        if (!dragging) {
          angle += 0.095 * dir + vel;
          vel *= 0.94;
        }
        const tf = `rotateZ(${(-9 + curTiltZ).toFixed(2)}deg) rotateX(${(-18 + curTiltX).toFixed(2)}deg) rotateY(${angle.toFixed(2)}deg)`;
        back.pivot.style.transform = tf;
        front.pivot.style.transform = tf;
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => {
        cancelAnimationFrame(raf);
        wrap.removeEventListener('pointerdown', onDown);
        wrap.removeEventListener('pointermove', onMove);
        wrap.removeEventListener('pointerup', onUp);
        wrap.removeEventListener('pointercancel', onUp);
        stage.removeEventListener('wheel', onWheel);
        wrap.remove();
      };
    },
  },

  // 8. Before / After Gallery Slider (1:1 galería multi-proyecto con tirador circular ↔, badges Before/After y miniaturas abajo)
  {
    id: 'before-after-slider',
    name: 'Before / After Gallery Slider',
    category: 'scroll',
    catLabel: 'Galería · Antes / Después 1:1',
    desc: 'Port 1:1 de Before & After Gallery: comparador interactivo con línea blanca, tirador circular ↔, badges Before/After, selector de proyectos por miniaturas abajo y modo Horizontal/Vertical.',
    mount({ stage, extraControls }) {
      const ITEMS = [
        {
          title: 'Rendered to Real',
          meta: 'CGI MATERIAL STUDY · FRANXU 3D STUDIO',
          beforeBg: ['#2c2a28', '#8c8882', '#d6d3ce'],
          afterBg: ['#1a0f0a', '#7c3219', '#d97746'],
          shape: 'monolith',
        },
        {
          title: 'Wireframe to WebGL',
          meta: 'INTERACTIVE SHADER · FRANXU.ES',
          beforeBg: ['#0f172a', '#1e293b', '#334155'],
          afterBg: ['#022c22', '#065f46', '#10b981'],
          shape: 'sphere',
        },
        {
          title: 'Restored to Glory',
          meta: 'LIGHTING & GRADE · HOMIOT STUDIO',
          beforeBg: ['#27272a', '#52525b', '#a1a1aa'],
          afterBg: ['#082f49', '#0369a1', '#38bdf8'],
          shape: 'arch',
        },
      ];

      // Genera parejas coherentes Before (clay/wireframe) vs After (render final iluminado)
      function makePair(item) {
        const draw = (isAfter) => {
          const c = document.createElement('canvas'); c.width = 1100; c.height = 660;
          const ctx = c.getContext('2d');
          const [c1, c2, c3] = isAfter ? item.afterBg : item.beforeBg;
          const g = ctx.createLinearGradient(0, 0, c.width, c.height);
          g.addColorStop(0, c1); g.addColorStop(0.55, c2); g.addColorStop(1, c3);
          ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);

          // Suelo en perspectiva
          ctx.fillStyle = isAfter ? 'rgba(0,0,0,0.34)' : 'rgba(0,0,0,0.22)';
          ctx.fillRect(0, c.height * 0.72, c.width, c.height * 0.28);

          // Luz diagonal de estudio en After
          if (isAfter) {
            const beam = ctx.createRadialGradient(c.width * 0.32, c.height * 0.22, 20, c.width * 0.45, c.height * 0.45, 520);
            beam.addColorStop(0, 'rgba(255,255,255,0.42)'); beam.addColorStop(1, 'transparent');
            ctx.fillStyle = beam; ctx.fillRect(0, 0, c.width, c.height);
          }

          // Objeto central compartido (exacta posición en Before y After para que el corte sea mágico)
          const cx = c.width * 0.5, cy = c.height * 0.48;
          ctx.save();
          if (item.shape === 'sphere') {
            const rad = 165;
            if (isAfter) {
              const sg = ctx.createRadialGradient(cx - 55, cy - 55, 14, cx, cy, rad);
              sg.addColorStop(0, '#ecfdf5'); sg.addColorStop(0.45, '#34d399'); sg.addColorStop(1, '#022c22');
              ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
            } else {
              ctx.strokeStyle = 'rgba(226,232,240,0.55)'; ctx.lineWidth = 1.6;
              for (let a = -3; a <= 3; a++) {
                ctx.beginPath(); ctx.ellipse(cx, cy, Math.abs(rad * Math.cos(a * 0.42)), rad, 0, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.ellipse(cx, cy, rad, Math.abs(rad * Math.cos(a * 0.42)), 0, 0, Math.PI * 2); ctx.stroke();
              }
            }
          } else if (item.shape === 'monolith') {
            ctx.fillStyle = isAfter ? '#141416' : '#c8c4be';
            ctx.fillRect(cx - 115, cy - 165, 230, 310);
            ctx.strokeStyle = isAfter ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.28)'; ctx.lineWidth = 2;
            ctx.strokeRect(cx - 115, cy - 165, 230, 310);
            if (!isAfter) {
              ctx.beginPath(); ctx.moveTo(cx - 115, cy - 165); ctx.lineTo(cx + 115, cy + 145);
              ctx.moveTo(cx + 115, cy - 165); ctx.lineTo(cx - 115, cy + 145); ctx.stroke();
            } else {
              const glow = ctx.createRadialGradient(cx, cy - 20, 10, cx, cy - 20, 150);
              glow.addColorStop(0, 'rgba(251,146,60,0.75)'); glow.addColorStop(1, 'transparent');
              ctx.fillStyle = glow; ctx.fillRect(cx - 115, cy - 165, 230, 310);
            }
          } else {
            ctx.beginPath(); ctx.arc(cx, cy + 40, 160, Math.PI, 0); ctx.lineTo(cx + 160, cy + 150); ctx.lineTo(cx - 160, cy + 150); ctx.closePath();
            ctx.fillStyle = isAfter ? '#0284c7' : '#71717a'; ctx.fill();
            ctx.strokeStyle = isAfter ? '#e0f2fe' : 'rgba(255,255,255,0.45)'; ctx.lineWidth = isAfter ? 4 : 1.5; ctx.stroke();
          }
          ctx.restore();
          return c.toDataURL('image/jpeg', 0.9);
        };
        return { before: draw(false), after: draw(true) };
      }

      const pairs = ITEMS.map(makePair);
      let activeIdx = 0, vertical = false, pos = 50, lightTheme = true;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:70px 24px 90px;transition:background 0.25s;';
      wrap.innerHTML = `
        <h2 id="baTitle" style="margin:0;font-family:Inter,system-ui,sans-serif;font-weight:500;font-size:clamp(26px,3.6vw,44px);letter-spacing:-0.03em;text-align:center;"></h2>
        <div id="baBox" style="position:relative;width:min(90vw,820px);aspect-ratio:16/10;border-radius:16px;overflow:hidden;box-shadow:0 24px 65px rgba(0,0,0,0.22);user-select:none;touch-action:none;">
          <img id="baAfterImg" alt="After" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />
          <img id="baBeforeImg" alt="Before" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />
          <span style="position:absolute;top:14px;left:14px;padding:4px 10px;border-radius:6px;background:rgba(15,15,18,0.58);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;pointer-events:none;">Before</span>
          <span style="position:absolute;top:14px;right:14px;padding:4px 10px;border-radius:6px;background:rgba(15,15,18,0.58);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;pointer-events:none;">After</span>
          <div id="baLine" style="position:absolute;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 12px rgba(0,0,0,0.35);"></div>
          <div id="baHandle" style="position:absolute;width:38px;height:38px;border-radius:50%;background:#ffffff;color:#1f2937;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,0.35);pointer-events:none;transform:translate(-50%,-50%);"><svg id="baIcon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="transition:transform 0.2s;"><polyline points="9 18 3 12 9 6"/><polyline points="15 6 21 12 15 18"/></svg></div>
        </div>
        <div id="baThumbs" style="display:flex;gap:10px;align-items:center;margin-top:2px;"></div>
        <div id="baMeta" style="font-size:11px;letter-spacing:0.16em;font-weight:600;text-transform:uppercase;"></div>
      `;
      stage.appendChild(wrap);

      const titleEl = wrap.querySelector('#baTitle');
      const box = wrap.querySelector('#baBox');
      const beforeImg = wrap.querySelector('#baBeforeImg');
      const afterImg = wrap.querySelector('#baAfterImg');
      const lineEl = wrap.querySelector('#baLine');
      const handleEl = wrap.querySelector('#baHandle');
      const thumbsEl = wrap.querySelector('#baThumbs');
      const metaEl = wrap.querySelector('#baMeta');

      const thumbBtns = ITEMS.map((it, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.style.cssText = 'width:54px;height:36px;border-radius:7px;overflow:hidden;padding:0;cursor:pointer;border:2px solid transparent;transition:transform 0.2s,border-color 0.2s,opacity 0.2s;';
        b.innerHTML = `<img src="${pairs[i].after}" alt="${it.title}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
        b.onclick = () => { activeIdx = i; pos = 50; renderItem(); };
        thumbsEl.appendChild(b);
        return b;
      });

      function syncTheme() {
        wrap.style.background = lightTheme ? '#f6f5f2' : '#08090c';
        titleEl.style.color = lightTheme ? '#111111' : '#f8fafc';
        metaEl.style.color = lightTheme ? '#64748b' : '#94a3b8';
      }

      function syncPos() {
        box.style.cursor = vertical ? 'ns-resize' : 'ew-resize';
        const icon = handleEl.querySelector('#baIcon');
        if (icon) icon.style.transform = vertical ? 'rotate(90deg)' : 'none';
        if (vertical) {
          beforeImg.style.clipPath = `inset(0 0 ${100 - pos}% 0)`;
          lineEl.style.cssText = `position:absolute;left:0;right:0;top:${pos}%;height:1.5px;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 10px rgba(0,0,0,0.3);`;
          handleEl.style.left = '50%'; handleEl.style.top = `${pos}%`;
        } else {
          beforeImg.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
          lineEl.style.cssText = `position:absolute;top:0;bottom:0;left:${pos}%;width:1.5px;background:rgba(255,255,255,0.92);pointer-events:none;box-shadow:0 0 10px rgba(0,0,0,0.3);`;
          handleEl.style.left = `${pos}%`; handleEl.style.top = '50%';
        }
      }

      function renderItem() {
        const it = ITEMS[activeIdx];
        titleEl.textContent = it.title;
        metaEl.textContent = it.meta;
        beforeImg.src = pairs[activeIdx].before;
        afterImg.src = pairs[activeIdx].after;
        thumbBtns.forEach((b, i) => {
          b.style.borderColor = i === activeIdx ? (lightTheme ? '#111111' : '#34d399') : 'transparent';
          b.style.opacity = i === activeIdx ? '1' : '0.55';
          b.style.transform = i === activeIdx ? 'scale(1.08)' : 'scale(1)';
        });
        syncPos();
      }
      syncTheme();
      renderItem();

      const update = (cx, cy) => {
        const r = box.getBoundingClientRect();
        pos = vertical
          ? Math.max(2, Math.min(98, ((cy - r.top) / r.height) * 100))
          : Math.max(2, Math.min(98, ((cx - r.left) / r.width) * 100));
        syncPos();
      };
      const onDown = (e) => { box.setPointerCapture?.(e.pointerId); update(e.clientX, e.clientY); };
      const onMove = (e) => { if (e.buttons || e.pointerType === 'touch') update(e.clientX, e.clientY); };
      box.addEventListener('pointerdown', onDown);
      box.addEventListener('pointermove', onMove);

      if (extraControls) {
        const mBtn = document.createElement('button'); mBtn.textContent = 'Modo: Horizontal';
        mBtn.onclick = () => { vertical = !vertical; mBtn.textContent = `Modo: ${vertical ? 'Vertical' : 'Horizontal'}`; syncPos(); };
        const tBtn = document.createElement('button'); tBtn.textContent = 'Tema: Claro (Original)';
        tBtn.onclick = () => { lightTheme = !lightTheme; tBtn.textContent = `Tema: ${lightTheme ? 'Claro (Original)' : 'Oscuro'}`; syncTheme(); renderItem(); };
        extraControls.append(mBtn, tBtn);
      }

      return () => { box.removeEventListener('pointerdown', onDown); box.removeEventListener('pointermove', onMove); wrap.remove(); };
    },
  },

  // 9. Testimonial Reveal Slider (1:1 split 50/50 a sangre completa con cortina vertical alternando lados)
  {
    id: 'testimonial-reveal-slider',
    name: 'Testimonial Reveal Slider (Split 50/50)',
    category: 'scroll',
    catLabel: 'Slider · Cortina 50/50 1:1',
    desc: 'Port 1:1 de Testimonial Reveal Slider: pantalla dividida 50/50 que alterna texto/imagen en cada slide con transición de cortina vertical, avatar, 5 estrellas y paletas editoriales (carbón, terracota y piedra salvia). Haz clic o usa la rueda.',
    mount({ stage, extraControls }) {
      const SLIDES = [
        {
          side: 'left',
          bg: '#161618',
          fg: '#f5f5f4',
          muted: 'rgba(245,245,244,0.58)',
          star: '#d4a359',
          name: 'ELENA ROSTOVA',
          city: 'MADRID, ESPAÑA',
          initials: 'ER',
          quote: '“Lo que más nos impresionó fue su enfoque en el detalle y la fluidez. Cada shader y cada transición 3D respira calma editorial sin sacrificar ni un milisegundo de carga.”',
          art: ['#2a231c', '#b69776', '#e9dfd3'],
        },
        {
          side: 'right',
          bg: '#d47447',
          fg: '#1a120d',
          muted: 'rgba(26,18,13,0.68)',
          star: '#fde68a',
          name: 'SOFÍA MENDES',
          city: 'LISBOA, PORTUGAL',
          initials: 'SM',
          quote: '“Queríamos que la web se sintiera como un refugio luminoso y contemporáneo. Los tonos terracota, el ritmo del scroll y la experiencia móvil superaron todo lo que imaginábamos.”',
          art: ['#d8dee4', '#94a3b8', '#f8fafc'],
        },
        {
          side: 'left',
          bg: '#dce3de',
          fg: '#181c1a',
          muted: 'rgba(24,28,26,0.6)',
          star: '#ca8a04',
          name: 'CARLOS VEGA',
          city: 'VALENCIA, ESPAÑA',
          initials: 'CV',
          quote: '“Franxu entendió desde el minuto uno cómo combinar tecnología 3D avanzada con una interfaz clara y sobria. Nuestros clientes nos mencionan la web en cada reunión.”',
          art: ['#475569', '#cbd5e1', '#f1f5f9'],
        },
      ];

      const makeInteriorArt = ([c1, c2, c3], idx) => {
        const c = document.createElement('canvas'); c.width = 960; c.height = 1080;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, c.width, c.height);
        g.addColorStop(0, c3); g.addColorStop(0.55, c2); g.addColorStop(1, c1);
        ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        // Composición arquitectónica limpia de luz y marcos
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(c.width * 0.14, c.height * 0.12, c.width * 0.72, c.height * 0.48);
        ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 3;
        for (let r = 0; r < 2; r++) {
          for (let col = 0; col < 3; col++) {
            ctx.strokeRect(c.width * (0.2 + col * 0.21), c.height * (0.18 + r * 0.2), c.width * 0.17, c.height * 0.16);
          }
        }
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        ctx.beginPath(); ctx.arc(c.width * (0.5 + (idx - 1) * 0.12), c.height * 0.76, 210, 0, Math.PI * 2); ctx.fill();
        return c.toDataURL('image/jpeg', 0.88);
      };
      const artUrls = SLIDES.map((s, i) => makeInteriorArt(s.art, i));

      let idx = 0, locked = false;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#09090b;overflow:hidden;cursor:pointer;';
      stage.appendChild(wrap);

      function buildSlideEl(i) {
        const s = SLIDES[i];
        const isMob = innerWidth < 760;
        const el = document.createElement('div');
        el.style.cssText = `position:absolute;inset:0;display:flex;flex-direction:${isMob ? 'column' : (s.side === 'left' ? 'row' : 'row-reverse')};will-change:transform;`;

        const textPane = document.createElement('div');
        textPane.style.cssText = `flex:1;background:${s.bg};color:${s.fg};display:flex;flex-direction:column;justify-content:center;padding:${isMob ? '28px 24px' : '0 8%'};gap:18px;`;
        textPane.innerHTML = `
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,${s.art[0]},${s.art[1]});color:#fff;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center;border:1px solid rgba(255,255,255,0.25);">${s.initials}</div>
            <div>
              <div style="font-size:13.5px;font-weight:800;letter-spacing:0.06em;">${s.name}</div>
              <div style="font-size:10.5px;letter-spacing:0.1em;color:${s.muted};margin-top:2px;">${s.city}</div>
            </div>
          </div>
          <div style="color:${s.star};font-size:13px;letter-spacing:3px;">★★★★★</div>
          <p style="margin:0;font-size:clamp(14px,1.5vw,18px);line-height:1.68;max-width:440px;color:${s.fg};opacity:0.92;">${s.quote}</p>
        `;

        const imgPane = document.createElement('div');
        imgPane.style.cssText = 'flex:1;position:relative;overflow:hidden;background:#111;';
        imgPane.innerHTML = `<img src="${artUrls[i]}" alt="${s.name}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;

        el.append(textPane, imgPane);
        return el;
      }

      const slideEls = SLIDES.map((_, i) => {
        const el = buildSlideEl(i);
        el.style.zIndex = String(i + 1);
        el.style.willChange = 'clip-path, transform';
        wrap.appendChild(el);
        return el;
      });

      // Progreso continuo 0..2: rueda del ratón controla la cortina progresivamente
      // y los botones/clic animan el mismo progreso suavemente (nunca salta del tirón).
      let targetP = 0, curP = 0;
      const maxP = SLIDES.length - 1;

      const stepTo = (delta) => {
        const next = Math.round(targetP) + delta;
        targetP = next > maxP ? 0 : next < 0 ? maxP : next;
      };

      const onClick = (e) => { if (!e.target.closest('aside, header, section')) stepTo(1); };
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        targetP = Math.max(0, Math.min(maxP, targetP + e.deltaY * 0.0012));
      };
      wrap.addEventListener('click', onClick);
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        const p = document.createElement('button'); p.textContent = '↑ Anterior'; p.onclick = () => stepTo(-1);
        const n = document.createElement('button'); n.textContent = '↓ Siguiente'; n.onclick = () => stepTo(1);
        extraControls.append(p, n);
      }

      let raf = 0;
      const loop = () => {
        curP += (targetP - curP) * 0.09;
        slideEls.forEach((el, i) => {
          if (i === 0) {
            el.style.clipPath = 'inset(0 0 0 0)';
            el.style.transform = `translate3d(0, ${Math.min(1, curP) * 18}px, 0)`;
          } else {
            const p = Math.max(0, Math.min(1, curP - (i - 1)));
            const hideBottom = (1 - p) * 100;
            el.style.clipPath = `inset(0 0 ${hideBottom.toFixed(2)}% 0)`;
            el.style.transform = `translate3d(0, ${((1 - p) * -18).toFixed(1)}px, 0)`;
          }
        });
        raf = requestAnimationFrame(loop);
      };
      loop();

      return () => { cancelAnimationFrame(raf); wrap.removeEventListener('click', onClick); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 10. CMS Folder Gallery (1:1 carpetas editoriales crema/manila con abanico de fotos + vista abierta con ← ALL FOLDERS)
  {
    id: 'cms-folder-gallery',
    name: 'CMS Folder Gallery (Open a Folder)',
    category: 'scroll',
    catLabel: 'Galería · Carpetas Editorial 1:1',
    author: 'Miguel Recio',
    desc: 'Port 1:1 de CMS Folder Gallery: carpetas físicas color manila con pestaña de categoría, abanico de fotos al pasar el cursor y vista completa de galería al hacer clic con navegación "← ALL FOLDERS".',
    mount({ stage }) {
      const FOLDERS = [
        {
          num: '01',
          cat: 'WEBGL 3D',
          title: 'FRANXU 3D STUDIO',
          meta: 'Madrid, 2026 · 6 shots',
          desc: 'Escenas WebGL, cursores GPGPU y transiciones fluidas calibradas a 60 FPS.',
          pal: [['#064e3b', '#34d399'], ['#0f172a', '#38bdf8'], ['#134e4a', '#2dd4bf'], ['#052e16', '#4ade80'], ['#1e293b', '#94a3b8'], ['#042f2e', '#6ee7b7']],
        },
        {
          num: '02',
          cat: 'MONOCHROME',
          title: 'STUDIO, BLACK AND WHITE',
          meta: 'Valencia, 2026 · 6 shots',
          desc: 'Claroscuro editorial, contraste alto y tipografía de precisión en blanco y negro.',
          pal: [['#18181b', '#e4e4e7'], ['#27272a', '#a1a1aa'], ['#09090b', '#fafafa'], ['#3f3f46', '#d4d4d8'], ['#171717', '#e5e5e5'], ['#262626', '#f5f5f5']],
        },
        {
          num: '03',
          cat: 'IDENTITY',
          title: 'HOMIOT SMART IOT',
          meta: 'Barcelona, 2025 · 6 shots',
          desc: 'Sistemas conectados, revelados Navier-Stokes y diseño de producto digital.',
          pal: [['#172554', '#38bdf8'], ['#1e3a8a', '#818cf8'], ['#0c4a6e', '#7dd3fc'], ['#0f172a', '#60a5fa'], ['#1e1b4b', '#a5b4fc'], ['#082f49', '#22d3ee']],
        },
        {
          num: '04',
          cat: 'EDITORIAL',
          title: 'SOLAR & ARCHIVE',
          meta: 'Lisbon, 2025 · 6 shots',
          desc: 'Paletas cálidas, fotografía arquitectónica y dirección de arte minimalista.',
          pal: [['#7c2d12', '#fb923c'], ['#78350f', '#fbbf24'], ['#451a03', '#f59e0b'], ['#7f1d1d', '#f87171'], ['#431407', '#fdba74'], ['#713f12', '#fde047']],
        },
      ];

      const makeShot = (title, idx, [c1, c2]) => {
        const c = document.createElement('canvas'); c.width = 560; c.height = 420;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, c.width, c.height);
        g.addColorStop(0, c1); g.addColorStop(1, c2);
        ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = 'rgba(0,0,0,0.22)';
        ctx.beginPath(); ctx.arc(c.width * (0.35 + (idx % 3) * 0.16), c.height * 0.45, 130, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, c.width - 40, c.height - 40);
        ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.font = '800 26px Inter, system-ui, sans-serif';
        ctx.fillText(`${title.split(' ')[0]} // 0${idx + 1}`, 36, c.height - 38);
        return c.toDataURL('image/jpeg', 0.85);
      };
      const shotCache = FOLDERS.map((f) => f.pal.map((pair, idx) => makeShot(f.title, idx, pair)));

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#080809;overflow-y:auto;padding:74px 28px 110px;display:flex;justify-content:center;';
      const inner = document.createElement('div');
      inner.style.cssText = 'width:min(96vw,1120px);';
      wrap.appendChild(inner);
      stage.appendChild(wrap);

      function renderGrid() {
        inner.innerHTML = `
          <div style="font-size:10.5px;letter-spacing:0.2em;color:#94a3b8;text-transform:uppercase;margin-bottom:10px;">CMS FOLDER GALLERY</div>
          <h1 style="margin:0 0 26px;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:clamp(42px,7.5vw,92px);line-height:0.92;letter-spacing:-0.04em;text-transform:uppercase;">
            <span style="color:#f5f5f4;display:block;">OPEN A</span>
            <span style="color:#e63926;display:block;">FOLDER.</span>
          </h1>
          <div style="border-top:1px solid rgba(255,255,255,0.12);padding-top:14px;margin-bottom:28px;font-size:11px;letter-spacing:0.16em;color:#94a3b8;text-transform:uppercase;">LIVE · ${FOLDERS.length} SHOOTS — HOVER OR TAP A FOLDER</div>
          <div id="fgGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;"></div>
        `;
        const grid = inner.querySelector('#fgGrid');

        FOLDERS.forEach((f, fi) => {
          const shots = shotCache[fi];
          const card = document.createElement('div');
          card.style.cssText = 'position:relative;padding-top:26px;cursor:pointer;user-select:none;';
          card.innerHTML = `
            <div style="position:absolute;top:0;left:0;height:28px;padding:0 16px;border-radius:10px 10px 0 0;background:#d6cfc4;color:#52504c;font-size:10px;font-weight:800;letter-spacing:0.14em;display:inline-flex;align-items:center;">${f.cat}</div>
            <div style="position:relative;border-radius:0 14px 14px 14px;background:#d6cfc4;padding:12px 14px 0;overflow:visible;perspective:900px;">
              <div style="position:relative;height:88px;">
                <img class="fg-p0" src="${shots[1]}" alt="" style="position:absolute;left:7%;top:22px;width:54%;height:106px;object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,0.32);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
                <img class="fg-p1" src="${shots[2]}" alt="" style="position:absolute;right:7%;top:20px;width:54%;height:106px;object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,0.32);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
                <img class="fg-p2" src="${shots[0]}" alt="" style="position:absolute;left:18%;top:14px;width:64%;height:112px;object-fit:cover;border-radius:8px;box-shadow:0 14px 30px rgba(0,0,0,0.42);transition:transform 0.42s cubic-bezier(0.22,1,0.36,1);" />
              </div>
              <div class="fg-front" style="position:relative;z-index:5;margin:-22px -14px 0;padding:20px 18px 16px;border-radius:14px;background:#ebe5dc;border-top:1px solid rgba(255,255,255,0.7);box-shadow:0 -10px 24px rgba(0,0,0,0.16);transform-origin:bottom center;transition:transform 0.4s cubic-bezier(0.22,1,0.36,1),box-shadow 0.4s ease;">
                <div style="font-size:12px;font-weight:800;color:#e63926;font-family:monospace;margin-bottom:6px;">${f.num}</div>
                <div style="font-size:22px;font-weight:900;letter-spacing:-0.03em;line-height:1.05;color:#111111;min-height:46px;">${f.title}</div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;font-size:11.5px;color:#57534e;">
                  <span>${f.meta}</span>
                  <span style="font-size:16px;font-weight:800;color:#111111;">↗</span>
                </div>
              </div>
            </div>
          `;
          const fan = (on) => {
            card.querySelector('.fg-front').style.transform = on ? 'rotateX(-18deg) translateY(3px)' : 'none';
            card.querySelector('.fg-p0').style.transform = on ? 'translate(-16px, -22px) rotate(-11deg)' : 'none';
            card.querySelector('.fg-p1').style.transform = on ? 'translate(16px, -20px) rotate(11deg)' : 'none';
            card.querySelector('.fg-p2').style.transform = on ? 'translateY(-30px) scale(1.04)' : 'none';
          };
          card.onmouseenter = () => fan(true);
          card.onmouseleave = () => fan(false);
          card.onclick = () => renderFolderDetail(fi);
          grid.appendChild(card);
        });
      }

      function renderFolderDetail(fi) {
        const f = FOLDERS[fi];
        const shots = shotCache[fi];
        wrap.scrollTop = 0;
        inner.innerHTML = `
          <button id="fgBack" type="button" style="border:none;background:transparent;color:#cbd5e1;font-size:12px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;cursor:pointer;padding:6px 0 18px;display:inline-flex;align-items:center;gap:8px;">← ALL FOLDERS</button>
          <div style="font-size:11px;letter-spacing:0.18em;color:#e63926;font-weight:700;text-transform:uppercase;margin-bottom:6px;">${f.cat}</div>
          <h1 style="margin:0 0 10px;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:clamp(34px,6vw,74px);line-height:0.96;letter-spacing:-0.03em;color:#ffffff;">${f.title}</h1>
          <div style="font-size:13px;font-weight:700;color:#f1f5f9;margin-bottom:4px;">${f.meta}</div>
          <p style="font-size:13.5px;color:#94a3b8;margin:0 0 28px;max-width:560px;">${f.desc}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
            ${shots.map((src, i) => `<div style="border-radius:12px;overflow:hidden;border:1px solid rgba(255,255,255,0.1);aspect-ratio:4/3;"><img src="${src}" alt="${f.title} ${i + 1}" style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.4s ease;" onmouseenter="this.style.transform='scale(1.05)'" onmouseleave="this.style.transform='scale(1)'"/></div>`).join('')}
          </div>
        `;
        inner.querySelector('#fgBack').onclick = renderGrid;
      }

      renderGrid();
      return () => { wrap.remove(); };
    },
  },

  // 11. CMS Website Mockups (1:1 Muestrario de webs en vivo con iframe responsive Desktop / Tablet / Phone + Visit site)
  {
    id: 'cms-website-mockups',
    name: 'CMS Website Mockups (Live Showcase)',
    category: 'scroll',
    catLabel: 'Showcase · Muestrario Webs 1:1',
    author: 'Miguel Recio',
    desc: 'Port 1:1 de CMS Website Mockups: muestrario en cuadrícula de tus webs reales en vivo (iframe responsive) con selector Desktop / Tablet / Phone y enlace directo "Visit site →" en cada tarjeta.',
    mount({ stage, extraControls }) {
      const SITES = [
        { name: 'Franxu Diaz · 3D Portfolio', url: 'https://franxudiaz.es/', label: 'franxudiaz.es' },
        { name: 'Homiot · Smart IoT Systems', url: 'https://homiot.es/', label: 'homiot.es' },
      ];

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#080809;overflow-y:auto;padding:74px 28px 110px;display:flex;flex-direction:column;align-items:center;gap:18px;';

      const head = document.createElement('div');
      head.style.cssText = 'width:min(96vw,1120px);display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;';
      head.innerHTML = `
        <div>
          <div style="font-size:10.5px;letter-spacing:0.2em;color:#ef4444;font-weight:700;text-transform:uppercase;margin-bottom:4px;">LIVE · SHOWCASE — CAMBIA DE DISPOSITIVO O VISITA LA WEB</div>
          <h2 style="font-size:clamp(24px,3.6vw,42px);font-weight:900;letter-spacing:-0.03em;color:#f8fafc;margin:0;">EVERY SCREEN.</h2>
        </div>
      `;

      const grid = document.createElement('div');
      grid.style.cssText = 'width:min(96vw,1120px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:26px;';

      wrap.append(head, grid);
      stage.appendChild(wrap);

      const cleanups = [];

      function buildCard(site) {
        let device = 'desktop'; // 'desktop' | 'tablet' | 'phone'
        const card = document.createElement('div');
        card.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

        const viewportBox = document.createElement('div');
        viewportBox.style.cssText = 'position:relative;height:min(52vh,440px);border-radius:16px;background:#111114;border:1px solid rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:18px;';

        const shell = document.createElement('div');
        shell.style.cssText = 'position:relative;background:#09090b;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 28px 70px rgba(0,0,0,0.75);transition:width 0.42s cubic-bezier(0.22,1,0.36,1),height 0.42s cubic-bezier(0.22,1,0.36,1),border-radius 0.35s ease;';

        const topChrome = document.createElement('div');
        const iframeWrap = document.createElement('div');
        iframeWrap.style.cssText = 'position:relative;flex:1;overflow:hidden;background:#0a0a0c;';

        const iframe = document.createElement('iframe');
        iframe.src = site.url;
        iframe.title = site.name;
        iframe.loading = 'lazy';
        iframe.style.cssText = 'position:absolute;top:0;left:0;border:0;transform-origin:0 0;background:#05070b;';
        iframeWrap.appendChild(iframe);
        shell.append(topChrome, iframeWrap);
        viewportBox.appendChild(shell);

        // Barra inferior idéntica al vídeo: selector pill Desktop / Tablet / Phone + Visit site →
        const footer = document.createElement('div');
        footer.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;';

        const pillGroup = document.createElement('div');
        pillGroup.style.cssText = 'display:inline-flex;align-items:center;gap:4px;padding:4px;border-radius:999px;background:#16161a;border:1px solid rgba(255,255,255,0.12);';

        const btns = [];
        [
          { id: 'desktop', label: '🖥 Desktop' },
          { id: 'tablet', label: '▭ Tablet' },
          { id: 'phone', label: '▯ Phone' },
        ].forEach((d) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = d.label;
          b.style.cssText = 'border:none;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:700;cursor:pointer;transition:all 0.2s;';
          b.onclick = () => { device = d.id; layout(); };
          pillGroup.appendChild(b);
          btns.push({ id: d.id, el: b });
        });

        const visit = document.createElement('a');
        visit.href = site.url;
        visit.target = '_blank';
        visit.rel = 'noreferrer';
        visit.textContent = 'Visit site →';
        visit.style.cssText = 'font-size:12.5px;font-weight:700;color:#f8fafc;text-decoration:none;padding:6px 10px;border-radius:8px;transition:color 0.2s;';
        visit.onmouseenter = () => { visit.style.color = '#34d399'; };
        visit.onmouseleave = () => { visit.style.color = '#f8fafc'; };

        footer.append(pillGroup, visit);
        card.append(viewportBox, footer);

        function layout() {
          btns.forEach(({ id, el }) => {
            const act = id === device;
            el.style.background = act ? '#ffffff' : 'transparent';
            el.style.color = act ? '#09090b' : '#94a3b8';
          });

          const boxW = Math.max(260, viewportBox.clientWidth - 36);
          const boxH = Math.max(240, viewportBox.clientHeight - 36);

          if (device === 'desktop') {
            const w = boxW, h = boxH;
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '12px';
            shell.style.border = '1px solid rgba(255,255,255,0.16)';
            topChrome.style.cssText = 'height:28px;background:#e5e5e5;display:flex;align-items:center;gap:5px;padding:0 10px;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:8px;height:8px;border-radius:50%;background:#ef4444;"></span><span style="width:8px;height:8px;border-radius:50%;background:#f59e0b;"></span><span style="width:8px;height:8px;border-radius:50%;background:#22c55e;"></span><span style="margin:0 auto;font-size:10.5px;color:#52525b;font-family:monospace;">${site.label}</span>`;
            const logicW = 1366;
            const scale = w / logicW;
            const logicH = (h - 28) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          } else if (device === 'tablet') {
            const h = boxH;
            const w = Math.min(boxW, Math.round(h * 0.76));
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '22px';
            shell.style.border = '7px solid #27272a';
            topChrome.style.cssText = 'height:12px;background:#18181b;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:28px;height:3px;border-radius:99px;background:#3f3f46;"></span>`;
            const logicW = 768;
            const scale = (w - 14) / logicW;
            const logicH = (h - 26) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          } else {
            const h = boxH;
            const w = Math.min(boxW, Math.round(h * 0.49));
            shell.style.width = `${w}px`;
            shell.style.height = `${h}px`;
            shell.style.borderRadius = '30px';
            shell.style.border = '7px solid #27272a';
            topChrome.style.cssText = 'height:18px;background:#09090b;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
            topChrome.innerHTML = `<span style="width:44px;height:8px;border-radius:99px;background:#27272a;"></span>`;
            const logicW = 390;
            const scale = (w - 14) / logicW;
            const logicH = (h - 32) / scale;
            iframe.style.width = `${logicW}px`;
            iframe.style.height = `${logicH}px`;
            iframe.style.transform = `scale(${scale})`;
          }
        }

        const ro = new ResizeObserver(layout);
        ro.observe(viewportBox);
        requestAnimationFrame(layout);
        cleanups.push(() => { ro.disconnect(); iframe.src = 'about:blank'; });
        return card;
      }

      function rebuild() {
        cleanups.splice(0).forEach((fn) => fn());
        grid.innerHTML = '';
        SITES.forEach((s) => grid.appendChild(buildCard(s)));
      }
      rebuild();

      if (extraControls) {
        const inp = document.createElement('input');
        inp.type = 'url';
        inp.placeholder = 'Añadir URL (https://...)';
        inp.style.cssText = 'width:68%;padding:5px 8px;border-radius:8px;border:1px solid rgba(255,255,255,0.22);background:rgba(0,0,0,0.6);color:#f8fafc;font-size:11.5px;outline:none;';
        const addBtn = document.createElement('button');
        addBtn.textContent = '+ Añadir web';
        addBtn.onclick = () => {
          const raw = inp.value.trim();
          if (!raw) return;
          const url = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
          const label = url.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
          SITES.unshift({ name: label, url, label });
          inp.value = '';
          rebuild();
        };
        extraControls.append(inp, addBtn);
      }

      return () => { cleanups.splice(0).forEach((fn) => fn()); wrap.remove(); };
    },
  },

  // 12. Featured Works Gallery (1:1 3D Diagonal Flip-Scroll Cards: rotateX 40° + tiltZ 14° + Works heading)
  {
    id: 'featured-works-gallery',
    name: 'Featured Works Gallery (3D Flip Scroll)',
    category: 'scroll',
    catLabel: 'Galería · Scroll 3D Diagonal 1:1',
    desc: 'Port 1:1 de Featured Works Gallery: tarjetas fullscreen con bordes redondeados (40px) que entran y salen con inclinación 3D diagonal (rotateX 40°, tiltZ 14°, travel 112%, parallax interno 9%) al hacer scroll con la rueda o táctil.',
    mount({ stage, extraControls }) {
      const SLIDES = [
        { num: '01', name: 'Franxu 3D Studio', c1: '#042f2e', c2: '#0f766e', c3: '#22d3ee', accent: '#67e8f9' },
        { num: '02', name: 'Homiot Smart IoT', c1: '#172554', c2: '#1d4ed8', c3: '#38bdf8', accent: '#bae6fd' },
        { num: '03', name: 'Golden Dunes', c1: '#451a03', c2: '#b45309', c3: '#fbbf24', accent: '#fef08a' },
        { num: '04', name: 'Ocean Velocity', c1: '#082f49', c2: '#0369a1', c3: '#38bdf8', accent: '#e0f2fe' },
        { num: '05', name: 'Obsidian Peak', c1: '#09090b', c2: '#3f3f46', c3: '#d4d4d8', accent: '#f4f4f5' },
        { num: '06', name: 'Crimson Motion', c1: '#450a0a', c2: '#991b1b', c3: '#f87171', accent: '#fecaca' },
      ];

      // Genera arte panorámico limpio para cada slide (sin dependencias externas)
      const makeSlideBg = (s, i) => {
        const c = document.createElement('canvas'); c.width = 1280; c.height = 760;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, c.width, c.height);
        g.addColorStop(0, s.c1); g.addColorStop(0.55, s.c2); g.addColorStop(1, s.c3);
        ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        // Horizontes / ondas arquitectónicas de alto contraste
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          const y0 = c.height * (0.42 + k * 0.14);
          ctx.moveTo(0, y0);
          ctx.bezierCurveTo(c.width * 0.3, y0 - 90 + i * 18, c.width * 0.7, y0 + 95 - k * 25, c.width, y0 - 20);
          ctx.lineTo(c.width, c.height); ctx.lineTo(0, c.height); ctx.closePath();
          ctx.fillStyle = k % 2 === 0 ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.08)';
          ctx.fill();
        }
        const rg = ctx.createRadialGradient(c.width * 0.5, c.height * 0.35, 10, c.width * 0.5, c.height * 0.35, 420);
        rg.addColorStop(0, s.accent + '66'); rg.addColorStop(1, 'transparent');
        ctx.fillStyle = rg; ctx.fillRect(0, 0, c.width, c.height);
        return c.toDataURL('image/jpeg', 0.88);
      };

      let targetP = 0.6, curP = 0.6;
      const maxP = SLIDES.length;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:#000;overflow:hidden;perspective:1000px;perspective-origin:50% 50%;';

      const heading = document.createElement('div');
      heading.style.cssText = 'position:absolute;top:10%;left:6%;z-index:5;font-family:Inter,system-ui,sans-serif;font-weight:800;font-size:clamp(58px,13vw,156px);letter-spacing:-0.04em;color:#ffffff;line-height:0.95;pointer-events:none;will-change:transform,opacity;';
      heading.textContent = 'Works';
      wrap.appendChild(heading);

      const cardEls = SLIDES.map((s, i) => {
        const card = document.createElement('div');
        card.style.cssText = 'position:absolute;inset:0;border-radius:40px;overflow:hidden;transform-style:preserve-3d;will-change:transform,opacity;box-shadow:0 30px 90px rgba(0,0,0,0.85);';
        const img = document.createElement('img');
        img.src = makeSlideBg(s, i);
        img.alt = s.name;
        img.style.cssText = 'position:absolute;inset:-9% 0;width:100%;height:118%;object-fit:cover;display:block;will-change:transform;';
        const vig = document.createElement('div');
        vig.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 40%,rgba(0,0,0,0.42) 100%),linear-gradient(to top,rgba(0,0,0,0.68) 0%,transparent 35%);pointer-events:none;';
        const cap = document.createElement('div');
        cap.style.cssText = 'position:absolute;left:50%;bottom:8%;transform:translateX(-50%);display:flex;align-items:baseline;gap:10px;white-space:nowrap;pointer-events:none;';
        cap.innerHTML = `<span style="font-size:clamp(13px,1.4vw,17px);font-weight:600;color:rgba(255,255,255,0.58);font-family:monospace;">©${s.num}</span><span style="font-size:clamp(22px,3vw,36px);font-weight:600;color:rgba(255,255,255,0.9);letter-spacing:-0.02em;">${s.name}</span>`;
        card.append(img, vig, cap);
        wrap.appendChild(card);
        return { card, img };
      });

      const hint = document.createElement('div');
      hint.className = 'no-pointer';
      hint.style.cssText = 'position:absolute;top:24px;left:50%;transform:translateX(-50%);font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:rgba(255,255,255,0.5);z-index:20;';
      hint.textContent = 'HAZ SCROLL CON LA RUEDA PARA DESPLAZAR LAS OBRAS';
      wrap.appendChild(hint);
      stage.appendChild(wrap);

      let slider = null;
      let auto = false;
      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        auto = false;
        targetP = Math.max(0, Math.min(maxP, targetP + e.deltaY * 0.0014));
        if (slider) slider.value = targetP.toFixed(2);
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      if (extraControls) {
        slider = document.createElement('input');
        slider.type = 'range'; slider.min = '0'; slider.max = String(maxP); slider.step = '0.01'; slider.value = String(targetP);
        slider.oninput = () => { auto = false; targetP = parseFloat(slider.value); };
        const aBtn = document.createElement('button'); aBtn.textContent = '▶ Auto-Scroll';
        aBtn.onclick = () => { auto = !auto; aBtn.classList.toggle('active', auto); aBtn.textContent = auto ? '⏸ Pausar' : '▶ Auto-Scroll'; };
        extraControls.append(slider, aBtn);
      }

      let raf = 0;
      const loop = () => {
        if (auto) {
          targetP += 0.008;
          if (targetP > maxP) targetP = 0;
          if (slider) slider.value = targetP.toFixed(2);
        }
        curP += (targetP - curP) * 0.1;

        // Titular "Works" sube y se desvanece cuando entra la primera tarjeta
        const hOp = Math.max(0, 1 - curP * 1.45);
        heading.style.opacity = String(hOp);
        heading.style.transform = `translate3d(0, ${-curP * 160}px, 0)`;

        // Parámetros exactos: rotateX 40°, tiltZ 14°, travel 112%, edgeScale 0.14, revealParallax 9%
        cardEls.forEach(({ card, img }, i) => {
          const d = (i + 1) - curP; // 0 = centrada en pantalla, +1 = abajo entrando, -1 = arriba saliendo
          const absD = Math.abs(d);
          if (absD > 1.65) { card.style.opacity = '0'; card.style.pointerEvents = 'none'; return; }
          const clamped = Math.max(-1.3, Math.min(1.3, d));
          const yPct = clamped * 112;
          const rotX = -clamped * 40;
          const tiltZ = clamped * 14;
          const sc = 1 - Math.min(1, absD) * 0.14;
          const op = Math.max(0, 1 - Math.max(0, absD - 0.95) * 1.6);
          card.style.opacity = String(op);
          card.style.zIndex = String(20 - Math.round(absD * 10));
          card.style.transform = `translate3d(0, ${yPct}%, 0) rotateX(${rotX}deg) rotateZ(${tiltZ}deg) scale(${sc})`;
          img.style.transform = `translate3d(0, ${-clamped * 9}%, 0)`;
        });

        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },

  // 13. Parallax Gallery Pro (1:1 Visual Story: split card 44/56 + 10 nodos flotantes con paralaje Z)
  {
    id: 'parallax-gallery-pro',
    name: 'Parallax Gallery Pro (Visual Story)',
    category: 'scroll',
    catLabel: 'Galería · Clúster Paralaje 1:1',
    desc: 'Port 1:1 de Parallax Gallery Pro (Visual Story): tarjeta dividida con 10 nodos flotantes en profundidad Z con paralaje al cursor a la izquierda y visor editorial a pantalla dividida con crossfade, tipografía serif y dots a la derecha.',
    mount({ stage }) {
      // Coordenadas exactas (x, y, z, sizeMultiplier) del componente original
      const NODES = [
        { x: 0.58, y: 0.14, z: 0.72, sm: 1.18 },
        { x: 0.32, y: 0.86, z: 0.68, sm: 1.07 },
        { x: 0.48, y: 0.50, z: 0.72, sm: 1.18 },
        { x: 0.18, y: 0.25, z: 0.62, sm: 0.98 },
        { x: 0.74, y: 0.76, z: 0.68, sm: 1.07 },
        { x: 0.18, y: 0.58, z: 0.62, sm: 0.98 },
        { x: 0.72, y: 0.52, z: 0.54, sm: 0.90 },
        { x: 0.75, y: 0.26, z: 0.54, sm: 0.90 },
        { x: 0.42, y: 0.33, z: 0.48, sm: 0.80 },
        { x: 0.28, y: 0.70, z: 0.48, sm: 0.80 },
      ];
      const CHAPTERS = [
        { title: 'Golden Hour', body: 'La luz que te hace frenar. La que te hace querer quedarte.', c1: '#831843', c2: '#be185d', c3: '#fda4af', accent: '#fbcfe8' },
        { title: 'Quiet Motion', body: 'Todo ya está ocurriendo en pantalla. Solo faltaba notarlo.', c1: '#1e3a8a', c2: '#6d28d9', c3: '#f43f5e', accent: '#c4b5fd' },
        { title: 'Franxu 3D Lab', body: 'Shaders WebGL, física fluida y dirección de arte sin clichés.', c1: '#064e3b', c2: '#0f766e', c3: '#34d399', accent: '#a7f3d0' },
        { title: 'In Between', body: 'Ni el principio ni el final. El instante donde todo encaja.', c1: '#1e1b4b', c2: '#4338ca', c3: '#a5b4fc', accent: '#e0e7ff' },
        { title: 'Solar Amber', body: 'Contraste cálido y geometría editorial calibrada al píxel.', c1: '#78350f', c2: '#b45309', c3: '#fcd34d', accent: '#fef08a' },
        { title: 'Soft Focus', body: 'Lo que casi pasaste por alto era lo más importante.', c1: '#111827', c2: '#374151', c3: '#9ca3af', accent: '#e5e7eb' },
        { title: 'Obsidian Silk', body: 'Superficies oscuras de lujo con brillo especular sutil.', c1: '#09090b', c2: '#27272a', c3: '#d4af37', accent: '#fde68a' },
        { title: 'Arctic Glass', body: 'Transparencia líquida y calma visual en 60 FPS.', c1: '#0c4a6e', c2: '#0284c7', c3: '#7dd3fc', accent: '#e0f2fe' },
        { title: 'Crimson Pulse', body: 'Tipografía brutalista y energía cinematográfica en movimiento.', c1: '#450a0a', c2: '#991b1b', c3: '#f87171', accent: '#fecaca' },
        { title: 'Make It Easy', body: 'Complejidad técnica invisible; experiencia natural para el usuario.', c1: '#14532d', c2: '#15803d', c3: '#86efac', accent: '#dcfce7' },
      ];

      // Genera arte visual rico en dataURL para cada capítulo (sin depender de imágenes externas)
      const makeArtUrl = (ch, idx) => {
        const c = document.createElement('canvas'); c.width = 720; c.height = 640;
        const ctx = c.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, c.width, c.height);
        g.addColorStop(0, ch.c1); g.addColorStop(0.55, ch.c2); g.addColorStop(1, ch.c3);
        ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
        // Formas orgánicas escultóricas
        for (let k = 0; k < 3; k++) {
          const rx = (0.28 + ((idx * 17 + k * 29) % 48) / 100) * c.width;
          const ry = (0.25 + ((idx * 23 + k * 31) % 45) / 100) * c.height;
          const rad = 140 + k * 75;
          const rg = ctx.createRadialGradient(rx, ry, 8, rx, ry, rad);
          rg.addColorStop(0, ch.accent + 'aa'); rg.addColorStop(1, 'transparent');
          ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(rx, ry, rad, 0, Math.PI * 2); ctx.fill();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(c.width * 0.52, c.height * 0.44, 150 + (idx % 3) * 28, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.font = '800 180px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(idx + 1).padStart(2, '0'), c.width * 0.52, c.height * 0.46);
        return c.toDataURL('image/jpeg', 0.88);
      };
      const urls = CHAPTERS.map((ch, i) => makeArtUrl(ch, i));

      let active = 2;
      let mx = 0, my = 0, cmx = 0, cmy = 0;

      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#18181b 0%,#05070b 75%);display:flex;align-items:center;justify-content:center;padding:24px;';

      const card = document.createElement('div');
      const isMob = innerWidth < 760;
      card.style.cssText = `position:relative;width:min(92vw,960px);height:min(74vh,560px);border-radius:20px;border:1px solid rgba(255,255,255,0.18);background:#101114;overflow:hidden;display:flex;flex-direction:${isMob ? 'column' : 'row'};box-shadow:0 40px 100px rgba(0,0,0,0.72);`;

      const left = document.createElement('div');
      left.style.cssText = `position:relative;flex:0 0 ${isMob ? '46%' : '44%'};background:#121316;border-${isMob ? 'bottom' : 'right'}:1px solid rgba(255,255,255,0.1);overflow:hidden;`;

      const right = document.createElement('div');
      right.style.cssText = 'position:relative;flex:1;overflow:hidden;background:#090a0d;';
      right.innerHTML = `
        <img id="pgImg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 0.45s ease,transform 0.65s cubic-bezier(0.22,1,0.36,1);" />
        <div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 0%,transparent 35%,rgba(0,0,0,0.22) 56%,rgba(0,0,0,0.82) 100%);pointer-events:none;"></div>
        <div style="position:absolute;left:0;right:0;bottom:0;padding:0 32px 34px;pointer-events:none;">
          <h2 id="pgTitle" style="margin:0 0 8px;font-family:Georgia,serif;font-size:clamp(24px,3.2vw,38px);font-weight:400;line-height:1.1;color:rgba(255,255,255,0.97);text-shadow:0 2px 14px rgba(0,0,0,0.5);"></h2>
          <p id="pgBody" style="margin:0;font-size:14px;line-height:1.6;color:rgba(255,255,255,0.78);text-shadow:0 1px 8px rgba(0,0,0,0.7);max-width:420px;"></p>
        </div>
        <div id="pgDots" style="position:absolute;bottom:18px;right:20px;display:flex;gap:7px;z-index:10;"></div>
      `;

      card.append(left, right);
      wrap.appendChild(card);
      stage.appendChild(wrap);

      const imgEl = right.querySelector('#pgImg');
      const titleEl = right.querySelector('#pgTitle');
      const bodyEl = right.querySelector('#pgBody');
      const dotsEl = right.querySelector('#pgDots');

      const baseSize = isMob ? 54 : 78;
      const nodeEls = NODES.map((n, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const sz = Math.round(baseSize * n.sm);
        btn.style.cssText = `position:absolute;left:${n.x * 100}%;top:${n.y * 100}%;width:${sz}px;height:${sz}px;margin:${-sz / 2}px 0 0 ${-sz / 2}px;border-radius:16px;padding:0;overflow:hidden;cursor:pointer;border:1.5px solid rgba(255,255,255,0.45);background:#18181b;box-shadow:0 14px 32px rgba(0,0,0,0.55);transition:border-color 0.25s,box-shadow 0.25s,filter 0.25s;`;
        btn.innerHTML = `<img src="${urls[i]}" alt="${CHAPTERS[i].title}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;" />`;
        btn.onclick = () => select(i);
        left.appendChild(btn);
        return btn;
      });

      const dotEls = CHAPTERS.map((ch, i) => {
        const d = document.createElement('button');
        d.type = 'button';
        d.ariaLabel = ch.title;
        d.style.cssText = 'width:7px;height:7px;border-radius:50%;border:none;padding:0;cursor:pointer;transition:transform 0.2s,background 0.2s;';
        d.onclick = () => select(i);
        dotsEl.appendChild(d);
        return d;
      });

      function select(i) {
        active = i;
        imgEl.style.opacity = '0.25';
        imgEl.style.transform = 'scale(1.04)';
        setTimeout(() => {
          imgEl.src = urls[i];
          imgEl.style.opacity = '1';
          imgEl.style.transform = 'scale(1)';
        }, 90);
        titleEl.textContent = CHAPTERS[i].title;
        bodyEl.textContent = CHAPTERS[i].body;
        nodeEls.forEach((b, k) => {
          const isAct = k === i;
          b.style.borderColor = isAct ? '#ffffff' : 'rgba(255,255,255,0.38)';
          b.style.borderWidth = isAct ? '2.5px' : '1px';
          b.style.boxShadow = isAct ? '0 0 0 4px rgba(255,255,255,0.18), 0 20px 44px rgba(0,0,0,0.75)' : '0 12px 26px rgba(0,0,0,0.5)';
          b.style.zIndex = String(isAct ? 30 : Math.round(NODES[k].z * 20));
          b.style.filter = isAct ? 'brightness(1.08)' : 'brightness(0.86)';
        });
        dotEls.forEach((d, k) => {
          d.style.background = k === i ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.28)';
          d.style.transform = k === i ? 'scale(1.4)' : 'scale(1)';
        });
      }
      select(2);

      const onMove = (e) => {
        const r = left.getBoundingClientRect();
        mx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2));
        my = Math.max(-1, Math.min(1, ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2));
      };
      card.addEventListener('mousemove', onMove);

      let raf = 0;
      const loop = () => {
        cmx += (mx - cmx) * 0.08;
        cmy += (my - cmy) * 0.08;
        nodeEls.forEach((b, i) => {
          const n = NODES[i];
          const px = cmx * 34 * n.z;
          const py = cmy * 30 * n.z;
          const sc = i === active ? 1.16 : 1.0;
          b.style.transform = `translate3d(${px}px, ${py}px, 0) scale(${sc})`;
        });
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); card.removeEventListener('mousemove', onMove); wrap.remove(); };
    },
  },

  // 14. Coverflow 3D Gallery (clásico Coverflow 3D con rotateY + perspectiva + clic/rueda)
  {
    id: 'coverflow-3d-gallery',
    name: 'Coverflow 3D Gallery',
    category: 'scroll',
    catLabel: 'Galería · Coverflow 3D',
    desc: 'Galería Coverflow 3D con perspectiva real, rotación lateral rotateY(±48deg), reflejo sutil y navegación por clic o rueda del ratón.',
    mount({ stage }) {
      let target = 2, cur = 2;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 60%,#111827,#05070b 72%);display:flex;align-items:center;justify-content:center;perspective:1100px;overflow:hidden;';
      const deck = document.createElement('div');
      deck.style.cssText = 'position:relative;width:100%;height:340px;transform-style:preserve-3d;';
      wrap.appendChild(deck);
      stage.appendChild(wrap);

      const cards = PROJECTS.map((p, i) => {
        const el = document.createElement('div');
        el.style.cssText = `position:absolute;left:50%;top:50%;width:240px;height:300px;margin:-150px 0 0 -120px;border-radius:18px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;box-shadow:0 30px 70px rgba(0,0,0,0.65);${cardStyle(p)}`;
        el.innerHTML = `<span style="font-size:11px;font-family:monospace;color:${p.accent};">SLIDE ${p.id}</span><div><div style="font-size:24px;font-weight:900;color:#fff;">${p.title}</div><div style="font-size:12px;color:rgba(255,255,255,0.75);margin-top:4px;">${p.cat}</div></div>`;
        el.onclick = () => { target = i; };
        deck.appendChild(el);
        return el;
      });

      const onWheel = (e) => {
        if (e.target.closest('aside')) return;
        e.preventDefault();
        target = Math.max(0, Math.min(PROJECTS.length - 1, target + Math.sign(e.deltaY) * 0.5));
      };
      stage.addEventListener('wheel', onWheel, { passive: false });

      let raf = 0;
      const loop = () => {
        cur += (target - cur) * 0.11;
        cards.forEach((el, i) => {
          const d = i - cur;
          const absD = Math.abs(d);
          const x = d * 170;
          const z = -absD * 130;
          const rotY = Math.max(-52, Math.min(52, -d * 38));
          el.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg) scale(${Math.max(0.75, 1 - absD * 0.08)})`;
          el.style.zIndex = String(50 - Math.round(absD * 10));
          el.style.opacity = String(Math.max(0.25, 1 - absD * 0.25));
        });
        raf = requestAnimationFrame(loop);
      };
      loop();
      return () => { cancelAnimationFrame(raf); stage.removeEventListener('wheel', onWheel); wrap.remove(); };
    },
  },
];
