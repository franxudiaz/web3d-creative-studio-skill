// 1:1 WebGL2 Raymarched Symbiote / Venom Button (Verlet Tendrils + 3D Hand/Arrow Cursor SDF + FXAA)
// Standalone vanilla ES module (zero React dependency).

let Z,oo,so,co,lo,uo,fo,po,mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,Q,jo,$,Mo,No,Po;
(Z=14,oo=5,so=6,co=9,lo=1/240,uo=3,fo=15,po=2.3,mo=10,ho=.36,go=Math.atan2(15.5,5.7),_o=2048,vo=256,yo=120,bo=1,xo=14,So=3,Co=18,wo=[{a:[8.45,4.4],b:[9.6,10.8],hw:1.5,turns:2.4,t0:.12,t1:.78},{a:[12.45,8.4],b:[12.6,12.8],hw:1.38,turns:1.6,t0:.12,t1:.82},{a:[13.7,16.9],b:[13.7,20.1],hw:4.1,turns:1.4,t0:.08,t1:.92},{a:[16,8.6],b:[16.1,12.8],hw:1.55,turns:1.6,t0:.12,t1:.82},{a:[4.6,11.4],b:[7.4,14.6],hw:1.25,turns:1.7,t0:.1,t1:.82},{a:[19.3,9.6],b:[19.6,12.8],hw:1.1,turns:1.4,t0:.12,t1:.86}],To={reach:120,awareness:220,maxStrands:6,snapStretch:1.6,maxLen:160,creep:.25,slither:1,whip:1,magnet:1.6,grip:1,thickness:1,pull:1,gravity:900,sheen:0},Eo=`M6.99667 16.6967C6.66322 16.3018 6.25814 15.494 5.53722 14.5136C5.12861 13.9591 4.11533 12.9149 3.81358 12.3845C3.55174 11.9158 3.57992 11.7056 3.64214 11.3172C3.75252 10.6262 4.50866 10.0881 5.3153 10.1608C5.92469 10.2147 6.44131 10.5921 6.90626 10.9486C7.18688 11.1632 7.53209 11.5802 7.7399 11.8157C7.93129 12.0313 7.97826 12.1205 8.18256 12.3757C8.45261 12.7135 8.53715 12.8808 8.43383 12.5089C8.35046 11.9631 8.21426 11.0311 8.01701 10.207C7.86672 9.58199 7.83031 9.48406 7.68707 9.00431C7.5356 8.49376 7.45812 8.13614 7.31604 7.59479C7.21741 7.21187 7.04012 6.42954 6.99198 5.9894C6.92506 5.38752 6.88982 4.40603 7.30195 3.95489C7.62485 3.60168 8.36573 3.49495 8.82481 3.71282C9.42597 3.9978 9.76765 4.81645 9.92382 5.14325C10.2044 5.73083 10.3782 6.40973 10.5297 7.301C10.7222 8.43544 11.0768 10.01 11.0886 10.3412C11.16 10.824 11.0087 9.08023 11.0839 8.69071C11.152 8.3375 11.469 7.92708 11.8659 7.81595C12.2016 7.72242 12.595 7.68832 12.9414 7.75543C13.3088 7.82586 13.6963 8.07233 13.8408 8.3045C14.2658 8.99111 14.274 10.394 14.2916 10.3192C14.3926 9.90548 14.375 8.9669 14.6251 8.57628C14.7895 8.31881 15.2087 8.08663 15.4318 8.04923C15.7769 7.992 16.2008 7.9744 16.5636 8.04042C16.8559 8.09434 17.2517 8.42003 17.3585 8.57628C17.6144 8.9548 17.76 10.0254 17.8034 10.4006C17.8211 10.5558 17.8903 9.9693 18.1475 9.59079C18.6242 8.88768 20.3114 8.75123 20.376 10.2939C20.4054 11.0135 20.3995 10.9805 20.3995 11.4646C20.3995 12.0335 20.3855 12.3757 20.3526 12.7872C20.3161 13.2274 20.2152 14.222 20.0684 14.7041C20.0023 14.9208 19.8362 15.3146 19.6368 15.6862C19.4365 16.0595 19.1574 16.3814 18.8863 16.7071C18.5057 17.1643 17.9896 17.8381 17.9045 18.2218C17.7659 18.8401 17.8117 18.8446 17.7847 19.2836C17.7658 19.59 17.8429 19.9643 17.8909 20.1614C17.9084 20.2334 17.8602 20.3059 17.7865 20.3134C17.505 20.3417 16.8649 20.3946 16.4779 20.3366C16.0188 20.2673 15.4505 19.4112 15.3037 19.1494C15.1018 18.7884 14.6708 18.8578 14.503 19.124C14.2388 19.5455 13.6705 20.3014 13.269 20.3488C12.514 20.4377 10.9776 20.3869 9.72746 20.3723C9.65243 20.3714 9.59565 20.3027 9.60515 20.2283C9.64502 19.9157 9.69386 19.1741 9.31679 18.8765C8.95867 18.5915 8.34224 18.0138 7.97357 17.7101L6.99667 16.6967Z`,Do=`<svg width='256' height='256' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'><g><g><path d='${Eo}' fill-rule='evenodd' clip-rule='evenodd' fill='white'/><path d='${Eo}' stroke-width='0.96' stroke='black'/></g><path d='M16.68 17.04V13.32' stroke-width='0.84' stroke-linecap='round' stroke='black'/><path d='M14.52 17.04V13.32' stroke-width='0.84' stroke-linecap='round' stroke='black'/><path d='M11.88 13.32V17.04' stroke-width='0.84' stroke-linecap='round' stroke='black'/></g></svg>`,Oo=`<svg width='256' height='256' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'><g transform='translate(3.96 -0.12)'><g><g><path d='M2.16 17.76V0.96L14.28 13.1485H7.18952L6.75977 13.2786L2.16 17.76Z' fill-rule='evenodd' clip-rule='evenodd' fill='white'/><path d='M10.7449 16.5635C11.1744 17.6016 10.6882 18.792 9.65484 19.2326C8.61036 19.678 7.40291 19.1896 6.96183 18.1434L2.88 8.46155L6.72302 6.84L10.7449 16.5635Z' fill-rule='evenodd' clip-rule='evenodd' fill='white'/></g><path d='M9.77305 16.6772C10.0078 17.2234 9.74953 17.8559 9.19969 18.0818C8.66208 18.3028 8.04661 18.0515 7.81731 17.5174L4.92 10.7703L6.88612 9.96L9.77305 16.6772Z' fill-rule='evenodd' clip-rule='evenodd' fill='black'/><path d='M3.12 3.48V15.12L6.21809 12.1382L6.6647 11.9936H11.64L3.12 3.48Z' fill-rule='evenodd' clip-rule='evenodd' fill='black'/></g></g></svg>`,ko=`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,Ao=`#version 300 es
precision highp float;
uniform sampler2D uC;
uniform vec2 uRes;
out vec4 outC;
float luma(vec4 c) { return dot(c.rgb, vec3(0.299, 0.587, 0.114)) + c.a * 0.5; }
void main() {
  vec2 px = 1.0 / uRes, uv = gl_FragCoord.xy * px;
  vec4 cM = texture(uC, uv);
  vec4 tNW = texture(uC, uv + vec2(-1.0, -1.0) * px), tNE = texture(uC, uv + vec2(1.0, -1.0) * px);
  vec4 tSW = texture(uC, uv + vec2(-1.0, 1.0) * px), tSE = texture(uC, uv + vec2(1.0, 1.0) * px);
  float lNW = luma(tNW), lNE = luma(tNE), lSW = luma(tSW), lSE = luma(tSE), lM = luma(cM);
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.03, lMax * 0.08)) { outC = cM; return; }
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
  dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * px;
  vec4 A = 0.5 * (texture(uC, uv - dir / 6.0) + texture(uC, uv + dir / 6.0));
  vec4 B = A * 0.5 + 0.25 * (texture(uC, uv - dir * 0.5) + texture(uC, uv + dir * 0.5));
  float lB = luma(B);
  outC = (lB < lMin || lB > lMax) ? A : B;
}`,Q=(e,t,n)=>e<t?t:e>n?n:e,jo=(e,t,n)=>{let r=Q((n-e)/(t-e),0,1);return r*r*(3-2*r)},$=(e,t)=>e+Math.random()*(t-e),Mo={low:1e6,balanced:22e5,high:45e5},No=(e,t)=>e!=null&&e!==``&&Number.isFinite(Number(e))?Number(e):t,Po=`
.venom-hit:focus,.venom-fallback:focus{outline:none}
.venom-hit:focus-visible,.venom-fallback:focus-visible{outline:2px solid rgba(10,132,255,.9);outline-offset:6px}
`);

function Za(e,t,n){return`#version 300 es
precision highp float;
precision highp int;
#define MAXS ${e}
#define NP ${Z}
#define MAXB ${oo}
#define MAXR ${so}
#define MAXBR ${co}
#define MAXC ${t}
#define WP ${Co}
${n?``:`#define ENC8 1`}

uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform int uNC;
uniform vec4 uCoil[MAXC * WP];
uniform vec4 uCBox[MAXC];
uniform sampler2D uHandSDF;
uniform sampler2D uArrowSDF;
uniform float uMorph;
uniform vec4 uHand;
uniform vec4 uHand2;
uniform vec3 uCoat;
uniform vec4 uBtn;
uniform vec4 uBtnZ;
uniform vec4 uBtnZ2;
uniform vec4 uPull;
uniform vec4 uPeak;
uniform int uNS;
uniform vec4 uPts[MAXS * NP];
uniform vec4 uBox[MAXS];
uniform vec4 uAnc[MAXS];
uniform vec4 uAncD[MAXS];
uniform int uNBr;
uniform vec4 uBr[MAXBR * 3];
uniform int uNB;
uniform vec4 uBlob[MAXB];
uniform float uBlobZ[MAXB];
uniform vec4 uRip[MAXR];
uniform sampler2D uLabel;
uniform vec4 uLabelBox;
uniform float uEmboss;
uniform float uZTop;
uniform vec3 uK;

out vec4 outG;

uint gMask[MAXS];
uint gCMask[MAXC];
bool gBlob[MAXB];
bool gBr[MAXBR];
bool gHand;
const vec2 HOT = vec2(8.0, 3.0);
const vec2 HOT_A = vec2(6.1, 0.9);

