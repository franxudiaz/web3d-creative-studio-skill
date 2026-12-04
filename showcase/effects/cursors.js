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
  // 1. REAL 1:1 KKQaGrE Particles Cursor (exact Three.js GPUComputationRenderer + z=50 camera!)
  {
    id: 'plasma-ribbon-kkqagre',
    name: 'Plasma Ribbon Cursor (KKQaGrE)',
    category: 'cursors',
    catLabel: 'Cursor · GPGPU Three.js 1:1',
    source: 'https://codepen.io/soju22/pen/KKQaGrE',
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

  // 2. REAL 1:1 The Spirit FBO (Edan Kwan simplexNoiseDerivatives4 + curl4 + triangles!)
  {
    id: 'spirit-smoke-fbo',
    name: 'Spirit Smoke FBO',
    category: 'cursors',
    catLabel: 'Cursor · GPGPU Three.js 1:1',
    source: 'https://github.com/edankwan/The-Spirit',
    desc: 'Port EXACTO 1:1 de edankwan/The-Spirit: 8k partículas triangulares en GPU Ping-Pong FBO con derivadas 4D Simplex curl4 sin normalizar.',
    mount({ stage, extraControls }) {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.2">THE SPIRIT FBO</h1><p class="demo-sub">Simulación 1:1 en GPU con 8.192 triángulos + curl4 de 3 octavas</p></div>`);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 1000);
      camera.position.z = 320;

      const W = 128, H = 64, COUNT = W * H;
      const supportsFloat = renderer.capabilities.isWebGL2 && Boolean(renderer.extensions.get('EXT_color_buffer_float'));
      const texType = supportsFloat ? THREE.FloatType : THREE.HalfFloatType;

      const defData = new Float32Array(COUNT * 4);
      for (let i = 0; i < COUNT; i++) {
        const r = (0.5 + Math.random() * 0.5) * 50, phi = (Math.random() - 0.5) * Math.PI, th = Math.random() * Math.PI * 2;
        defData[i * 4] = r * Math.cos(th) * Math.cos(phi);
        defData[i * 4 + 1] = r * Math.sin(phi);
        defData[i * 4 + 2] = r * Math.sin(th) * Math.cos(phi);
        defData[i * 4 + 3] = Math.random();
      }
      const defTex = new THREE.DataTexture(defData, W, H, THREE.RGBAFormat, THREE.FloatType);
      defTex.minFilter = defTex.magFilter = THREE.NearestFilter; defTex.needsUpdate = true;

      const mkRT = () => new THREE.WebGLRenderTarget(W, H, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, format: THREE.RGBAFormat, type: texType, depthBuffer: false, stencilBuffer: false });
      let rtA = mkRT(), rtB = mkRT(), init = true;
      const simScene = new THREE.Scene(), simCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const simMat = new THREE.ShaderMaterial({
        uniforms: {
          uPos: { value: defTex }, uDef: { value: defTex }, uFollow: { value: new THREE.Vector3() },
          uTime: { value: 0 }, uInit: { value: 1 },
        },
        blending: THREE.NoBlending, depthWrite: false, depthTest: false,
        vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0,1); }`,
        fragmentShader: `
          precision highp float; varying vec2 vUv;
          uniform sampler2D uPos, uDef; uniform vec3 uFollow; uniform float uTime, uInit;
          vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;} float mod289(float x){return x-floor(x*(1.0/289.0))*289.0;}
          vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);} float permute(float x){return mod289(((x*34.0)+1.0)*x);}
          vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;} float taylorInvSqrt(float r){return 1.79284291400159-0.85373472095314*r;}
          vec4 grad4(float j, vec4 ip){ const vec4 ones=vec4(1,1,1,-1); vec4 p,s; p.xyz=floor(fract(vec3(j)*ip.xyz)*7.0)*ip.z-1.0; p.w=1.5-dot(abs(p.xyz),ones.xyz); s=vec4(lessThan(p,vec4(0.0))); p.xyz+=(s.xyz*2.0-1.0)*s.www; return p; }
          vec4 snoise4(vec4 v){
            const vec4 C=vec4(0.138196601125011,0.276393202250021,0.414589803375032,-0.447213595499958);
            vec4 i=floor(v+dot(v,vec4(0.309016994374947451))), x0=v-i+dot(i,C.xxxx), i0;
            vec3 isX=step(x0.yzw,x0.xxx), isYZ=step(x0.zww,x0.yyz);
            i0.x=isX.x+isX.y+isX.z; i0.yzw=1.0-isX; i0.y+=isYZ.x+isYZ.y; i0.zw+=1.0-isYZ.xy; i0.z+=isYZ.z; i0.w+=1.0-isYZ.z;
            vec4 i3=clamp(i0,0.0,1.0), i2=clamp(i0-1.0,0.0,1.0), i1=clamp(i0-2.0,0.0,1.0);
            vec4 x1=x0-i1+C.xxxx, x2=x0-i2+C.yyyy, x3=x0-i3+C.zzzz, x4=x0+C.wwww;
            i=mod289(i);
            float j0=permute(permute(permute(permute(i.w)+i.z)+i.y)+i.x);
            vec4 j1=permute(permute(permute(permute(i.w+vec4(i1.w,i2.w,i3.w,1.0))+i.z+vec4(i1.z,i2.z,i3.z,1.0))+i.y+vec4(i1.y,i2.y,i3.y,1.0))+i.x+vec4(i1.x,i2.x,i3.x,1.0));
            vec4 ip=vec4(1.0/294.0,1.0/49.0,1.0/7.0,0.0);
            vec4 p0=grad4(j0,ip), p1=grad4(j1.x,ip), p2=grad4(j1.y,ip), p3=grad4(j1.z,ip), p4=grad4(j1.w,ip);
            vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
            p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w; p4*=taylorInvSqrt(dot(p4,p4));
            vec3 v0=vec3(dot(p0,x0),dot(p1,x1),dot(p2,x2)); vec2 v1=vec2(dot(p3,x3),dot(p4,x4));
            vec3 m0=max(0.5-vec3(dot(x0,x0),dot(x1,x1),dot(x2,x2)),0.0); vec2 m1=max(0.5-vec2(dot(x3,x3),dot(x4,x4)),0.0);
            vec3 t0=-6.0*m0*m0*v0, mmm0=m0*m0*m0; vec2 t1=-6.0*m1*m1*v1, mmm1=m1*m1*m1;
            return vec4(
              t0[0]*x0.x+t0[1]*x1.x+t0[2]*x2.x+t1[0]*x3.x+t1[1]*x4.x+mmm0[0]*p0.x+mmm0[1]*p1.x+mmm0[2]*p2.x+mmm1[0]*p3.x+mmm1[1]*p4.x,
              t0[0]*x0.y+t0[1]*x1.y+t0[2]*x2.y+t1[0]*x3.y+t1[1]*x4.y+mmm0[0]*p0.y+mmm0[1]*p1.y+mmm0[2]*p2.y+mmm1[0]*p3.y+mmm1[1]*p4.y,
              t0[0]*x0.z+t0[1]*x1.z+t0[2]*x2.z+t1[0]*x3.z+t1[1]*x4.z+mmm0[0]*p0.z+mmm0[1]*p1.z+mmm0[2]*p2.z+mmm1[0]*p3.z+mmm1[1]*p4.z,
              0.0
            ) * 49.0;
          }
          vec3 curl(vec3 p, float nt, float pers){
            vec4 xd=vec4(0), yd=vec4(0), zd=vec4(0);
            for(int i=0;i<3;i++){
              float tp=pow(2.0,float(i)), sc=0.5*tp*pow(pers,float(i));
              xd+=snoise4(vec4(p*tp,nt))*sc;
              yd+=snoise4(vec4((p+vec3(123.4,129845.6,-1239.1))*tp,nt))*sc;
              zd+=snoise4(vec4((p+vec3(-9519.0,9051.0,-123.0))*tp,nt))*sc;
            }
            return vec3(zd[1]-yd[2], xd[2]-zd[0], yd[0]-xd[1]);
          }
          void main(){
            vec4 pi=texture2D(uPos,vUv); vec3 p=pi.xyz; float l=pi.a-0.015;
            if(uInit>0.5||l<0.0){ vec4 d=texture2D(uDef,vUv); p=d.xyz*(1.0+sin(uTime*15.0)*0.2)*0.4*0.42+uFollow; l=uInit>0.5?d.w:(0.5+fract(d.w*21.4131+uTime)); }
            else { vec3 dl=uFollow-p; p+=dl*(0.005+l*0.01)*(1.0-smoothstep(50.0,350.0,length(dl))); p+=curl(p*0.02,uTime,0.1+(1.0-l)*0.1); }
            gl_FragColor=vec4(p,l);
          }
        `,
      });
      simScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), simMat));

      const geo = new THREE.BufferGeometry();
      const uvs = new Float32Array(COUNT * 2);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; uvs[i*2] = (x+0.5)/W; uvs[i*2+1] = (y+0.5)/H; }
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3));
      geo.setAttribute('aUv', new THREE.BufferAttribute(uvs, 2));

      const mat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, depthTest: false,
        uniforms: { uPos: { value: rtA.texture }, uTint: { value: new THREE.Color(0xffffff) }, uFollow: { value: new THREE.Vector3() } },
        vertexShader: `
          attribute vec2 aUv; uniform sampler2D uPos; uniform vec3 uFollow;
          varying float vLife, vShade, vAng;
          void main(){
            vec4 pi=texture2D(uPos,aUv); vLife=pi.w;
            vAng=fract(sin(dot(aUv,vec2(12.9898,78.233)))*43758.5453)*6.283+pi.w*2.4;
            vShade=clamp(0.56+(pi.z-uFollow.z)*0.006+(pi.y-uFollow.y)*0.004,0.2,1.15);
            gl_PointSize=smoothstep(0.0,0.2,pi.w)*(3.0+pi.w*4.0);
            gl_Position=projectionMatrix*modelViewMatrix*vec4(pi.xyz,1.0);
          }
        `,
        fragmentShader: `
          precision mediump float; varying float vLife, vShade, vAng; uniform vec3 uTint;
          float sdTri(vec2 p, float r){ const float k=1.73205; p.x=abs(p.x)-r; p.y+=r/k; if(p.x+k*p.y>0.0) p=vec2(p.x-k*p.y,-k*p.x-p.y)*0.5; p.x-=clamp(p.x,-2.0*r,0.0); return -length(p)*sign(p.y); }
          void main(){
            vec2 p=gl_PointCoord-0.5; float c=cos(vAng),s=sin(vAng); p=mat2(c,-s,s,c)*p;
            float d=sdTri(p,0.36); if(d>0.04) discard;
            float a=smoothstep(0.04,-0.06,d)*smoothstep(0.0,0.2,vLife)*0.94;
            vec3 col=mix(uTint*0.48, mix(uTint,vec3(1.0),0.75), smoothstep(0.2,1.1,vShade));
            gl_FragColor=vec4(col,a);
          }
        `,
      });
      const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);

      [{ n: 'Blanco Spirit', c: 0xffffff }, { n: 'Emerald', c: 0x10ff62 }, { n: 'Cyan', c: 0x22d3ee }, { n: 'Gold', c: 0xfacc15 }].forEach((p, i) => {
        const b = document.createElement('button'); b.textContent = p.n; if (i === 0) b.classList.add('active');
        b.onclick = () => { mat.uniforms.uTint.value.setHex(p.c); extraControls.querySelectorAll('button').forEach((x) => x.classList.remove('active')); b.classList.add('active'); };
        extraControls.appendChild(b);
      });

      const follow = new THREE.Vector3(), target = new THREE.Vector3();
      const onMove = (e) => {
        const h = 2 * Math.tan((45 * Math.PI) / 360) * 320, w = h * (innerWidth / innerHeight);
        target.set(((e.clientX / innerWidth) * 2 - 1) * 0.5 * w, (1 - (e.clientY / innerHeight) * 2) * 0.5 * h, 0);
      };
      const onResize = () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); };
      addEventListener('mousemove', onMove); addEventListener('resize', onResize);

      let raf = 0; const st = performance.now();
      const loop = (now) => {
        follow.lerp(target, 0.25);
        simMat.uniforms.uPos.value = rtA.texture;
        simMat.uniforms.uFollow.value.copy(follow);
        simMat.uniforms.uTime.value = (now - st) * 0.001;
        simMat.uniforms.uInit.value = init ? 1 : 0; init = false;
        renderer.setRenderTarget(rtB); renderer.render(simScene, simCam); renderer.setRenderTarget(null);
        const tmp = rtA; rtA = rtB; rtB = tmp;
        mat.uniforms.uPos.value = rtA.texture; mat.uniforms.uFollow.value.copy(follow);
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); removeEventListener('resize', onResize); geo.dispose(); mat.dispose(); simMat.dispose(); defTex.dispose(); rtA.dispose(); rtB.dispose(); renderer.dispose(); };
    },
  },

  // 3. Curly Ribbon 3KB (ksenia-k / rNoBgbV)
  {
    id: 'curly-ribbon-3kb',
    name: 'Curly Ribbon Trail (3KB)',
    category: 'cursors',
    catLabel: 'Cursor · Canvas 2D',
    source: 'https://codepen.io/ksenia-k/pen/rNoBgbV',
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
    source: 'https://codepen.io/soju22/pen/wvyBorP',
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

  // 5. 3D Tubes Cursor (soju22 / qEbdVjK)
  {
    id: 'tubes-3d-cursor',
    name: 'Tubes 3D Iridescent Cursor',
    category: 'cursors',
    catLabel: 'Cursor · 3D Three.js',
    source: 'https://codepen.io/soju22/pen/qEbdVjK',
    desc: 'Tubos 3D metálicos iridiscentes siguiendo el ratón a lo largo de curvas CatmullRomCurve3 (estilo Tubes Cursor).',
    mount({ stage }) {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(innerWidth, innerHeight);
      renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
      stage.appendChild(renderer.domElement);
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1" style="opacity:0.25">TUBES 3D</h1><p class="demo-sub">3 tubos 3D metálicos con CatmullRomCurve3 y reflejos especulares</p></div>`);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
      camera.position.z = 12;
      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const l1 = new THREE.PointLight(0x22d3ee, 40, 30); l1.position.set(6, 5, 8); scene.add(l1);
      const l2 = new THREE.PointLight(0xf472b6, 40, 30); l2.position.set(-6, -4, 8); scene.add(l2);

      const colors = [0x38bdf8, 0xa855f7, 0x34d399];
      const tubes = colors.map((col, ti) => {
        const pts = Array.from({ length: 22 }, () => new THREE.Vector3(0, 0, -ti * 0.4));
        const mat = new THREE.MeshStandardMaterial({ color: col, metalness: 0.75, roughness: 0.18, emissive: col, emissiveIntensity: 0.25 });
        const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
        scene.add(mesh);
        return { pts, mesh, mat, lerp: 0.14 + ti * 0.06, off: (ti - 1) * 0.28 };
      });

      const target = new THREE.Vector3(); let moved = false;
      const onMove = (e) => { moved = true; const h = 2*Math.tan(25*Math.PI/180)*12, w = h*(innerWidth/innerHeight); target.set(((e.clientX/innerWidth)*2-1)*0.5*w, (1-(e.clientY/innerHeight)*2)*0.5*h, 0); };
      const onResize = () => { camera.aspect = innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); };
      addEventListener('mousemove', onMove); addEventListener('resize', onResize);

      let raf = 0;
      const loop = (now) => {
        const t = now * 0.001;
        if (!moved) target.set(Math.cos(t*1.6)*3.2, Math.sin(t*2.1)*2.1, 0);
        tubes.forEach((tb) => {
          tb.pts[0].x += (target.x + Math.cos(t*3 + tb.off*5)*0.3 - tb.pts[0].x) * tb.lerp;
          tb.pts[0].y += (target.y + Math.sin(t*3 + tb.off*5)*0.3 - tb.pts[0].y) * tb.lerp;
          for (let i = tb.pts.length - 1; i > 0; i--) tb.pts[i].lerp(tb.pts[i - 1], 0.55);
          const curve = new THREE.CatmullRomCurve3(tb.pts);
          const newGeo = new THREE.TubeGeometry(curve, 32, 0.14, 10, false);
          tb.mesh.geometry.dispose();
          tb.mesh.geometry = newGeo;
        });
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); removeEventListener('resize', onResize); tubes.forEach((tb) => { tb.mesh.geometry.dispose(); tb.mat.dispose(); }); renderer.dispose(); };
    },
  },

  // 6. Legendary Cursor (Domenicobrz/legendary-cursor)
  {
    id: 'legendary-cursor',
    name: 'Legendary Ribbon + Sparkles',
    category: 'cursors',
    catLabel: 'Cursor · Cinta + Chispas',
    source: 'https://github.com/Domenicobrz/legendary-cursor',
    desc: 'Cinta afilada reactiva a la velocidad rodeada de chispas doradas/esmeralda que explotan al hacer clic.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">LEGENDARY CURSOR</h1><p class="demo-sub">Cinta afilada + 65 chispas brillantes · Haz clic para cambiar de modo</p></div>`);
      let w=0, h=0, clicking=false;
      const resize = () => { const dpr=Math.min(devicePixelRatio||1,2); w=innerWidth; h=innerHeight; canvas.width=w*dpr; canvas.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); };
      resize(); addEventListener('resize', resize);
      const trail = [], sparks = [];
      const ptr = { x: w*0.55, y: h*0.5 };
      const onMove = (e) => {
        ptr.x = e.clientX; ptr.y = e.clientY;
        trail.unshift({ x: ptr.x, y: ptr.y, life: 1 });
        for (let i = 0; i < 2; i++) sparks.push({ x: ptr.x+(Math.random()-0.5)*16, y: ptr.y+(Math.random()-0.5)*16, vx: (Math.random()-0.5)*2.2, vy: (Math.random()-0.5)*2.2, life: 1, sz: 1.5+Math.random()*2.5 });
      };
      const onDown = () => { clicking = true; for (let i=0;i<24;i++) { const a=Math.random()*6.28, s=2+Math.random()*5; sparks.push({ x:ptr.x, y:ptr.y, vx:Math.cos(a)*s, vy:Math.sin(a)*s, life:1, sz:2+Math.random()*3 }); } };
      const onUp = () => { clicking = false; };
      addEventListener('mousemove', onMove); addEventListener('mousedown', onDown); addEventListener('mouseup', onUp);
      let raf = 0;
      const loop = () => {
        ctx.clearRect(0, 0, w, h);
        for (let i = trail.length - 1; i >= 0; i--) { trail[i].life -= 0.04; if (trail[i].life <= 0) trail.splice(i, 1); }
        ctx.lineCap = 'round';
        for (let i = 0; i < trail.length - 1; i++) {
          const l = trail[i].life;
          ctx.strokeStyle = clicking ? `rgba(250, 204, 21, ${l})` : `rgba(56, 189, 248, ${l})`;
          ctx.lineWidth = l * 14;
          ctx.beginPath(); ctx.moveTo(trail[i].x, trail[i].y); ctx.lineTo(trail[i+1].x, trail[i+1].y); ctx.stroke();
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.life -= 0.025;
          if (s.life <= 0) { sparks.splice(i, 1); continue; }
          ctx.fillStyle = clicking ? `rgba(254, 240, 138, ${s.life})` : `rgba(165, 243, 252, ${s.life})`;
          ctx.beginPath(); ctx.arc(s.x, s.y, s.sz * s.life, 0, 6.28); ctx.fill();
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); removeEventListener('mousemove', onMove); removeEventListener('mousedown', onDown); removeEventListener('mouseup', onUp); };
    },
  },

  // 7. Lightning Bolt Cursor
  {
    id: 'lightning-bolt',
    name: 'Lightning Bolt Cursor',
    category: 'cursors',
    catLabel: 'Cursor · Canvas 60fps',
    source: 'https://forceful-checkbox-463832.framer.app/',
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

  // 8. Liquid Water Refraction
  {
    id: 'water-refraction',
    name: 'Liquid Water Refraction',
    category: 'cursors',
    catLabel: 'Post-Proceso · WebGL',
    desc: 'Refracción líquida subacuática con ondas concéntricas y dispersión cromática RGB al arrastrar el ratón o hacer clic (usado en franxudiaz.es).',
    mount({ stage, createFullCanvas, compileQuadGL }) {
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
      const uRes=gl.getUniformLocation(prog,'uRes'), uMouse=gl.getUniformLocation(prog,'uMouse'), uTime=gl.getUniformLocation(prog,'uTime'), uClick=gl.getUniformLocation(prog,'uClick'), uClickPos=gl.getUniformLocation(prog,'uClickPos');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">WATER REFRACTION</h1><p class="demo-sub">Mueve el ratón y haz clic para lanzar ondas prismáticas RGB</p></div>`);
      const m = { x:0.55, y:0.5, tx:0.55, ty:0.5 }; let cT=1, cP=[0.55,0.5];
      const onMove=(e)=>{ m.tx=e.clientX/innerWidth; m.ty=1-e.clientY/innerHeight; };
      const onDown=(e)=>{ cT=0; cP=[e.clientX/innerWidth, 1-e.clientY/innerHeight]; };
      addEventListener('mousemove', onMove); addEventListener('mousedown', onDown);
      const resize=()=>{ const dpr=Math.min(devicePixelRatio||1,2); canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr; gl.viewport(0,0,canvas.width,canvas.height); gl.uniform2f(uRes,canvas.width,canvas.height); };
      resize(); addEventListener('resize', resize);
      let raf=0;
      const loop=(now)=>{ m.x+=(m.tx-m.x)*0.14; m.y+=(m.ty-m.y)*0.14; if(cT<1) cT=Math.min(1,cT+0.018); gl.uniform2f(uMouse,m.x,m.y); gl.uniform1f(uTime,now*0.001); gl.uniform1f(uClick,cT); gl.uniform2f(uClickPos,cP[0],cP[1]); gl.drawArrays(gl.TRIANGLES,0,3); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); removeEventListener('mousedown',onDown); };
    },
  },

  // 9. Fireball / Ring of Fire Cursor (GabbeV / DMRPox)
  {
    id: 'fireball-sparks',
    name: 'Fireball & Ring of Fire',
    category: 'cursors',
    catLabel: 'Cursor · Partículas Fuego',
    source: 'https://codepen.io/GabbeV/pen/DMRPox',
    desc: 'Emisor de brasas incandescentes (blanco → amarillo → naranja → rojo) en modo aditivo siguiendo el cursor.',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">FIREBALL CURSOR</h1><p class="demo-sub">Partículas de fuego con rampa térmica y turbulencia ascendente</p></div>`);
      let w=0, h=0;
      const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:w*0.55,y:h*0.5}; const onMove=(e)=>{ptr.x=e.clientX;ptr.y=e.clientY;}; addEventListener('mousemove',onMove);
      const sparks=[];
      let raf=0;
      const loop=()=>{
        ctx.globalCompositeOperation='source-over'; ctx.fillStyle='rgba(5,7,11,0.22)'; ctx.fillRect(0,0,w,h);
        ctx.globalCompositeOperation='lighter';
        for(let i=0;i<6;i++) sparks.push({x:ptr.x+(Math.random()-0.5)*14,y:ptr.y+(Math.random()-0.5)*14,vx:(Math.random()-0.5)*2,vy:-1-Math.random()*2.5,life:1,r:4+Math.random()*8});
        for(let i=sparks.length-1;i>=0;i--){
          const s=sparks[i]; s.x+=s.vx; s.y+=s.vy; s.life-=0.028; if(s.life<=0){sparks.splice(i,1);continue;}
          const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*s.life);
          g.addColorStop(0,`rgba(255,255,220,${s.life})`);
          g.addColorStop(0.4,`rgba(255,150,20,${s.life*0.8})`);
          g.addColorStop(1,'rgba(220,30,10,0)');
          ctx.fillStyle=g; ctx.beginPath(); ctx.arc(s.x,s.y,s.r*s.life,0,6.28); ctx.fill();
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); };
    },
  },

  // 10. Gravitation Orbit Particles (natewiley / GgQYyv)
  {
    id: 'gravitation-cursor',
    name: 'Gravitation Orbit Cursor',
    category: 'cursors',
    catLabel: 'Cursor · Gravedad 2D',
    source: 'https://codepen.io/natewiley/pen/GgQYyv',
    desc: 'Campo de partículas con atracción gravitatoria orbital hacia el puntero (haz clic para invertir a repulsión).',
    mount({ stage, createFullCanvas }) {
      const canvas = createFullCanvas(); const ctx = canvas.getContext('2d');
      stage.insertAdjacentHTML('beforeend', `<div class="center-demo no-pointer"><h1 class="demo-h1">GRAVITATION</h1><p class="demo-sub">Atracción orbital al cursor · Mantén pulsado el clic para repeler</p></div>`);
      let w=0, h=0, repel=false;
      const resize=()=>{ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }; resize(); addEventListener('resize',resize);
      const ptr={x:w*0.55,y:h*0.5};
      const onMove=(e)=>{ptr.x=e.clientX;ptr.y=e.clientY;};
      const onDown=()=>{repel=true;}; const onUp=()=>{repel=false;};
      addEventListener('mousemove',onMove); addEventListener('mousedown',onDown); addEventListener('mouseup',onUp);
      const pts = Array.from({ length: 180 }, () => ({ x: Math.random()*w, y: Math.random()*h, vx: (Math.random()-0.5)*2, vy: (Math.random()-0.5)*2, hue: 160+Math.random()*70 }));
      let raf=0;
      const loop=()=>{
        ctx.fillStyle='rgba(5,7,11,0.18)'; ctx.fillRect(0,0,w,h);
        for(const p of pts){
          const dx=ptr.x-p.x, dy=ptr.y-p.y, d=Math.max(25,Math.hypot(dx,dy));
          const f=(repel?-1:1)*45/(d*d)*d*0.03;
          p.vx=(p.vx+(dx/d)*f)*0.985; p.vy=(p.vy+(dy/d)*f)*0.985;
          p.x+=p.vx; p.y+=p.vy;
          ctx.fillStyle=`hsl(${p.hue},90%,65%)`; ctx.beginPath(); ctx.arc(p.x,p.y,2.2,0,6.28); ctx.fill();
        }
        raf=requestAnimationFrame(loop);
      };
      raf=requestAnimationFrame(loop);
      return ()=>{ cancelAnimationFrame(raf); removeEventListener('resize',resize); removeEventListener('mousemove',onMove); removeEventListener('mousedown',onDown); removeEventListener('mouseup',onUp); };
    },
  },
];
