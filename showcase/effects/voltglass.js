// 1:1 VoltGlass Interactive Electric Glass Orb (Canvas 2D Additive Plasma + 3D Orbital Dust + Shockwave)
// Pure vanilla ES module port with all 5 palettes (Aurora, Ember, Venom, Rose, Frost) & 3 styles (Rings, Cloud, Storm).

const PALETTES = {
  aurora: { label: 'Aurora', glass: [11, 16, 48], rim: [109, 141, 255], rimHex: '#6d8dff', dustA: [196, 181, 253], dustB: [103, 232, 249] },
  ember:  { label: 'Ember',  glass: [28, 11, 5],  rim: [255, 122, 61],  rimHex: '#ff7a3d', dustA: [255, 210, 154], dustB: [255, 90, 95] },
  venom:  { label: 'Venom',  glass: [4, 19, 12],  rim: [61, 255, 154],  rimHex: '#3dff9a', dustA: [212, 255, 122], dustB: [61, 255, 240] },
  rose:   { label: 'Rose',   glass: [26, 6, 19],  rim: [255, 79, 163],  rimHex: '#ff4fa3', dustA: [255, 194, 230], dustB: [179, 107, 255] },
  frost:  { label: 'Frost',  glass: [10, 18, 32], rim: [207, 232, 255], rimHex: '#cfe8ff', dustA: [255, 255, 255], dustB: [159, 216, 255] },
};

const STYLES = {
  rings: { label: 'Rings', order: 0.92, speed: 1.0, boltCount: 3, boltPower: 1.0, crackle: 1.0, sharpness: 0.45 },
  cloud: { label: 'Cloud', order: 0.12, speed: 1.0, boltCount: 3, boltPower: 1.0, crackle: 1.0, sharpness: 0.45 },
  storm: { label: 'Storm', order: 0.45, speed: 1.8, boltCount: 7, boltPower: 1.3, crackle: 2.2, sharpness: 0.70 },
};