vec2 iconQ(vec2 p, vec2 hot) {
  vec2 d = p - uHand.xy;
  return vec2(uHand2.x * d.x + uHand2.y * d.y, -uHand2.y * d.x + uHand2.x * d.y) / uHand.z + hot;
}
float iconSdf(sampler2D t, vec2 q) {
  vec2 qc = clamp(q, vec2(0.0), vec2(24.0));
  return textureLod(t, qc / 24.0, 0.0).r + length(q - qc);
}
float hand2D(vec2 p) {
  float dh = uMorph > 0.001 ? iconSdf(uHandSDF, iconQ(p, HOT)) : 0.0;
  float da = uMorph < 0.999 ? iconSdf(uArrowSDF, iconQ(p, HOT_A)) : 0.0;
  return mix(da, dh, uMorph) * uHand.z;
}
float sdHand(float h2, float z, float th) {
  return length(vec2(max(h2 + th, 0.0), z - uHand2.z)) - th;
}

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = hash12(i), b = hash12(i + vec2(1, 0)), c = hash12(i + vec2(0, 1)), d = hash12(i + vec2(1, 1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }

vec2 button2D(vec2 p) {
  vec2 q = p - uBtn.xy;
  float d = length(vec2(max(abs(q.x) - (uBtn.z - uBtn.w), 0.0), q.y)) - uBtn.w;
  if (d > 110.0) return vec2(d, 0.0);
  float inner = clamp(-d / uBtn.w, 0.0, 1.0);
  float disp = uBtnZ.z * (1.0 - (1.0 - inner) * (1.0 - inner));
  float body = smoothstep(1.0, -14.0, d);
  float lift = 0.0;
  float t = uTime;
  vec2 nq = q * 0.008;
  vec2 w = vec2(vnoise(nq + vec2(t * 0.07, -t * 0.05)), vnoise(nq * 1.3 + vec2(-t * 0.06, t * 0.04) + 4.7));
  lift += (vnoise(nq * 1.2 + 1.2 * w) - 0.5) * uBtnZ.w;
  vec2 dp = p - uPull.xy;
  lift += uPull.z * exp(-dot(dp, dp) / (2.0 * uPull.w * uPull.w));
  dp = p - uPeak.xy;
  float rr = dot(dp, dp) / (uPeak.w * uPeak.w);
  lift += uPeak.z / ((1.0 + rr) * (1.0 + rr));
  for (int i = 0; i < MAXS; i++) {
    if (i >= uNS) break;
    vec4 an = uAnc[i];
    if (an.z <= 0.0) continue;
    vec4 ad = uAncD[i];
    dp = p - an.xy;
    float al = dot(dp, ad.xy), ac = dp.x * ad.y - dp.y * ad.x;
    float sl = an.w * (1.0 + ad.z), a0 = an.w * ad.z * 0.7;
    lift += an.z * exp(-ac * ac / (2.0 * an.w * an.w) - (al - a0) * (al - a0) / (2.0 * sl * sl));
  }
  for (int i = 0; i < MAXR; i++) {
    vec4 r = uRip[i];
    if (r.w <= 0.0) continue;
    float sg = 12.0 + r.z * 40.0, rd = length(p - r.xy);
    lift += r.w * 0.6 * exp(-rd * rd / (2.0 * sg * sg)) * exp(-r.z * 5.0);
  }
  disp += lift * body;
  if (uEmboss > 0.0) {
    vec2 lu = (p - uLabelBox.xy) / (2.0 * uLabelBox.zw) + 0.5;
    if (lu.x > 0.0 && lu.y > 0.0 && lu.x < 1.0 && lu.y < 1.0) disp += uEmboss * textureLod(uLabel, lu, 2.0).a;
  }
  return vec2(d, disp);
}

float sdButton(vec2 bd, float z) {
  float hh = 0.5 * (uBtnZ.x + uBtnZ.y), zc = 0.5 * (uBtnZ.x - uBtnZ.y) + uBtnZ2.x;
  float re = min(uBtnZ2.y, hh);
  vec2 w = vec2(bd.x + re, abs(z - zc) - hh + re);
  return min(max(w.x, w.y), 0.0) + length(max(w, 0.0)) - re - bd.y;
}
float sdSeg(vec3 p, vec4 a, vec4 b) {
  vec3 pa = p - a.xyz, ba = b.xyz - a.xyz;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h) - mix(a.w, b.w, h);
}
float sdEll(vec3 p, vec3 r) { float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / max(k1, 1e-5); }

float map(vec3 p, vec2 bd, float h2, out float dB, out float dS, out float dH) {
  dB = sdButton(bd, p.z);
  float ds = 1e5;
  for (int s = 0; s < MAXS; s++) {
    if (s >= uNS) break;
    uint m = gMask[s];
    if (m == 0u) continue;
    float dd = 1e5;
    for (int j = 0; j < NP - 1; j++) {
      if ((m & (1u << uint(j))) == 0u) continue;
      dd = min(dd, sdSeg(p, uPts[s * NP + j], uPts[s * NP + j + 1]));
    }
    ds = smin(ds, dd, uK.x);
  }
  for (int b = 0; b < MAXBR; b++) {
    if (b >= uNBr) break;
    if (!gBr[b]) continue;
    vec4 a = uBr[b * 3], m = uBr[b * 3 + 1], c = uBr[b * 3 + 2];
    ds = smin(ds, min(sdSeg(p, a, m), sdSeg(p, m, c)), uK.x * 0.6);
  }
  for (int b = 0; b < MAXB; b++) {
    if (b >= uNB) break;
    if (!gBlob[b]) continue;
    vec4 bl = uBlob[b];
    ds = smin(ds, sdEll(p - bl.xyz, vec3(bl.w, bl.w, bl.w * uBlobZ[b])), uK.z);
  }
  for (int c = 0; c < MAXC; c++) {
    if (c >= uNC) break;
    uint m = gCMask[c];
    if (m == 0u) continue;
    for (int j = 0; j < WP - 1; j++) {
      if ((m & (1u << uint(j))) == 0u) continue;
      ds = smin(ds, sdSeg(p, uCoil[c * WP + j], uCoil[c * WP + j + 1]), 0.8);
    }
  }
  dH = 1e5;
  if (gHand) {
    dH = sdHand(h2, p.z, uHand2.w);
    if (uCoat.x > -uCoat.y) {
      float n = 0.6 * vnoise(p.xy * 0.075 + vec2(uTime * 0.55, -uTime * 0.35)) + 0.4 * vnoise(p.xy * 0.16 - vec2(uTime * 0.8, uTime * 0.45));
      float coat = clamp((uCoat.x - bd.x) / uCoat.y, 0.0, 1.0) * smoothstep(uCoat.z, uCoat.z + 0.12, n);
      if (coat > 0.0) {
        float sh = 2.8 * coat - 0.9;
        ds = smin(ds, sdHand(h2 - sh, p.z, uHand2.w + sh), 2.5);
      }
    }
  }
  dS = ds;
  float dg = smin(dB, ds, uK.y);
  if (!gHand) return dg;
  return smin(dg, dH, 1.2);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;

  for (int s = 0; s < MAXS; s++) {
    gMask[s] = 0u;
    if (s >= uNS) continue;
    vec4 bb = uBox[s];
    if (p.x < bb.x || p.y < bb.y || p.x > bb.z || p.y > bb.w) continue;
    uint m = 0u;
    for (int j = 0; j < NP - 1; j++) {
      vec4 a = uPts[s * NP + j], b = uPts[s * NP + j + 1];
      vec2 pa = p - a.xy, ba = b.xy - a.xy;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
      if (length(pa - ba * h) - max(a.w, b.w) < uK.y + 2.0) m |= (1u << uint(j));
    }
    gMask[s] = m;
  }
  for (int b = 0; b < MAXB; b++) {
    gBlob[b] = false;
    if (b >= uNB) continue;
    gBlob[b] = length(p - uBlob[b].xy) - uBlob[b].w < uK.y + uK.z + 2.0;
  }
  for (int b = 0; b < MAXBR; b++) {
    gBr[b] = false;
    if (b >= uNBr) continue;
    vec2 lo = min(min(uBr[b * 3].xy, uBr[b * 3 + 1].xy), uBr[b * 3 + 2].xy) - uK.x - 3.0;
    vec2 hi = max(max(uBr[b * 3].xy, uBr[b * 3 + 1].xy), uBr[b * 3 + 2].xy) + uK.x + 3.0;
    gBr[b] = all(greaterThan(p, lo)) && all(lessThan(p, hi));
  }
  for (int c = 0; c < MAXC; c++) {
    gCMask[c] = 0u;
    if (c >= uNC) continue;
    vec4 bb = uCBox[c];
    if (p.x < bb.x || p.y < bb.y || p.x > bb.z || p.y > bb.w) continue;
    uint m = 0u;
    for (int j = 0; j < WP - 1; j++) {
      vec4 a = uCoil[c * WP + j], b = uCoil[c * WP + j + 1];
      vec2 pa = p - a.xy, ba = b.xy - a.xy;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
      if (length(pa - ba * h) - max(a.w, b.w) < uK.y + 2.0) m |= (1u << uint(j));
    }
    gCMask[c] = m;
  }
  vec2 hc = uHand.xy + mat2(uHand2.x, uHand2.y, -uHand2.y, uHand2.x) * (vec2(4.0, 9.0) * uHand.z);
  gHand = uHand.w > 0.5 && length(p - hc) < 17.5 * uHand.z + 4.0;

  vec2 bd = button2D(p);
  float h2 = gHand ? hand2D(p) : 1e5;
  float z = uZTop, minD = 1e5, dB, dS, dH;
  bool hit = false;
  for (int i = 0; i < 64; i++) {
    float d = map(vec3(p, z), bd, h2, dB, dS, dH);
    minD = min(minD, d);
    if (d < 0.02) { hit = true; break; }
    z -= max(d * 0.8, 0.01);
    if (z < 0.0) break;
  }
  if (!hit) {
#ifdef ENC8
    outG = vec4(clamp(minD / 4.0, 0.0, 1.0), 0.0, 0.0, 0.0);
#else
    outG = vec4(minD, 0.0, 0.0, 0.0);
#endif
    return;
  }

  vec3 pos = vec3(p, z);
  const vec2 k = vec2(1.0, -1.0);
  const float e = 0.3;
  float t0, t1, t2;
  vec3 n = k.xyy * map(pos + k.xyy * e, button2D(pos.xy + k.xy * e), gHand ? hand2D(pos.xy + k.xy * e) : 1e5, t0, t1, t2)
         + k.yyx * map(pos + k.yyx * e, button2D(pos.xy + k.yy * e), gHand ? hand2D(pos.xy + k.yy * e) : 1e5, t0, t1, t2)
         + k.yxy * map(pos + k.yxy * e, button2D(pos.xy + k.yx * e), gHand ? hand2D(pos.xy + k.yx * e) : 1e5, t0, t1, t2)
         + k.xxx * map(pos + k.xxx * e, button2D(pos.xy + k.xx * e), gHand ? hand2D(pos.xy + k.xx * e) : 1e5, t0, t1, t2);
  n = normalize(n);
  float mat = dH < min(dB, dS) - 0.05 ? 3.0 : 1.0 + smoothstep(-1.5, 1.5, dB - dS);
#ifdef ENC8
  outG = vec4(n.xy * 0.5 + 0.5, z / 128.0, mat * 0.25);
#else
  outG = vec4(n.xy, z, mat);
#endif
}`}function Qa(e){return`#version 300 es
precision highp float;
${e?``:`#define ENC8 1`}
uniform sampler2D uG;
uniform sampler2D uLabel;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec4 uLabelBox;
uniform float uLabelAmt;
uniform float uLabelLod;
uniform float uIri;
uniform float uZMax;
uniform float uLift;
uniform vec4 uBtnP;
uniform vec2 uWin;
uniform vec2 uBtnH;
uniform sampler2D uHandCol;
uniform sampler2D uArrowCol;
uniform float uMorph;
uniform vec4 uHand;
uniform vec4 uHand2;
out vec4 outC;

vec3 KEY;

