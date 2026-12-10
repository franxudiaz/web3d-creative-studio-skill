// 1:1 Interactive Bioluminescent Water Reflection Footer ("Marée")
// Real-time 2D shallow-water wave simulation + WebGL1 perspective water refraction & bioluminescence.

const VS_SRC = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

const FS_SRC = `precision highp float;
varying vec2 vUv;
uniform vec2 uRes; uniform float uLine;
uniform sampler2D uText; uniform vec2 uTextRes; uniform float uBase; uniform float uSquash;
uniform sampler2D uSim; uniform vec2 uSimTexel; uniform float uSimGain; uniform float uP;
uniform float uTime, uAmb, uWaves, uRefl, uMoon, uGlow, uFs, uMoonX;
uniform vec3 uColor, uTint, uNeon;
float ink(vec2 q){ return texture2D(uText, q / uTextRes).a; }
float bloomAt(vec2 st){ return texture2D(uSim, st).a * 1.5; }
float hash(vec2 q){ vec3 p3 = fract(vec3(q.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 x){
  vec2 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void wave(inout vec2 s, vec2 w, vec2 k, float amp, float speed, float phase, vec2 fpx){
  float lod = clamp(1.0 - length(k * fpx) * 1.8, 0.0, 1.0);
  s += k * (amp * cos(dot(k, w) - uTime * speed + phase) * lod);
}
void main(){
  vec2 c = vec2(vUv.x * uRes.x, (1.0 - vUv.y) * uRes.y);
  float dither = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  if (c.y < uLine) {
    float dy = uLine - c.y;
    float gx = uSimTexel.x * 2.5;
    float g = (bloomAt(vec2(vUv.x - gx, 0.04)) + 2.0 * bloomAt(vec2(vUv.x, 0.04)) + bloomAt(vec2(vUv.x + gx, 0.04))) * 0.25;
    float idle = 0.05 * (0.8 + 0.2 * sin(uTime * 0.8 + c.x / uFs * 1.7));
    float rim = ink(vec2(c.x, uBase - dy)) * exp(-dy / (uFs * 0.055)) * 0.45;
    float mist = exp(-dy / (uFs * 0.02)) * 0.05;
    float lit = clamp((g + idle) * uGlow * (rim + mist), 0.0, 1.0);
    gl_FragColor = vec4(mix(uNeon, vec3(1.0), 0.1) * lit + dither, clamp(lit * 0.3 + dither, 0.0, 1.0));
    return;
  }
  float hw = max(1.0, uRes.y - uLine);
  vec2 p = vec2(c.x, c.y - uLine);
  float v = clamp(p.y / hw, 0.0, 1.0);
  float z = 2.0 / (v + 0.06);
  vec2 fpx = vec2(z / uFs * 0.5, 2.0 / ((v + 0.06) * (v + 0.06)) / hw);
  vec2 w = vec2((p.x - uMoonX) / uFs * z * 0.5, z);
  vec2 amb = vec2(0.0);
  wave(amb, w, vec2(0.55, 1.7), 0.05, 0.85, 0.0, fpx);
  wave(amb, w, vec2(-1.05, 2.6), 0.034, 1.15, 1.7, fpx);
  wave(amb, w, vec2(1.8, 4.3), 0.021, 1.55, 4.1, fpx);
  wave(amb, w, vec2(-2.9, 7.4), 0.009, 2.1, 2.3, fpx);
  vec2 st = vec2(vUv.x, pow(v, 1.0 / uP));
  vec4 sm = texture2D(uSim, st);
  vec2 simSlope = (sm.rg - 0.5) * uSimGain * uWaves;
  vec2 slope = amb * uAmb + simSlope;
  vec2 disp = vec2(slope.x * 0.07, slope.y * 0.11) * uFs * (0.3 + 0.7 * v);
  float blur = mix(0.6, 5.5, v) + length(slope) * 7.0;
  vec2 q = vec2(p.x + disp.x, uBase - p.y * uSquash + disp.y);
  float a = (ink(q - vec2(0.0, 2.0 * blur)) + 2.0 * ink(q - vec2(0.0, blur)) + 3.0 * ink(q) + 2.0 * ink(q + vec2(0.0, blur)) + ink(q + vec2(0.0, 2.0 * blur))) / 9.0;
  float reflA = a * uRefl * mix(0.62, 0.08, pow(v, 0.55)) * (1.0 - smoothstep(0.5, 0.92, v));
  vec3 reflC = mix(uColor, uTint, 0.28 + 0.4 * v) * 0.92;
  float under = ink(vec2(p.x + disp.x * 0.4, uBase + p.y + disp.y * 0.3)) * 0.32 * (1.0 - smoothstep(0.0, 0.1, v));
  float g0 = sm.b * 1.5;
  float gb = sm.a * 1.5;
  float glowRaw = (g0 * 1.55 + gb * 0.6) * uGlow * (1.0 - 0.35 * v);
  float glowI = glowRaw / (1.0 + glowRaw * 0.9);
  float gc = clamp(glowI, 0.0, 1.0);
  vec3 neonC = mix(uNeon, vec3(1.0), smoothstep(0.6, 1.1, g0 * uGlow) * 0.35);
  reflC = mix(reflC, uNeon, gc * 0.35);
  reflA = min(1.0, reflA * (1.0 + gc * 0.4));
  float pp = (p.x - uMoonX) / (uFs * (0.18 + 0.5 * v));
  float path = exp(-pp * pp) * exp(-(v - 0.2) * (v - 0.2) * 6.0);
  float moon = 0.0;
  if (path > 0.004 && uMoon > 0.0) {
    float lodG = clamp(1.0 - fpx.y * 9.0, 0.0, 1.0) * uAmb;
    vec2 fine = vec2(vnoise(w * vec2(6.0, 9.0) + vec2(0.0, -uTime * 1.7)), vnoise(w * vec2(7.0, 11.0) + vec2(3.1, -uTime * 2.1))) - 0.5;
    vec2 dS = slope + fine * 0.16 * lodG - vec2((p.x - uMoonX) / uFs * (1.6 + 1.2 * v), (v - 0.16) * 0.55);
    float glint = exp(-dot(dS, dS) * 460.0);
    moon = uMoon * (glint * 0.36 * smoothstep(90.0, 300.0, uFs) + path * 0.03) * smoothstep(0.0, 0.04, v) * (1.0 - smoothstep(0.55, 0.95, v));
  }
  float hx = (p.x - uMoonX) / (uRes.x * 0.5);
  float sheen = (simSlope.y * 0.9 - simSlope.x * 0.25 + (amb.y * 0.9 - amb.x * 0.25) * uAmb * 0.3) * exp(-hx * hx) * (1.0 - 0.55 * v) * smoothstep(0.0, 0.06, v);
  float lift = clamp(sheen, 0.0, 1.0) * 0.24 * (0.4 + 0.6 * uMoon);
  float shade = clamp(-sheen, 0.0, 1.0) * 0.14;
  float lineI = exp(-p.y * p.y / 2.0) * ink(vec2(p.x, uBase - 1.5)) * (0.16 + 0.08 * uGlow);
  vec3 col = vec3(0.0); float al = shade;
  col = mix(uTint, uNeon, 0.45 * min(1.0, uGlow)) * lift + col; al = al + lift * (1.0 - al);
  col = reflC * reflA + col * (1.0 - reflA); al = reflA + al * (1.0 - reflA);
  col = uTint * 0.8 * under + col * (1.0 - under); al = under + al * (1.0 - under);
  float ga = clamp(glowI * 0.95, 0.0, 0.72);
  col = neonC * ga + col * (1.0 - ga); al = ga + al * (1.0 - ga);
  float mo = clamp(moon, 0.0, 1.0);
  col += uColor * mo; al = al + mo * (1.0 - al);
  col += mix(uColor, uNeon, 0.7 * min(1.0, uGlow)) * lineI; al = al + lineI * (1.0 - al);
  float edgeX = smoothstep(0.0, 0.09, vUv.x) * smoothstep(1.0, 0.91, vUv.x);
  float edgeB = 1.0 - smoothstep(0.76, 1.0, v);
  float mask = edgeX * edgeB;
  gl_FragColor = vec4(max(col * mask + dither * 1.5, 0.0), clamp(al * mask + dither, 0.0, 1.0));
}`;