const TWO_PI = Math.PI * 2;
const SPRITES = 8;
const BOLT_SEGS = 22;
const FIL_SEGS = 18;
const MAX_FIL = 4;
const RINGS = 5;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut3 = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
const rgba = (c, a) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${clamp(a, 0, 1).toFixed(3)})`;
const mixRGB = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const lighten = (c, t) => [lerp(c[0], 255, t), lerp(c[1], 255, t), lerp(c[2], 255, t)];

function mulberry32(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 1831565813) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSprite(rgb) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 48;
  const ctx = cv.getContext('2d');
  const hot = lighten(rgb, 0.7);
  const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, rgba(hot, 1));
  g.addColorStop(0.22, rgba(hot, 0.95));
  g.addColorStop(0.45, rgba(rgb, 0.38));
  g.addColorStop(1, rgba(rgb, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 48, 48);
  return cv;
}

export const VOLTGLASS_EFFECT = {
  id: 'voltglass-orb',
  name: 'VoltGlass Plasma Orb (Interactive)',
  category: 'backgrounds',
  catLabel: 'Fondo & Cursor · Esfera Eléctrica 1:1',
  desc: 'Port 1:1 de VoltGlass: esfera de cristal eléctrico con anillos de polvo orbital en 3D, rayos fractales por el borde, filamentos de plasma al cursor y onda expansiva al mantener pulsado y soltar.',
  mount({ stage, extraControls, activePreset }) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#000000;overflow:hidden;user-select:none;';

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    wrap.appendChild(canvas);
    stage.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    if (!ctx) return () => { wrap.remove(); };

    let palKey = activePreset?.id === 'playful-kinetic' ? 'rose' : 'aurora';
    let styKey = 'rings';
    let pal = PALETTES[palKey];
    let sty = STYLES[styKey];
    let sprites = [];

    const rebuildSprites = () => {
      sprites = Array.from({ length: SPRITES }, (_, i) => makeSprite(mixRGB(pal.dustA, pal.dustB, i / (SPRITES - 1))));
    };
    rebuildSprites();

    const DUST_COUNT = 520;
    const dust = {
      a: new Float32Array(DUST_COUNT), th: new Float32Array(DUST_COUNT), h: new Float32Array(DUST_COUNT),
      w: new Float32Array(DUST_COUNT), sz: new Float32Array(DUST_COUNT), ph: new Float32Array(DUST_COUNT),
      mx: new Float32Array(DUST_COUNT), cph: new Float32Array(DUST_COUNT), sph: new Float32Array(DUST_COUNT),
      cps: new Float32Array(DUST_COUNT), sps: new Float32Array(DUST_COUNT),
      ox: new Float32Array(DUST_COUNT), oy: new Float32Array(DUST_COUNT),
      vx: new Float32Array(DUST_COUNT), vy: new Float32Array(DUST_COUNT),
    };
    const pxArr = new Float32Array(DUST_COUNT);
    const pyArr = new Float32Array(DUST_COUNT);
    const pzArr = new Float32Array(DUST_COUNT);
    const perspArr = new Float32Array(DUST_COUNT);

    let dustIntro = 1;
    function rebuildDust() {
      const rnd = mulberry32(13);
      const ord = sty.order;
      const spread = 1.75;
      const perRing = Math.max(1, Math.ceil(DUST_COUNT / RINGS));
      for (let i = 0; i < DUST_COUNT; i++) {
        const ring = i % RINGS;
        const idx = Math.floor(i / RINGS);
        const s = lerp(1, spread, ring / 4) + (rnd() - 0.5) * 0.04 * (1 - ord);
        const c = lerp(0.3, spread, Math.pow(rnd(), 0.85));
        const rad = lerp(c, s, ord);
        const u = (rnd() + rnd() + rnd()) / 3 - 0.5;
        const dh = lerp(u * 0.7, u * 0.1, ord);
        const wCloud = (0.35 + rnd() * 0.5) / Math.pow(c, 0.7);
        const wRing = (0.5 / Math.pow(s, 0.7)) * (1 + (rnd() - 0.5) * 0.16 * (1 - ord));
        const psi = lerp((rnd() - 0.5) * 1.4, (ring - 2) * 0.5, ord);
        const phi = lerp(rnd() * TWO_PI, ring * 0.9, ord);
        const thRing = (idx / perRing) * TWO_PI + ring * 0.7;
        dust.a[i] = rad;
        dust.th[i] = lerp(rnd() * TWO_PI, thRing, ord);
        dust.h[i] = dh * rad;
        dust.w[i] = lerp(wCloud, wRing, ord);
        dust.sz[i] = lerp(Math.pow(rnd(), 1.8), 0.3 + rnd() * 0.15, ord * 0.75);
        dust.ph[i] = rnd() * TWO_PI;
        dust.mx[i] = Math.floor(rnd() * SPRITES);
        dust.cph[i] = Math.cos(phi); dust.sph[i] = Math.sin(phi);
        dust.cps[i] = Math.cos(psi); dust.sps[i] = Math.sin(psi);
      }
      dustIntro = 0;
    }
    rebuildDust();

    // Lightning bolts around rim
    const bolts = [];
    const jitterBolt = (b) => {
      let v = 0;
      for (let i = 0; i < BOLT_SEGS; i++) {
        v = v * b.smooth + (Math.random() - 0.5) * 2 * b.amp;
        b.d[i] = v;
      }
    };
    const resetBolt = (b, rate, biasAng) => {
      b.ang = biasAng === null ? Math.random() * TWO_PI : biasAng + (Math.random() - 0.5) * 0.9;
      b.span = 0.35 + Math.random() * 0.8;
      b.amp = (0.02 + 0.06 * sty.sharpness) * (0.6 + Math.random() * 0.8);
      b.smooth = lerp(0.8, 0.4, sty.sharpness);
      b.life = 0.09 + Math.random() * 0.17;
      b.age = -(Math.random() * 0.45) / Math.max(0.1, rate);
      b.jit = 0;
      jitterBolt(b);
      b.branches = [];
      if (Math.random() < 0.15 + 0.5 * sty.sharpness) {
        b.branches.push({
          k: 4 + Math.floor(Math.random() * 14),
          dir: (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random() * 0.7),
          len: 0.1 + Math.random() * 0.14,
          jag: [Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5],
        });
      }
    };
    const syncBolts = () => {
      while (bolts.length > sty.boltCount) bolts.pop();
      while (bolts.length < sty.boltCount) {
        const b = { ang: 0, span: 0, amp: 0.05, smooth: 0.5, age: 0, life: 0.1, jit: 0, d: new Float32Array(BOLT_SEGS), branches: [] };
        resetBolt(b, sty.crackle, null);
        bolts.push(b);
      }
    };
    syncBolts();

    const fil = { d: new Float32Array(MAX_FIL * FIL_SEGS), sx: new Float32Array(MAX_FIL), sy: new Float32Array(MAX_FIL), t: 1 };
    const stepFil = (dt) => {
      fil.t += dt;
      if (fil.t < 0.05) return;
      fil.t = 0;
      for (let i = 0; i < MAX_FIL; i++) {
        let v = 0;
        for (let j = 0; j < FIL_SEGS; j++) { v = v * 0.5 + (Math.random() - 0.5) * 2; fil.d[i * FIL_SEGS + j] = v; }
        const a = Math.random() * TWO_PI;
        fil.sx[i] = Math.cos(a) * 0.3;
        fil.sy[i] = Math.sin(a) * 0.3;
      }
    };

    const strokeElectric = (rimRGB, hotRGB, scale, alpha, mul = 1) => {
      ctx.lineWidth = 8 * scale * mul; ctx.strokeStyle = rgba(rimRGB, 0.11 * alpha); ctx.stroke();
      ctx.lineWidth = 3.4 * scale * mul; ctx.strokeStyle = rgba(rimRGB, 0.32 * alpha); ctx.stroke();
      ctx.lineWidth = 1.3 * scale * mul; ctx.strokeStyle = rgba(hotRGB, 0.95 * alpha); ctx.stroke();
    };

    const view = { w: 1, h: 1, dpr: 1 };
    const orb = { cx: 0, cy: 0, R: 1 };
    const ptr = { x: -1e4, y: -1e4, lx: 0, ly: 0, inside: false, tx: 0, ty: 0, px: 0, py: 0, energy: 0 };
    let simT = 0, orbIntro = 0, hoverAmt = 0, pressAmt = 0, pressing = false;
    let flashAmt = 0, shockProg = 1, shockPow = 0, crackleBoost = 0;

    const resize = () => {
      view.w = Math.max(1, wrap.clientWidth);
      view.h = Math.max(1, wrap.clientHeight);
      view.dpr = clamp(Math.min(devicePixelRatio || 1, 2, Math.sqrt(32e5 / (view.w * view.h))), 1, 2);
      canvas.width = Math.round(view.w * view.dpr);
      canvas.height = Math.round(view.h * view.dpr);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      const ins = x >= 0 && x <= r.width && y >= 0 && y <= r.height;
      if (ins && ptr.inside) ptr.energy = Math.min(1, ptr.energy + Math.hypot(x - ptr.lx, y - ptr.ly) / 160);
      if (ins) { ptr.lx = x; ptr.ly = y; }
      ptr.x = x; ptr.y = y; ptr.inside = ins;
      const half = Math.max(1, Math.min(r.width, r.height) / 2);
      ptr.tx = ins ? clamp((x - r.width / 2) / half, -1, 1) : 0;
      ptr.ty = ins ? clamp((y - r.height / 2) / half, -1, 1) : 0;
    };
    const onDown = (e) => {
      if (e.target?.closest?.('.sidebar,.inspector,.topbar')) return;
      const r = wrap.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (Math.hypot(x - orb.cx, y - orb.cy) <= orb.R * 1.65) {
        ptr.x = x; ptr.y = y; ptr.inside = true; pressing = true;
      }
    };
    const releaseShock = () => {
      if (!pressing) return;
      pressing = false;
      const pow = 0.35 + 0.65 * pressAmt;
      flashAmt = Math.max(flashAmt, pow);
      crackleBoost = pow;
      shockProg = 0;
      shockPow = pow;
      const force = 450 + 900 * pow;
      for (let i = 0; i < DUST_COUNT; i++) {
        const dx = pxArr[i] - orb.cx, dy = pyArr[i] - orb.cy;
        const dist = Math.hypot(dx, dy) + 1;
        const fall = 1 / (1 + dist / (orb.R * 0.9));
        dust.vx[i] += (dx / dist) * force * fall;
        dust.vy[i] += (dy / dist) * force * fall;
      }
    };
    const onLeave = () => { ptr.inside = false; ptr.tx = 0; ptr.ty = 0; };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', releaseShock, { passive: true });
    window.addEventListener('pointercancel', () => { pressing = false; }, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    if (extraControls) {
      Object.entries(PALETTES).forEach(([k, p]) => {
        const b = document.createElement('button');
        b.innerHTML = `<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${p.rimHex};box-shadow:0 0 6px ${p.rimHex};margin-right:5px;vertical-align:middle;"></span>${p.label}`;
        if (k === palKey) b.classList.add('active');
        b.dataset.grp = 'pal';
        b.onclick = () => {
          palKey = k; pal = p; rebuildSprites();
          extraControls.querySelectorAll('[data-grp="pal"]').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });

      Object.entries(STYLES).forEach(([k, s]) => {
        const b = document.createElement('button');
        b.textContent = s.label;
        if (k === styKey) b.classList.add('active');
        b.dataset.grp = 'sty';
        b.onclick = () => {
          styKey = k; sty = s; rebuildDust(); syncBolts();
          extraControls.querySelectorAll('[data-grp="sty"]').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        extraControls.appendChild(b);
      });
    }

    function drawDustLayer(front, R, cx, cy) {
      const szScale = clamp(R / 220, 0.55, 2.4);
      const fade = easeOut3(Math.min(orbIntro, dustIntro));
      const rIn2 = (R * 0.97) * (R * 0.97);
      for (let i = 0; i < DUST_COUNT; i++) {
        if ((pzArr[i] > 0) !== front) continue;
        const tw = 0.7 + 0.3 * Math.sin(dust.ph[i] + simT * (1.2 + dust.sz[i] * 2.2));
        let alpha = (0.5 + 0.5 * dust.sz[i]) * tw * fade * (front ? 1 : 0.65);
        const dx = pxArr[i] - cx, dy = pyArr[i] - cy;
        if (dx * dx + dy * dy < rIn2) alpha *= 0.5;
        if (alpha < 0.02) continue;
        const sz = (5 + dust.sz[i] * 10) * szScale * perspArr[i];
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.drawImage(sprites[dust.mx[i] | 0], pxArr[i] - sz / 2, pyArr[i] - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }

    let raf = 0, lastT = 0;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = lastT ? clamp((now - lastT) / 1000, 0.001, 0.05) : 1 / 60;
      lastT = now;

      simT += dt * sty.speed;
      const pk = 1 - Math.exp(-dt * 5);
      ptr.px += (ptr.tx - ptr.px) * pk;
      ptr.py += (ptr.ty - ptr.py) * pk;
      ptr.energy *= Math.exp(-dt * 2.2);
      flashAmt *= Math.exp(-dt * 3.5);
      crackleBoost *= Math.exp(-dt * 2.5);
      if (shockProg < 1) shockProg = Math.min(1, shockProg + dt / 0.75);
      if (orbIntro < 1) orbIntro = Math.min(1, orbIntro + dt / 1.8);
      if (dustIntro < 1) dustIntro = Math.min(1, dustIntro + dt / 1.2);

      const hovering = ptr.inside && Math.hypot(ptr.x - orb.cx, ptr.y - orb.cy) < orb.R * 1.18;
      hoverAmt += ((hovering ? 1 : 0) - hoverAmt) * (1 - Math.exp(-dt * 6));
      if (pressing) pressAmt = Math.min(1, pressAmt + dt / 1.1);
      else pressAmt *= Math.exp(-dt * 7);

      const fIntro = easeOut3(orbIntro);
      const breath = 1 + 0.01 * Math.sin(simT * 0.9);
      const R = Math.min(view.w, view.h) * 0.5 * 0.6 * lerp(0.92, 1, fIntro) * breath * (1 - 0.035 * pressAmt);
      const cx = view.w * 0.5 + ptr.px * R * 0.14 * 0.4;
      const cy = view.h * 0.5 + ptr.py * R * 0.14 * 0.4;
      orb.cx = cx; orb.cy = cy; orb.R = R;

      // Update rim bolts + filaments
      const rate = sty.crackle * (1 + ptr.energy * 1.2 + crackleBoost * 3 + pressAmt * 3);
      for (const b of bolts) {
        b.age += dt; b.jit += dt;
        if (b.age > b.life) {
          const bias = ptr.inside && (ptr.energy > 0.05 || hoverAmt > 0.3) && Math.random() < 0.55 ? Math.atan2(ptr.y - cy, ptr.x - cx) : null;
          resetBolt(b, rate, bias);
        } else if (b.age >= 0 && b.jit > 0.045) {
          b.jit = 0; jitterBolt(b);
        }
      }
      stepFil(dt);

      // Update 3D orbital dust
      const tilt = (24 * Math.PI) / 180 + ptr.py * 0.22;
      const yaw = ptr.px * 0.3;
      const ct = Math.cos(tilt), st = Math.sin(tilt), cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const rScale = lerp(0.35, 1, easeOut3(Math.min(orbIntro, dustIntro)));
      const fxR = Math.max(1, 0.25 * Math.min(view.w, view.h));
      const swirlF = 2400 * ptr.energy, pushF = 500;
      const pullF = pressAmt * 1100, spinF = pressAmt * 500;
      const damp = Math.exp(-dt * 2.4);

      for (let i = 0; i < DUST_COUNT; i++) {
        const rad = dust.a[i] * rScale;
        const ang = dust.th[i] + dust.w[i] * simT;
        const lx = Math.cos(ang) * rad, ly0 = dust.h[i] * rScale, lz0 = Math.sin(ang) * rad;
        const ly = ly0 * dust.cps[i] - lz0 * dust.sps[i];
        const lz = ly0 * dust.sps[i] + lz0 * dust.cps[i];
        const rx = lx * dust.cph[i] + lz * dust.sph[i];
        const rz = -lx * dust.sph[i] + lz * dust.cph[i];
        const yx = rx * cyw + rz * syw;
        const yz = -rx * syw + rz * cyw;
        const fy = ly * ct - yz * st;
        const fz = ly * st + yz * ct;
        const persp = 1 / (1 - clamp(fz, -3, 3) * 0.16);
        const sx = cx + yx * R * persp + dust.ox[i];
        const sy = cy + fy * R * persp + dust.oy[i];

        if (ptr.inside) {
          const dx = sx - ptr.x, dy = sy - ptr.y, d2 = dx * dx + dy * dy;
          if (d2 < fxR * fxR && d2 > 1) {
            const dist = Math.sqrt(d2), f = 1 - dist / fxR, f2 = f * f;
            dust.vx[i] += ((-dy / dist) * swirlF - (dx / dist) * pushF) * f2 * dt;
            dust.vy[i] += ((dx / dist) * swirlF - (dy / dist) * pushF) * f2 * dt;
          }
        }
        if (pullF > 1) {
          const dx = cx - sx, dy = cy - sy, dist = Math.hypot(dx, dy) + 1;
          dust.vx[i] += ((dx / dist) * pullF - (dy / dist) * spinF) * dt;
          dust.vy[i] += ((dy / dist) * pullF + (dx / dist) * spinF) * dt;
        }
        dust.vx[i] = clamp((dust.vx[i] - dust.ox[i] * 5.5 * dt) * damp, -1500, 1500);
        dust.vy[i] = clamp((dust.vy[i] - dust.oy[i] * 5.5 * dt) * damp, -1500, 1500);
        dust.ox[i] += dust.vx[i] * dt;
        dust.oy[i] += dust.vy[i] * dt;

        pxArr[i] = sx; pyArr[i] = sy; pzArr[i] = fz; perspArr[i] = persp;
      }

      // Render frame
      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.clearRect(0, 0, view.w, view.h);

      const { glass, rim } = pal;
      const rimHot = lighten(rim, 0.75);
      const glowAmt = 0.9 * (1 + 0.45 * hoverAmt + 0.6 * pressAmt);

      // Outer atmospheric rim halo
      ctx.globalCompositeOperation = 'lighter';
      const haloR = R * (1.3 + 0.4 * Math.min(1.5, glowAmt));
      const hg = ctx.createRadialGradient(cx, cy, 0, cx, cy, haloR);
      hg.addColorStop(0, rgba(rim, 0));
      hg.addColorStop((R * 0.78) / haloR, rgba(rim, 0));
      hg.addColorStop(R / haloR, rgba(rim, 0.3 * glowAmt * fIntro));
      hg.addColorStop((R * 1.12) / haloR, rgba(rim, 0.12 * glowAmt * fIntro));
      hg.addColorStop(1, rgba(rim, 0));
      ctx.fillStyle = hg; ctx.beginPath(); ctx.arc(cx, cy, haloR, 0, TWO_PI); ctx.fill();

      // Back dust layer
      drawDustLayer(false, R, cx, cy);

      // Glass orb interior
      ctx.globalCompositeOperation = 'source-over';
      ctx.save();
      ctx.globalAlpha = fIntro;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, TWO_PI); ctx.clip();
      const gOrb = ctx.createRadialGradient(cx - R * 0.15, cy - R * 0.2, R * 0.05, cx, cy, R);
      gOrb.addColorStop(0, rgba(glass, 0.085));
      gOrb.addColorStop(0.6, rgba(glass, 0.15));
      gOrb.addColorStop(0.88, rgba(glass, 0.36));
      gOrb.addColorStop(1, rgba(rim, 0.45));
      ctx.fillStyle = gOrb; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Energy core
      ctx.globalCompositeOperation = 'lighter';
      const corePulse = (0.88 + 0.12 * Math.sin(simT * 1.7)) * 0.5 * (0.16 + 0.22 * hoverAmt + 0.55 * pressAmt);
      const gc = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * (0.55 + 0.15 * pressAmt));
      gc.addColorStop(0, rgba(rimHot, corePulse));
      gc.addColorStop(0.45, rgba(rim, corePulse * 0.45));
      gc.addColorStop(1, rgba(rim, 0));
      ctx.fillStyle = gc; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Lower caustic bounce
      const gb = ctx.createRadialGradient(cx + ptr.px * R * 0.08, cy + R * 0.55, 0, cx, cy + R * 0.55, R * 0.9);
      gb.addColorStop(0, rgba(rim, 0.3)); gb.addColorStop(1, rgba(rim, 0));
      ctx.fillStyle = gb; ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

      // Top-left & bottom-right specular glass highlights
      ctx.save();
      ctx.translate(cx - R * 0.34 + ptr.px * R * 0.06, cy - R * 0.42 + ptr.py * R * 0.06);
      ctx.rotate(-0.6); ctx.scale(1, 0.34);
      const gh = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.32);
      gh.addColorStop(0, 'rgba(235,242,255,0.49)');
      gh.addColorStop(0.55, 'rgba(200,215,255,0.15)');
      gh.addColorStop(1, 'rgba(200,215,255,0)');
      ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(0, 0, R * 0.32, 0, TWO_PI); ctx.fill();
      ctx.restore();

      const brx = cx + R * 0.42 - ptr.px * R * 0.04, bry = cy + R * 0.38 - ptr.py * R * 0.04;
      const gbr = ctx.createRadialGradient(brx, bry, 0, brx, bry, R * 0.14);
      gbr.addColorStop(0, 'rgba(255,255,255,0.14)'); gbr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gbr; ctx.beginPath(); ctx.arc(brx, bry, R * 0.14, 0, TWO_PI); ctx.fill();
      ctx.restore();

      // Luminous rim ring
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = Math.max(1, R * 0.011);
      ctx.strokeStyle = rgba(lighten(rim, 0.35), (0.55 + 0.25 * hoverAmt + 0.2 * pressAmt) * fIntro);
      ctx.beginPath(); ctx.arc(cx, cy, R - ctx.lineWidth / 2, 0, TWO_PI); ctx.stroke();

      // Front dust layer
      drawDustLayer(true, R, cx, cy);

      // Rim lightning bolts
      const boltScale = clamp(R / 200, 0.6, 2.5);
      const boltMult = sty.boltPower * (1 + (1 - fIntro) * 1.5) * (1 + 0.6 * pressAmt);
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      const bxArr = [], byArr = [];
      for (const b of bolts) {
        if (b.age < 0) continue;
        const al = Math.sqrt(clamp(1 - b.age / b.life, 0, 1)) * boltMult;
        if (al < 0.02) continue;
        ctx.beginPath(); bxArr.length = 0; byArr.length = 0;
        for (let i = 0; i < BOLT_SEGS; i++) {
          const u = i / (BOLT_SEGS - 1);
          const a = b.ang + (u - 0.5) * b.span;
          const rr = R * (1 + b.d[i] * Math.sin(Math.PI * u) + 0.004);
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
          bxArr.push(x); byArr.push(y);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (const br of b.branches) {
          const ba = b.ang + (br.k / (BOLT_SEGS - 1) - 0.5) * b.span + br.dir;
          const sx = bxArr[br.k], sy = byArr[br.k];
          ctx.moveTo(sx, sy);
          for (let j = 1; j <= 4; j++) {
            const dist = br.len * R * (j / 4), jg = br.jag[j - 1] * R * 0.04;
            ctx.lineTo(sx + Math.cos(ba) * dist + Math.cos(ba + Math.PI / 2) * jg, sy + Math.sin(ba) * dist + Math.sin(ba + Math.PI / 2) * jg);
          }
        }
        strokeElectric(rim, rimHot, boltScale, al);
      }

      // Plasma filaments to cursor
      const filPow = (hoverAmt * (0.55 + 0.45 * Math.min(1, ptr.energy + 0.3)) + pressAmt) * sty.boltPower;
      if (filPow >= 0.04) {
        const dx = ptr.x - cx, dy = ptr.y - cy, dist = Math.hypot(dx, dy) || 1;
        const inOrb = dist <= R * 0.97;
        const tx = inOrb ? ptr.x : cx + (dx / dist) * R * 0.985;
        const ty = inOrb ? ptr.y : cy + (dy / dist) * R * 0.985;
        const fCnt = clamp(1 + (inOrb ? 1 : 0) + (pressAmt > 0.4 ? 1 : 0) + (pressAmt > 0.8 ? 1 : 0), 1, MAX_FIL);
        const fHot = lighten(rim, 0.8);
        for (let k = 0; k < fCnt; k++) {
          const sx = cx + fil.sx[k] * R, sy = cy + fil.sy[k] * R;
          const vx = tx - sx, vy = ty - sy, len = Math.hypot(vx, vy) || 1;
          const nx = -vy / len, ny = vx / len;
          ctx.beginPath();
          for (let j = 0; j < FIL_SEGS; j++) {
            const u = j / (FIL_SEGS - 1);
            const off = fil.d[k * FIL_SEGS + j] * Math.sin(Math.PI * u) * R * 0.075 * (0.5 + sty.sharpness);
            const x = sx + vx * u + nx * off, y = sy + vy * u + ny * off;
            if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          strokeElectric(rim, fHot, boltScale, clamp(filPow, 0, 1.3) * (k === 0 ? 1 : 0.7), 0.85);
        }
        if (inOrb) {
          const cg = ctx.createRadialGradient(tx, ty, 0, tx, ty, R * 0.16);
          cg.addColorStop(0, rgba(fHot, 0.5 * clamp(filPow, 0, 1)));
          cg.addColorStop(1, rgba(fHot, 0));
          ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(tx, ty, R * 0.16, 0, TWO_PI); ctx.fill();
        }
      }

      // Release shockwave ring + core flash
      if (shockProg < 1) {
        const e = 1 - (1 - shockProg) * (1 - shockProg);
        ctx.lineWidth = Math.max(1.2, R * 0.022 * (1 - e));
        ctx.strokeStyle = rgba(rim, 0.55 * (1 - shockProg) * shockPow);
        ctx.beginPath(); ctx.arc(cx, cy, R * (1 + 0.75 * e), 0, TWO_PI); ctx.stroke();
      }
      if (flashAmt > 0.01) {
        const fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2);
        fg.addColorStop(0, rgba(rimHot, 0.3 * flashAmt));
        fg.addColorStop(1, rgba(rimHot, 0));
        ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, TWO_PI); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', releaseShock);
      document.removeEventListener('pointerleave', onLeave);
      wrap.remove();
    };
  },
};