vec4 dec(vec4 g) {
#ifdef ENC8
  if (g.a < 0.1) return vec4(g.r * 4.0, 0.0, 0.0, 0.0);
  return vec4(g.rg * 2.0 - 1.0, g.b * 128.0, g.a * 4.0);
#else
  return g;
#endif
}
float decH(vec4 g) {
#ifdef ENC8
  return g.b * 128.0;
#else
  return g.b;
#endif
}
vec2 uvOf(vec2 p) { return vec2(p.x * uDpr / uRes.x, 1.0 - p.y * uDpr / uRes.y); }
vec4 gAt(ivec2 c) { return dec(texelFetch(uG, clamp(c, ivec2(0), ivec2(uRes) - 1), 0)); }
float hAt(vec2 p, float lod) { return decH(textureLod(uG, uvOf(p), lod)); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }

float softShadow(vec2 p, float h0) {
  vec2 L2 = normalize(KEY.xy);
  float tanE = KEY.z / length(KEY.xy);
  float res = 1.0, s = 1.0;
  for (int i = 0; i < 28; i++) {
    float zr = h0 + s * tanE;
    if (zr > uZMax) break;
    float hgt = hAt(p + L2 * s, log2(1.0 + s * 0.08 * uDpr));
    res = min(res, (1.5 - 0.7 * uLift) * (zr - hgt) / s);
    if (res < -0.2) break;
    s += 0.8 + s * 0.14;
  }
  res = clamp(res, 0.0, 1.0);
  return res * res * (3.0 - 2.0 * res);
}
float occlusion(vec2 p, float h) {
  vec2 uv = uvOf(p);
  float o = 0.0;
  o += 0.50 * clamp((decH(textureLod(uG, uv, log2(6.0 * uDpr))) - h) / 9.0, 0.0, 1.0);
  o += 0.32 * clamp((decH(textureLod(uG, uv, log2(20.0 * uDpr))) - h) / 26.0, 0.0, 1.0);
  o += 0.26 * clamp((decH(textureLod(uG, uv, log2(60.0 * uDpr))) - h) / 60.0, 0.0, 1.0);
  return clamp(1.0 - o, 0.0, 1.0);
}
bool isNear(vec2 p) {
  float l = log2(96.0 * uDpr);
  float m = max(max(hAt(p + vec2(48.0, 48.0), l), hAt(p + vec2(-48.0, 48.0), l)),
                max(hAt(p + vec2(48.0, -48.0), l), hAt(p + vec2(-48.0, -48.0), l)));
  return max(m, hAt(p, l)) > 0.02;
}

float softbox(vec3 R, vec3 c, vec2 size, float edge) {
  float cd = dot(R, c);
  if (cd <= 0.0) return 0.0;
  vec3 t1 = normalize(cross(c, vec3(0.0, 0.0, 1.0)));
  vec3 t2 = cross(t1, c);
  vec2 q = abs(vec2(dot(R, t1), dot(R, t2)) / cd) / size;
  return (1.0 - smoothstep(edge, 1.0, q.x)) * (1.0 - smoothstep(edge, 1.0, q.y)) * (0.85 + 0.15 * (1.0 - q.y));
}
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec3 room(vec3 R) {
  vec3 c = normalize(vec3(-0.34, -0.42, 0.84));
  float cd = dot(R, c);
  if (cd <= 0.2) return vec3(0.0);
  vec3 t1 = normalize(cross(c, vec3(0.0, 0.0, 1.0)));
  vec3 t2 = cross(t1, c);
  vec2 w = vec2(dot(R, t1), dot(R, t2)) / cd / vec2(0.34, 0.28);
  float wallMask = 1.0 - smoothstep(1.3, 2.3, length(w * vec2(0.8, 1.0)));
  vec3 col = vec3(0.92, 0.78, 0.6) * 0.3 * wallMask;
  float shelf = smoothstep(-2.3, -2.2, w.y) * (1.0 - smoothstep(-1.35, -1.25, w.y));
  col = mix(col, vec3(0.3, 0.18, 0.1) * 0.5, shelf * wallMask);
  vec2 lp = w - vec2(1.75, -0.55);
  col += vec3(1.0, 0.7, 0.4) * 5.0 * exp(-dot(lp, lp) / 0.05);
  vec2 aw = abs(w);
  float glass = (1.0 - smoothstep(0.94, 1.0, aw.x)) * (1.0 - smoothstep(0.94, 1.0, aw.y));
  if (glass > 0.0) {
    float v = w.y * 0.5 + 0.5;
    vec3 sky = mix(vec3(1.0, 0.92, 0.8), vec3(0.6, 0.76, 1.0), smoothstep(0.2, 1.0, v)) * 16.0;
    float line = 0.3 + 0.16 * vn(vec2(w.x * 4.0, 3.1)) + 0.07 * vn(vec2(w.x * 11.0, 7.3));
    float tree = 1.0 - smoothstep(line - 0.03, line + 0.03, v);
    vec3 green = mix(vec3(0.16, 0.3, 0.12), vec3(0.32, 0.45, 0.2), vn(w * 9.0)) * 3.0;
    vec3 view = mix(sky, green, tree);
    float mull = max(1.0 - smoothstep(0.025, 0.05, aw.x), 1.0 - smoothstep(0.025, 0.05, abs(w.y - 0.1)));
    view = mix(view, vec3(0.85, 0.8, 0.72) * 0.6, mull);
    col = mix(col, view, glass);
  }
  return col;
}

vec3 env(vec3 R) {
  vec2 rd = normalize(R.xy + vec2(1e-5));
  float keySide = 0.5 + 0.5 * dot(rd, normalize(KEY.xy));
  if (R.z < 0.0) return mix(vec3(0.14) * keySide, vec3(0.0015), smoothstep(0.0, -0.22, R.z));
  vec3 c = vec3(0.0015);
  c += room(R);
  c += vec3(1.0) * 7.0 * softbox(R, normalize(vec3(-0.96, 0.08, 0.2)), vec2(0.75, 0.035), 0.7);
  c += vec3(1.0) * 5.0 * softbox(R, normalize(vec3(0.95, -0.12, 0.24)), vec2(0.75, 0.035), 0.7);
  c += vec3(1.0) * 5.0 * softbox(R, normalize(vec3(0.45, 0.55, 0.75)), vec2(0.07, 0.07), 0.5);
  c += vec3(0.1) * softbox(R, normalize(vec3(0.12, 0.25, 1.0)), vec2(0.8, 0.55), 0.2);
  float wall = 1.0 - smoothstep(0.0, 0.1, R.z);
  c += vec3(0.28) * wall * wall * keySide * keySide * keySide;
  return c;
}

vec3 shadeLabel(vec2 lu, float sh, float ao) {
  vec2 tx = vec2(2.5 / ${_o}.0, 2.5 / ${vo}.0);
  float mx = textureLod(uLabel, lu + vec2(tx.x, 0.0), uLabelLod).a - textureLod(uLabel, lu - vec2(tx.x, 0.0), uLabelLod).a;
  float my = textureLod(uLabel, lu + vec2(0.0, tx.y), uLabelLod).a - textureLod(uLabel, lu - vec2(0.0, tx.y), uLabelLod).a;
  vec3 N = normalize(vec3(-mx * 1.1, -my * 1.1, 1.0));
  vec3 R = reflect(vec3(0.0, 0.0, -1.0), N);
  vec3 silver = vec3(0.9, 0.91, 0.94);
  float t = clamp((lu.y - 0.32) / 0.36, 0.0, 1.0);
  float grad = t < 0.48 ? mix(1.12, 0.74, smoothstep(0.0, 0.48, t))
                        : mix(0.6, 0.95, smoothstep(0.5, 1.0, t));
  vec3 col = silver * grad * (0.82 + 0.18 * sh);
  col += env(R) * silver * 0.3;
  float edge = clamp(length(vec2(mx, my)) * 1.6, 0.0, 1.0);
  float facing = dot(normalize(vec2(mx, my) + 1e-5), normalize(KEY.xy));
  col *= 1.0 - 0.25 * edge * smoothstep(0.0, 0.8, -facing);
  col += vec3(1.0) * 0.55 * edge * smoothstep(0.1, 0.9, facing);
  vec3 Hh = normalize(KEY + vec3(0.0, 0.0, 1.0));
  float NdH = max(dot(N, Hh), 0.0), a2 = 0.01;
  col += vec3(1.0) * a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0)) * 0.05 * sh;
  return col * mix(0.85, 1.0, ao);
}

vec3 faceWindow(vec2 b) {
  vec2 w = vec2((b.x - uWin.x + b.y * 0.08) / uWin.y, (b.y + 0.3) / 1.15);
  float fade = 1.0 - smoothstep(0.2, 1.05, length(w * vec2(0.85, 0.8)));
  if (fade <= 0.0) return vec3(0.0);
  float v = 0.5 - 0.5 * w.y;
  vec3 sky = mix(vec3(0.95, 0.88, 0.8), vec3(0.66, 0.78, 0.96), smoothstep(0.2, 1.0, v));
  float line = 0.36 + 0.1 * vn(vec2(w.x * 1.6, 2.0));
  float tree = 1.0 - smoothstep(line - 0.2, line + 0.2, v);
  vec3 view = mix(sky, vec3(0.24, 0.36, 0.18) * 0.65, tree * 0.85);
  float sash = 1.0 - smoothstep(0.04, 0.26, abs(w.y + 0.1));
  float stile = 1.0 - smoothstep(0.05, 0.3, abs(w.x));
  view *= 1.0 - 0.5 * max(sash, stile * 0.6);
  return view * 0.14 * fade;
}

vec3 shadeGoo(vec2 p, vec4 g) {
  vec3 N = vec3(g.xy, sqrt(max(1e-4, 1.0 - dot(g.xy, g.xy))));
  float strandness = clamp(g.w - 1.0, 0.0, 1.0);
  vec3 V = vec3(0.0, 0.0, 1.0);
  float NdV = clamp(N.z, 0.03, 1.0);
  vec3 R = reflect(-V, N);
  float F = 0.04 + 0.96 * pow(1.0 - NdV, 5.0);
  float sh = softShadow(p, g.z + 0.6);
  float ao = occlusion(p, g.z);

  vec3 dN = vec3(N.xy, 0.0) * 0.07 + vec3(0.012, 0.008, 0.0);
  vec3 spec = vec3(env(normalize(R + dN)).r, env(R).g, env(normalize(R - dN)).b) * F * mix(0.5, 1.0, min(sh, ao));
  float fr = pow(1.0 - NdV, 2.0);
  vec3 film = mix(vec3(0.8, 0.88, 1.12), vec3(0.9, 0.86, 1.1), 0.5 + 0.5 * sin((1.0 - NdV) * 9.0));
  spec *= mix(vec3(1.0), film, uIri * fr);
  vec3 Hh = normalize(KEY + V);
  float NdH = max(dot(N, Hh), 0.0), a2 = 0.0025;
  float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
  spec += vec3(0.9, 0.95, 1.0) * D * F * 0.55 * sh;

  float matte = (1.0 - strandness) * 0.92;
  float ar2 = 0.16;
  float Dr = ar2 / (3.14159 * pow(NdH * NdH * (ar2 - 1.0) + 1.0, 2.0));
  vec3 cRoom = normalize(vec3(-0.34, -0.42, 0.84));
  vec3 rough = vec3(1.0) * Dr * F * 0.06 * sh
             + vec3(0.95, 0.9, 0.84) * pow(max(dot(R, cRoom), 0.0), 10.0) * F * 0.9;
  spec = mix(spec, rough, matte);

  vec3 diff = vec3(0.0007) * (1.8 * max(dot(N, KEY), 0.0) * sh + 0.9 * ao);
  vec3 col = diff + spec;

  vec2 bq = (p - uBtnP.xy) / uBtnP.zw + N.xy * 1.6;
  vec2 dsp = normalize(bq - vec2(uWin.x, -0.3) + 1e-4) * 0.02;
  vec3 win = vec3(faceWindow(bq + dsp).r, faceWindow(bq).g, faceWindow(bq - dsp).b);
  col += win * matte * mix(0.6, 1.0, ao);

  float bevel = 1.0 - smoothstep(0.3, 0.86, N.z);
  vec2 nd = normalize(N.xy + 1e-5);
  float rimL = pow(max(dot(nd, vec2(-0.6, -0.8)), 0.0), 2.0);
  float rimR = pow(max(dot(nd, vec2(0.8, 0.6)), 0.0), 3.0) * 0.55;
  vec2 cq = (p - uBtnP.xy) / uBtnP.zw;
  float glint = pow(0.5 + 0.5 * cos(atan(cq.y, cq.x) - uTime * 0.9), 28.0);
  vec3 rimC = vec3(0.82, 0.9, 1.0) * rimL + vec3(1.0, 0.94, 0.86) * rimR + vec3(1.0) * glint * 1.4;
  col += rimC * bevel * 0.5 * (1.0 - strandness) * mix(0.7, 1.0, sh);

  if (uLabelAmt > 0.0) {
    vec2 lu = (p - uLabelBox.xy) / (2.0 * uLabelBox.zw) + 0.5;
    if (lu.x > 0.0 && lu.y > 0.0 && lu.x < 1.0 && lu.y < 1.0) {
      float m = textureLod(uLabel, lu, uLabelLod).a * (1.0 - smoothstep(0.15, 0.5, strandness)) * uLabelAmt;
      if (m > 0.002) col = mix(col, shadeLabel(lu, sh, ao), m);
    }
  }
  return col;
}

