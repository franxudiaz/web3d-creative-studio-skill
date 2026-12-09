import * as THREE from 'three';
import { GPUComputationRenderer } from 'three/addons/misc/GPUComputationRenderer.js';

const PSRDNOISE3_GLSL = `
  vec4 permute(vec4 x) { vec4 xm = mod(x, 289.0); return mod(((xm * 34.0) + 10.0) * xm, 289.0); }
  float psrdnoise(vec3 x, vec3 period, float alpha, out vec3 gradient) {
    const mat3 M = mat3(0.0,1.0,1.0, 1.0,0.0,1.0, 1.0,1.0,0.0);
    const mat3 Mi = mat3(-0.5,0.5,0.5, 0.5,-0.5,0.5, 0.5,0.5,-0.5);
    vec3 uvw = M * x;
    vec3 i0 = floor(uvw), f0 = fract(uvw);
    vec3 g_ = step(f0.xyx, f0.yzz), l_ = 1.0 - g_;
    vec3 g = vec3(l_.z, g_.xy), l = vec3(l_.xy, g_.z);
    vec3 o1 = min(g, l), o2 = max(g, l);
    vec3 i1 = i0 + o1, i2 = i0 + o2, i3 = i0 + vec3(1.0);
    vec3 v0 = Mi*i0, v1 = Mi*i1, v2 = Mi*i2, v3 = Mi*i3;
    vec3 x0 = x-v0, x1 = x-v1, x2 = x-v2, x3 = x-v3;
    vec4 hash = permute(permute(permute(vec4(i0.z,i1.z,i2.z,i3.z)) + vec4(i0.y,i1.y,i2.y,i3.y)) + vec4(i0.x,i1.x,i2.x,i3.x));
    vec4 theta = hash * 3.883222077, sz = hash * -0.006920415 + 0.996539792, psi = hash * 0.108705628;
    vec4 Ct = cos(theta), St = sin(theta), sz_prime = sqrt(1.0 - sz*sz);
    vec4 gx, gy, gz;
    if (alpha != 0.0) {
      vec4 Sp = sin(psi), Cp = cos(psi), px = Ct*sz_prime, py = St*sz_prime, pz = sz;
      vec4 Ctp = St*Sp - Ct*Cp;
      vec4 qx = mix(Ctp*St, Sp, sz), qy = mix(-Ctp*Ct, Cp, sz), qz = -(py*Cp + px*Sp);
      vec4 Sa = vec4(sin(alpha)), Ca = vec4(cos(alpha));
      gx = Ca*px + Sa*qx; gy = Ca*py + Sa*qy; gz = Ca*pz + Sa*qz;
    } else { gx = Ct*sz_prime; gy = St*sz_prime; gz = sz; }
    vec3 g0 = vec3(gx.x,gy.x,gz.x), g1 = vec3(gx.y,gy.y,gz.y), g2 = vec3(gx.z,gy.z,gz.z), g3 = vec3(gx.w,gy.w,gz.w);
    vec4 w = max(0.5 - vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)), 0.0);
    vec4 w2 = w*w, w3 = w2*w;
    vec4 gdotx = vec4(dot(g0,x0),dot(g1,x1),dot(g2,x2),dot(g3,x3));
    float n = dot(w3, gdotx);
    vec4 dw = -6.0 * w2 * gdotx;
    gradient = 39.5 * (w3.x*g0 + dw.x*x0 + w3.y*g1 + dw.y*x1 + w3.z*g2 + dw.z*x2 + w3.w*g3 + dw.w*x3);
    return 39.5 * n;
  }
`;