let instrumentFontLoaded = false;
function ensureInstrumentSerif(onLoad) {
  if (instrumentFontLoaded || typeof FontFace === 'undefined') return;
  try {
    const face = new FontFace(
      'Instrument Serif',
      'url(https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-2zcZj1bIkNo.woff2)',
      { style: 'normal', weight: '400' }
    );
    face.load().then((loaded) => {
      document.fonts.add(loaded);
      instrumentFontLoaded = true;
      onLoad?.();
    }).catch(() => {});
  } catch {}
}

export const WATER_FOOTER_EFFECT = {
  id: 'maree-water-footer',
  name: 'Marée Water Reflection Footer (WebGL)',
  category: 'typography',
  catLabel: 'Tipografía & Agua · WebGL Bioluminiscente 1:1',
  desc: 'Port 1:1 del footer interactivo Marée: tipografía serif gigante sobre una superficie de agua WebGL con ecuación de ondas 2D en tiempo real, refracción del reflejo invertido y bioluminiscencia reactiva al cursor.',
  mount({ stage, extraControls }) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#111B1D;overflow:hidden;user-select:none;display:flex;flex-direction:column;justify-content:center;align-items:center;';

    const frame = document.createElement('div');
    frame.style.cssText = 'position:relative;width:100%;height:min(78vh,640px);display:flex;align-items:center;justify-content:center;';

    // Subtle ambient radial sea glow centered on the waterline
    const ambGlow = document.createElement('div');
    ambGlow.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:radial-gradient(48% 40% at 50% 62%, rgba(61,232,255,0.08), transparent 72%);';

    // Crisp visible serif wordmark sitting cleanly ON the waterline (baseline-aligned via probe)
    const wordClip = document.createElement('div');
    wordClip.style.cssText = 'position:absolute;left:0;right:0;top:0;overflow:hidden;pointer-events:none;z-index:2;';
    const wordEl = document.createElement('div');
    wordEl.style.cssText = 'position:absolute;left:50%;transform:translateX(-50%);font-family:"Instrument Serif","Playfair Display",Georgia,serif;font-weight:400;letter-spacing:-0.02em;line-height:1;color:#ECE9DF;white-space:pre;margin:0;padding:0;';
    const wordTextNode = document.createTextNode('franxu');
    const baseProbe = document.createElement('span');
    baseProbe.setAttribute('aria-hidden', 'true');
    baseProbe.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline;';
    wordEl.append(wordTextNode, baseProbe);
    wordClip.appendChild(wordEl);

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:3;';

    // Subtle editorial footer bar at bottom
    const footMeta = document.createElement('div');
    footMeta.style.cssText = 'position:absolute;left:clamp(24px,4vw,56px);right:clamp(24px,4vw,56px);bottom:clamp(18px,3vh,34px);display:flex;justify-content:space-between;align-items:center;font-family:Inter,system-ui,sans-serif;font-size:12px;color:rgba(170,181,175,0.68);pointer-events:none;z-index:4;';
    footMeta.innerHTML = '<span>© 2026 Franxu Diaz</span><span>Move or click on the water</span>';

    frame.append(ambGlow, wordClip, canvas, footMeta);
    wrap.appendChild(frame);
    stage.appendChild(wrap);

    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return () => { wrap.remove(); };

    const compile = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = {};
    ['uRes', 'uLine', 'uText', 'uTextRes', 'uBase', 'uSquash', 'uSim', 'uSimTexel', 'uSimGain', 'uP', 'uTime', 'uAmb', 'uWaves', 'uRefl', 'uMoon', 'uGlow', 'uFs', 'uMoonX', 'uColor', 'uTint', 'uNeon'].forEach((k) => {
      u[k] = gl.getUniformLocation(prog, k);
    });

    const texText = gl.createTexture();
    const texSim = gl.createTexture();
    const initTex = (tx) => {
      gl.bindTexture(gl.TEXTURE_2D, tx);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };
    initTex(texText);
    initTex(texSim);
    gl.uniform1i(u.uText, 0);
    gl.uniform1i(u.uSim, 1);

    const offCv = document.createElement('canvas');
    const offCtx = offCv.getContext('2d');

    // State & simulation buffers
    let word = 'franxu';
    let palette = {
      bg: '#111B1D',
      color: [0.925, 0.914, 0.875], // #ECE9DF
      tint: [0.482, 0.608, 0.569],  // #7B9B91
      neon: [0.239, 0.910, 1.000],  // #3DE8FF
      neonCss: 'rgba(61,232,255,0.11)',
    };

    let W = 1, H = 1, fsPx = 240, lineY = 240, waterH = 160, textBase = 200;
    let simW = 140, simH = 44, simCell = 8;
    const perspPow = 1.55;
    let N = new Float32Array(1), P = new Float32Array(1), F = new Float32Array(1);
    let L = new Float32Array(1), R = new Float32Array(1);
    let tmpB = new Float32Array(1), tmpC = new Float32Array(1), tmpZ = new Float32Array(1);
    let simRGBA = new Uint8Array(4);
    let simActive = false, lastSplash = 0, lastMove = -1e9, maxAmp = 0, maxGlow = 0;

    function allocSim() {
      simCell = Math.max(5, Math.min(11, Math.round(W / 150)));
      simW = Math.max(32, Math.min(220, Math.round(W / simCell)));
      simH = Math.max(20, Math.min(80, Math.round(waterH / simCell)));
      const n = simW * simH;
      N = new Float32Array(n);
      P = new Float32Array(n);
      F = new Float32Array(n);
      L = new Float32Array(n);
      R = new Float32Array(n);
      tmpB = new Float32Array(n);
      tmpC = new Float32Array(n);
      tmpZ = new Float32Array(n);
      simRGBA = new Uint8Array(n * 4);
      // Edge sponge damping
      for (let y = 0; y < simH; y++) {
        for (let x = 0; x < simW; x++) {
          const ex = Math.min(x, simW - 1 - x) / 6;
          const ey = Math.min(y, simH - 1 - y) / 4;
          const edge = Math.min(1, Math.min(ex, ey));
          F[y * simW + x] = 0.94 + 0.046 * edge;
        }
      }
      uploadSim(true);
    }

    function blurGlow() {
      const w = simW, h = simH, n = w * h;
      for (let i = 0; i < n; i++) tmpZ[i] = Math.min(1.5, L[i] + R[i]);
      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const i = row + x;
          const l1 = x > 0 ? tmpZ[i - 1] : 0, r1 = x < w - 1 ? tmpZ[i + 1] : 0;
          tmpB[i] = (l1 + 2 * tmpZ[i] + r1) * 0.25;
          const l2 = x > 1 ? tmpZ[i - 2] : 0, r2 = x < w - 2 ? tmpZ[i + 2] : 0;
          tmpC[i] = (l2 + 4 * l1 + 6 * tmpZ[i] + 4 * r1 + r2) * 0.0625;
        }
      }
      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const i = row + x;
          const u1 = y > 0 ? tmpB[i - w] : 0, d1 = y < h - 1 ? tmpB[i + w] : 0;
          tmpZ[i] = (u1 + 2 * tmpB[i] + d1) * 0.25;
        }
      }
      for (let i = 0; i < n; i++) tmpB[i] = tmpZ[i];
      for (let y = 0; y < h; y++) {
        const row = y * w;
        for (let x = 0; x < w; x++) {
          const i = row + x;
          const u1 = y > 0 ? tmpC[i - w] : 0, d1 = y < h - 1 ? tmpC[i + w] : 0;
          const u2 = y > 1 ? tmpC[i - 2 * w] : 0, d2 = y < h - 2 ? tmpC[i + 2 * w] : 0;
          tmpZ[i] = (u2 + 4 * u1 + 6 * tmpC[i] + 4 * d1 + d2) * 0.0625;
        }
      }
    }

    function uploadSim(clear = false) {
      const w = simW, h = simH;
      if (!clear) blurGlow();
      for (let y = 0, ptr = 0; y < h; y++) {
        for (let x = 0; x < w; x++, ptr += 4) {
          if (clear) { simRGBA[ptr] = 128; simRGBA[ptr + 1] = 128; simRGBA[ptr + 2] = 0; simRGBA[ptr + 3] = 0; continue; }
          const i = y * w + x;
          const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1;
          simRGBA[ptr] = edge ? 128 : Math.max(0, Math.min(255, 128 + (N[i + 1] - N[i - 1]) * 60));
          simRGBA[ptr + 1] = edge ? 128 : Math.max(0, Math.min(255, 128 + (N[i + w] - N[i - w]) * 60));
          simRGBA[ptr + 2] = Math.max(0, Math.min(255, (tmpB[i] / 1.5) * 255));
          simRGBA[ptr + 3] = Math.max(0, Math.min(255, (tmpZ[i] / 1.5) * 255));
        }
      }
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texSim);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, simRGBA);
    }

    function stepWave(damp = 1) {
      const w = simW, h = simH;
      let peak = 0;
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const i = row + x;
          const val = ((N[i - 1] + N[i + 1] + N[i - w] + N[i + w]) * 0.5 - P[i]) * F[i] * damp;
          P[i] = val;
          const av = val < 0 ? -val : val;
          if (av > peak) peak = av;
        }
      }
      const sw = N; N = P; P = sw;
      maxAmp = peak;
    }

    function stepGlow(dt) {
      const w = simW, h = simH;
      const d1 = Math.pow(0.82, dt * 60);
      const d2 = Math.pow(0.955, dt * 60);
      let pk = 0;
      for (let y = 1; y < h - 1; y++) {
        const row = y * w;
        for (let x = 1; x < w - 1; x++) {
          const i = row + x;
          const lap = N[i - 1] + N[i + 1] + N[i - w] + N[i + w] - 4 * N[i];
          const c = lap < 0 ? Math.min(0.68, -lap * 11.5) : 0;
          const lPrev = L[i] * d1;
          L[i] = c > lPrev ? c : lPrev;
          const rPrev = R[i] * d2;
          const rc = c * 0.14;
          R[i] = rc > rPrev ? rc : rPrev;
          const tot = L[i] + R[i];
          if (tot > pk) pk = tot;
        }
      }
      maxGlow = pk;
    }

    function splash(px, py, radPx, strength) {
      if (W < 2 || waterH < 2) return;
      const vn = Math.min(1, Math.max(0, py / waterH));
      const gx = px / simCell;
      const gy = Math.pow(vn, 1 / perspPow) * (simH - 1);
      const sr = Math.max(1.2, radPx / simCell);
      const x0 = Math.max(1, Math.floor(gx - sr * 2));
      const x1 = Math.min(simW - 2, Math.ceil(gx + sr * 2));
      const y0 = Math.max(1, Math.floor(gy - sr * 2));
      const y1 = Math.min(simH - 2, Math.ceil(gy + sr * 2));
      const inv = 1 / (sr * sr);
      for (let y = y0; y <= y1; y++) {
        for (let x = x0; x <= x1; x++) {
          const dx = x - gx, dy = y - gy;
          N[y * simW + x] -= strength * Math.exp(-(dx * dx + dy * dy) * inv);
        }
      }
      simActive = true;
      lastSplash = performance.now();
    }

    function rebuild() {
      const rect = frame.getBoundingClientRect();
      W = Math.max(300, rect.width);
      H = Math.max(240, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // Fit giant wordmark nicely across width
      const lenFactor = Math.max(4.4, word.length * 0.92);
      fsPx = Math.min(H * 0.58, (W * 0.72) / (lenFactor * 0.43));
      lineY = Math.round(H * 0.65);
      waterH = Math.max(60, H - lineY);

      wordTextNode.textContent = word;
      wordEl.style.fontSize = `${fsPx}px`;
      // Exact DOM baseline measurement so serifs rest flush ON lineY (never clipped!)
      const measuredBase = baseProbe.offsetTop || fsPx * 0.84;
      wordEl.style.top = `${Math.round(lineY - measuredBase + 1)}px`;
      wordClip.style.height = `${lineY + 2}px`;
      ambGlow.style.background = `radial-gradient(48% 40% at 50% ${Math.round((lineY / H) * 100)}%, ${palette.neonCss}, transparent 72%)`;

      // Rasterize crisp offscreen text texture for reflection
      const tH = Math.ceil(fsPx * 1.45);
      const tDpr = Math.min(dpr, 1.5);
      offCv.width = Math.round(W * tDpr);
      offCv.height = Math.round(tH * tDpr);
      offCtx.setTransform(tDpr, 0, 0, tDpr, 0, 0);
      offCtx.clearRect(0, 0, W, tH);
      offCtx.fillStyle = '#ffffff';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'alphabetic';
      offCtx.font = `400 ${fsPx}px "Instrument Serif", "Playfair Display", Georgia, serif`;
      if ('letterSpacing' in offCtx) offCtx.letterSpacing = `${(-0.02 * fsPx).toFixed(2)}px`;
      textBase = fsPx * 1.05;
      offCtx.fillText(word, W / 2, textBase);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texText);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, offCv);
      gl.uniform2f(u.uTextRes, W, tH);
      gl.uniform1f(u.uBase, textBase);

      allocSim();
      // Subtle opening ripple like the original calm lagoon
      splash(W * 0.56, waterH * 0.28, fsPx * 0.058, 0.44);
      for (let i = 0; i < 22; i++) { stepWave(); stepGlow(1 / 60); }
      uploadSim(false);
    }

    ensureInstrumentSerif(() => rebuild());

    let prevPt = null;
    const mapPointer = (e) => {
      const r = frame.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return null;
      const wy = y - lineY;
      return wy >= 0 ? { x, y: wy } : (y >= lineY - fsPx * 0.75 ? { x, y: waterH * 0.04 } : null);
    };

    const onMove = (e) => {
      const pt = mapPointer(e);
      const now = performance.now();
      if (!pt) { prevPt = null; return; }
      if (prevPt && now - prevPt.t < 140) {
        const dx = pt.x - prevPt.x, dy = pt.y - prevPt.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.5) {
          const vel = dist / Math.max(8, now - prevPt.t);
          const str = Math.min(0.45, vel * 0.22);
          const steps = Math.min(18, Math.max(1, Math.ceil(dist / (simCell * 1.35))));
          for (let i = 1; i <= steps; i++) {
            splash(prevPt.x + (dx * i) / steps, prevPt.y + (dy * i) / steps, fsPx * 0.044, (str * 1.35) / steps);
          }
          lastMove = now;
        }
      }
      prevPt = { x: pt.x, y: pt.y, t: now };
    };
    const onDown = (e) => {
      const pt = mapPointer(e);
      if (pt) { splash(pt.x, pt.y, fsPx * 0.058, 0.62); lastMove = -1e9; }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    const ro = new ResizeObserver(() => rebuild());
    ro.observe(frame);
    rebuild();

    if (extraControls) {
      [
        { n: '🌊 Cyan', bg: '#111B1D', color: [0.925, 0.914, 0.875], tint: [0.482, 0.608, 0.569], neon: [0.239, 0.91, 1.0], neonCss: 'rgba(61,232,255,0.11)' },
        { n: '✨ Amber', bg: '#171411', color: [0.95, 0.92, 0.85], tint: [0.68, 0.56, 0.42], neon: [1.0, 0.72, 0.28], neonCss: 'rgba(255,184,72,0.11)' },
        { n: '🟣 Violet', bg: '#13111c', color: [0.93, 0.92, 0.96], tint: [0.55, 0.48, 0.68], neon: [0.72, 0.44, 1.0], neonCss: 'rgba(184,112,255,0.12)' },
      ].forEach((m, i) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (i === 0) b.classList.add('active');
        b.onclick = () => {
          palette = m;
          wrap.style.background = m.bg;
          ambGlow.style.background = `radial-gradient(50% 42% at 50% ${Math.round((lineY / H) * 100)}%, ${m.neonCss}, transparent 72%)`;
          extraControls.querySelectorAll('[data-grp="p"]').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        b.dataset.grp = 'p';
        extraControls.appendChild(b);
      });
    }

    let raf = 0, lastT = performance.now(), simAcc = 0, tSec = 0, nextDrop = performance.now() + 2200;
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0, (now - lastT) * 0.001));
      lastT = now;
      tSec += dt;

      if (now > nextDrop) {
        splash(W * (0.22 + Math.random() * 0.56), waterH * (0.08 + Math.random() * 0.16), fsPx * 0.03, 0.24);
        nextDrop = now + 2800 + Math.random() * 2600;
      }

      if (simActive) {
        simAcc += dt;
        const idleBoost = now - lastMove > 180 && now - lastMove < 3600 ? 0.985 : 1;
        let it = 0;
        while (simAcc >= 1 / 60 && it < 3) { stepWave(idleBoost); simAcc -= 1 / 60; it++; }
        if (simAcc > 0.1) simAcc = 0;
        stepGlow(dt);
        uploadSim(false);
        if (maxAmp < 0.001 && maxGlow < 0.015 && now - lastSplash > 1200) {
          simActive = false;
        }
      }

      gl.uniform2f(u.uRes, W, H);
      gl.uniform1f(u.uLine, lineY);
      gl.uniform1f(u.uSquash, 1.3);
      gl.uniform2f(u.uSimTexel, 1 / simW, 1 / simH);
      gl.uniform1f(u.uSimGain, (255 / 60) * 2.1);
      gl.uniform1f(u.uP, perspPow);
      gl.uniform1f(u.uTime, tSec);
      gl.uniform1f(u.uAmb, 0.65);
      gl.uniform1f(u.uWaves, 0.78);
      gl.uniform1f(u.uRefl, 0.72);
      gl.uniform1f(u.uMoon, 0.35);
      gl.uniform1f(u.uGlow, 0.56);
      gl.uniform1f(u.uFs, fsPx);
      gl.uniform1f(u.uMoonX, W * 0.5);
      gl.uniform3f(u.uColor, palette.color[0], palette.color[1], palette.color[2]);
      gl.uniform3f(u.uTint, palette.tint[0], palette.tint[1], palette.tint[2]);
      gl.uniform3f(u.uNeon, palette.neon[0], palette.neon[1], palette.neon[2]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      wrap.remove();
    };
  },
};
