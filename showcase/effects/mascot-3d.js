// 1:1 3D Interactive Mascots (Pip, Puff, Botty, Spook) — Three.js + Custom GLSL Shaders
// Exact procedural geometries, blinking eyes, squash-and-stretch wobble, 3s idle sleep & projected chat bubble.
import * as THREE from 'three';

const COMMON_VS = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
void main() {
  vUv = uv;
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  vec4 viewSpacePos = modelViewMatrix * vec4(position, 1.0);
  vViewDir = normalize(-viewSpacePos.xyz);
  gl_Position = projectionMatrix * viewSpacePos;
}`;

const PUFF_FS = `
uniform vec3 colorCenter;
uniform vec3 colorEdge;
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vViewDir);
  float rim = 1.0 - max(dot(n, v), 0.0);
  float mixFactor = pow(smoothstep(0.15, 0.85, rim), 1.2);
  vec3 col = mix(colorCenter, colorEdge, mixFactor);
  vec3 l = normalize(vec3(0.2, 1.0, 0.8));
  vec3 h = normalize(l + v);
  float spec = pow(max(dot(n, h), 0.0), 60.0);
  col += vec3(1.0) * spec * 0.6;
  gl_FragColor = vec4(col, 1.0);
}`;

const BOTTY_VS = `
uniform float uTime;
varying vec3 vNormal;
varying float vHeight;
varying vec3 vViewDir;
void main() {
  vec3 pos = position;
  if (pos.y < -0.95) {
    float tailT = (abs(pos.y) - 0.95) / 0.6;
    pos.x += sin(uTime * 5.0) * (tailT * tailT) * 0.12;
  }
  vNormal = normalize(normalMatrix * normalize(pos));
  vHeight = pos.y;
  vec4 viewSpacePos = modelViewMatrix * vec4(pos, 1.0);
  vViewDir = normalize(-viewSpacePos.xyz);
  gl_Position = projectionMatrix * viewSpacePos;
}`;

const BOTTY_FS = `
uniform vec3 colorTop;
uniform vec3 colorBottom;
varying vec3 vNormal;
varying float vHeight;
varying vec3 vViewDir;
void main() {
  float h = clamp((vHeight + 1.15) / 2.3, 0.0, 1.0);
  vec3 col = mix(colorBottom, colorTop, smoothstep(0.15, 0.85, h));
  float rim = smoothstep(0.5, 1.0, 1.0 - max(dot(normalize(vNormal), normalize(vViewDir)), 0.0));
  col += vec3(1.0) * rim * 0.45;
  gl_FragColor = vec4(col, 1.0);
}`;

const PIP_VS = `
uniform vec2 uCurve;
uniform vec3 uLocalOffset;
uniform vec3 uLocalScale;
uniform float uTime;
varying vec3 vFakeNormal;
varying float vHeight;
varying vec3 vViewDir;
void main() {
  vec3 pos = position;
  if (pos.y > 0.0) {
    float t = pos.y / 1.5;
    float curveStrength = (pos.y * pos.y) * 0.25;
    pos.x += curveStrength * uCurve.x;
    pos.z += curveStrength * uCurve.y;
    pos.x += sin(t * 3.14 - uTime * 3.5) * (t * t * 0.12);
    pos.z += cos(t * 2.5 - uTime * 2.8) * (t * t * 0.08);
  }
  vec3 groupPos = (pos * uLocalScale) + uLocalOffset;
  vFakeNormal = normalize(normalMatrix * normalize(vec3(groupPos.x, groupPos.y * 0.8, groupPos.z)));
  vHeight = groupPos.y;
  vec4 viewSpacePos = modelViewMatrix * vec4(pos, 1.0);
  vViewDir = normalize(-viewSpacePos.xyz);
  gl_Position = projectionMatrix * viewSpacePos;
}`;

const PIP_FS = `
uniform vec3 colorBottom;
uniform vec3 colorMiddle;
uniform vec3 colorTop;
varying vec3 vFakeNormal;
varying float vHeight;
varying vec3 vViewDir;
void main() {
  float h = clamp((vHeight + 1.0) / 2.5, 0.0, 1.0);
  vec3 col = mix(mix(colorBottom, colorMiddle, smoothstep(0.0, 0.45, h)), colorTop, smoothstep(0.45, 0.95, h));
  float rim = smoothstep(0.4, 1.0, 1.0 - max(dot(normalize(vFakeNormal), normalize(vViewDir)), 0.0));
  col += vec3(1.0, 0.85, 0.4) * rim * 0.55;
  gl_FragColor = vec4(col, 1.0);
}`;

const SPOOK_FS = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(vViewDir);
  vec3 pink = vec3(1.0, 0.75, 0.85);
  vec3 yellow = vec3(1.0, 0.95, 0.6);
  vec3 green = vec3(0.6, 1.0, 0.8);
  vec3 blue = vec3(0.6, 0.8, 1.0);
  float mixX = clamp((vLocalPos.x + 1.0) / 2.0, 0.0, 1.0);
  float mixY = clamp((vLocalPos.y + 1.0) / 2.0, 0.0, 1.0);
  vec3 c1 = mix(pink, yellow, smoothstep(0.1, 0.6, mixX));
  vec3 c2 = mix(green, blue, smoothstep(0.4, 0.9, mixX));
  vec3 col = mix(c1, c2, smoothstep(0.2, 0.8, mixY));
  float rim = 1.0 - max(dot(n, v), 0.0);
  col = mix(vec3(1.0), col, smoothstep(0.0, 0.7, rim));
  vec3 l = normalize(vec3(0.5, 1.0, 0.8));
  vec3 h = normalize(l + v);
  float spec = pow(max(dot(n, h), 0.0), 40.0);
  col += vec3(1.0) * spec * 0.4;
  gl_FragColor = vec4(col, 1.0);
}`;