vec3 shadeHand(vec2 p, vec4 g) {
  vec3 N = vec3(g.xy, sqrt(max(1e-4, 1.0 - dot(g.xy, g.xy))));
  vec2 d = p - uHand.xy;
  vec2 r = vec2(uHand2.x * d.x + uHand2.y * d.y, -uHand2.y * d.x + uHand2.x * d.y) / uHand.z;
  vec4 tc = mix(textureLod(uArrowCol, clamp((r + vec2(6.1, 0.9)) / 24.0, 0.0, 1.0), 0.0),
                textureLod(uHandCol, clamp((r + vec2(8.0, 3.0)) / 24.0, 0.0, 1.0), 0.0), uMorph);
  vec3 alb = pow(mix(vec3(0.0), tc.rgb, smoothstep(0.2, 0.8, tc.a)), vec3(2.2)) * 0.86 + 0.012;
  float sh = softShadow(p, g.z + 0.6);
  float ao = occlusion(p, g.z);
  vec3 R = reflect(vec3(0.0, 0.0, -1.0), N);
  float F = 0.04 + 0.96 * pow(1.0 - clamp(N.z, 0.03, 1.0), 5.0);
  vec3 Hh = normalize(KEY + vec3(0.0, 0.0, 1.0));
  float NdH = max(dot(N, Hh), 0.0), a2 = 0.004;
  float D = a2 / (3.14159 * pow(NdH * NdH * (a2 - 1.0) + 1.0, 2.0));
  return alb * (1.2 * max(dot(N, KEY), 0.0) * sh + 0.9 * ao) + env(R) * F * 1.15 * mix(0.6, 1.0, sh) + vec3(0.95) * D * F * 0.5 * sh;
}
vec3 shadeAny(vec2 p, vec4 g) { return g.w > 2.5 ? shadeHand(p, g) : shadeGoo(p, g); }

float sdPill(vec2 q, vec2 b) { return length(vec2(max(abs(q.x) - (b.x - b.y), 0.0), q.y)) - b.y; }
float buttonShadow(vec2 p) {
  vec2 q = p - uBtnP.xy;
  float d0 = max(sdPill(q, uBtnP.zw), 0.0);
  float lift = uBtnH.y, h = uBtnH.x + lift;
  vec2 off = -normalize(KEY.xy) * (h * 0.25 + lift * 0.30);
  float d1 = max(sdPill(q - off, uBtnP.zw - vec2(1.0)), 0.0);
  float grounded = 1.0 - smoothstep(0.0, 12.0, lift);
  float contact = exp(-d0 / (2.2 + lift * 0.4)) * 0.42 * grounded;
  float occl = exp(-d0 / 6.0) * 0.18 * mix(0.45, 1.0, grounded);
  float dropSh = exp(-d1 / (5.0 + h * 0.15 + lift * 0.35)) * (0.20 - 0.05 * (1.0 - grounded));
  float ambient = exp(-d0 / 26.0) * 0.07;
  float lit = (1.0 - contact) * (1.0 - occl) * (1.0 - dropSh) * (1.0 - ambient);
  return clamp(1.0 - lit, 0.0, 0.88);
}

// transparent floor: only the shadow is drawn, as black with alpha, so any background works
float floorShadowAlpha(vec2 p) {
  float sh = 1.0, ao = 1.0;
  if (isNear(p)) { sh = softShadow(p, 0.0); ao = mix(occlusion(p, 0.0), 1.0, 0.55 * uLift); }
  vec2 v = p / (uRes / uDpr);
  float falloff = 1.0 - 0.08 * length(v - vec2(0.32, 0.22));
  vec3 alb = vec3(0.86, 0.865, 0.875);
  vec3 ref = alb * (vec3(1.0, 0.985, 0.96) * 1.3 * KEY.z + vec3(0.92, 0.95, 1.0) * 1.2) * falloff;
  vec3 lit = alb * (vec3(1.0, 0.985, 0.96) * 1.3 * KEY.z * sh + vec3(0.92, 0.95, 1.0) * 1.2 * ao) * falloff;
  lit *= 1.0 - buttonShadow(p) * vec3(0.96, 0.94, 0.9);
  return clamp(1.0 - dot(lit, vec3(1.0)) / dot(ref, vec3(1.0)), 0.0, 0.9) * 0.75;
}