export const CURSORS_EFFECTS = [
  // 0. Spider Web Cursor (1:1 Canvas 2D Procedural Arachnid Silk Tracker)
  {
    id: 'spider-web-cursor',
    name: 'Spider Web Cursor (Canvas 2D)',
    category: 'cursors',
    catLabel: 'Cursor & Fondo · Canvas 2D 1:1',
    desc: 'Port 1:1 de Spider Cursor: arañas procedurales en Canvas 2D cuyas 9 articulaciones lanzan patas orgánicas con ruido trigonométrico hacia los nodos cercanos al seguir tu cursor.',
    mount({ stage, extraControls }) {
      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000;';
      stage.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      let w = (canvas.width = innerWidth);
      let h = (canvas.height = innerHeight);
      const { sin, cos, PI, hypot, min, max } = Math;
      const rnd = (a = 1, b = 0) => Math.random() * a + b;
      const lerp = (a, b, t) => a + (b - a) * t;
      const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
      const noise = (x, y, t = 101) => {
        const w0 = sin(0.3 * x + 1.4 * t + 2.0 + 2.5 * sin(0.4 * y - 1.3 * t + 1.0));
        const w1 = sin(0.2 * y + 1.5 * t + 2.8 + 2.3 * sin(0.5 * x - 1.2 * t + 0.5));
        return w0 + w1;
      };
      const drawCircle = (x, y, r) => {
        ctx.beginPath();
        ctx.ellipse(x, y, r, r, 0, 0, PI * 2);
        ctx.fill();
      };
      const drawLine = (x0, y0, x1, y1) => {
        const dist = hypot(x1 - x0, y1 - y0);
        const steps = min(30, max(10, dist / 10));
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          const x = lerp(x0, x1, t);
          const y = lerp(y0, y1, t);
          const k = noise(x / 5 + x0, y / 5 + y0) * 1.2;
          ctx.lineTo(x + k, y + k);
        }
        ctx.stroke();
      };

      const pointCount = 500;
      let spiderCount = 2;
      let lineColor = '#ffffff';
      let lastX = w * 0.5, lastY = h * 0.5;

      function spawnSpider(sx, sy) {
        const pts = many(pointCount, () => ({ x: rnd(w), y: rnd(h), len: 0, r: 0 }));
        const joints = many(9, (i) => ({ x: cos((i / 9) * PI * 2), y: sin((i / 9) * PI * 2) }));
        let tx = sx, ty = sy, x = sx, y = sy;
        const kx = rnd(0.5, 0.5), ky = rnd(0.5, 0.5);
        const walkR = { x: rnd(50, 50), y: rnd(50, 50) };
        const bodyR = w / rnd(100, 150);

        const paintPt = (pt) => {
          if (hypot(pt.x - x, pt.y - y) > w / 2) return;
          joints.forEach((j) => {
            if (pt.len) {
              const jx = x + j.x * bodyR;
              const jy = y + j.y * bodyR;
              drawLine(lerp(jx, pt.x, pt.len * pt.len), lerp(jy, pt.y, pt.len * pt.len), jx, jy);
            }
          });
          drawCircle(pt.x, pt.y, pt.r);
        };

        return {
          follow(nx, ny) { tx = nx; ty = ny; },
          tick(t) {
            const gx = tx + cos(t * kx + 42) * walkR.x;
            const gy = ty + sin(t * ky + 42) * walkR.y;
            x += min(w / 100, (gx - x) / 10);
            y += min(w / 100, (gy - y) / 10);
            let active = 0;
            pts.forEach((pt) => {
              const d = hypot(pt.x - x, pt.y - y);
              if (d > w / 1.5) return;
              let r = min(2, w / Math.max(1, d) / 5);
              const hit = d < w / 10 && active++ < 8;
              const dir = hit ? 0.1 : -0.1;
              if (hit) r *= 1.5;
              pt.r = r;
              pt.len = max(0, min(pt.len + dir, 1));
              paintPt(pt);
            });
          },
        };
      }

      let spiders = many(spiderCount, () => spawnSpider(rnd(w), rnd(h)));
      const rebuildSpiders = () => {
        spiders = many(spiderCount, () => {
          const sp = spawnSpider(lastX + rnd(80, -40), lastY + rnd(80, -40));
          sp.follow(lastX, lastY);
          return sp;
        });
      };

      const onMove = (e) => {
        lastX = e.clientX;
        lastY = e.clientY;
        spiders.forEach((sp) => sp.follow(lastX, lastY));
      };
      window.addEventListener('pointermove', onMove, { passive: true });

      if (extraControls) {
        [1, 2, 4].forEach((cnt) => {
          const b = document.createElement('button');
          b.textContent = `🕷️ ${cnt}`;
          if (cnt === 2) b.classList.add('active');
          b.dataset.grp = 'cnt';
          b.onclick = () => {
            spiderCount = cnt;
            rebuildSpiders();
            extraControls.querySelectorAll('[data-grp="cnt"]').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });

        [
          { n: '⚪ Blanco', c: '#ffffff' },
          { n: '🌊 Cyan', c: '#38bdf8' },
          { n: '🔴 Carmesí', c: '#f43f5e' },
          { n: '✨ Oro', c: '#fbbf24' },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.dataset.grp = 'col';
          b.onclick = () => {
            lineColor = m.c;
            extraControls.querySelectorAll('[data-grp="col"]').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0;
      const loop = (t) => {
        raf = requestAnimationFrame(loop);
        if (w !== innerWidth || h !== innerHeight) {
          w = canvas.width = innerWidth;
          h = canvas.height = innerHeight;
          rebuildSpiders();
        }
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ctx.fillStyle = lineColor;
        const sec = t / 1000;
        spiders.forEach((sp) => sp.tick(sec));
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        canvas.remove();
      };
    },
  },

  // 0b. Spider Orbit Matrix (1:1 Fondo Tech full-screen de puntos + núcleo cuadrado compacto + hilos dinámicos)
  {
    id: 'spider-orbit-matrix',
    name: 'Spider Orbit Matrix (Canvas 2D)',
    category: 'cursors',
    catLabel: 'Cursor & Fondo Tech · Matriz 1:1',
    desc: 'Fondo tech a pantalla completa lleno de micro-nodos reactivos: un núcleo cuadrado compacto sigue al cursor (u orbita en reposo) lanzando hilos pulsantes a los puntos más cercanos con ligera repulsión.',
    mount({ stage, extraControls }) {
      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;background:#000000;';
      stage.appendChild(canvas);
      const ctx = canvas.getContext('2d');

      let palette = { bg: '#000000', dot: [235, 240, 245], main: '#e8381c', line: [232, 56, 28] };
      let cellGap = 62;
      const dotSize = 2;
      const mainSize = 12;
      const lineOpacity = 0.85;
      const connectionDistance = 165;
      const reactionDistance = 125;
      const speed = 2.4;

      let width = innerWidth, height = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      let dots = [];
      let pointerTarget = null;
      let pointerPos = null;
      let lastCore = null;
      let lastMoved = 0;

      const easeOut = (v, pow) => 1 - Math.pow(1 - Math.max(0, Math.min(1, v)), pow);

      // Full-screen tech dot field (organic jittered grid covering 100% of viewport)
      const buildDots = () => {
        dots = [];
        const cols = Math.ceil(width / cellGap) + 1;
        const rows = Math.ceil(height / cellGap) + 1;
        const offX = (width - (cols - 1) * cellGap) * 0.5;
        const offY = (height - (rows - 1) * cellGap) * 0.5;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const jx = (Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;
            const jy = (Math.sin(r * 39.346 + c * 11.135) * 24634.6345) % 1;
            const x = offX + c * cellGap + (jx - 0.5) * cellGap * 0.62;
            const y = offY + r * cellGap + (jy - 0.5) * cellGap * 0.62;
            dots.push({ x, y, ring: (r + c) % 8, pulse: Math.random() * Math.PI * 2 });
          }
        }
      };

      const resize = () => {
        width = innerWidth;
        height = innerHeight;
        dpr = Math.min(devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildDots();
      };
      resize();
      window.addEventListener('resize', resize);

      const onMove = (e) => {
        pointerTarget = { x: e.clientX, y: e.clientY };
        lastMoved = performance.now();
      };
      const onLeave = () => { pointerTarget = null; };
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);

      const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;

      const getCore = (time) => {
        if (pointerTarget) {
          if (!pointerPos) pointerPos = { ...pointerTarget };
          const idle = time - lastMoved;
          const crawlR = Math.max(mainSize * 1.4, Math.min(width, height) * 0.025);
          const ct = idle * speed * 0.00028;
          const tgt = idle > 3000
            ? { x: pointerTarget.x + Math.cos(ct) * crawlR + Math.cos(ct * 2.1) * crawlR * 0.22, y: pointerTarget.y + Math.sin(ct * 1.18) * crawlR * 0.72 + Math.sin(ct * 2.4) * crawlR * 0.16 }
            : pointerTarget;
          const k = easeOut(0.09, 1.4);
          pointerPos.x += (tgt.x - pointerPos.x) * k;
          pointerPos.y += (tgt.y - pointerPos.y) * k;
          lastCore = { ...pointerPos };
          return pointerPos;
        }
        const cx = width * 0.5, cy = height * 0.5;
        const orbX = width * 0.24, orbY = height * 0.22;
        const t = time * speed * 0.00008;
        const wob = Math.sin(t * 2.7) * 0.22;
        const op = { x: cx + Math.cos(t) * orbX + Math.cos(t * 2.1) * orbX * wob, y: cy + Math.sin(t * 1.18) * orbY + Math.sin(t * 2.4) * orbY * 0.16 };
        if (lastCore) {
          const kr = easeOut(0.045, 1.4);
          lastCore.x += (op.x - lastCore.x) * kr;
          lastCore.y += (op.y - lastCore.y) * kr;
        } else lastCore = { ...op };
        pointerPos = null;
        return lastCore;
      };

      const reactDot = (dot, core, time) => {
        const dx = dot.x - core.x, dy = dot.y - core.y;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const raw = Math.max(0, 1 - dist / reactionDistance);
        const inf = easeOut(raw, 1.6);
        const pull = inf * inf * dotSize * 5.5;
        const rip = Math.sin(time * 0.008 + dot.ring * 0.8) * inf * dotSize * 1.1;
        const off = pull + rip;
        return { x: dot.x + (dx / dist) * off, y: dot.y + (dy / dist) * off, influence: inf };
      };

      if (extraControls) {
        [
          { n: '· Sutil', g: 78 },
          { n: '⬡ Tech', g: 62 },
          { n: '▦ Denso', g: 46 },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 1) b.classList.add('active');
          b.dataset.grp = 'dn';
          b.onclick = () => {
            cellGap = m.g;
            buildDots();
            extraControls.querySelectorAll('[data-grp="dn"]').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });

        [
          { n: '🔴 Tech Red', bg: '#000000', dot: [235, 240, 245], main: '#e8381c', line: [232, 56, 28] },
          { n: '⚪ Mono', bg: '#000000', dot: [245, 248, 248], main: '#F5F8F8', line: [184, 192, 194] },
          { n: '🌊 Cyan', bg: '#05080d', dot: [186, 230, 253], main: '#38bdf8', line: [56, 189, 248] },
        ].forEach((m, i) => {
          const b = document.createElement('button');
          b.textContent = m.n;
          if (i === 0) b.classList.add('active');
          b.dataset.grp = 'pl';
          b.onclick = () => {
            palette = m;
            canvas.style.background = m.bg;
            extraControls.querySelectorAll('[data-grp="pl"]').forEach((x) => x.classList.remove('active'));
            b.classList.add('active');
          };
          extraControls.appendChild(b);
        });
      }

      let raf = 0;
      const loop = (time) => {
        raf = requestAnimationFrame(loop);
        ctx.clearRect(0, 0, width, height);
        const core = getCore(time);

        const connected = [];
        const reactiveList = [];
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const rd = reactDot(d, core, time);
          reactiveList.push(rd);
          const dist = Math.hypot(rd.x - core.x, rd.y - core.y);
          if (dist < connectionDistance) connected.push({ idx: i, rd, strength: 1 - dist / connectionDistance });
        }

        const connSet = new Set();
        connected.sort((a, b) => b.strength - a.strength).slice(0, 10).forEach(({ idx, rd, strength }, k) => {
          connSet.add(idx);
          const prog = (Math.sin(time * 0.004 + k * 0.72) + 1) * 0.5;
          const tx = core.x + (rd.x - core.x) * prog;
          const ty = core.y + (rd.y - core.y) * prog;
          ctx.beginPath();
          ctx.moveTo(core.x, core.y);
          ctx.lineTo(rd.x, rd.y);
          ctx.strokeStyle = rgba(palette.line, lineOpacity * (0.22 + strength * 0.7));
          ctx.lineWidth = 0.65 + strength * 0.65;
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(core.x, core.y);
          ctx.lineTo(tx, ty);
          ctx.strokeStyle = rgba(palette.line, lineOpacity * (0.25 + strength * 0.45));
          ctx.lineWidth = 1;
          ctx.stroke();
        });

        for (let i = 0; i < dots.length; i++) {
          const d = dots[i], rd = reactiveList[i];
          const pulse = (Math.sin(time * 0.0025 + d.pulse) + 1) * 0.5;
          const alpha = connSet.has(i) ? 0.95 : Math.min(0.75, 0.36 + pulse * 0.14 + rd.influence * 0.45);
          ctx.fillStyle = rgba(palette.dot, alpha);
          const sz = dotSize * (connSet.has(i) ? 1.25 : 1);
          ctx.fillRect(rd.x - sz / 2, rd.y - sz / 2, sz, sz);
        }

        const breath = Math.sin(time * 0.006) * 0.7;
        const cSz = mainSize + breath;
        ctx.fillStyle = palette.main;
        ctx.fillRect(core.x - cSz / 2, core.y - cSz / 2, cSz, cSz);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        canvas.remove();
      };
    },
  },

  // 1. REAL 1:1 KKQaGrE Particles Cursor (exact Three.js GPUComputationRenderer + z=50 camera!)
  {
    id: 'plasma-ribbon-kkqagre',
    name: 'Plasma Ribbon Cursor (KKQaGrE)',
    category: 'cursors',
    catLabel: 'Cursor · GPGPU Three.js 1:1',
    author: 'Kevin Levron',
    source: 'https://franxudiaz.es/',
    desc: 'Port EXACTO 1:1 del usado en franxudiaz.es (Escena 4): GPUComputationRenderer 512×512 (262k partículas), psrdnoise3 y cámara z=50.',
    mount({ stage, extraControls }) {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1" style="text-shadow:0 0 24px #000">PARTICLES CURSOR</h1><p class="demo-sub">Motor GPGPU 512×512 exacto (262.144 partículas) · Clic para cambiar paleta</p></div>`);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 1000);
      camera.position.z = 50;

      const SIZE = 512;
      const COUNT = SIZE * SIZE;
      const gpu = new GPUComputationRenderer(SIZE, SIZE, renderer);
      if (!renderer.capabilities.isWebGL2) gpu.setDataType(THREE.HalfFloatType);

      const dtPos = gpu.createTexture();
      const dtVel = gpu.createTexture();
      const posArr = dtPos.image.data;
      const velArr = dtVel.image.data;
      for (let k = 0; k < posArr.length; k += 4) {
        posArr[k] = THREE.MathUtils.randFloatSpread(1);
        posArr[k + 1] = THREE.MathUtils.randFloatSpread(1);
        posArr[k + 2] = -10000;
        posArr[k + 3] = THREE.MathUtils.randFloat(0.1, 1.0);
        velArr[k] = velArr[k + 1] = velArr[k + 2] = 0;
        velArr[k + 3] = THREE.MathUtils.randFloat(0.1, 1.0);
      }

      const uniforms = {
        uTime: { value: 0 },
        uCoordScale: { value: 0.5 },
        uNoiseIntensity: { value: 0.001 },
        uPointSize: { value: 5.0 },
        uPointDecay: { value: 0.0025 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      };

      const velVar = gpu.addVariable('textureVelocity', `
        ${PSRDNOISE3_GLSL}
        uniform float uTime, uCoordScale, uNoiseIntensity;
        void main() {
          vec2 uv = gl_FragCoord.xy / resolution.xy;
          vec4 pos = texture2D(texturePosition, uv);
          vec4 vel = texture2D(textureVelocity, uv);
          if (pos.w < 0.0) vel.xyz = vec3(0.0);
          else { vec3 grad; psrdnoise(pos.xyz * uCoordScale, vec3(0.0), uTime, grad); vel.xyz += grad * uNoiseIntensity * pos.w; }
          gl_FragColor = vel;
        }
      `, dtVel);

      const posVar = gpu.addVariable('texturePosition', `
        uniform float uPointDecay; uniform vec2 uMouse;
        void main() {
          vec2 uv = gl_FragCoord.xy / resolution.xy;
          vec4 pos = texture2D(texturePosition, uv);
          vec4 vel = texture2D(textureVelocity, uv);
          if (pos.w < 0.0) pos.w = vel.w;
          pos.w -= uPointDecay;
          if (pos.w <= 0.0) { pos.xy = uMouse.xy; pos.z = 0.0; }
          else pos.xyz += vel.xyz;
          gl_FragColor = pos;
        }
      `, dtPos);

      gpu.setVariableDependencies(velVar, [posVar, velVar]);
      gpu.setVariableDependencies(posVar, [posVar, velVar]);
      velVar.material.uniforms.uTime = uniforms.uTime;
      velVar.material.uniforms.uCoordScale = uniforms.uCoordScale;
      velVar.material.uniforms.uNoiseIntensity = uniforms.uNoiseIntensity;
      posVar.material.uniforms.uPointDecay = uniforms.uPointDecay;
      posVar.material.uniforms.uMouse = uniforms.uMouse;
      gpu.init();

      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(COUNT * 3);
      const uvs = new Float32Array(COUNT * 2);
      const mixAttr = new Float32Array(COUNT);
      let idx = 0;
      for (let j = 0; j < SIZE; j++) {
        for (let i = 0; i < SIZE; i++) {
          uvs[idx * 2] = i / (SIZE - 1);
          uvs[idx * 2 + 1] = j / (SIZE - 1);
          mixAttr[idx] = Math.random();
          idx++;
        }
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geo.setAttribute('aMix', new THREE.BufferAttribute(mixAttr, 1));

      const mat = new THREE.ShaderMaterial({
        blending: THREE.AdditiveBlending,
        depthTest: false,
        depthWrite: false,
        transparent: true,
        uniforms: {
          texturePosition: { value: null },
          textureVelocity: { value: null },
          uPointSize: uniforms.uPointSize,
          uColorA: { value: new THREE.Color(0x00ff00) },
          uColorB: { value: new THREE.Color(0x0000ff) },
          uColorHead: { value: new THREE.Color(0xff0000) },
        },
        vertexShader: `
          attribute float aMix;
          uniform sampler2D texturePosition, textureVelocity;
          uniform float uPointSize;
          varying vec4 vPos; varying float vMix;
          void main() {
            vMix = aMix;
            vPos = texture2D(texturePosition, uv);
            vec4 vVel = texture2D(textureVelocity, uv);
            gl_PointSize = max(0.0, vPos.w) * (vVel.w + 0.5) * uPointSize;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(vPos.xyz, 1.0);
          }
        `,
        fragmentShader: `
          precision mediump float;
          uniform vec3 uColorA, uColorB, uColorHead;
          varying vec4 vPos; varying float vMix;
          void main() {
            if (length(gl_PointCoord - 0.5) > 0.5) discard;
            float l = clamp(vPos.w, 0.0, 1.0);
            gl_FragColor = vec4(mix(mix(uColorA, uColorB, vMix), uColorHead, l), l);
          }
        `,
      });
      const pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      scene.add(pts);

      const palettes = [
        { n: 'Original RGB', a: 0x00ff00, b: 0x0000ff, h: 0xff0000 },
        { n: 'Emerald', a: 0x22d3ee, b: 0xa855f7, h: 0x10ff62 },
        { n: 'Solar', a: 0xf43f5e, b: 0x3b82f6, h: 0xfacc15 },
      ];
      palettes.forEach((p, i) => {
        const btn = document.createElement('button');
        btn.textContent = p.n; if (i === 0) btn.classList.add('active');
        btn.onclick = () => {
          mat.uniforms.uColorA.value.setHex(p.a);
          mat.uniforms.uColorB.value.setHex(p.b);
          mat.uniforms.uColorHead.value.setHex(p.h);
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          btn.classList.add('active');
        };
        extraControls.appendChild(btn);
      });

      const target = new THREE.Vector2(0, 0);
      let hover = false;
      const wHeight = 2 * Math.tan((50 * Math.PI) / 360) * 50;
      const onMove = (e) => {
        hover = true;
        const wWidth = wHeight * (innerWidth / Math.max(1, innerHeight));
        target.set(((e.clientX / innerWidth) * 2 - 1) * 0.5 * wWidth, (1 - (e.clientY / innerHeight) * 2) * 0.5 * wHeight);
      };
      const onLeave = () => { hover = false; };
      const onResize = () => {
        camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
        renderer.setSize(innerWidth, innerHeight);
      };
      addEventListener('mousemove', onMove); addEventListener('mouseleave', onLeave); addEventListener('resize', onResize);

      let raf = 0; const start = performance.now();
      const loop = (now) => {
        const el = (now - start) * 0.001;
        if (!hover) {
          target.set(Math.cos(el * 1.1) * 12, Math.sin(el * 2.1) * 10);
        }
        uniforms.uMouse.value.lerp(target, 0.05);
        uniforms.uTime.value = el * 0.1;
        gpu.compute();
        mat.uniforms.texturePosition.value = gpu.getCurrentRenderTarget(posVar).texture;
        mat.uniforms.textureVelocity.value = gpu.getCurrentRenderTarget(velVar).texture;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('mousemove', onMove); removeEventListener('mouseleave', onLeave); removeEventListener('resize', onResize);
        geo.dispose(); mat.dispose(); gpu.dispose(); renderer.dispose();
      };
    },
  },

  // 2. REAL 1:1 The Spirit FBO (Port exacto de Scene3D.tsx commit 42f70c5 / edankwan/The-Spirit)
  {
    id: 'spirit-smoke-fbo',
    name: 'Spirit Smoke FBO',
    category: 'cursors',
    catLabel: 'Cursor · GPGPU Three.js 1:1',
    author: 'Edan Kwan',
    source: 'https://franxudiaz.es/',
    desc: 'Port EXACTO 1:1 del cursor anterior de la escena Anonymous (edankwan/The-Spirit): 8.192 triángulos cristalinos en Ping-Pong FBO con simplexNoiseDerivatives4 + curl4 (3 octavas).',
    mount({ stage, extraControls }) {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.18">THE SPIRIT FBO</h1><p class="demo-sub">Port exacto 1:1 de Anonymous anterior · 8.192 triángulos + curl4 de 3 octavas</p></div>`);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
      camera.position.set(0, 0, 5.5);

      const SPIRIT_TEX_W = 128;
      const SPIRIT_TEX_H = 64;
      const SPIRIT_COUNT = SPIRIT_TEX_W * SPIRIT_TEX_H;
      const SPIRIT_WORLD_SCALE = 0.0046;
      const SPIRIT_PLANE_Z = 2.45;

      const supportsFloatFBO =
        (renderer.capabilities.isWebGL2 && Boolean(renderer.extensions.get('EXT_color_buffer_float'))) ||
        (!renderer.capabilities.isWebGL2 && Boolean(renderer.extensions.get('OES_texture_float')));
      const simTexType = supportsFloatFBO ? THREE.FloatType : THREE.HalfFloatType;

      const defaultPosData = new Float32Array(SPIRIT_COUNT * 4);
      for (let i = 0; i < SPIRIT_COUNT; i++) {
        const r = (0.5 + Math.random() * 0.5) * 50.0;
        const phi = (Math.random() - 0.5) * Math.PI;
        const theta = Math.random() * Math.PI * 2;
        defaultPosData[i * 4 + 0] = r * Math.cos(theta) * Math.cos(phi);
        defaultPosData[i * 4 + 1] = r * Math.sin(phi);
        defaultPosData[i * 4 + 2] = r * Math.sin(theta) * Math.cos(phi);
        defaultPosData[i * 4 + 3] = Math.random();
      }
      const spiritDefaultPosTex = new THREE.DataTexture(
        defaultPosData,
        SPIRIT_TEX_W,
        SPIRIT_TEX_H,
        THREE.RGBAFormat,
        THREE.FloatType
      );
      spiritDefaultPosTex.minFilter = THREE.NearestFilter;
      spiritDefaultPosTex.magFilter = THREE.NearestFilter;
      spiritDefaultPosTex.generateMipmaps = false;
      spiritDefaultPosTex.flipY = false;
      spiritDefaultPosTex.needsUpdate = true;

      const createSpiritRT = () =>
        new THREE.WebGLRenderTarget(SPIRIT_TEX_W, SPIRIT_TEX_H, {
          wrapS: THREE.ClampToEdgeWrapping,
          wrapT: THREE.ClampToEdgeWrapping,
          minFilter: THREE.NearestFilter,
          magFilter: THREE.NearestFilter,
          format: THREE.RGBAFormat,
          type: simTexType,
          depthBuffer: false,
          stencilBuffer: false,
        });

      let spiritRtA = createSpiritRT();
      let spiritRtB = createSpiritRT();
      let spiritInitialized = false;

      const spiritSimScene = new THREE.Scene();
      const spiritSimCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const spiritSimMat = new THREE.ShaderMaterial({
        uniforms: {
          uTexturePosition: { value: spiritDefaultPosTex },
          uTextureDefault: { value: spiritDefaultPosTex },
          uFollowPos: { value: new THREE.Vector3(0.0, 0.0, SPIRIT_PLANE_Z / SPIRIT_WORLD_SCALE) },
          uTime: { value: 0 },
          uSpeed: { value: 1.0 },
          uDieSpeed: { value: 0.015 },
          uRadius: { value: 0.42 },
          uCurlSize: { value: 0.02 },
          uAttraction: { value: 1.0 },
          uInit: { value: 1.0 },
        },
        blending: THREE.NoBlending,
        transparent: false,
        depthWrite: false,
        depthTest: false,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `,
        fragmentShader: `
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D uTexturePosition;
          uniform sampler2D uTextureDefault;
          uniform vec3 uFollowPos;
          uniform float uTime;
          uniform float uSpeed;
          uniform float uDieSpeed;
          uniform float uRadius;
          uniform float uCurlSize;
          uniform float uAttraction;
          uniform float uInit;

          vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
          float mod289(float x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
          vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
          float permute(float x) { return mod289(((x * 34.0) + 1.0) * x); }
          vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
          float taylorInvSqrt(float r) { return 1.79284291400159 - 0.85373472095314 * r; }

          vec4 grad4(float j, vec4 ip) {
            const vec4 ones = vec4(1.0, 1.0, 1.0, -1.0);
            vec4 p, s;
            p.xyz = floor(fract(vec3(j) * ip.xyz) * 7.0) * ip.z - 1.0;
            p.w = 1.5 - dot(abs(p.xyz), ones.xyz);
            s = vec4(lessThan(p, vec4(0.0)));
            p.xyz = p.xyz + (s.xyz * 2.0 - 1.0) * s.www;
            return p;
          }

          #define F4 0.309016994374947451

          vec4 simplexNoiseDerivatives(vec4 v) {
            const vec4 C = vec4(0.138196601125011, 0.276393202250021, 0.414589803375032, -0.447213595499958);
            vec4 i = floor(v + dot(v, vec4(F4)));
            vec4 x0 = v - i + dot(i, C.xxxx);

            vec4 i0;
            vec3 isX = step(x0.yzw, x0.xxx);
            vec3 isYZ = step(x0.zww, x0.yyz);
            i0.x = isX.x + isX.y + isX.z;
            i0.yzw = 1.0 - isX;
            i0.y += isYZ.x + isYZ.y;
            i0.zw += 1.0 - isYZ.xy;
            i0.z += isYZ.z;
            i0.w += 1.0 - isYZ.z;

            vec4 i3 = clamp(i0, 0.0, 1.0);
            vec4 i2 = clamp(i0 - 1.0, 0.0, 1.0);
            vec4 i1 = clamp(i0 - 2.0, 0.0, 1.0);

            vec4 x1 = x0 - i1 + C.xxxx;
            vec4 x2 = x0 - i2 + C.yyyy;
            vec4 x3 = x0 - i3 + C.zzzz;
            vec4 x4 = x0 + C.wwww;

            i = mod289(i);
            float j0 = permute(permute(permute(permute(i.w) + i.z) + i.y) + i.x);
            vec4 j1 = permute(permute(permute(permute(
                      i.w + vec4(i1.w, i2.w, i3.w, 1.0))
                    + i.z + vec4(i1.z, i2.z, i3.z, 1.0))
                    + i.y + vec4(i1.y, i2.y, i3.y, 1.0))
                    + i.x + vec4(i1.x, i2.x, i3.x, 1.0));

            vec4 ip = vec4(1.0 / 294.0, 1.0 / 49.0, 1.0 / 7.0, 0.0);
            vec4 p0 = grad4(j0, ip);
            vec4 p1 = grad4(j1.x, ip);
            vec4 p2 = grad4(j1.y, ip);
            vec4 p3 = grad4(j1.z, ip);
            vec4 p4 = grad4(j1.w, ip);

            vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
            p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
            p4 *= taylorInvSqrt(dot(p4, p4));

            vec3 values0 = vec3(dot(p0, x0), dot(p1, x1), dot(p2, x2));
            vec2 values1 = vec2(dot(p3, x3), dot(p4, x4));

            vec3 m0 = max(0.5 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2)), 0.0);
            vec2 m1 = max(0.5 - vec2(dot(x3, x3), dot(x4, x4)), 0.0);

            vec3 temp0 = -6.0 * m0 * m0 * values0;
            vec2 temp1 = -6.0 * m1 * m1 * values1;

            vec3 mmm0 = m0 * m0 * m0;
            vec2 mmm1 = m1 * m1 * m1;

            float dx = temp0[0] * x0.x + temp0[1] * x1.x + temp0[2] * x2.x + temp1[0] * x3.x + temp1[1] * x4.x + mmm0[0] * p0.x + mmm0[1] * p1.x + mmm0[2] * p2.x + mmm1[0] * p3.x + mmm1[1] * p4.x;
            float dy = temp0[0] * x0.y + temp0[1] * x1.y + temp0[2] * x2.y + temp1[0] * x3.y + temp1[1] * x4.y + mmm0[0] * p0.y + mmm0[1] * p1.y + mmm0[2] * p2.y + mmm1[0] * p3.y + mmm1[1] * p4.y;
            float dz = temp0[0] * x0.z + temp0[1] * x1.z + temp0[2] * x2.z + temp1[0] * x3.z + temp1[1] * x4.z + mmm0[0] * p0.z + mmm0[1] * p1.z + mmm0[2] * p2.z + mmm1[0] * p3.z + mmm1[1] * p4.z;
            float dw = temp0[0] * x0.w + temp0[1] * x1.w + temp0[2] * x2.w + temp1[0] * x3.w + temp1[1] * x4.w + mmm0[0] * p0.w + mmm0[1] * p1.w + mmm0[2] * p2.w + mmm1[0] * p3.w + mmm1[1] * p4.w;

            return vec4(dx, dy, dz, dw) * 49.0;
          }

          vec3 curl(in vec3 p, in float noiseTime, in float persistence) {
            vec4 xNoisePotentialDerivatives = vec4(0.0);
            vec4 yNoisePotentialDerivatives = vec4(0.0);
            vec4 zNoisePotentialDerivatives = vec4(0.0);

            for (int i = 0; i < 3; ++i) {
              float twoPowI = pow(2.0, float(i));
              float scale = 0.5 * twoPowI * pow(persistence, float(i));
              xNoisePotentialDerivatives += simplexNoiseDerivatives(vec4(p * twoPowI, noiseTime)) * scale;
              yNoisePotentialDerivatives += simplexNoiseDerivatives(vec4((p + vec3(123.4, 129845.6, -1239.1)) * twoPowI, noiseTime)) * scale;
              zNoisePotentialDerivatives += simplexNoiseDerivatives(vec4((p + vec3(-9519.0, 9051.0, -123.0)) * twoPowI, noiseTime)) * scale;
            }

            return vec3(
              zNoisePotentialDerivatives[1] - yNoisePotentialDerivatives[2],
              xNoisePotentialDerivatives[2] - zNoisePotentialDerivatives[0],
              yNoisePotentialDerivatives[0] - xNoisePotentialDerivatives[1]
            );
          }

          void main() {
            vec4 positionInfo = texture2D(uTexturePosition, vUv);
            vec3 pos = positionInfo.xyz;
            float life = positionInfo.a - uDieSpeed;

            if (uInit > 0.5 || life < 0.0) {
              vec4 defInfo = texture2D(uTextureDefault, vUv);
              pos = defInfo.xyz * (1.0 + sin(uTime * 15.0) * 0.2) * 0.4 * uRadius;
              pos += uFollowPos;
              life = uInit > 0.5 ? defInfo.w : (0.5 + fract(defInfo.w * 21.4131 + uTime));
            } else {
              vec3 delta = uFollowPos - pos;
              pos += delta * (0.005 + life * 0.01) * uAttraction * (1.0 - smoothstep(50.0, 350.0, length(delta))) * uSpeed;
              pos += curl(pos * uCurlSize, uTime, 0.1 + (1.0 - life) * 0.1) * uSpeed;
            }

            gl_FragColor = vec4(pos, life);
          }
        `,
      });
      spiritSimScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), spiritSimMat));

      const spiritRefPositions = new Float32Array(SPIRIT_COUNT * 3);
      const spiritSimUvs = new Float32Array(SPIRIT_COUNT * 2);
      for (let y = 0; y < SPIRIT_TEX_H; y++) {
        for (let x = 0; x < SPIRIT_TEX_W; x++) {
          const i = y * SPIRIT_TEX_W + x;
          spiritSimUvs[i * 2 + 0] = (x + 0.5) / SPIRIT_TEX_W;
          spiritSimUvs[i * 2 + 1] = (y + 0.5) / SPIRIT_TEX_H;
        }
      }
      const spiritGeo = new THREE.BufferGeometry();
      spiritGeo.setAttribute('position', new THREE.BufferAttribute(spiritRefPositions, 3));
      spiritGeo.setAttribute('aSimUv', new THREE.BufferAttribute(spiritSimUvs, 2));

      const spiritMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTexturePosition: { value: spiritRtA.texture },
          uPixelRatio: { value: renderer.getPixelRatio() },
          uFollowPos: { value: new THREE.Vector3(0, 0, SPIRIT_PLANE_Z) },
          uTint: { value: new THREE.Color(0x10ff62) },
          uWorldScale: { value: SPIRIT_WORLD_SCALE },
        },
        vertexShader: `
          attribute vec2 aSimUv;
          uniform sampler2D uTexturePosition;
          uniform float uPixelRatio;
          uniform vec3 uFollowPos;
          uniform float uWorldScale;
          varying float vLife;
          varying float vDepthShade;
          varying float vAngle;
          void main() {
            vec4 posInfo = texture2D(uTexturePosition, aSimUv);
            vec3 pos = posInfo.xyz * uWorldScale;
            float life = posInfo.w;
            vLife = life;
            vAngle = fract(sin(dot(aSimUv, vec2(12.9898, 78.233))) * 43758.5453) * 6.28318 + life * 2.4;
            vDepthShade = clamp(0.56 + (pos.z - uFollowPos.z) * 1.45 + (pos.y - uFollowPos.y) * 0.85, 0.18, 1.18);
            vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
            float ptSize = smoothstep(0.0, 0.20, life) * (1.35 + life * 2.15);
            gl_PointSize = ptSize * uPixelRatio * (3.3 / max(1.0, -mvPos.z));
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          precision mediump float;
          varying float vLife;
          varying float vDepthShade;
          varying float vAngle;
          uniform vec3 uTint;

          float sdEquilateralTriangle(vec2 p, float r) {
            const float k = 1.7320508;
            p.x = abs(p.x) - r;
            p.y = p.y + r / k;
            if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) * 0.5;
            p.x -= clamp(p.x, -2.0 * r, 0.0);
            return -length(p) * sign(p.y);
          }

          void main() {
            vec2 p = gl_PointCoord - 0.5;
            float c = cos(vAngle);
            float s = sin(vAngle);
            p = mat2(c, -s, s, c) * p;
            float d = sdEquilateralTriangle(p, 0.36);
            if (d > 0.04) discard;
            float alpha = smoothstep(0.04, -0.06, d) * smoothstep(0.0, 0.20, vLife) * 0.94;
            vec3 shadowCol = uTint * 0.48;
            vec3 midCol = uTint * 1.05;
            vec3 highlightCol = mix(uTint, vec3(1.0, 1.0, 1.0), 0.78);
            vec3 col = mix(shadowCol, midCol, smoothstep(0.20, 0.68, vDepthShade));
            col = mix(col, highlightCol, smoothstep(0.68, 1.15, vDepthShade) * (0.45 + 0.55 * vLife));
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });
      const spiritPoints = new THREE.Points(spiritGeo, spiritMat);
      spiritPoints.frustumCulled = false;
      scene.add(spiritPoints);

      [
        { n: 'Emerald Anonymous', c: 0x10ff62 },
        { n: 'Blanco Spirit', c: 0xffffff },
        { n: 'Cyan', c: 0x22d3ee },
        { n: 'Gold', c: 0xfacc15 },
      ].forEach((p, i) => {
        const b = document.createElement('button');
        b.textContent = p.n;
        if (i === 0) b.classList.add('active');
        b.onclick = () => {
          spiritMat.uniforms.uTint.value.setHex(p.c);
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      const emitterPos = new THREE.Vector3(0, 0, SPIRIT_PLANE_Z);
      const emitterPosNative = new THREE.Vector3(0, 0, SPIRIT_PLANE_Z / SPIRIT_WORLD_SCALE);
      const rayDir = new THREE.Vector3();
      const target3D = new THREE.Vector3(0, 0, SPIRIT_PLANE_Z);
      let pointerX = 0.5, pointerY = 0.5, hasHover = false;

      const onMove = (e) => {
        hasHover = true;
        pointerX = e.clientX / Math.max(1, innerWidth);
        pointerY = e.clientY / Math.max(1, innerHeight);
      };
      const onLeave = () => { hasHover = false; };
      const onResize = () => {
        camera.aspect = innerWidth / innerHeight;
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
        renderer.setSize(innerWidth, innerHeight);
        spiritMat.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      };
      addEventListener('mousemove', onMove);
      addEventListener('mouseleave', onLeave);
      addEventListener('resize', onResize);

      let raf = 0;
      const start = performance.now();
      let prevTime = start;

      const loop = (now) => {
        const elapsed = (now - start) * 0.001;
        const frameDt = Math.min(0.05, Math.max(0.001, (now - prevTime) * 0.001));
        prevTime = now;

        if (hasHover) {
          const ndcX = pointerX * 2.0 - 1.0;
          const ndcY = 1.0 - pointerY * 2.0;
          rayDir.set(ndcX, ndcY, 0.5).unproject(camera).sub(camera.position).normalize();
          const t = Math.abs(rayDir.z) > 0.001 ? (SPIRIT_PLANE_Z - camera.position.z) / rayDir.z : 3.05;
          target3D.copy(camera.position).addScaledVector(rayDir, Math.max(0.5, t));
        } else {
          target3D.set(Math.cos(elapsed * 1.15) * 0.72, Math.sin(elapsed * 1.85) * 0.48, SPIRIT_PLANE_Z);
        }

        const emitFollow = 1.0 - Math.exp(-32.0 * frameDt);
        emitterPos.lerp(target3D, emitFollow);
        emitterPosNative.copy(emitterPos).multiplyScalar(1.0 / SPIRIT_WORLD_SCALE);

        const spiritDeltaRatio = Math.min(2.0, frameDt * 60.0);
        spiritSimMat.uniforms.uTexturePosition.value = spiritRtA.texture;
        spiritSimMat.uniforms.uFollowPos.value.copy(emitterPosNative);
        spiritSimMat.uniforms.uTime.value = elapsed;
        spiritSimMat.uniforms.uSpeed.value = 1.0 * spiritDeltaRatio;
        spiritSimMat.uniforms.uDieSpeed.value = 0.015 * spiritDeltaRatio;
        spiritSimMat.uniforms.uInit.value = spiritInitialized ? 0.0 : 1.0;
        spiritInitialized = true;

        renderer.setRenderTarget(spiritRtB);
        renderer.render(spiritSimScene, spiritSimCamera);
        renderer.setRenderTarget(null);

        const tmpRt = spiritRtA;
        spiritRtA = spiritRtB;
        spiritRtB = tmpRt;

        spiritMat.uniforms.uTexturePosition.value = spiritRtA.texture;
        spiritMat.uniforms.uFollowPos.value.copy(emitterPos);
        renderer.render(scene, camera);

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('mousemove', onMove);
        removeEventListener('mouseleave', onLeave);
        removeEventListener('resize', onResize);
        spiritGeo.dispose();
        spiritMat.dispose();
        spiritSimMat.dispose();
        spiritDefaultPosTex.dispose();
        spiritRtA.dispose();
        spiritRtB.dispose();
        renderer.dispose();
      };
    },
  },

  // 3. Curly Ribbon 3KB (ksenia-k / rNoBgbV)
  {
    id: 'curly-ribbon-3kb',
    name: 'Curly Ribbon Trail (3KB)',
    category: 'cursors',
    catLabel: 'Cursor · Canvas 2D',
    author: 'Ksenia Kondrashova',
    desc: 'Cinta fluida con cadena de muelles y curvas Bézier cuadráticas en solo 3 KB. Ultraligera y sedosa en cualquier dispositivo.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">CURLY RIBBON</h1><p class="demo-sub">Física de cadena elástica con curvas Bézier cuadráticas (0 dependencias)</p></div>`);
      let w = 0, h = 0, moved = false;
      const resize = () => { const dpr = Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; canvas.width=w*dpr; canvas.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
      resize(); addEventListener('resize', resize);
      const ptr = { x: w*0.55, y: h*0.5 };
      const trail = Array.from({ length: 40 }, () => ({ x: ptr.x, y: ptr.y, dx: 0, dy: 0 }));
      const onMove = (e) => { moved = true; ptr.x = e.clientX; ptr.y = e.clientY; };
      addEventListener('mousemove', onMove);
      let raf = 0;
      const loop = (t) => {
        if (!moved) { ptr.x = (0.55 + 0.22*Math.cos(0.002*t)*Math.sin(0.005*t))*w; ptr.y = (0.5 + 0.2*Math.cos(0.005*t))*h; }
        ctx.clearRect(0, 0, w, h);
        trail.forEach((p, i) => {
          const prev = i === 0 ? ptr : trail[i - 1];
          const sp = i === 0 ? 0.16 : 0.4;
          p.dx += (prev.x - p.x) * sp; p.dy += (prev.y - p.y) * sp;
          p.dx *= 0.5; p.dy *= 0.5; p.x += p.dx; p.y += p.dy;
        });
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#34d399';
        ctx.shadowColor = '#10b981'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length - 1; i++) {
          const xc = 0.5 * (trail[i].x + trail[i+1].x), yc = 0.5 * (trail[i].y + trail[i+1].y);
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
          ctx.lineWidth = 0.34 * (40 - i); ctx.stroke();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); };
    },
  },

  // 4. Neon Cursor (soju22 / wvyBorP)
  {
    id: 'neon-cursor',
    name: 'Neon Glow Cursor',
    category: 'cursors',
    catLabel: 'Cursor · Neón',
    author: 'Kevin Levron',
    desc: 'Cinta neón fluida multicolor que cambia de intensidad según la velocidad del puntero (estilo threejs-toys Neon Cursor).',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">NEON CURSOR</h1><p class="demo-sub">Estela neón reactiva a la velocidad con degradado cian → magenta</p></div>`);
      let w=0, h=0;
      const resize = () => { const dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; canvas.width=w*dpr; canvas.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
      resize(); addEventListener('resize', resize);
      const pts = Array.from({ length: 32 }, () => ({ x: w*0.55, y: h*0.5 }));
      const ptr = { x: w*0.55, y: h*0.5, moved: false };
      const onMove = (e) => { ptr.moved = true; ptr.x = e.clientX; ptr.y = e.clientY; };
      addEventListener('mousemove', onMove);
      let raf = 0;
      const loop = (t) => {
        if (!ptr.moved) { ptr.x = w*0.55 + Math.cos(t*0.0025)*140; ptr.y = h*0.5 + Math.sin(t*0.0035)*90; }
        pts[0].x += (ptr.x - pts[0].x)*0.45; pts[0].y += (ptr.y - pts[0].y)*0.45;
        for (let i = 1; i < pts.length; i++) { pts[i].x += (pts[i-1].x - pts[i].x)*0.45; pts[i].y += (pts[i-1].y - pts[i].y)*0.45; }
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(5, 7, 11, 0.28)'; ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < pts.length - 1; i++) {
          const f = 1 - i / pts.length;
          const hue = (185 + i * 5 + t * 0.05) % 360;
          ctx.strokeStyle = `hsla(${hue}, 100%, 60%, ${f})`;
          ctx.shadowColor = `hsl(${hue}, 100%, 55%)`; ctx.shadowBlur = 22 * f;
          ctx.lineWidth = 18 * f; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[i+1].x, pts[i+1].y); ctx.stroke();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); };
    },
  },

  // 5. REAL 1:1 3D Tubes Cursor (soju22 / qEbdVjK · threejs-components tubes1.min.js)
  {
    id: 'tubes-3d-cursor',
    name: 'Tubes 3D Iridescent Cursor',
    category: 'cursors',
    catLabel: 'Cursor · WebGL/WebGPU 1:1',
    author: 'Kevin Levron',
    desc: 'Componente oficial 1:1 TubesCursor (threejs-components / Kevin Levron): tubos metálicos afilados con 4 luces neón y Bloom real. Clic para cambiar colores.',
    mount({ stage, extraControls }) {
      const canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;';
      stage.appendChild(canvas);
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.22">TUBES CURSOR</h1><p class="demo-sub">threejs-components oficial 1:1 con Bloom y 4 luces neón · Clic para colores aleatorios</p></div>`
      );

      let app = null;
      let disposed = false;

      const randomColors = (count) =>
        Array.from({ length: count }, () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'));

      const presets = [
        { n: 'Original Neón', tubes: ['#f967fb', '#53bc28', '#6958d5'], lights: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'] },
        { n: 'Cyber Cyan', tubes: ['#00f5ff', '#7c3aed', '#10ff62'], lights: ['#22d3ee', '#a855f7', '#10ff62', '#38bdf8'] },
        { n: 'Solar Gold', tubes: ['#ff4d00', '#facc15', '#ff008a'], lights: ['#ff8800', '#fde047', '#ff006e', '#ffffff'] },
        { n: 'Aleatorio', random: true },
      ];

      const applyPreset = (p) => {
        if (!app?.tubes) return;
        if (p.random) {
          app.tubes.setColors(randomColors(3));
          app.tubes.setLightsColors(randomColors(4));
        } else {
          app.tubes.setColors(p.tubes);
          app.tubes.setLightsColors(p.lights);
        }
      };

      presets.forEach((p, i) => {
        const b = document.createElement('button');
        b.textContent = p.n;
        if (i === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          applyPreset(p);
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      const onClick = (e) => {
        if (e.target.closest('aside, .topbar, .extra-controls')) return;
        if (!app?.tubes) return;
        app.tubes.setColors(randomColors(3));
        app.tubes.setLightsColors(randomColors(4));
      };
      stage.addEventListener('click', onClick);

      import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
        .then(({ default: TubesCursor }) => {
          if (disposed) return;
          app = TubesCursor(canvas, {
            tubes: {
              colors: ['#f967fb', '#53bc28', '#6958d5'],
              lights: {
                intensity: 200,
                colors: ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
              },
            },
          });
        })
        .catch((err) => {
          console.error('TubesCursor load failed:', err);
        });

      return () => {
        disposed = true;
        stage.removeEventListener('click', onClick);
        try {
          if (app && typeof app.dispose === 'function') app.dispose();
        } catch (_) {}
        app = null;
        canvas.remove();
      };
    },
  },

  // 6. REAL 1:1 Legendary Cursor (Domenicobrz/legendary-cursor)
  {
    id: 'legendary-cursor',
    name: 'Legendary Cursor (Domenicobrz)',
    category: 'cursors',
    catLabel: 'Cursor · Three.js 1:1',
    author: 'Domenico Barresi',
    desc: 'Paquete oficial 1:1 Domenicobrz/legendary-cursor: cinta WebGL texturizada reactiva a la velocidad + lightshafts + 65 chispas. Mantén clic pulsado al mover para cambiar a la textura de ataque.',
    mount({ stage, extraControls }) {
      const iframe = document.createElement('iframe');
      iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;background:#070a10;';
      iframe.srcdoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <style>
    html, body { width:100%; height:100%; overflow:hidden; margin:0; background:#070a10; transition:background .25s; }
    .hint { position:fixed; inset:0; display:grid; place-items:center; pointer-events:none; font-family:system-ui,sans-serif; text-align:center; user-select:none; }
    .hint h1 { margin:0; font-size:clamp(32px,6vw,72px); letter-spacing:.08em; color:rgba(255,255,255,.12); }
    .hint p { margin:8px 0 0; font-size:14px; color:rgba(255,255,255,.45); }
    body.light { background:#eeeeee; }
    body.light .hint h1 { color:rgba(0,0,0,.12); }
    body.light .hint p { color:rgba(0,0,0,.5); }
  </style>
  <script src="https://unpkg.com/legendary-cursor@1.0.2/dist/main.js"></script>
</head>
<body>
  <div class="hint"><div><h1>LEGENDARY CURSOR</h1><p>Mueve rápido el ratón · Mantén clic pulsado para cambiar textura + destellos</p></div></div>
</body>
</html>`;
      stage.appendChild(iframe);

      [
        { n: 'Fondo Oscuro', light: false },
        { n: 'Fondo Claro (Demo)', light: true },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = () => {
          try {
            iframe.contentDocument?.body?.classList.toggle('light', m.light);
          } catch (_) {}
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      return () => {
        iframe.remove();
      };
    },
  },

  // 7. Lightning Bolt Cursor
  {
    id: 'lightning-bolt',
    name: 'Lightning Bolt Cursor',
    category: 'cursors',
    catLabel: 'Cursor · Canvas 60fps',
    desc: 'Flecha eléctrica chisporroteando con estela de rayos ramificados y doble halo neón.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">ELECTRIC CURSOR</h1><p class="demo-sub">Mueve el ratón rápido para disparar ramificaciones eléctricas</p></div>`);
      let color = '#3e1ee3';
      [{ n:'Violet', c:'#3e1ee3' },{ n:'Emerald', c:'#10b981' },{ n:'Tesla', c:'#22d3ee' },{ n:'Red', c:'#f43f5e' }].forEach((p, idx) => {
        const b = document.createElement('button'); b.textContent = p.n; if (idx===0) b.classList.add('active');
        b.onclick = () => { color = p.c; extraControls.querySelectorAll('button').forEach((x)=>x.classList.remove('active')); b.classList.add('active'); };
        extraControls.appendChild(b);
      });
      const ARROW = [{x:0,y:0},{x:0,y:18},{x:5,y:14},{x:9,y:23},{x:12,y:21},{x:8,y:12},{x:15,y:12},{x:0,y:0}];
      let w=0, h=0;
      const resize = () => { const dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; canvas.width=w*dpr; canvas.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
      resize(); addEventListener('resize', resize);
      const trail = [], mouse = { x: w*0.55, y: h*0.5, active: false };
      const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; };
      addEventListener('mousemove', onMove);
      const drawBolt = (p1, p2, thick, op, branches) => {
        const dx=p2.x-p1.x, dy=p2.y-p1.y, dist=Math.hypot(dx,dy); if (dist<1.5) return;
        const ang=Math.atan2(dy,dx), steps=Math.max(3,Math.ceil(dist/5)), pts=[[0,0]], forks=[];
        for (let r=1;r<steps;r++) {
          const x=(r/steps)*dist, y=(Math.random()-0.5)*Math.min(dist*0.3,10); pts.push([x,y]);
          if (branches && Math.random()<0.2 && dist>15) { const bl=5+Math.random()*15, ba=(Math.random()-0.5)*(Math.PI/1.5), bx=x+Math.cos(ba)*bl, by=y+Math.sin(ba)*bl; forks.push([x,y,(x+bx)/2+(Math.random()-0.5)*3,(y+by)/2+(Math.random()-0.5)*3,bx,by]); }
        }
        pts.push([dist,0]);
        ctx.save(); ctx.translate(p1.x,p1.y); ctx.rotate(ang); ctx.lineCap='round'; ctx.lineJoin='round';
        ctx.shadowColor=color; ctx.shadowBlur=18*op;
        if (forks.length) { ctx.beginPath(); forks.forEach((f)=>{ctx.moveTo(f[0],f[1]);ctx.lineTo(f[2],f[3]);ctx.lineTo(f[4],f[5]);}); ctx.strokeStyle=`rgba(255,255,255,${op*0.8})`; ctx.lineWidth=Math.max(1,thick*0.5); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(0,0); for (let i=1;i<pts.length;i++) ctx.lineTo(pts[i][0],pts[i][1]);
        ctx.strokeStyle=color; ctx.globalAlpha=op*0.9; ctx.lineWidth=thick*1.9; ctx.stroke();
        ctx.strokeStyle='#fff'; ctx.globalAlpha=op; ctx.lineWidth=Math.max(0.8,thick); ctx.stroke();
        ctx.restore();
      };
      let raf=0;
      const loop = () => {
        ctx.clearRect(0,0,w,h);
        if (mouse.active) {
          trail.unshift({x:mouse.x,y:mouse.y}); if (trail.length>12) trail.length=12;
          for (let i=0;i<trail.length-1;i++) { const a=Math.max(0,1-i/(trail.length-1)); drawBolt(trail[i],trail[i+1],2*a,a,true); }
          const hd=trail[0]; for (let i=0;i<ARROW.length-1;i++) drawBolt({x:hd.x+ARROW[i].x,y:hd.y+ARROW[i].y},{x:hd.x+ARROW[i+1].x,y:hd.y+ARROW[i+1].y},1.7,1,false);
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); };
    },
  },

  // 8. Liquid Water Refraction (2 modos: franxudiaz.es + Editorya 2D Wave FBO)
  {
    id: 'water-refraction',
    name: 'Liquid Water Refraction',
    category: 'cursors',
    catLabel: 'Post-Proceso · WebGL / Wave FBO',
    source: 'https://franxudiaz.es/',
    desc: 'Dos modos de refracción líquida WebGL: (1) Ondas concéntricas RGB (franxudiaz.es) y (2) Simulación real de ecuación de onda 2D en FBO ping-pong + 8 anillos analíticos por clic (estilo Editorya). Admite imagen personalizada.',
    mount({ stage, createFullCanvas, compileQuadGL, extraControls }) {
      let mode = 'franxu'; // 'franxu' | 'editorya'
      let cleanupMode = null;
      let customImg = null;
      let uploadBtn = null;

      // Input oculto para probar cualquier imagen en modo Editorya
      const fileInput = document.createElement('input');
      fileInput.type = 'file';
      fileInput.accept = 'image/*';
      fileInput.style.display = 'none';
      stage.appendChild(fileInput);

      // Genera una textura editorial nítida (cuadrícula suiza + ondas de luz cálida + tipografía)
      // para que las ondas de refracción líquida se aprecien al instante sin depender de URLs externas.
      function createEditorialCanvas() {
        const off = document.createElement('canvas');
        off.width = 1600;
        off.height = 1000;
        const c = off.getContext('2d');

        // Fondo degradado editorial profundo
        const bg = c.createLinearGradient(0, 0, off.width, off.height);
        bg.addColorStop(0, '#0b0a10');
        bg.addColorStop(0.45, '#191326');
        bg.addColorStop(1, '#120d16');
        c.fillStyle = bg;
        c.fillRect(0, 0, off.width, off.height);

        // Velos de color orgánicos (inspirados en la paleta Wave Gradient de Editorya)
        const blobs = [
          { x: 380, y: 310, r: 520, c0: 'rgba(255, 54, 36, 0.72)', c1: 'rgba(255, 54, 36, 0)' },
          { x: 1180, y: 290, r: 540, c0: 'rgba(158, 171, 255, 0.68)', c1: 'rgba(158, 171, 255, 0)' },
          { x: 840, y: 730, r: 560, c0: 'rgba(255, 174, 0, 0.58)', c1: 'rgba(255, 174, 0, 0)' },
          { x: 1260, y: 760, r: 460, c0: 'rgba(226, 158, 255, 0.52)', c1: 'rgba(226, 158, 255, 0)' },
        ];
        c.globalCompositeOperation = 'screen';
        for (const b of blobs) {
          const g = c.createRadialGradient(b.x, b.y, 10, b.x, b.y, b.r);
          g.addColorStop(0, b.c0);
          g.addColorStop(1, b.c1);
          c.fillStyle = g;
          c.fillRect(0, 0, off.width, off.height);
        }
        c.globalCompositeOperation = 'source-over';

        // Cuadrícula editorial fina para evidenciar la curvatura óptica de cada onda
        c.strokeStyle = 'rgba(255,255,255,0.11)';
        c.lineWidth = 1;
        for (let x = 80; x < off.width; x += 80) {
          c.beginPath(); c.moveTo(x, 0); c.lineTo(x, off.height); c.stroke();
        }
        for (let y = 80; y < off.height; y += 80) {
          c.beginPath(); c.moveTo(0, y); c.lineTo(off.width, y); c.stroke();
        }

        // Anillos concéntricos sutiles de alto contraste
        c.strokeStyle = 'rgba(255,255,255,0.18)';
        c.lineWidth = 2;
        for (let i = 0; i < 7; i++) {
          c.beginPath();
          c.arc(off.width * 0.5, off.height * 0.5, 120 + i * 95, 0, Math.PI * 2);
          c.stroke();
        }

        // Tipografía editorial central
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = 'rgba(255,255,255,0.94)';
        c.font = '700 132px "Playfair Display", Georgia, serif';
        c.fillText('LIQUID GLASS', off.width * 0.5, off.height * 0.44);

        c.fillStyle = 'rgba(255,255,255,0.72)';
        c.font = '500 26px "JetBrains Mono", monospace';
        c.fillText('2D WAVE EQUATION FBO  ·  8 ANALYTIC CLICK RINGS  ·  OPTICAL DISPERSION', off.width * 0.5, off.height * 0.56);

        return off;
      }

      // ── MODO 1: Water Refraction (franxudiaz.es) ─────────────────────────
      function mountFranxu() {
        const canvas = createFullCanvas();
        const gl = canvas.getContext('webgl');
        const vs = `attribute vec2 a_pos; varying vec2 vUv; void main(){ vUv=a_pos*0.5+0.5; gl_Position=vec4(a_pos,0,1); }`;
        const fs = `
          precision highp float; varying vec2 vUv;
          uniform vec2 uRes, uMouse, uClickPos; uniform float uTime, uClick;
          vec3 bg(vec2 uv) {
            vec2 g = abs(fract(uv*vec2(18.0,11.0)-0.5)-0.5)/0.04;
            float grid = 1.0 - min(min(g.x,g.y),1.0);
            float rings = smoothstep(0.03,0.0,abs(fract(length((uv-0.5)*vec2(1.6,1.0))*5.0)-0.5));
            return mix(vec3(0.03,0.05,0.08),vec3(0.06,0.14,0.12),uv.y) + vec3(0.12,0.65,0.48)*grid*0.35 + vec3(0.3,0.85,0.95)*rings*0.25;
          }
          void main() {
            float asp = uRes.x/max(1.0,uRes.y);
            vec2 d = (vUv-uMouse)*vec2(asp,1.0); float r = length(d);
            vec2 dir = r>0.001 ? d/r : vec2(0.0);
            vec2 cd = (vUv-uClickPos)*vec2(asp,1.0); float cr = length(cd);
            float cMask = smoothstep(0.08,0.0,abs(cr-uClick*0.55))*(1.0-uClick);
            vec2 disp = dir*sin(r*45.0-uTime*5.0)*0.014*smoothstep(0.24,0.0,r) + (cr>0.001?cd/cr:vec2(0.0))*sin((cr-uClick*0.55)*40.0)*0.03*cMask;
            disp.x /= asp;
            gl_FragColor = vec4(bg(vUv+disp*1.45).r, bg(vUv+disp).g, bg(vUv+disp*0.55).b, 1.0);
          }
        `;
        const prog = compileQuadGL(gl, vs, fs);
        const uRes = gl.getUniformLocation(prog, 'uRes');
        const uMouse = gl.getUniformLocation(prog, 'uMouse');
        const uTime = gl.getUniformLocation(prog, 'uTime');
        const uClick = gl.getUniformLocation(prog, 'uClick');
        const uClickPos = gl.getUniformLocation(prog, 'uClickPos');

        const overlay = document.createElement('div');
        overlay.className = 'center-demo no-pointer';
        overlay.innerHTML = `<h1 class="demo-h1">WATER REFRACTION</h1><p class="demo-sub">Mueve el ratón y haz clic para lanzar ondas prismáticas RGB</p>`;
        stage.appendChild(overlay);

        const m = { x: 0.55, y: 0.5, tx: 0.55, ty: 0.5 };
        let cT = 1, cP = [0.55, 0.5];
        const onMove = (e) => { m.tx = e.clientX / innerWidth; m.ty = 1 - e.clientY / innerHeight; };
        const onDown = (e) => { cT = 0; cP = [e.clientX / innerWidth, 1 - e.clientY / innerHeight]; };
        addEventListener('mousemove', onMove);
        addEventListener('mousedown', onDown);
        const resize = () => {
          const dpr = Math.min(devicePixelRatio || 1, 2);
          canvas.width = innerWidth * dpr;
          canvas.height = innerHeight * dpr;
          gl.viewport(0, 0, canvas.width, canvas.height);
          gl.uniform2f(uRes, canvas.width, canvas.height);
        };
        resize();
        addEventListener('resize', resize);

        let raf = 0;
        const loop = (now) => {
          m.x += (m.tx - m.x) * 0.14;
          m.y += (m.ty - m.y) * 0.14;
          if (cT < 1) cT = Math.min(1, cT + 0.018);
          gl.uniform2f(uMouse, m.x, m.y);
          gl.uniform1f(uTime, now * 0.001);
          gl.uniform1f(uClick, cT);
          gl.uniform2f(uClickPos, cP[0], cP[1]);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);

        return () => {
          cancelAnimationFrame(raf);
          removeEventListener('resize', resize);
          removeEventListener('mousemove', onMove);
          removeEventListener('mousedown', onDown);
          canvas.remove();
          overlay.remove();
        };
      }

      // ── MODO 2: Editorya Liquid Ripple (2D Wave Equation FBO + 8 Click Rings en Three.js) ──
      function mountEditorya() {
        const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
        const dpr = Math.min(devicePixelRatio || 1, 2);
        renderer.setPixelRatio(dpr);
        renderer.setSize(innerWidth, innerHeight);
        renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
        stage.appendChild(renderer.domElement);

        const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const quadGeo = new THREE.PlaneGeometry(2, 2);

        const vs = `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position.xy, 0.0, 1.0);
          }
        `;

        // Buffer pass 1:1 de Editorya (ecuación de onda 2D ping-pong)
        const fsSim = `
          precision highp float;
          varying vec2 vUv;

          uniform sampler2D u_rippleTrail_buffer;
          uniform vec2 u_resolution;
          uniform float u_pixelRatio;
          uniform float u_deltaTime;
          uniform vec4 u_mousePosition; // xy = uv, zw = velocity
          uniform float u_mouseHover;
          uniform float u_mousePointerDown;
          uniform float u_trailRadius;
          uniform float u_trailSoftness;
          uniform float u_centerFade;
          uniform float u_trailStrength;
          uniform float u_trailDecay;

          void main() {
            vec2 uv = vUv;
            vec2 res = u_resolution / max(u_pixelRatio, 0.001);
            float ref = sqrt(res.x * res.y);

            const float simDetail = 800.0;
            vec2 simRes = res / ref * simDetail;
            vec2 px = 1.0 / simRes;

            vec4 prevData = texture2D(u_rippleTrail_buffer, uv);
            float current = prevData.r;
            float previous = prevData.g;

            float left  = texture2D(u_rippleTrail_buffer, uv - vec2(px.x, 0.0)).r;
            float right = texture2D(u_rippleTrail_buffer, uv + vec2(px.x, 0.0)).r;
            float down  = texture2D(u_rippleTrail_buffer, uv - vec2(0.0, px.y)).r;
            float up    = texture2D(u_rippleTrail_buffer, uv + vec2(0.0, px.y)).r;

            float neighborAverage = (left + right + down + up) * 0.25;
            float r = clamp(u_deltaTime * 60.0, 0.25, 2.0);
            float decay = pow(mix(0.95, 0.99, u_trailDecay), r);
            float next = (neighborAverage * 2.0 - previous) * decay;

            vec2 p     = uv * res / ref;
            vec2 mouse = u_mousePosition.xy * res / ref;
            float dist = distance(p, mouse);

            float stamp = 1.0 - smoothstep(u_trailRadius * (1.0 - u_trailSoftness), u_trailRadius, dist);
            float centerFade = smoothstep(0.0, u_centerFade * 0.2, dist);

            float speed = length(u_mousePosition.zw);
            float speedAmount = clamp(speed * u_trailStrength, 0.0, 1.0);
            float pressAmount = 1.0 + u_mousePointerDown * 1.5;

            next += stamp * centerFade * u_mouseHover * speedAmount * pressAmount * min(r, 3.0);
            next = clamp(next, -2.5, 2.5);

            gl_FragColor = vec4(next, current, 0.0, 1.0);
          }
        `;

        // Main pass 1:1 de Editorya (gradiente de altura + 8 anillos analíticos + dispersión RGB + coverFit)
        const fsMain = `
          precision highp float;
          varying vec2 vUv;

          uniform sampler2D u_rippleTrail_buffer;
          uniform sampler2D u_texture;
          uniform vec2 u_resolution;
          uniform vec2 u_texRes;
          uniform float u_pixelRatio;
          uniform float u_trailRadius;
          uniform float u_trailStrength;
          uniform float u_trailDecay;
          uniform float u_trailDisplacement;
          uniform float u_dispersion;
          uniform float u_clickRipple;
          uniform float u_clickSpeed;
          uniform vec3 u_clicks[8]; // xy = originUV, z = age (<0 inactive)

          vec2 coverFit(vec2 uv) {
            vec2 ratio = u_resolution / max(u_texRes, vec2(1.0));
            float maxRatio = max(ratio.x, ratio.y);
            return (uv - 0.5) * (ratio / maxRatio) + 0.5;
          }

          float clickLifetime() {
            float f = mix(0.9, 0.95, u_trailDecay);
            return -3.0 / (log(f) / log(10.0)) / 60.0;
          }

          vec2 clickRingOffset(vec2 uv, vec2 res, float ref, vec2 originUV, float age) {
            vec2 p      = uv * res / ref;
            vec2 origin = originUV * res / ref;
            vec2 d      = p - origin;
            float dist  = length(d);
            if (dist < 1e-5) return vec2(0.0);
            vec2 dir    = d / dist;

            float life = clickLifetime();
            float t = clamp(u_clickSpeed * age / life, 0.0, 1.0);

            float reach = u_trailRadius * 3.0;
            float front = reach * t;
            float k    = 6.2831853 / max(0.25 * reach, 1e-4);
            float band = max(0.25 * reach, 1e-3);

            float x        = dist - front;
            float envelope = exp(-(x * x) / (band * band));
            float fade     = 1.0 - smoothstep(life * 0.6, life, age);
            float wave     = cos(k * x) * envelope * fade;

            vec2 dirUV = normalize(dir * ref / res);
            return dirUV * wave * u_trailStrength * 0.024;
          }

          void main() {
            vec2 uv = vUv;
            vec2 res = u_resolution / max(u_pixelRatio, 0.001);
            float ref = sqrt(res.x * res.y);

            const float simDetail = 800.0;
            vec2 simRes = res / ref * simDetail;
            vec2 px = 1.0 / simRes;

            float hL = texture2D(u_rippleTrail_buffer, uv - vec2(px.x, 0.0)).r;
            float hR = texture2D(u_rippleTrail_buffer, uv + vec2(px.x, 0.0)).r;
            float hD = texture2D(u_rippleTrail_buffer, uv - vec2(0.0, px.y)).r;
            float hU = texture2D(u_rippleTrail_buffer, uv + vec2(0.0, px.y)).r;

            vec2 grad = vec2(hL - hR, hD - hU);
            vec2 dragOffset = grad * u_trailDisplacement * ref / res;

            vec2 clickOffset = vec2(0.0);
            if (u_clickRipple > 0.5) {
              float life = clickLifetime();
              for (int i = 0; i < 8; i++) {
                float age = u_clicks[i].z;
                if (age < 0.0 || age > life) continue;
                clickOffset += clickRingOffset(uv, res, ref, u_clicks[i].xy, age);
              }
            }

            vec2 baseOffset = dragOffset + clickOffset;
            vec2 offsetR = baseOffset * (1.0 - u_dispersion * 0.5);
            vec2 offsetG = baseOffset;
            vec2 offsetB = baseOffset * (1.0 + u_dispersion * 0.5);

            vec4 sR = texture2D(u_texture, clamp(coverFit(uv + offsetR), 0.001, 0.999));
            vec4 sG = texture2D(u_texture, clamp(coverFit(uv + offsetG), 0.001, 0.999));
            vec4 sB = texture2D(u_texture, clamp(coverFit(uv + offsetB), 0.001, 0.999));

            // Sutil brillo especular en las crestas de onda para realzar el efecto líquido
            float spec = clamp(length(baseOffset) * 18.0, 0.0, 0.14);
            gl_FragColor = vec4(vec3(sR.r, sG.g, sB.b) + spec, 1.0);
          }
        `;

        // Textura de contenido (imagen personalizada o canvas editorial)
        const baseSource = customImg || createEditorialCanvas();
        let contentTex = new THREE.Texture(baseSource);
        contentTex.minFilter = THREE.LinearFilter;
        contentTex.magFilter = THREE.LinearFilter;
        contentTex.wrapS = THREE.ClampToEdgeWrapping;
        contentTex.wrapT = THREE.ClampToEdgeWrapping;
        contentTex.needsUpdate = true;

        const getSourceSize = (src) => [
          src.naturalWidth || src.width || 1600,
          src.naturalHeight || src.height || 1000,
        ];
        const [initW, initH] = getSourceSize(baseSource);

        // Parámetros fieles al hero de Editorya
        const PARAMS = {
          trailRadius: 0.1,
          trailSoftness: 0.5,
          centerFade: 0.25,
          trailStrength: 0.45,
          trailDecay: 0.35,
          trailDisplacement: 0.036,
          dispersion: 0.14,
          clickSpeed: 1.0,
        };
        const clickLife = () => {
          const f = 0.9 + (0.95 - 0.9) * PARAMS.trailDecay;
          return -3.0 / (Math.log(f) / Math.LN10) / 60.0;
        };

        // 8 slots de anillos analíticos por clic
        const clicks = Array.from({ length: 8 }, () => new THREE.Vector3(0.5, 0.5, -1));
        function spawnClick(uvx, uvy) {
          let target = 0, best = -1e9;
          for (let i = 0; i < 8; i++) {
            const score = clicks[i].z < 0 ? 1e6 : clicks[i].z;
            if (score > best) { best = score; target = i; }
          }
          clicks[target].set(uvx, uvy, 0);
        }
        spawnClick(0.5, 0.5);

        const rtOpts = {
          type: THREE.HalfFloatType,
          minFilter: THREE.LinearFilter,
          magFilter: THREE.LinearFilter,
          wrapS: THREE.ClampToEdgeWrapping,
          wrapT: THREE.ClampToEdgeWrapping,
          depthBuffer: false,
          stencilBuffer: false,
        };

        let rtA, rtB;
        function buildRTs() {
          if (rtA) rtA.dispose();
          if (rtB) rtB.dispose();
          const ref = Math.sqrt(innerWidth * innerHeight);
          const simW = Math.max(128, Math.round((innerWidth / ref) * 800));
          const simH = Math.max(128, Math.round((innerHeight / ref) * 800));
          rtA = new THREE.WebGLRenderTarget(simW, simH, rtOpts);
          rtB = new THREE.WebGLRenderTarget(simW, simH, rtOpts);
          renderer.setRenderTarget(rtA); renderer.clearColor();
          renderer.setRenderTarget(rtB); renderer.clearColor();
          renderer.setRenderTarget(null);
        }
        buildRTs();

        const simMat = new THREE.ShaderMaterial({
          vertexShader: vs,
          fragmentShader: fsSim,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            u_rippleTrail_buffer: { value: rtA.texture },
            u_resolution: { value: new THREE.Vector2(innerWidth * dpr, innerHeight * dpr) },
            u_pixelRatio: { value: dpr },
            u_deltaTime: { value: 1 / 60 },
            u_mousePosition: { value: new THREE.Vector4(0.5, 0.5, 0, 0) },
            u_mouseHover: { value: 0 },
            u_mousePointerDown: { value: 0 },
            u_trailRadius: { value: PARAMS.trailRadius },
            u_trailSoftness: { value: PARAMS.trailSoftness },
            u_centerFade: { value: PARAMS.centerFade },
            u_trailStrength: { value: PARAMS.trailStrength },
            u_trailDecay: { value: PARAMS.trailDecay },
          },
        });

        const mainMat = new THREE.ShaderMaterial({
          vertexShader: vs,
          fragmentShader: fsMain,
          depthTest: false,
          depthWrite: false,
          uniforms: {
            u_rippleTrail_buffer: { value: rtA.texture },
            u_texture: { value: contentTex },
            u_resolution: { value: new THREE.Vector2(innerWidth * dpr, innerHeight * dpr) },
            u_texRes: { value: new THREE.Vector2(initW, initH) },
            u_pixelRatio: { value: dpr },
            u_trailRadius: { value: PARAMS.trailRadius },
            u_trailStrength: { value: PARAMS.trailStrength },
            u_trailDecay: { value: PARAMS.trailDecay },
            u_trailDisplacement: { value: PARAMS.trailDisplacement },
            u_dispersion: { value: PARAMS.dispersion },
            u_clickRipple: { value: 1.0 },
            u_clickSpeed: { value: PARAMS.clickSpeed },
            u_clicks: { value: clicks },
          },
        });

        const simScene = new THREE.Scene();
        simScene.add(new THREE.Mesh(quadGeo, simMat));
        const mainScene = new THREE.Scene();
        mainScene.add(new THREE.Mesh(quadGeo, mainMat));

        const onResize = () => {
          const curDpr = Math.min(devicePixelRatio || 1, 2);
          renderer.setPixelRatio(curDpr);
          renderer.setSize(innerWidth, innerHeight);
          simMat.uniforms.u_resolution.value.set(innerWidth * curDpr, innerHeight * curDpr);
          simMat.uniforms.u_pixelRatio.value = curDpr;
          mainMat.uniforms.u_resolution.value.set(innerWidth * curDpr, innerHeight * curDpr);
          mainMat.uniforms.u_pixelRatio.value = curDpr;
          buildRTs();
        };
        addEventListener('resize', onResize);

        let mx = 0.5, my = 0.5, prevMx = 0.5, prevMy = 0.5;
        let hover = 0, pointerDown = 0;
        const onMove = (e) => {
          mx = e.clientX / innerWidth;
          my = 1 - e.clientY / innerHeight;
          hover = 1;
        };
        const onDown = (e) => {
          mx = e.clientX / innerWidth;
          my = 1 - e.clientY / innerHeight;
          hover = 1;
          pointerDown = 1;
          spawnClick(mx, my);
        };
        const onUp = () => { pointerDown = 0; };
        const onLeave = () => { hover = 0; pointerDown = 0; };

        addEventListener('mousemove', onMove);
        addEventListener('mousedown', onDown);
        addEventListener('mouseup', onUp);
        document.addEventListener('mouseleave', onLeave);

        const onFileChange = (e) => {
          const file = e.target.files && e.target.files[0];
          if (!file) return;
          const url = URL.createObjectURL(file);
          const img = new Image();
          img.onload = () => {
            customImg = img;
            const nextTex = new THREE.Texture(img);
            nextTex.minFilter = THREE.LinearFilter;
            nextTex.magFilter = THREE.LinearFilter;
            nextTex.wrapS = THREE.ClampToEdgeWrapping;
            nextTex.wrapT = THREE.ClampToEdgeWrapping;
            nextTex.needsUpdate = true;
            contentTex.dispose();
            contentTex = nextTex;
            mainMat.uniforms.u_texture.value = contentTex;
            const [iw, ih] = getSourceSize(img);
            mainMat.uniforms.u_texRes.value.set(iw, ih);
            URL.revokeObjectURL(url);
          };
          img.src = url;
        };
        fileInput.addEventListener('change', onFileChange);

        let raf = 0;
        let lastTime = performance.now();
        const loop = (now) => {
          const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001));
          lastTime = now;

          const vx = (mx - prevMx) / dt;
          const vy = (my - prevMy) / dt;
          prevMx = mx;
          prevMy = my;

          const life = clickLife();
          for (let i = 0; i < 8; i++) {
            if (clicks[i].z >= 0) {
              clicks[i].z += dt;
              if (clicks[i].z > life) clicks[i].z = -1;
            }
          }

          // 1) Simulación 2D Wave Equation en FBO ping-pong (rtA -> rtB)
          simMat.uniforms.u_rippleTrail_buffer.value = rtA.texture;
          simMat.uniforms.u_deltaTime.value = dt;
          simMat.uniforms.u_mousePosition.value.set(mx, my, vx, vy);
          simMat.uniforms.u_mouseHover.value = hover;
          simMat.uniforms.u_mousePointerDown.value = pointerDown;

          renderer.setRenderTarget(rtB);
          renderer.render(simScene, orthoCam);

          // Swap ping-pong
          const tmp = rtA; rtA = rtB; rtB = tmp;

          // 2) Pasada principal de refracción óptica + dispersión cromática RGB
          mainMat.uniforms.u_rippleTrail_buffer.value = rtA.texture;
          renderer.setRenderTarget(null);
          renderer.render(mainScene, orthoCam);

          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);

        return () => {
          cancelAnimationFrame(raf);
          removeEventListener('resize', onResize);
          removeEventListener('mousemove', onMove);
          removeEventListener('mousedown', onDown);
          removeEventListener('mouseup', onUp);
          document.removeEventListener('mouseleave', onLeave);
          fileInput.removeEventListener('change', onFileChange);
          rtA.dispose();
          rtB.dispose();
          contentTex.dispose();
          quadGeo.dispose();
          simMat.dispose();
          mainMat.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      }

      const MODES = [
        { id: 'franxu', label: 'Water Refraction (franxudiaz.es)' },
        { id: 'editorya', label: 'Editorya Liquid Ripple (Wave FBO)' },
      ];
      const modeBtns = [];

      function activateMode(nextMode) {
        if (cleanupMode) { cleanupMode(); cleanupMode = null; }
        mode = nextMode;
        modeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
        if (uploadBtn) uploadBtn.style.display = mode === 'editorya' ? '' : 'none';
        cleanupMode = mode === 'editorya' ? mountEditorya() : mountFranxu();
      }

      if (extraControls) {
        MODES.forEach((m) => {
          const btn = document.createElement('button');
          btn.className = 'pill-btn' + (m.id === mode ? ' is-active' : '');
          btn.dataset.mode = m.id;
          btn.textContent = m.label;
          btn.addEventListener('click', () => activateMode(m.id));
          extraControls.appendChild(btn);
          modeBtns.push(btn);
        });

        uploadBtn = document.createElement('button');
        uploadBtn.className = 'pill-btn';
        uploadBtn.textContent = '🖼 Probar otra imagen';
        uploadBtn.style.display = 'none';
        uploadBtn.addEventListener('click', () => fileInput.click());
        extraControls.appendChild(uploadBtn);
      }

      activateMode('franxu');

      return () => {
        if (cleanupMode) cleanupMode();
        fileInput.remove();
      };
    },
  },

  // 9. Fireball & Ember Bokeh Cursor (GabbeV / DMRPox)
  {
    id: 'fireball-sparks',
    name: 'Fireball & Ember Bokeh (DMRPox)',
    category: 'cursors',
    catLabel: 'Cursor · Bokeh + Chispas',
    author: 'GabbeV',
    desc: 'Enjambre de círculos bokeh cálidos (rojo, naranja, ámbar y dorado) con bordes nítidos semitransparentes + micro-chispas blancas disparadas radialmente desde el puntero.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.14">EMBER BOKEH</h1><p class="demo-sub">Círculos bokeh cálidos + micro-chispas blancas · Clic para ráfaga extra</p></div>`
      );

      const PALETTES = [
        {
          n: 'Ember Original',
          bg: '#11181f',
          core: ['#ff2a2a', '#ff521b', '#ff8c1a', '#ffb703', '#facc15'],
          outer: ['#ef4444', '#dc2626', '#991b1b', '#7f1d1d', '#ea580c', '#d97706', '#f59e0b', '#b45309', '#ca8a04'],
          spark: '#ffffff',
        },
        {
          n: 'Cyber Cyan',
          bg: '#08111a',
          core: ['#22d3ee', '#38bdf8', '#818cf8', '#e0f2fe'],
          outer: ['#0284c7', '#0369a1', '#1d4ed8', '#4f46e5', '#06b6d4', '#0e7490'],
          spark: '#e0f2fe',
        },
        {
          n: 'Emerald',
          bg: '#091411',
          core: ['#10ff62', '#34d399', '#a7f3d0', '#4ade80'],
          outer: ['#059669', '#047857', '#065f46', '#10b981', '#15803d', '#22c55e'],
          spark: '#ecfdf5',
        },
      ];
      let pal = PALETTES[0];

      PALETTES.forEach((p, idx) => {
        const b = document.createElement('button');
        b.textContent = p.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          pal = p;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      let w = 0, h = 0;
      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      addEventListener('resize', resize);

      const orbs = [];
      const sparks = [];
      const ptr = { x: w * 0.5, y: h * 0.5, px: w * 0.5, py: h * 0.5, active: false };
      const pick = (arr) => arr[(Math.random() * arr.length) | 0];

      const spawnCluster = (x, y, intensity = 1) => {
        const coreCount = Math.max(1, Math.round(2 * intensity));
        for (let i = 0; i < coreCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = Math.random() * 1.4 * intensity;
          orbs.push({
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 14,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 0.15,
            r: 7 + Math.random() * 12,
            life: 1,
            decay: 0.022 + Math.random() * 0.018,
            maxAlpha: 0.65 + Math.random() * 0.3,
            color: pick(pal.core),
            drag: 0.94,
          });
        }
        const outerCount = Math.max(1, Math.round(2.4 * intensity));
        for (let i = 0; i < outerCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (1.4 + Math.random() * 4.4) * Math.min(1.5, intensity);
          orbs.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 0.25,
            r: 9 + Math.random() * 17,
            life: 1,
            decay: 0.011 + Math.random() * 0.014,
            maxAlpha: 0.32 + Math.random() * 0.52,
            color: pick(pal.outer),
            drag: 0.968,
          });
        }
        const sparkCount = Math.max(1, Math.round(2.2 * intensity));
        for (let i = 0; i < sparkCount; i++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = (2.2 + Math.random() * 6.8) * Math.min(1.6, intensity);
          sparks.push({
            x,
            y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            r: 0.9 + Math.random() * 1.1,
            life: 1,
            decay: 0.012 + Math.random() * 0.016,
            drag: 0.976,
          });
        }
      };

      const onMove = (e) => {
        ptr.active = true;
        ptr.px = ptr.x; ptr.py = ptr.y;
        ptr.x = e.clientX; ptr.y = e.clientY;
        const speed = Math.hypot(ptr.x - ptr.px, ptr.y - ptr.py);
        const intensity = Math.min(2.2, 0.75 + speed * 0.03);
        spawnCluster(ptr.x, ptr.y, intensity);
      };
      const onDown = (e) => {
        if (e.target.closest('aside, .topbar, .extra-controls')) return;
        spawnCluster(e.clientX, e.clientY, 3.2);
      };
      const onLeave = () => { ptr.active = false; };
      addEventListener('mousemove', onMove);
      addEventListener('mousedown', onDown);
      addEventListener('mouseleave', onLeave);

      let raf = 0;
      let frame = 0;
      const loop = (now) => {
        frame++;
        const t = now * 0.001;
        if (!ptr.active) {
          ptr.x = w * 0.5 + Math.cos(t * 1.4) * Math.min(220, w * 0.18);
          ptr.y = h * 0.5 + Math.sin(t * 2.1) * Math.min(130, h * 0.16);
          if (frame % 2 === 0) spawnCluster(ptr.x, ptr.y, 0.95);
        } else if (frame % 3 === 0) {
          spawnCluster(ptr.x, ptr.y, 0.55);
        }

        ctx.fillStyle = pal.bg;
        ctx.fillRect(0, 0, w, h);

        for (let i = orbs.length - 1; i >= 0; i--) {
          const o = orbs[i];
          o.x += o.vx; o.y += o.vy;
          o.vx *= o.drag; o.vy *= o.drag;
          o.life -= o.decay;
          if (o.life <= 0) { orbs.splice(i, 1); continue; }
          ctx.globalAlpha = Math.max(0, o.life * o.maxAlpha);
          ctx.fillStyle = o.color;
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r * (0.75 + 0.25 * o.life), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = pal.spark;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx; s.y += s.vy;
          s.vx *= s.drag; s.vy *= s.drag;
          s.life -= s.decay;
          if (s.life <= 0) { sparks.splice(i, 1); continue; }
          ctx.globalAlpha = Math.max(0, s.life * 0.92);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        removeEventListener('resize', resize);
        removeEventListener('mousemove', onMove);
        removeEventListener('mousedown', onDown);
        removeEventListener('mouseleave', onLeave);
      };
    },
  },

  // 10. REAL 1:1 Shrinking Ring-Cones Cursor (natewiley / GgQYyv)
  {
    id: 'gravitation-cursor',
    name: 'Gravitation 3D Rings (GgQYyv)',
    category: 'cursors',
    catLabel: 'Cursor · Canvas 2D 1:1',
    author: 'Nate Wiley',
    desc: 'Port EXACTO 1:1 de natewiley/pen/GgQYyv: 200 anillos que nacen en el cursor y se encogen hacia fuera (r *= 0.96) formando conos afilados con ciclo HSL continuo.',
    mount({ stage, createFullCanvas, extraControls }) {
      const canvas = createFullCanvas();
      const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML(
        'beforeend',
        `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.10">GRAVITATION</h1><p class="demo-sub">Port exacto 1:1 de natewiley/GgQYyv · 200 anillos decrecientes con ciclo HSL</p></div>`
      );

      let lockedHue = null;
      [
        { n: 'Ciclo Original', h: null },
        { n: 'Magenta', h: 305 },
        { n: 'Naranja', h: 16 },
        { n: 'Lima', h: 92 },
        { n: 'Turquesa', h: 162 },
        { n: 'Azul', h: 226 },
      ].forEach((m, idx) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (idx === 0) b.classList.add('active');
        b.onclick = (e) => {
          e.stopPropagation();
          lockedHue = m.h;
          extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      let w = 0, h = 0;
      const resize = () => {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        w = innerWidth; h = innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, w, h);
      };
      resize();
      addEventListener('resize', resize);

      const mouse = { x: null, y: null };
      const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
      const onTouchMove = (e) => { if (e.touches[0]) { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; } };
      const onLeave = () => { mouse.x = null; mouse.y = null; };
      addEventListener('mousemove', onMove);
      addEventListener('touchmove', onTouchMove, { passive: true });
      addEventListener('mouseleave', onLeave);
      addEventListener('touchend', onLeave);

      const rand = (min, max) => (max === undefined ? Math.random() * min : min + Math.random() * (max - min));
      const TWO_PI = Math.PI * 2;
      const MAX = 200;
      const clearColor = 'rgba(0,0,0,.1)';
      let hue = 0;
      const particles = [];
      const timers = [];

      function P() {}
      P.prototype = {
        constructor: P,
        init() {
          this.r = rand(10) + 10;
          this.v = this.r / 3;
          this.x = mouse.x !== null ? mouse.x : w / 2 - this.r;
          this.y = mouse.y !== null ? mouse.y : h / 2 - this.r;
          this.vx = rand(-1 * this.v, this.v);
          this.vy = rand(-1 * this.v, this.v);
          this.dv = 0.96;
          const activeHue = lockedHue !== null ? lockedHue : hue;
          this.color = `hsla(${activeHue}, 100%, 50%, 1)`;
          this.life = 0;
          this.maxLife = rand(500);
        },
        draw() {
          ctx.globalCompositeOperation = 'source-atop';
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.r, 0, TWO_PI);
          ctx.stroke();
          this.update();
        },
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.r *= this.dv;
          this.vx *= this.dv;
          this.vy *= this.dv;
          this.life++;
          if (this.life >= this.maxLife || this.r <= 0.2) {
            this.init();
          }
        },
      };

      for (let i = 0; i < MAX; i++) {
        timers.push(
          setTimeout(() => {
            const p = new P();
            p.init();
            particles.push(p);
          }, i * 10)
        );
      }

      let raf = 0;
      const loop = () => {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = clearColor;
        ctx.fillRect(0, 0, w, h);
        hue = (hue + 0.3) % 360;

        for (let i = 0; i < particles.length; i++) {
          particles[i].draw();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);

      return () => {
        cancelAnimationFrame(raf);
        timers.forEach((id) => clearTimeout(id));
        removeEventListener('resize', resize);
        removeEventListener('mousemove', onMove);
        removeEventListener('touchmove', onTouchMove);
        removeEventListener('mouseleave', onLeave);
        removeEventListener('touchend', onLeave);
      };
    },
  },
];