function makePuffGeo() {
  const geo = new THREE.SphereGeometry(1, 96, 96);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const a = Math.atan2(v.y, v.x);
    const f = Math.pow(1 - Math.abs(v.z), 1.5);
    const w = Math.cos(a * 8) * 0.12;
    v.x += Math.cos(a) * w * f;
    v.y += Math.sin(a) * w * f;
    v.z *= 0.4;
    v.x *= 1.05;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makePipGeo() {
  const pts = [];
  for (let i = 0; i <= 80; i++) {
    const y = -1 + (i / 80) * 2.5;
    const r = y < 0 ? Math.sqrt(Math.max(0, 1 - y * y)) : Math.pow(1 - Math.pow(y / 1.5, 2), 1.5);
    pts.push(new THREE.Vector2(r, y));
  }
  return new THREE.LatheGeometry(pts, 96);
}

function makeBottyGeo() {
  const geo = new THREE.SphereGeometry(1, 96, 96);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  const r = 0.55, tAz = Math.PI / 2 - 0.65, tPol = Math.PI - 0.35;
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const az = Math.atan2(v.z, v.x);
    const pol = Math.acos(Math.max(-1, Math.min(1, v.y)));
    const sq = 1 / (Math.pow(Math.pow(Math.abs(v.x), 4) + Math.pow(Math.abs(v.y), 4) + Math.pow(Math.abs(v.z), 4), 0.25) * r + (1 - r));
    v.multiplyScalar(sq);
    v.x *= 1.2; v.y *= 1.05; v.z *= 0.85;
    const d = Math.hypot((az - tAz) * Math.sin(pol) * 1.2, pol - tPol);
    if (d < 0.5) {
      const k = Math.pow(1 - d / 0.5, 2) * 0.45;
      v.x += k * Math.cos(tAz) * 1.5;
      v.y -= k;
      v.z += k * Math.sin(tAz) * 0.2;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeSpookGeo() {
  const geo = new THREE.SphereGeometry(1, 96, 96, 0, Math.PI * 2, 0, Math.PI - 0.5);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (v.y < 0) {
      const a = Math.atan2(v.z, v.x);
      const w = Math.cos(a * 5) * 0.15;
      const t = Math.abs(v.y) / Math.abs(Math.cos(Math.PI - 0.5));
      v.y += w * Math.pow(t, 3);
      v.x += v.x * t * t * 0.1;
      v.z += v.z * t * t * 0.1;
    }
    v.x *= 1.15; v.y *= 1.3; v.z *= 1.15;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeStarGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0.5);
  sh.quadraticCurveTo(0.1, 0.1, 0.5, 0);
  sh.quadraticCurveTo(0.1, -0.1, 0, -0.5);
  sh.quadraticCurveTo(-0.1, -0.1, -0.5, 0);
  sh.quadraticCurveTo(-0.1, 0.1, 0, 0.5);
  return new THREE.ShapeGeometry(sh);
}

const MASCOTS = {
  pip: { label: 'Pip', accent: '#ff4000', bubble: 'I talk too 😉', offX: 1.25, offY: 1.55 },
  puff: { label: 'Puff', accent: '#2a41fa', bubble: 'Hi 👋, I am Puff. Please hire me.', offX: 1.7, offY: 1.45 },
  botty: { label: 'Botty', accent: '#3c64fa', bubble: "BTW I am Botty, I don't care. 😑", offX: 1.35, offY: 1.45 },
  spook: { label: 'Spook', accent: '#34d399', bubble: 'Spook here ✌️, I am innocent 🥺', offX: 1.35, offY: 1.55 },
};

export const MASCOT_3D_EFFECT = {
  id: 'mascot-3d-companion',
  name: '3D Mascot Companion (Pip / Puff / Botty / Spook)',
  category: 'cursors',
  catLabel: 'Cursor & Widget · 3D Three.js 1:1',
  desc: 'Port 1:1 de las 4 mascotas 3D interactivas en Three.js (Pip, Puff, Botty y Spook) con geometrías procedurales, shaders GLSL, parpadeo, rebote squash-and-stretch, bocadillo proyectado y modo siesta Zzz a los 3s.',
  mount({ stage, extraControls }) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 45%, #161820 0%, #090a0e 76%);overflow:hidden;user-select:none;font-family:Inter,system-ui,-apple-system,sans-serif;';

    // Top pill mascot switcher (mirrors original floating nav)
    const nav = document.createElement('div');
    nav.style.cssText = 'position:absolute;top:72px;left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:5px;border-radius:14px;background:rgba(20,22,28,0.78);border:1px solid rgba(255,255,255,0.14);backdrop-filter:blur(16px);z-index:20;max-width:calc(100vw - 24px);';

    // Floating 3D-projected chat bubble
    const bubbleWrap = document.createElement('div');
    bubbleWrap.style.cssText = 'position:absolute;top:0;left:0;pointer-events:none;z-index:15;will-change:transform;';
    const bubbleCard = document.createElement('div');
    bubbleCard.style.cssText = 'position:relative;background:#ffffff;color:#111827;padding:12px 22px;border-radius:24px;box-shadow:0 14px 34px rgba(0,0,0,0.22),0 4px 10px rgba(0,0,0,0.08);font-weight:600;font-size:14px;white-space:nowrap;display:flex;align-items:center;justify-content:center;';
    const bubbleTxt = document.createElement('span');
    const bubbleTail = document.createElement('div');
    bubbleTail.style.cssText = 'position:absolute;bottom:-7px;left:24px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid #ffffff;';
    bubbleCard.append(bubbleTxt, bubbleTail);
    bubbleWrap.appendChild(bubbleCard);

    wrap.append(nav, bubbleWrap);
    stage.appendChild(wrap);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, Math.max(1, innerWidth) / Math.max(1, innerHeight), 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(innerWidth, innerHeight);
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
    wrap.prepend(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.2));
    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(2, 5, 5);
    scene.add(dirLight);

    const root = new THREE.Group();
    scene.add(root);

    let activeType = 'pip';
    let eyes = [];
    let timeUniforms = [];
    let starMesh = null;
    let geos = [];
    let mats = [];

    function clearMascot() {
      while (root.children.length) root.remove(root.children[0]);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      geos = []; mats = []; eyes = []; timeUniforms = []; starMesh = null;
    }

    function buildMascot(type) {
      clearMascot();
      activeType = type;
      const cfg = MASCOTS[type];
      bubbleTxt.textContent = cfg.bubble;

      if (type === 'pip') {
        const g = makePipGeo(); geos.push(g);
        const shared = {
          colorBottom: { value: new THREE.Color('#FFD700') },
          colorMiddle: { value: new THREE.Color('#FF5500') },
          colorTop: { value: new THREE.Color('#FF2244') },
          uTime: { value: 0 },
        };
        timeUniforms.push(shared.uTime);
        const addLobe = (cx, ox, oy, sx, sy, sz) => {
          const m = new THREE.ShaderMaterial({
            vertexShader: PIP_VS, fragmentShader: PIP_FS,
            uniforms: { ...shared, uCurve: { value: new THREE.Vector2(cx, 0) }, uLocalOffset: { value: new THREE.Vector3(ox, oy, 0) }, uLocalScale: { value: new THREE.Vector3(sx, sy, sz) } },
          });
          mats.push(m);
          const mesh = new THREE.Mesh(g, m);
          mesh.position.set(ox, oy, 0);
          mesh.scale.set(sx, sy, sz);
          root.add(mesh);
        };
        addLobe(0, 0, 0, 1, 1, 1);
        addLobe(-1.8, -0.62, 0.25, 0.4, 0.65, 0.4);
        addLobe(1.8, 0.62, 0.2, 0.35, 0.55, 0.35);

        const eyeGeo = new THREE.SphereGeometry(0.09, 32, 32);
        const hlGeo = new THREE.SphereGeometry(0.025, 16, 16);
        const mouthGeo = new THREE.SphereGeometry(0.04, 24, 24);
        geos.push(eyeGeo, hlGeo, mouthGeo);
        const eyeMat = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.1, metalness: 0.1 });
        const hlMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const mouthMat = new THREE.MeshStandardMaterial({ color: 0x2a0800, roughness: 0.6 });
        mats.push(eyeMat, hlMat, mouthMat);

        [-1, 1].forEach((s) => {
          const e = new THREE.Mesh(eyeGeo, eyeMat);
          e.scale.set(1, 1.4, 2);
          e.position.set(s * 0.35, -0.05, 0.85);
          e.rotation.set(0, s * 0.15, -s * 0.05);
          e.userData.origScaleY = 1.4;
          const hl = new THREE.Mesh(hlGeo, hlMat);
          hl.scale.set(1, 1 / 1.4, 0.5);
          hl.position.set(0.035, 0.04, 0.075);
          e.add(hl);
          root.add(e);
          eyes.push(e);
        });
        const mouth = new THREE.Mesh(mouthGeo, mouthMat);
        mouth.scale.set(1, 0.5, 1);
        mouth.position.set(0, -0.22, 0.96);
        root.add(mouth);
      } else if (type === 'puff') {
        const g = makePuffGeo(); geos.push(g);
        const m = new THREE.ShaderMaterial({
          vertexShader: COMMON_VS, fragmentShader: PUFF_FS,
          uniforms: { colorCenter: { value: new THREE.Color('#FFFFFF') }, colorEdge: { value: new THREE.Color('#3A64FF') } },
        });
        mats.push(m);
        root.add(new THREE.Mesh(g, m));

        const eg = new THREE.SphereGeometry(0.08, 32, 32); geos.push(eg);
        const em = new THREE.MeshBasicMaterial({ color: '#111111' }); mats.push(em);
        [-0.22, 0.22].forEach((x) => {
          const e = new THREE.Mesh(eg, em);
          e.scale.set(0.9, 1.8, 0.4);
          e.position.set(x, 0, 0.38);
          e.userData.origScaleY = 1.8;
          root.add(e);
          eyes.push(e);
        });
      } else if (type === 'botty') {
        const g = makeBottyGeo(); geos.push(g);
        const uTime = { value: 0 };
        timeUniforms.push(uTime);
        const m = new THREE.ShaderMaterial({
          vertexShader: BOTTY_VS, fragmentShader: BOTTY_FS,
          uniforms: { colorTop: { value: new THREE.Color('#6EA8FF') }, colorBottom: { value: new THREE.Color('#2A7DFF') }, uTime },
        });
        mats.push(m);
        root.add(new THREE.Mesh(g, m));

        const eg = new THREE.CapsuleGeometry(0.14, 0.38, 16, 24); geos.push(eg);
        const em = new THREE.MeshBasicMaterial({ color: '#FFFFFF' }); mats.push(em);
        [-0.35, 0.35].forEach((x) => {
          const e = new THREE.Mesh(eg, em);
          e.position.set(x, 0.05, 0.82);
          e.userData.origScaleY = 1;
          root.add(e);
          eyes.push(e);
        });
      } else {
        const g = makeSpookGeo(); geos.push(g);
        const m = new THREE.ShaderMaterial({ vertexShader: COMMON_VS, fragmentShader: SPOOK_FS, side: THREE.DoubleSide });
        mats.push(m);
        root.add(new THREE.Mesh(g, m));

        const eg = new THREE.SphereGeometry(0.18, 32, 32); geos.push(eg);
        const em = new THREE.MeshBasicMaterial({ color: '#111111' }); mats.push(em);
        [-1, 1].forEach((s) => {
          const e = new THREE.Mesh(eg, em);
          e.scale.set(0.65, 1, 0.4);
          e.position.set(s * 0.35, 0.1, 1.05);
          e.rotation.z = -s * 0.1;
          e.userData.origScaleY = 1;
          root.add(e);
          eyes.push(e);
        });

        const sg = makeStarGeo(); geos.push(sg);
        const sm = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }); mats.push(sm);
        starMesh = new THREE.Mesh(sg, sm);
        starMesh.scale.set(0.35, 0.35, 0.35);
        starMesh.position.set(1.3, 1.1, 0.8);
        root.add(starMesh);
      }
      syncNav();
    }

    const navBtns = {};
    Object.entries(MASCOTS).forEach(([key, cfg]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = cfg.label;
      b.style.cssText = 'border:none;border-radius:10px;padding:8px 18px;font-size:14px;font-weight:600;cursor:pointer;transition:all 0.22s ease;';
      b.onclick = () => buildMascot(key);
      nav.appendChild(b);
      navBtns[key] = b;
    });

    function syncNav() {
      Object.entries(navBtns).forEach(([key, b]) => {
        const act = key === activeType;
        b.style.background = act ? MASCOTS[key].accent : 'rgba(255,255,255,0.08)';
        b.style.color = act ? (key === 'spook' ? '#090a0e' : '#ffffff') : '#d4d4d8';
      });
    }

    let lightMode = false;
    if (extraControls) {
      const thBtn = document.createElement('button');
      thBtn.textContent = '☀️ Fondo Blanco';
      thBtn.onclick = () => {
        lightMode = !lightMode;
        thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Blanco';
        thBtn.classList.toggle('active', lightMode);
        wrap.style.background = lightMode ? '#ffffff' : 'radial-gradient(circle at 50% 45%, #161820 0%, #090a0e 76%)';
        nav.style.background = lightMode ? 'rgba(255,255,255,0.88)' : 'rgba(20,22,28,0.72)';
        nav.style.borderColor = lightMode ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.14)';
        Object.entries(navBtns).forEach(([k, b]) => {
          if (k !== activeType) {
            b.style.background = lightMode ? '#e4e4e7' : 'rgba(255,255,255,0.08)';
            b.style.color = lightMode ? '#18181b' : '#d4d4d8';
          }
        });
      };
      extraControls.appendChild(thBtn);
    }

    buildMascot('pip');

    const pointer = { x: 0, y: 0 };
    let lastMove = performance.now();
    const updatePtr = (cx, cy) => {
      lastMove = performance.now();
      pointer.x = (cx - innerWidth / 2) / (innerWidth / 2);
      pointer.y = -((cy - innerHeight / 2) / (innerHeight / 2));
    };
    const onMove = (e) => updatePtr(e.clientX, e.clientY);
    const onTouch = (e) => { if (e.touches?.[0]) updatePtr(e.touches[0].clientX, e.touches[0].clientY); };
    const onResize = () => {
      camera.aspect = Math.max(1, innerWidth) / Math.max(1, innerHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('resize', onResize);

    const projVec = new THREE.Vector3();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      const t = now * 0.001;
      const idle = now - lastMove > 3000;
      const cfg = MASCOTS[activeType];
      const desiredTxt = idle ? 'Zzz... 💤' : cfg.bubble;
      if (bubbleTxt.textContent !== desiredTxt) bubbleTxt.textContent = desiredTxt;

      const blink = idle || t % 4 < 0.15 || t % 7 > 6.85 ? 0.1 : 1;
      eyes.forEach((e) => { e.scale.y += (e.userData.origScaleY * blink - e.scale.y) * 0.2; });
      timeUniforms.forEach((u) => { u.value = t; });
      if (starMesh) {
        starMesh.rotation.z = t * 1.5;
        starMesh.position.y = 1.1 + Math.sin(t * 3) * 0.1;
      }

      const scale = 0.62;
      const sy = 1 + Math.sin(t * 2) * (idle ? 0.035 : 0.02);
      const sxz = 1 - Math.sin(t * 2) * (idle ? 0.02 : 0.01);
      root.scale.set(scale * sxz, scale * sy, scale * sxz);

      const bob = Math.sin(t * 1.6) * 0.08;
      let tx = pointer.x * 2.4;
      let ty = pointer.y * 1.4 + bob;
      let ry = pointer.x * 0.6;
      let rx = -pointer.y * 0.4;
      if (idle) {
        tx = Math.sin(t * 0.8) * 0.45;
        ty = Math.cos(t * 0.6) * 0.3 + bob;
        ry = Math.sin(t * 0.5) * 0.3;
        rx = Math.cos(t * 0.4) * 0.1;
      }

      const spd = 0.055;
      root.position.x += (tx - root.position.x) * spd;
      root.position.y += (ty - root.position.y) * spd;
      const rz = -(tx - root.position.x) * 0.15;
      root.rotation.y += (ry - root.rotation.y) * (spd * 1.5);
      root.rotation.x += (rx - root.rotation.x) * (spd * 1.5);
      root.rotation.z += (rz - root.rotation.z) * (spd * 1.5);

      projVec.copy(root.position);
      projVec.x += cfg.offX * scale;
      projVec.y += cfg.offY * scale;
      projVec.project(camera);
      const bx = (projVec.x * 0.5 + 0.5) * innerWidth;
      const by = (projVec.y * -0.5 + 0.5) * innerHeight;
      bubbleWrap.style.transform = `translate3d(-50%, -100%, 0) translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 0)`;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('resize', onResize);
      clearMascot();
      scene.clear();
      renderer.forceContextLoss();
      renderer.dispose();
      wrap.remove();
    };
  },
};