vec3 aces(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
vec3 tone(vec3 c) { return pow(aces(c * 0.95), vec3(1.0 / 2.2)); }

void main() {
  KEY = normalize(vec3(-0.45, -0.56, 0.74));
  ivec2 c = ivec2(gl_FragCoord.xy);
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec4 g = gAt(c);
  vec3 rgb = vec3(0.0);
  float a;
  if (g.w < 0.5) {
    float sa = floorShadowAlpha(p);
    float cov = clamp(0.5 - g.x * uDpr, 0.0, 1.0);
    a = sa;
    if (cov > 0.0) {
      vec4 n0 = gAt(c + ivec2(1, 0)), n1 = gAt(c - ivec2(1, 0)), n2 = gAt(c + ivec2(0, 1)), n3 = gAt(c - ivec2(0, 1));
      vec4 gn = n0.w > 0.5 ? n0 : n1.w > 0.5 ? n1 : n2.w > 0.5 ? n2 : n3.w > 0.5 ? n3 : vec4(0.0);
      vec3 gc = gn.w > 0.5 ? shadeAny(p, gn) : vec3(0.012);
      rgb = tone(gc) * cov;
      a = cov + (1.0 - cov) * sa;
    }
  } else {
    rgb = tone(shadeAny(p, g));
    a = 1.0;
  }
  rgb += a * (hash12(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;
  outC = vec4(max(rgb, 0.0), a);
}`}function $a(e,t,n,r,i,a,o){e[n]+=(i*i*(r-e[t])-2*a*i*e[n])*o,e[t]+=e[n]*o}function eo(e){let t={...To};if(e)for(let n of Object.keys(t))t[n]=No(e[n],t[n]);return t.maxStrands=Math.round(Q(t.maxStrands,0,7)),t.thickness=Q(t.thickness,.3,2.5),t.reach=Math.max(t.reach,10),t.awareness=Math.max(t.awareness,30),t.maxLen=Math.max(t.maxLen,60),t.snapStretch=Math.max(t.snapStretch,1.05),t.gravity=Math.max(t.gravity,0),t.creep=Math.max(t.creep,0),t.sheen=Q(t.sheen,0,1),t}function to(e,t=19){if(typeof e==`number`)return Number.isFinite(e)?e:t;let n=/^\s*([\d.]+)\s*(px|em|rem)?\s*$/.exec(String(e??``));if(!n)return t;let r=parseFloat(n[1]);return n[2]===`em`||n[2]===`rem`?r*16:r}function no(e,t,n,r,a){let o=t.getContext(`webgl2`,{antialias:!1,alpha:!0,premultipliedAlpha:!0,depth:!1,stencil:!1,powerPreference:`high-performance`});if(!o)return null;let s=r,c=eo(r.physics),l=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=!!(o.getExtension(`EXT_color_buffer_float`)||o.getExtension(`EXT_color_buffer_half_float`)),d=18,f=24;o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS)<900&&(d=6,f=3);let p=25,m=[],h=[],g={m:0,mV:0,s:po,v:0,ang:0,angV:0,on:!1,ready:!1,coat:-60,coatV:0,thr:.8,ox:0,oy:0,oxV:0,oyV:0},_={x:-1e4,y:-1e4,vx:0,vy:0,lx:-1e4,ly:-1e4,present:!1,down:!1,mouse:!1,t:0},v={cx:0,cy:0,hw:150,hh:30,lbw:72,lbh:18,top:14,sink:5,dome:1.2,lift:0,liftV:0,press:0,pressV:0,pressTarget:0,intro:+!!l,introV:0},y={x:0,y:0,amt:0,v:0},b={x:0,y:0,amt:0,v:0},x=l?3:0,S=-1,ee=-1,C=-1,w=2.6,te=0,ne=0,re=0,ie=0,ae=19,T=1,E=1,D=1,O=1,k=!1,oe=!0,A=!1,se=``,j=null,ce=!0,M=Math.random(),N=()=>Math.max(1,e.clientWidth),le=()=>Math.max(1,e.clientHeight);function ue(e,t){let n=o.createShader(e);if(o.shaderSource(n,t.trim()),o.compileShader(n),!o.getShaderParameter(n,o.COMPILE_STATUS))throw Error(`Venom shader compile failed: `+o.getShaderInfoLog(n));return n}function P(e,t){let n=o.createProgram();if(o.attachShader(n,ue(o.VERTEX_SHADER,ko)),o.attachShader(n,ue(o.FRAGMENT_SHADER,e)),o.linkProgram(n),!o.getProgramParameter(n,o.LINK_STATUS))throw Error(o.getProgramInfoLog(n)||`link failed`);let r={};for(let e of t)r[e]=o.getUniformLocation(n,e);return{prog:n,u:r}}let de,fe,pe;try{de=P(Za(d,f,u),/* @__PURE__ */ `uArrowSDF.uMorph.uCoat.uNC.uCoil.uCBox.uHandSDF.uHand.uHand2.uRes.uDpr.uTime.uBtn.uBtnZ.uBtnZ2.uPull.uPeak.uNS.uPts.uBox.uAnc.uAncD.uNBr.uBr.uNB.uBlob.uBlobZ.uRip.uLabel.uLabelBox.uEmboss.uZTop.uK`.split(`.`)),fe=P(Qa(u),[`uG`,`uLabel`,`uRes`,`uDpr`,`uTime`,`uLabelBox`,`uLabelAmt`,`uLabelLod`,`uIri`,`uZMax`,`uLift`,`uBtnP`,`uWin`,`uBtnH`,`uHandCol`,`uArrowCol`,`uMorph`,`uHand`,`uHand2`]),pe=P(Ao,[`uC`,`uRes`])}catch(e){console.warn(e);try{o.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}return null}let me=o.createTexture(),he=o.createTexture(),ge=o.createTexture(),_e=o.createTexture(),ve=0;function ye(e,t,n){let r=new Image;r.onload=()=>{if(k)return;o.activeTexture(o.TEXTURE7);let e=document.createElement(`canvas`);e.width=e.height=256,e.getContext(`2d`).drawImage(r,0,0,256,256),o.bindTexture(o.TEXTURE_2D,t),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);let i=document.createElement(`canvas`);i.width=i.height=96;let a=i.getContext(`2d`);a.drawImage(r,0,0,96,96);let s=a.getImageData(0,0,96,96).data,c=/* @__PURE__ */ new Uint8Array(9216);for(let e=0;e<9216;e++)c[e]=+(s[e*4+3]>127);let l=[];for(let e=0;e<96;e++)for(let t=0;t<96;t++){let n=c[e*96+t];(t>0&&c[e*96+t-1]!==n||t<95&&c[e*96+t+1]!==n||e>0&&c[(e-1)*96+t]!==n||e<95&&c[(e+1)*96+t]!==n)&&l.push(t,e)}let u=/* @__PURE__ */ new Float32Array(9216);for(let e=0;e<96;e++)for(let t=0;t<96;t++){let n=1e9;for(let r=0;r<l.length;r+=2){let i=l[r]-t,a=l[r+1]-e,o=i*i+a*a;o<n&&(n=o)}let r=(Math.sqrt(n)+.5)*.25;u[e*96+t]=c[e*96+t]?-r:r}o.bindTexture(o.TEXTURE_2D,n),o.texImage2D(o.TEXTURE_2D,0,o.R16F,96,96,0,o.RED,o.FLOAT,u),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),++ve===2&&(g.ready=!0)},r.src=`data:image/svg+xml,`+encodeURIComponent(e)}ye(Do,me,he),ye(Oo,ge,_e);let be=o.createVertexArray(),xe=null,Se=null,Ce=o.createFramebuffer(),we=o.createFramebuffer();function Te(){o.activeTexture(o.TEXTURE7),xe&&o.deleteTexture(xe),xe=o.createTexture(),o.bindTexture(o.TEXTURE_2D,xe);let e=Math.floor(Math.log2(Math.max(T,E)))+1;o.texStorage2D(o.TEXTURE_2D,e,u?o.RGBA16F:o.RGBA8,T,E),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,Ce),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,xe,0),Se&&o.deleteTexture(Se),Se=o.createTexture(),o.bindTexture(o.TEXTURE_2D,Se),o.texStorage2D(o.TEXTURE_2D,1,o.RGBA8,T,E),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.bindFramebuffer(o.FRAMEBUFFER,we),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Se,0),o.bindFramebuffer(o.FRAMEBUFFER,null)}let Ee=document.createElement(`canvas`);Ee.width=_o,Ee.height=vo;let De=Ee.getContext(`2d`),Oe=o.createTexture();o.bindTexture(o.TEXTURE_2D,Oe),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,/* @__PURE__ */ new Uint8Array(4));function ke(){o.activeTexture(o.TEXTURE7),o.bindTexture(o.TEXTURE_2D,Oe),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,Ee),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let Ae=0;async function je(e,t,n,r){try{await document.fonts?.load(`${t.replace(`{px}`,`120px`)}`,e)}catch{}if(k||r!==Ae)return;De.clearRect(0,0,_o,vo),De.font=t.replace(`{px}`,`120px`),De.fillStyle=`white`,De.textAlign=`center`,De.textBaseline=`alphabetic`;let i=De.measureText(e),a=_o*.94;i.width>a&&(De.font=t.replace(`{px}`,yo*a/i.width+`px`),i=De.measureText(e)),De.fillText(e,_o/2,vo/2+(i.actualBoundingBoxAscent-i.actualBoundingBoxDescent)/2),ie=i.actualBoundingBoxLeft+i.actualBoundingBoxRight,ae=n;try{ce=document.fonts?.check(t.replace(`{px}`,`120px`),e)??!0}catch{ce=!0}ke(),re=1,ht()}let Me=``;function Ne(){let e=JSON.stringify([s.text,s.fontCss,s.labelSize]);if(e===Me)return;Me=e;let t=++Ae,{text:n,fontCss:r,labelSize:i}=s;je(n,r,i,t)}function Pe(){let e=v.intro,t=v.press;return{cx:v.cx,cy:v.cy,hw:v.hh*.5+(v.hw-v.hh*.5)*e+2.5*t,hh:v.hh*(.55+.45*e)+1*t,top:Math.max(1,v.top*e*(1-.3*t))}}function Fe(e,t,n,r=0){let i=n.hw-n.hh,a=Q(e-n.cx,-i,i),o=e-n.cx-a,s=t-n.cy,c=Math.hypot(o,s);c<.001?(o=0,s=-1,c=.001):(o/=c,s/=c);let l=Math.max(1,n.hh-r);return{x:n.cx+a+o*l,y:n.cy+s*l,nx:o,ny:s,d:c-n.hh}}function Ie(e,t,n,r){let i=Fe(e,t,r);return Fe(i.x-i.ny*n-i.nx*4,i.y+i.nx*n-i.ny*4,r,10)}function Le(e,t,n){l||(h.push({x:e,y:t,age:0,amp:n}),h.length>so&&h.shift())}function Re(e,t,n,r){let i={kind:e,state:`grow`,pin:`anchor`,lx:(n-t.cx)/t.hw,ly:(r-t.cy)/t.hh,pos:/* @__PURE__ */ new Float32Array(42),prev:/* @__PURE__ */ new Float32Array(42),rad:new Float32Array(Z).fill(2),u:0,ud:0,uKick:!0,rest:1,vol:0,stretch:1,pinch:0,len:0,neckS:$(.42,.62),side:Math.random()<.5?-1:1,wig:$(.5,1.2),phase:$(0,100),snapMul:$(.85,1.15),lenMul:$(.88,1.12),wrap:null,lat:0,life:0,ttl:0,probe:null,mound:0,dead:!1,retract:0},a=Math.max(2,t.top-4)+v.lift*xo,o=Fe(n,r,t);for(let e=0;e<Z;e++){let t=e*3;i.pos[t]=i.prev[t]=n+o.nx*e*.4,i.pos[t+1]=i.prev[t+1]=r+o.ny*e*.4,i.pos[t+2]=i.prev[t+2]=a}return i}function ze(e){if(m.length>=d-1)return;let t=[0,30,-30,58,-58,82,-82][m.filter(e=>e.kind===`reach`&&e.pin===`anchor`&&e.state!==`recoil`).length%7]+$(-6,6),n=Ie(_.x,_.y,t,e),r=Re(`reach`,e,n.x,n.y);r.lat=t,r.vol=Math.PI*1.25*1.25*170;let i=new Set(m.filter(e=>e.wrap).map(e=>e.wrap.f)),a=0;for(;i.has(a)&&a<wo.length-1;)a++;r.wrap={f:a,prog:0,th0:null,dir:1,ph:$(0,6.28),slide:0,r:.7},m.push(r)}function Be(e,t){let n=(e-8)*g.s,r=(t-3)*g.s,i=Math.cos(g.ang),a=Math.sin(g.ang);return[_.x+g.ox+i*n-a*r,_.y+g.oy+a*n+i*r]}let Ve=()=>.8*g.s,He=[0,0,0,0];function Ue(e,t,n){let r=e.wrap,i=wo[r.f],a=Be(i.a[0],i.a[1]),o=Be(i.b[0],i.b[1]),s=o[0]-a[0],l=o[1]-a[1],u=Math.hypot(s,l)||1;s/=u,l/=u;let d=-l,f=s;if(r.th0===null){let t=(e.pos[0]-(a[0]+o[0])/2)*d+(e.pos[1]-(a[1]+o[1])/2)*f;r.th0=t>0?0:Math.PI,r.dir=t>0?1:-1}let m=(n?.45:r.r)*c.thickness,h=t*i.turns*(n?1.25:1)*2*Math.PI*r.prog,_=Q(i.t0+r.slide+(i.t1-i.t0)*h/(i.turns*2*Math.PI*(n?1.1:1)),.02,.98),v=r.th0+r.dir*h,y=i.hw*g.s+m+.35,b=Ve()+m+.3;return He[0]=a[0]+s*_*u+d*Math.cos(v)*y,He[1]=a[1]+l*_*u+f*Math.cos(v)*y,He[2]=p+Math.sin(v)*b,He[3]=m*(1-.35*t*t),He}function We(e){let t=Ue(e,0,!1);return[t[0],t[1],t[2]]}function Ge(e){if(m.length>=d-6)return;let t=$(-1,1)*75,n=Ie(_.x,_.y,t,e),r=Re(`micro`,e,n.x,n.y);r.lat=t,r.probe={len:$(.5,1.2),z:$(1,5),ph:$(0,6.28)},r.ttl=$(.7,1.9),r.vol=Math.PI*.55*.55*40,m.push(r)}function Ke(e,t){let n=t.hw-t.hh,r=2*n,i=Math.PI*t.hh,a=2*r+2*i,o=(e%1+1)%1*a;if(o<r)return Fe(t.cx-n+o,t.cy-t.hh-1,t);if(o-=r,o<i){let e=-Math.PI/2+o/t.hh;return Fe(t.cx+n+Math.cos(e)*t.hh*2,t.cy+Math.sin(e)*t.hh*2,t)}if(o-=i,o<r)return Fe(t.cx+n-o,t.cy+t.hh+1,t);o-=r;let s=Math.PI/2+o/t.hh;return Fe(t.cx-n+Math.cos(s)*t.hh*2,t.cy+Math.sin(s)*t.hh*2,t)}function qe(e){let t=Math.random()<.5?-1:1,n=Math.random()<.5?2:3,r=M+$(.25,.75);M=r;let i=Ke(r,e);for(let r=0;r<n&&m.length<d-2;r++){let a=(r-(n-1)/2)*13+$(-3,3),o=Fe(i.x-i.ny*a,i.y+i.nx*a,e,8),s=Re(`probe`,e,o.x,o.y);s.probe={nx:o.nx,ny:o.ny,dist:$(11,20),z:$(2,6),dir:t,delay:r*.07},s.ttl=$(.8,1),s.vol=Math.PI*.8*.8*40,m.push(s)}}let Je=new Float32Array(Z),Ye=/* @__PURE__ */ new Float32Array(42),Xe=/* @__PURE__ */ new Float32Array(42);function Ze(e,t){let n=e.pos,r=e.prev;Je[0]=0;for(let e=1;e<Z;e++){let t=(e-1)*3,r=e*3;Je[e]=Je[e-1]+Math.hypot(n[r]-n[t],n[r+1]-n[t+1],n[r+2]-n[t+2])}if(Je[13]<.001||t>=Je[13])return;let i=0;for(let e=0;e<Z;e++){let a=t*e/13;for(;i<12&&Je[i+1]<a;)i++;let o=Q((a-Je[i])/Math.max(Je[i+1]-Je[i],1e-6),0,1);for(let t=0;t<3;t++)Ye[e*3+t]=n[i*3+t]*(1-o)+n[(i+1)*3+t]*o,Xe[e*3+t]=r[i*3+t]*(1-o)+r[(i+1)*3+t]*o}n.set(Ye),r.set(Xe)}function Qe(e,t,n){let r=/* @__PURE__ */ new Float32Array(42);for(let i=0;i<Z;i++){let a=t+(n-t)*i/13,o=Q(Math.floor(a),0,12),s=a-o;for(let t=0;t<3;t++)r[i*3+t]=e[o*3+t]*(1-s)+e[(o+1)*3+t]*s}return r}function $e(e,t){let n=e.neckS*13,r={...e,kind:`piece`,state:`recoil`,pin:`anchor`,pinch:0,mound:e.mound,wrap:null,pos:Qe(e.pos,0,n),prev:Qe(e.prev,0,n),rad:new Float32Array(Z),vol:e.vol*e.neckS},i={...e,kind:`piece`,state:`recoil`,pin:`cursor`,pinch:0,mound:0,pos:Qe(e.pos,13,n),prev:Qe(e.prev,13,n),rad:new Float32Array(Z),vol:e.vol*(1-e.neckS)};r.len=e.len*e.neckS,r.rest=r.len/13,i.len=e.len*(1-e.neckS),i.rest=i.len/13,r.retract=i.retract=0;let a=m.indexOf(e);m[a]=r,m.length<d&&m.push(i),Le(t.cx+e.lx*t.hw,t.cy+e.ly*t.hh,.8),S=x}function et(e){for(let t of m)t.kind===`reach`&&(t.state===`grow`||t.state===`attached`)&&(e||t.state===`grow`?(t.state=`recoil`,t.kind=`piece`):t.pinch||=1e-4)}function tt(e,t,n){e.life+=t;let r=e.wrap;r&&(r.slide=.045*Math.sin(x*1.4+r.ph),e.state===`attached`?r.prog+=(1-r.prog)*(1-Math.exp(-t*10)):e.state===`recoil`&&(r.prog-=t*5,r.prog<=0&&(e.wrap=null,e.pin===`cursor`&&(e.dead=!0))));let i=e.pin===`anchor`?[n.cx+e.lx*n.hw,n.cy+e.ly*n.hh,Math.max(2,n.top-4)+v.lift*xo]:e.wrap?We(e):[_.x,_.y,p],a=null;if(e.kind===`reach`&&(e.state===`grow`||e.state===`attached`)){if(a=We(e),e.state===`attached`){let r=Ie(_.x,_.y,e.lat,n),i=1-Math.exp(-t*1.4);e.lx+=((r.x-n.cx)/n.hw-e.lx)*i,e.ly+=((r.y-n.cy)/n.hh-e.ly)*i}}else if(e.kind===`micro`&&e.state!==`recoil`){let r=Ie(_.x,_.y,e.lat,n),o=1-Math.exp(-t*2);e.lx+=((r.x-n.cx)/n.hw-e.lx)*o,e.ly+=((r.y-n.cy)/n.hh-e.ly)*o;let s=Fe(i[0],i[1],n),c=_.x-i[0],l=_.y-i[1],u=Math.hypot(c,l)||1,d=s.nx*.25+c/u*.75,f=s.ny*.25+l/u*.75,p=Math.hypot(d,f)||1;d/=p,f/=p;let m=(10+38*te)*e.probe.len,h=Math.sin(x*3+e.probe.ph)*4;a=[i[0]+d*m-f*h,i[1]+f*m+d*h,i[2]+e.probe.z*te],(e.life>e.ttl||te<.08)&&(e.state=`recoil`,a=null)}else if(e.kind===`probe`&&e.state!==`recoil`){let t=e.probe,n=Q((e.life-t.delay)/e.ttl,0,1),r=Math.sin(Math.PI*n),o=t.dir*(n-.3)*24,s=3+t.dist*r;a=[i[0]+t.nx*s-t.ny*o,i[1]+t.ny*s+t.nx*o,i[2]+t.z*r],e.life>e.ttl+t.delay&&(e.state=`recoil`,a=null)}let o=null;if(a){let n=Math.hypot(a[0]-i[0],a[1]-i[1],a[2]-i[2]);if(e.state===`grow`){let r=3.8*c.whip*(.75+.25*c.magnet),s=.5,l=s/(Math.PI*r),u=1/(2*Math.PI*r)**2,d=-.2*s/(2*Math.PI*r),f=e.uKick?1/t:0;e.uKick=!1;let p=Math.max(u,t*t/2+t*l/2,t*l);e.u+=t*e.ud,e.ud+=t*(1+d*f-e.u-l*e.ud)/p;let m=e.u,h=Q(m,0,1),g=Math.hypot(a[0]-i[0],a[1]-i[1])||1,_=-(a[1]-i[1])/g,v=(a[0]-i[0])/g,y=e.side*e.wig*Math.sin(Math.PI*h)*Math.min(g*.3,38);o=[i[0]+(a[0]-i[0])*m+_*y,i[1]+(a[1]-i[1])*m+v*y,i[2]+(a[2]-i[2])*h+22*Math.sin(Math.PI*h)],e.rest=Math.max(4,n*Math.max(m,.03))*1.05/13,m>.85&&Math.abs(e.ud)<1.6&&(e.state=`attached`)}else{o=a;let r=e.rest*13;n<r*1.03?r+=(n*1.03-r)*(1-Math.exp(-t*3.5)):r+=(n-r)*(1-Math.exp(-t*c.creep)),e.rest=r/13,e.stretch=n/Math.max(r,1),e.kind===`reach`&&!e.pinch&&(e.stretch>c.snapStretch*e.snapMul||n>c.maxLen*e.lenMul)&&(e.pinch=1e-4)}}else if(e.state===`recoil`){e.retract+=t;let n=Math.max(0,e.len*Math.exp(-t*9)-(e.pin===`cursor`?160:110)*t);Ze(e,n),e.rest=n/13}if(e.pinch>0&&(e.pinch+=t/.1,e.pinch>=1)){$e(e,n);return}let s=e.pos,u=e.prev,d=e.state===`recoil`?.94:.975,f=s[39]-i[0],m=s[40]-i[1],h=Math.hypot(f,m)||1,g=-m/h,y=f/h,b=Q(1.35-e.stretch,.15,1),S=(l||e.state===`recoil`?0:700)*c.slither*b*(e.state===`grow`?.4:1),ee=c.gravity*t*t,C=(e.kind===`reach`||e.kind===`micro`)&&e.state!==`recoil`&&_.present?c.magnet*900*t*t:0;for(let n=1;n<Z;n++){let r=n*3,i=n/13,a=(s[r]-u[r])*d,o=(s[r+1]-u[r+1])*d,c=(s[r+2]-u[r+2])*d;u[r]=s[r],u[r+1]=s[r+1],u[r+2]=s[r+2];let l=Math.sin(Math.PI*i),f=Math.sin(i*8.5-x*7.5+e.phase)*l*S*t*t;if(s[r]+=a+g*f,s[r+1]+=o+y*f,s[r+2]+=c-ee+Math.cos(i*6-x*5+e.phase)*l*S*.25*t*t,C){let e=_.x-s[r],t=_.y-s[r+1],n=Math.hypot(e,t)||1;s[r]+=e/n*C*l,s[r+1]+=t/n*C*l}}let w=Math.max(e.rest,.05);for(let e=0;e<uo;e++){s[0]=i[0],s[1]=i[1],s[2]=i[2],o&&(s[39]=o[0],s[40]=o[1],s[41]=o[2]);for(let e=0;e<13;e++){let t=e*3,n=t+3,r=s[n]-s[t],i=s[n+1]-s[t+1],a=s[n+2]-s[t+2],c=Math.hypot(r,i,a)||1e-6,l=e===0?0:1,u=e+1===13&&o?0:1,d=l+u;if(!d)continue;let f=(c-w)/c*.95;if(r*=f,i*=f,a*=f,l){let e=l/d;s[t]+=r*e,s[t+1]+=i*e,s[t+2]+=a*e}if(u){let e=u/d;s[n]-=r*e,s[n+1]-=i*e,s[n+2]-=a*e}}for(let e=0;e<12;e++){let t=e*3,n=t+6,r=s[n]-s[t],i=s[n+1]-s[t+1],a=s[n+2]-s[t+2],c=Math.hypot(r,i,a)||1e-6,l=w*1.55;if(c>=l)continue;let u=e===0?0:1,d=e+2===13&&o?0:1,f=u+d;if(!f)continue;let p=(c-l)/c*.25;if(r*=p,i*=p,a*=p,u){let e=u/f;s[t]+=r*e,s[t+1]+=i*e,s[t+2]+=a*e}if(d){let e=d/f;s[n]-=r*e,s[n+1]-=i*e,s[n+2]-=a*e}}}for(let t=1;t<Z;t++){let n=t*3,r=e.rad[t]*.7;s[n+2]<r&&(s[n+2]=r,u[n]+=(s[n]-u[n])*.3,u[n+1]+=(s[n+1]-u[n+1])*.3)}let ne=0;for(let e=0;e<13;e++){let t=e*3,n=t+3;ne+=Math.hypot(s[n]-s[t],s[n+1]-s[t+1],s[n+2]-s[t+2])}e.len=ne;let re=Q(Math.sqrt(e.vol/(Math.PI*Math.max(ne,2))),.55,e.state===`recoil`?5:7.5)*c.thickness,ie=e.state===`attached`,ae=(ie?Q((e.stretch-1.15)/1.2,0,.7):0)*(1-e.pinch)+e.pinch*.96,T=ie?Q((e.stretch-1.5)/.8,0,1):0,E=ne/(9*Math.max(re,.6)),D=e.state===`recoil`?Math.min(.8,e.retract*3):0;for(let t=0;t<Z;t++){let n=t/13,r=re*(e.pin===`cursor`?.6:1+.55*Math.exp(-n/.08));e.wrap&&e.kind===`reach`||e.kind===`micro`||e.kind===`probe`?r*=1-.62*jo(.5,1,n):r*=1+(.5+D)*Math.exp(-(1-n)/.07),r*=1-ae*Math.exp(-(((n-e.neckS)/.16)**2)),r*=1+T*.3*Math.sin(n*Math.PI*2*E+e.phase),e.rad[t]=Math.max(r,.35)}let O=0,k=0;e.pin===`anchor`&&(e.state===`grow`?(O=7,k=.9):e.state===`attached`&&(O=6+6*Q(e.stretch-1,0,1.4),k=1+1.6*Q(e.stretch-.8,0,1.4)),e.kind===`micro`&&(O*=.35,k*=.6),e.kind===`probe`&&(O*=.12,k*=.4)),e.mound+=(O*.55*c.pull-e.mound)*(1-Math.exp(-t*(O>e.mound?10:5))),e.elong=(e.elong||0)+(k-(e.elong||0))*(1-Math.exp(-t*8));let oe=s[9]-s[0],A=s[10]-s[1],se=Math.hypot(oe,A);se>1?(e.dirX=oe/se,e.dirY=A/se):e.dirX===void 0&&(e.dirX=0,e.dirY=-1),e.state===`recoil`&&(e.rest*13<12||ne<5)&&(e.dead=!0,e.pin===`anchor`&&e.kind!==`micro`&&Le(i[0],i[1],.5))}function nt(e){l||(x+=e),$a(v,`intro`,`introV`,1,9,.85,e),$a(v,`press`,`pressV`,v.pressTarget,30,.75,e),ne+=(re-ne)*(1-Math.exp(-e*(x>.6?4:0)));let t=Pe(),n=_.present&&v.intro>.6,r=Fe(_.x,_.y,t),i=n&&r.d<-4,a=n&&!i?jo(c.awareness,18,r.d):0;te=a,$a(y,`amt`,`v`,te,14,1,e);let o=1-Math.exp(-e*10);y.x+=(r.x-r.nx*6-y.x)*o,y.y+=(r.y-r.ny*6-y.y)*o,$a(b,`amt`,`v`,+!!i,12,1,e),$a(v,`lift`,`liftV`,+!!i,11,.95,e),p=t.top+v.lift*xo+11;let u=1-Math.exp(-e*14);if(b.x+=(_.x-b.x)*(b.amt<.02?1:u),b.y+=(_.y-b.y)*(b.amt<.02?1:u),!l){let e=0,o=0;for(let t=0;t<m.length;t++){let n=m[t];n.kind===`reach`&&(n.state===`grow`||n.state===`attached`)?e++:n.kind===`micro`&&n.state!==`recoil`&&o++}if(!n)et(!1);else if(i)et(!0);else{let n=r.d<c.reach?Math.min(c.maxStrands,Math.round(Math.min(2,c.maxStrands)+Math.max(0,c.maxStrands-2)*jo(c.reach,c.reach*.4,r.d))):0;e<n&&x-ee>$(.03,.06)&&x-S>.15&&(ze(t),ee=x),o<Math.round(9*jo(.1,.8,a))&&x-C>$(.03,.07)&&(Ge(t),C=x)}!i&&a<.02&&x>w&&v.intro>.95&&(m.every(e=>e.kind===`probe`||e.state===`recoil`)&&qe(t),w=x+$(1.8,2.3))}for(let n=0;n<m.length;n++)tt(m[n],e,t);for(let e=m.length-1;e>=0;e--)m[e].dead&&m.splice(e,1);let d=!1,f=!1;for(let e=0;e<m.length;e++){let t=m[e];t.wrap&&(d=!0),t.kind===`reach`&&(t.state===`attached`||t.state===`grow`&&t.u>.5)&&(f=!0)}let ie=!l&&g.ready&&n&&(r.d<c.reach+40||i||d);$a(g,`s`,`v`,po,16,.9,e),$a(g,`coat`,`coatV`,i?160:n?Q(45-r.d,-60,160):-60,9,.9,e);let ae=i?.57:.8-.2*Q(1-r.d/60,0,1);g.thr+=(ae-g.thr)*(1-Math.exp(-e*4)),g.on=g.ready&&_.present&&_.mouse&&s.customCursor,$a(g,`m`,`mV`,ie&&(i||f)||g.on&&i?1:0,32,1,e),g.m=Q(g.m,0,1);let T=0,E=0;for(let e of m){if(e.kind!==`reach`||e.state!==`attached`||!e.wrap)continue;let t=e.pos[30]-e.pos[39],n=e.pos[31]-e.pos[40],r=Math.hypot(t,n)||1,i=Q(e.stretch-.7,0,1.2)*e.wrap.prog;T+=t/r*i,E+=n/r*i}let D=Math.hypot(T,E),O=g.on?Math.min(1,D/1.5)*c.grip:0,k=D>1e-4?T/D:0,oe=D>1e-4?E/D:0;$a(g,`ox`,`oxV`,k*mo*O,16,.62,e),$a(g,`oy`,`oyV`,oe*mo*O,16,.62,e);let A=Math.atan2(oe,k)-go;A=Math.atan2(Math.sin(A),Math.cos(A));let se=D>1e-4?Q(A*.35,-.36,ho)*O:0;$a(g,`ang`,`angV`,Q(_.vx*22e-5,-.32,.32)+se,12,.85,e);for(let t of h)t.age+=e;for(;h.length&&h[0].age>1.6;)h.shift();_.vx*=Math.exp(-e*8),_.vy*=Math.exp(-e*8)}let rt=new Float32Array(d*Z*4),it=new Float32Array(d*4),at=new Float32Array(d*4),ot=new Float32Array(d*4),st=/* @__PURE__ */ new Float32Array(108),ct=new Float32Array(f*Co*4),lt=new Float32Array(f*4),ut=/* @__PURE__ */ new Float32Array(20),dt=new Float32Array(oo),ft=/* @__PURE__ */ new Float32Array(24),pt=[2.5,6,5];function mt(){let e=Pe(),t=e.top+v.dome+y.amt+b.amt*fo*c.pull+v.lift*xo+4,n=0,r=Math.min(m.length,d);for(let i=0;i<r;i++){let r=m[i],a=1e9,o=1e9,s=-1e9,c=-1e9,l=0;for(let e=0;e<Z;e++){let n=(i*Z+e)*4,u=r.pos[e*3],d=r.pos[e*3+1],f=r.pos[e*3+2],p=r.rad[e];rt[n]=u,rt[n+1]=d,rt[n+2]=f,rt[n+3]=p,a=Math.min(a,u),o=Math.min(o,d),s=Math.max(s,u),c=Math.max(c,d),l=Math.max(l,p),t=Math.max(t,f+p+pt[1]*.3)}let u=l+pt[1]+3;it.set([a-u,o-u,s+u,c+u],i*4);let d=r.pin===`anchor`?e.cx+r.lx*e.hw:0,f=r.pin===`anchor`?e.cy+r.ly*e.hh:0,p=r.pin===`anchor`?r.mound:0;n=Math.max(n,p),at.set([d,f,p,17],i*4),ot.set([r.dirX??0,r.dirY??-1,r.elong||0,0],i*4)}t+=n;let i=m.filter(e=>e.kind===`reach`&&e.state===`attached`).sort((e,t)=>e.lat-t.lat),a=0;for(let e=0;e+1<i.length&&a<co;e++){let t=i[e],n=i[e+1],r=Q((Math.min(t.life,n.life)-.3)*4,0,1),o=Q(2.3-Math.max(t.stretch,n.stretch),.25,1);for(let e of[.22,.42,.62]){if(a>=co)break;let i=Math.round(e*13)*3,s=t.pos[i],l=t.pos[i+1],u=t.pos[i+2],d=n.pos[i],f=n.pos[i+1],p=n.pos[i+2],m=Math.hypot(d-s,f-l),h=.22*c.thickness*Q(1.6-m/70,0,1)*r*o;if(h<.2)continue;let g=(t.pos[0]+n.pos[0])/2,_=(t.pos[1]+n.pos[1])/2,v=(s+d)/2,y=(l+f)/2,b=Math.hypot(g-v,_-y)||1,x=m*.22;v+=(g-v)/b*x,y+=(_-y)/b*x,st.set([s,l,u,h,v,y,(u+p)/2-m*.05,h*.75,d,f,p,h],a*12),a++}}let s=0;if(g.on&&g.m>.6)for(let e of[!1,!0])for(let t of m){if(s>=f)break;if(!t.wrap||t.wrap.prog<.02)continue;let n=1e9,r=1e9,i=-1e9,a=-1e9;for(let o=0;o<Co;o++){let c=Ue(t,o/17,e);ct.set(c,(s*Co+o)*4),n=Math.min(n,c[0]),r=Math.min(r,c[1]),i=Math.max(i,c[0]),a=Math.max(a,c[1])}let o=4+pt[1];lt.set([n-o,r-o,i+o,a+o],s*4),s++}g.on&&(t=Math.max(t,p+Ve()+6));for(let e of m){if(e.kind!==`reach`||e.state!==`attached`)continue;let t=Q((e.stretch-.8)*18,0,9)*Q((e.life-.4)*3,0,1);if(!(t<.5))for(let n of[-1,1,.4]){if(s>=f)break;let r=1e9,i=1e9,a=-1e9,o=-1e9;for(let l=0;l<Co;l++){let u=l/17,d=u*13,f=Math.min(12,Math.floor(d)),p=d-f,m=f*3,h=m+3,g=e.pos,_=g[h]-g[m],v=g[h+1]-g[m+1],y=Math.hypot(_,v)||1,b=Math.sin(Math.PI*u)**1.4,S=.75+.25*Math.sin(x*3.1+u*7+e.phase+n),ee=n*t*b*S*(n>0?1:.7),C=[g[m]+(g[h]-g[m])*p-v/y*ee,g[m+1]+(g[h+1]-g[m+1])*p+_/y*ee,g[m+2]+(g[h+2]-g[m+2])*p-t*(n===.4?-.25:.35)*b,(.24+.1*(1-b))*c.thickness];ct.set(C,(s*Co+l)*4),r=Math.min(r,C[0]),i=Math.min(i,C[1]),a=Math.max(a,C[0]),o=Math.max(o,C[1])}let l=4+pt[1];lt.set([r-l,i-l,a+l,o+l],s*4),s++}}let u=g.on&&g.ready?1:0;ft.fill(0),h.forEach((e,t)=>ft.set([e.x,e.y,e.age,e.amp],t*4));let S=[e.cx,e.cy+bo,v.lbw,v.lbh],ee=l?3:x;o.bindFramebuffer(o.FRAMEBUFFER,Ce),o.viewport(0,0,T,E),o.useProgram(de.prog),o.bindVertexArray(be);let C=de.u;o.uniform2f(C.uRes,T,E),o.uniform1f(C.uDpr,D),o.uniform1f(C.uTime,ee),o.uniform4f(C.uBtn,e.cx,e.cy,e.hw,e.hh),o.uniform4f(C.uBtnZ2,v.lift*xo,So,0,0),o.uniform4f(C.uBtnZ,e.top,v.sink*Math.min(1,v.intro),v.dome*Math.min(1,v.intro),0),o.uniform4f(C.uPull,y.x,y.y,y.amt,34),o.uniform4f(C.uPeak,b.x,b.y,b.amt*fo*c.pull,24),o.uniform1i(C.uNS,r),o.uniform4fv(C.uPts,rt),o.uniform4fv(C.uBox,it),o.uniform4fv(C.uAnc,at),o.uniform4fv(C.uAncD,ot),o.uniform1i(C.uNBr,a),o.uniform4fv(C.uBr,st),o.uniform1i(C.uNB,0),o.uniform4fv(C.uBlob,ut),o.uniform1fv(C.uBlobZ,dt),o.uniform4fv(C.uRip,ft),o.uniform4f(C.uLabelBox,S[0],S[1],S[2],S[3]),o.uniform1f(C.uEmboss,0),o.uniform1f(C.uZTop,t),o.uniform3f(C.uK,pt[0],pt[1],pt[2]),o.uniform1i(C.uLabel,1),o.uniform1i(C.uNC,s),o.uniform4fv(C.uCoil,ct),o.uniform4fv(C.uCBox,lt),o.uniform4f(C.uHand,_.x+g.ox,_.y+g.oy,g.s,u),o.uniform4f(C.uHand2,Math.cos(g.ang),Math.sin(g.ang),p,Ve()),o.uniform3f(C.uCoat,g.coat,22,g.thr),o.uniform1i(C.uHandSDF,2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,he),o.uniform1i(C.uArrowSDF,5),o.activeTexture(o.TEXTURE5),o.bindTexture(o.TEXTURE_2D,_e),o.uniform1f(C.uMorph,g.m),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Oe),o.drawArrays(o.TRIANGLES,0,3),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,xe),o.generateMipmap(o.TEXTURE_2D),o.bindFramebuffer(o.FRAMEBUFFER,we),o.viewport(0,0,T,E),o.useProgram(fe.prog);let w=fe.u;o.uniform1i(w.uG,0),o.uniform1i(w.uLabel,1),o.uniform2f(w.uRes,T,E),o.uniform1f(w.uDpr,D),o.uniform1f(w.uTime,ee),o.uniform4f(w.uLabelBox,S[0],S[1],S[2],S[3]),o.uniform1f(w.uLabelAmt,ne),o.uniform1f(w.uLabelLod,Math.max(0,Math.log2(_o/(2*S[2]*D))-.6)),o.uniform1f(w.uIri,c.sheen),o.uniform1f(w.uZMax,t),o.uniform1f(w.uLift,v.lift),o.uniform4f(w.uBtnP,e.cx,e.cy,e.hw,e.hh);let te=ie*ae/yo/2;o.uniform2f(w.uWin,-(te+16)/e.hw,15/e.hw),o.uniform2f(w.uBtnH,e.top,v.lift*xo),o.uniform4f(w.uHand,_.x+g.ox,_.y+g.oy,g.s,u),o.uniform4f(w.uHand2,Math.cos(g.ang),Math.sin(g.ang),p,Ve()),o.uniform1i(w.uHandCol,3),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,me),o.uniform1i(w.uArrowCol,6),o.activeTexture(o.TEXTURE6),o.bindTexture(o.TEXTURE_2D,ge),o.uniform1f(w.uMorph,g.m),o.drawArrays(o.TRIANGLES,0,3),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,T,E),o.useProgram(pe.prog),o.uniform1i(pe.u.uC,4),o.uniform2f(pe.u.uRes,T,E),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,Se),o.drawArrays(o.TRIANGLES,0,3)}function ht(){v.cx=N()/2,v.cy=le()/2;let e=ae/yo;v.hh=Q(s.buttonHeight,36,160)/2,v.hw=Math.max(v.hh*1.25,(ie||520)*e/2+s.sidePadding),v.lbw=_o*e/2,v.lbh=vo*e/2,Object.assign(n.style,{left:`${v.cx-v.hw}px`,top:`${v.cy-v.hh}px`,width:`${v.hw*2}px`,height:`${v.hh*2}px`})}function gt(){ht();let e=Math.min(window.devicePixelRatio||1,2)*O,n=N()*le(),r=Mo[s.quality]||Mo.balanced;n*e*e>r&&(e=Math.sqrt(r/n)),e=Math.max(e,.25);let a=o.getParameter(o.MAX_TEXTURE_SIZE)||4096;T=Q(Math.round(N()*e),1,a),E=Q(Math.round(le()*e),1,a),t.width=T,t.height=E,D=T/N(),Te()}gt();let _t=new ResizeObserver(()=>gt());_t.observe(e);let F=new IntersectionObserver(e=>{oe=e[0]?.isIntersecting??!0});F.observe(e);let I=performance.now(),L=0,vt=1/60,R=0,z=0;function yt(e){console.warn(`[VenomButton]`,e),Mt(),a.onFail()}function bt(t){if(k)return;z=requestAnimationFrame(bt),j=null;let n=(t-I)/1e3;if(I=t,n>.1&&(n=.1),oe)try{vt+=(n-vt)*.05,L+=n;let t=0;for(;L>=lo&&t<40;)nt(lo),L-=lo,t++;t===40&&(L=0);let r=g.on?`none`:A?`pointer`:``;r!==se&&(se=r,e.style.cursor=r),mt(),vt>1/40&&n<.09&&document.visibilityState===`visible`?R+=n:R=0,R>2&&O>.5&&(O-=.1,R=0,gt())}catch(e){yt(e)}}z=requestAnimationFrame(bt);function B(t){if(t.target&&t.target.closest&&t.target.closest(".sidebar,.inspector,.topbar"))return{x:-9999,y:-9999,inside:!1};let n=j||=e.getBoundingClientRect(),r=N()/(n.width||1),i=le()/(n.height||1),a=(t.clientX-n.left)*r,o=(t.clientY-n.top)*i;return{x:a,y:o,inside:a>=0&&o>=0&&a<=N()&&o<=le()}}let xt=(e,t)=>Fe(e,t,Pe()).d<0,V=e=>{let t=B(e);if(!t.inside){_.present=!1,A=!1;return}let n=performance.now(),r=Math.max(1,n-_.t)/1e3;_.present&&(_.vx=(t.x-_.lx)/r,_.vy=(t.y-_.ly)/r),_.t=n,_.x=_.lx=t.x,_.y=_.ly=t.y,_.mouse=e.pointerType===`mouse`||e.pointerType===`pen`,_.present=_.mouse||_.down,A=xt(_.x,_.y)},St=e=>{if(_.present&&_.mouse){let t=B(e);t.inside&&(_.x=t.x,_.y=t.y)}},Ct=()=>{_.present=!1,A=!1},wt=()=>{_.present=!1,_.down=!1,A=!1,v.pressTarget&&Dt(!1)},Tt=e=>{let t=B(e);t.inside&&(_.down=!0,_.x=t.x,_.y=t.y,_.present=!0,xt(t.x,t.y)&&Dt(!0))},Et=e=>{if(_.down=!1,e.pointerType===`touch`&&(_.present=!1),v.pressTarget){let t=B(e);Dt(!1,t.x,t.y)}};function Dt(e,t,n){if(v.pressTarget=+!!e,!e){Le(t??v.cx,n??v.cy,1.6);for(let e of m)e.state===`attached`&&(e.rest*=.82)}}let Ot=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.repeat||Dt(!0))},H=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),Dt(!1,v.cx,v.cy))};window.addEventListener(`pointermove`,V,{passive:!0}),`onpointerrawupdate` in window&&window.addEventListener(`pointerrawupdate`,St,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,Ct),window.addEventListener(`blur`,wt),window.addEventListener(`pointerdown`,Tt),window.addEventListener(`pointerup`,Et),window.addEventListener(`pointercancel`,Et),n.addEventListener(`keydown`,Ot),n.addEventListener(`keyup`,H);let kt=document.fonts,At=()=>{if(!(k||ce))try{kt.check(s.fontCss.replace(`{px}`,`120px`),s.text)&&(Me=``,Ne())}catch{}};kt?.addEventListener?.(`loadingdone`,At);let jt=e=>{e.preventDefault(),!k&&(Mt(),a.onLost())};t.addEventListener(`webglcontextlost`,jt);function Mt(){if(!k){k=!0,cancelAnimationFrame(z),_t.disconnect(),F.disconnect(),window.removeEventListener(`pointermove`,V),window.removeEventListener(`pointerrawupdate`,St),document.documentElement.removeEventListener(`pointerleave`,Ct),window.removeEventListener(`blur`,wt),window.removeEventListener(`pointerdown`,Tt),window.removeEventListener(`pointerup`,Et),window.removeEventListener(`pointercancel`,Et),n.removeEventListener(`keydown`,Ot),n.removeEventListener(`keyup`,H),t.removeEventListener(`webglcontextlost`,jt),kt?.removeEventListener?.(`loadingdone`,At),e.style.cursor=``;try{o.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{}}}return Ne(),{update(e){let t=e.quality!==s.quality;t&&(O=1),s=e,Object.assign(c,eo(e.physics)),Ne(),t?gt():ht()},destroy:Mt}}

export const VENOM_BUTTON_EFFECT = {
  id: 'venom-symbiote-btn',
  name: 'Venom Symbiote Button (WebGL2)',
  category: 'buttons',
  catLabel: 'Botón · WebGL2 Raymarching + Verlet 1:1',
  author: '@thedev',
  desc: 'Port 1:1 del Venom Button (@thedev) en WebGL2: píldora negra viscosa con física Verlet de tentáculos simbiontes que persiguen, atrapan y se tensan hasta romperse con el cursor 3D, reflejos especulares ACES y FXAA.',
  mount({ stage, extraControls }) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:#ffffff;overflow:hidden;user-select:none;';

    const canvasWrap = document.createElement('div');
    canvasWrap.style.cssText = 'position:absolute;inset:0;pointer-events:none;';
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:block;pointer-events:none;';
    canvasWrap.appendChild(canvas);

    const hit = document.createElement('button');
    hit.type = 'button';
    hit.setAttribute('aria-label', 'THE DEV');
    hit.style.cssText = 'position:absolute;margin:0;padding:0;border:0;border-radius:999px;background:transparent;color:transparent;font-family:Inter,system-ui,-apple-system,sans-serif;font-weight:700;font-size:19px;line-height:1;cursor:inherit;touch-action:none;display:flex;align-items:center;justify-content:center;white-space:nowrap;outline:none;';
    hit.textContent = 'THE DEV';

    wrap.append(canvasWrap, hit);
    stage.appendChild(wrap);

    const cfg = {
      text: 'THE DEV',
      fontCss: 'normal 700 {px} Inter, system-ui, -apple-system, "Segoe UI", sans-serif',
      labelSize: 19,
      buttonHeight: 60,
      sidePadding: 30,
      customCursor: true,
      quality: 'high',
      physics: {
        awareness: 220,
        creep: 0.25,
        gravity: 900,
        grip: 1,
        magnet: 1.6,
        maxLen: 300,
        maxStrands: 6,
        pull: 1,
        reach: 190,
        sheen: 0.16,
        slither: 2.5,
        snapStretch: 1.6,
        thickness: 1,
        whip: 1,
      },
    };

    let engine = null;
    try {
      engine = no(wrap, canvas, hit, cfg, {
        onFail: () => { canvas.style.display = 'none'; },
        onLost: () => { canvas.style.display = 'none'; },
      });
    } catch (err) {
      console.warn('[VenomButton]', err);
    }

    let darkBg = false;
    if (extraControls) {
      const bgBtn = document.createElement('button');
      bgBtn.textContent = '🌑 Fondo Oscuro';
      bgBtn.onclick = () => {
        darkBg = !darkBg;
        bgBtn.textContent = darkBg ? '☀️ Fondo Blanco' : '🌑 Fondo Oscuro';
        bgBtn.classList.toggle('active', darkBg);
        wrap.style.background = darkBg ? '#181a20' : '#ffffff';
      };
      extraControls.appendChild(bgBtn);

      const sheenBtn = document.createElement('button');
      sheenBtn.textContent = '✨ Iridescencia +';
      sheenBtn.onclick = () => {
        const high = cfg.physics.sheen < 0.4;
        cfg.physics.sheen = high ? 0.65 : 0.16;
        sheenBtn.classList.toggle('active', high);
        engine?.update(cfg);
      };
      extraControls.appendChild(sheenBtn);

      const curBtn = document.createElement('button');
      curBtn.textContent = '🖐️ Cursor 3D ON';
      curBtn.classList.add('active');
      curBtn.onclick = () => {
        cfg.customCursor = !cfg.customCursor;
        curBtn.textContent = cfg.customCursor ? '🖐️ Cursor 3D ON' : '🖱️ Cursor Nativo';
        curBtn.classList.toggle('active', cfg.customCursor);
        engine?.update(cfg);
      };
      extraControls.appendChild(curBtn);
    }

    return () => {
      engine?.destroy();
      wrap.remove();
    };
  },
};
