// 1:1 Motion Submit Mailbox Button (Envelope Folding + Botanical Wax Seal + 2-Layer 3D Isometric Mailbox)
// Pure vanilla ES module port of NativeDelivery.js (zero React/Framer runtime dependency).

const clamp = (n) => Math.max(0, Math.min(1, n));
const range = (n, a, b) => clamp((n - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const soft = (t) => t * t * t * (t * (t * 6 - 15) + 10);

function mix(n, stops, values, easing = smooth) {
  if (n <= stops[0]) return values[0];
  for (let i = 1; i < stops.length; i++) {
    if (n <= stops[i]) return lerp(values[i - 1], values[i], easing(range(n, stops[i - 1], stops[i])));
  }
  return values[values.length - 1];
}

function pose(p, width) {
  const unit = width / 600;
  if (p <= 0.46) {
    return {
      x: 0,
      y: mix(p, [0, 0.18, 0.35, 0.4, 0.426, 0.46], [0, -12, -3, 0, 1.2, 0], soft),
      rotate: mix(p, [0, 0.18, 0.36, 0.46], [0, -2, -1, -2], soft),
      scale: mix(p, [0, 0.09, 0.32, 0.4, 0.426, 0.46], [1, 0.99, 0.62, 0.62, 0.617, 0.62], soft),
      rx: mix(p, [0, 0.18, 0.38, 0.46], [0, 14, 0, 0], soft),
      ry: 0,
    };
  }
  return {
    x: mix(p, [0.46, 0.49, 0.61, 0.8], [0, 0, -110, 158]) * unit,
    y: mix(p, [0.46, 0.49, 0.61, 0.8], [0, 0, 43, -15]) * unit,
    rotate: mix(p, [0.46, 0.61, 0.8], [-2, 7, 7]),
    scale: mix(p, [0.46, 0.49, 0.61], [0.62, 0.62, 0.34]),
    rx: mix(p, [0.46, 0.61, 0.8], [3, 55, 55]),
    ry: mix(p, [0.46, 0.61, 0.8], [0, 52, 52]),
  };
}

function postalSideFold(degrees, right) {
  const theta = (degrees * Math.PI) / 180;
  const hingeX = right ? 1000 : 0;
  const points = right ? [[1000, 0], [450, 318], [1000, 600]] : [[0, 0], [550, 318], [0, 600]];
  return (
    points
      .map(([x, y], i) => {
        const dx = x - hingeX;
        const depth = -dx * Math.sin(theta);
        const persp = 1800 / (1800 - depth);
        return `${i ? 'L' : 'M'}${(hingeX + dx * Math.cos(theta) * persp).toFixed(2)},${(300 + (y - 300) * persp).toFixed(2)}`;
      })
      .join(' ') + ' Z'
  );
}

function postalTopFold(degrees) {
  const theta = (degrees * Math.PI) / 180;
  return (
    [[0, 0], [1000, 0], [520, 390], [500, 398], [480, 390]]
      .map(([x, y], i) => {
        const persp = 1800 / (1800 - y * Math.sin(theta));
        return `${i ? 'L' : 'M'}${(500 + (x - 500) * persp).toFixed(2)},${(y * Math.cos(theta) * persp).toFixed(2)}`;
      })
      .join(' ') + ' Z'
  );
}

function buildWaxSealSVG(waxColor, uid) {
  const edge = 'M48.2 6.2 C56.4 4.4 62.1 8.2 69.4 9.7 C78.2 11.5 82.3 18.2 85.3 25.1 C90.3 30.3 91.7 36.5 91.2 43.3 C94.2 51.4 91.7 58.3 88.7 64.4 C87.6 73.2 81.6 78.6 74.7 82.7 C69.7 88.9 62.4 90.2 55.4 89.8 C47.7 93.2 41.2 90.3 34.4 88.2 C25.5 87.3 20.3 81.8 17.2 75 C10.1 69.7 9.1 61.7 9.6 54.6 C6.2 47.2 8.9 40.5 11.1 34.3 C11.6 25.6 17.3 20.1 23.6 16.7 C29.3 9.4 37.6 7.9 43.3 8.1 C45.2 7.4 46.3 6.7 48.2 6.2Z';
  const well = 'M49.3 16.2 C67.8 15.2 81.6 29.1 81.7 47.7 C82.4 66.3 69.4 80.5 50.4 80.9 C31.2 81.5 17.6 68 17.3 49.5 C16.7 31 30.4 17 49.3 16.2Z';
  const sprig = 'M36.9 68.8 C39.9 56.7 48.2 40.7 60.6 28.9';
  const leaves = 'M41.2 59.4 C34.3 59.5 30.7 54.2 31.9 47.3 C38.5 47.7 42.3 52.4 41.2 59.4Z M45.3 53.9 C51.7 46.3 57.2 45.1 63.9 46.7 C61.5 53.6 54.5 57.4 45.3 53.9Z M49.2 43.5 C41.8 42.5 38.1 36.7 39.6 30.1 C46.2 30.4 50.4 35.6 49.2 43.5Z M54.4 37.1 C57.2 29.8 62.3 26.9 68.1 28.1 C67.5 34.3 62.1 39 54.4 37.1Z';
  return `<svg width="64" height="64" viewBox="0 0 100 100" fill="none" style="display:block;overflow:visible;pointer-events:none;">
    <defs>
      <radialGradient id="ws-surf-${uid}" cx="25%" cy="15%" r="95%"><stop stop-color="#F3D7CE" stop-opacity=".18"/><stop offset=".42" stop-color="#F3D7CE" stop-opacity=".03"/><stop offset=".74" stop-color="#17070B" stop-opacity=".04"/><stop offset="1" stop-color="#17070B" stop-opacity=".26"/></radialGradient>
      <linearGradient id="ws-edge-${uid}" x1="13%" y1="4%" x2="78%" y2="98%"><stop stop-color="#E9BEB3" stop-opacity=".26"/><stop offset=".44" stop-color="#E9BEB3" stop-opacity=".04"/><stop offset=".7" stop-color="#1B060A" stop-opacity=".1"/><stop offset="1" stop-color="#1B060A" stop-opacity=".3"/></linearGradient>
      <linearGradient id="ws-prs-${uid}" x1="22%" y1="0%" x2="74%" y2="100%"><stop stop-color="#1B060A" stop-opacity=".2"/><stop offset=".34" stop-color="#1B060A" stop-opacity=".05"/><stop offset=".75" stop-color="#F0C9BE" stop-opacity=".02"/><stop offset="1" stop-color="#F0C9BE" stop-opacity=".1"/></linearGradient>
      <linearGradient id="ws-imp-${uid}" x1="12%" y1="0%" x2="77%" y2="100%"><stop stop-color="#23070C" stop-opacity=".28"/><stop offset=".65" stop-color="#23070C" stop-opacity=".14"/><stop offset="1" stop-color="#23070C" stop-opacity=".08"/></linearGradient>
    </defs>
    <path d="${edge}" transform="translate(.2 2.8)" fill="#190A0D" fill-opacity=".14"/>
    <path d="${edge}" transform="translate(0 1.5)" fill="${waxColor}"/>
    <path d="${edge}" transform="translate(0 1.5)" fill="#1B060A" fill-opacity=".24"/>
    <path d="${edge}" fill="${waxColor}"/>
    <path d="${edge}" fill="url(#ws-surf-${uid})"/>
    <path d="${edge}" stroke="url(#ws-edge-${uid})" stroke-width="1.2"/>
    <path d="${well}" transform="translate(.1 .75)" stroke="#F0C9BE" stroke-opacity=".12" stroke-width="2.2"/>
    <path d="${well}" fill="${waxColor}"/>
    <path d="${well}" fill="url(#ws-prs-${uid})" stroke="#24080E" stroke-opacity=".15" stroke-width="1.7"/>
    <g transform="translate(.4 .65)"><path d="${leaves}" fill="#EDC4B9" fill-opacity=".14"/><path d="${sprig}" stroke="#EDC4B9" stroke-opacity=".15" stroke-width="1.65" stroke-linecap="round"/></g>
    <path d="${leaves}" fill="${waxColor}"/>
    <path d="${leaves}" fill="url(#ws-imp-${uid})"/>
    <path d="${sprig}" stroke="#25090F" stroke-opacity=".28" stroke-width="1.65" stroke-linecap="round"/>
  </svg>`;
}

function buildMailboxLayers(uid, flagColor) {
  const color = '#343E3C';
  const defs = `<defs>
    <linearGradient id="mb-roof-${uid}" x1="341" y1="84" x2="454" y2="216" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF" stop-opacity=".23"/><stop offset=".34" stop-color="#FFFFFF" stop-opacity=".10"/><stop offset=".69" stop-color="#000000" stop-opacity=".03"/><stop offset="1" stop-color="#000000" stop-opacity=".24"/></linearGradient>
    <linearGradient id="mb-side-${uid}" x1="370" y1="163" x2="492" y2="268" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF" stop-opacity=".03"/><stop offset="1" stop-color="#000000" stop-opacity=".31"/></linearGradient>
    <linearGradient id="mb-in-${uid}" x1="276" y1="167" x2="401" y2="231" gradientUnits="userSpaceOnUse"><stop stop-color="#0C1413"/><stop offset=".55" stop-color="#111D1A"/><stop offset="1" stop-color="#263631"/></linearGradient>
    <linearGradient id="mb-door-${uid}" x1="242" y1="104" x2="313" y2="321" gradientUnits="userSpaceOnUse"><stop stop-color="#FFFFFF" stop-opacity=".18"/><stop offset=".48" stop-color="#FFFFFF" stop-opacity=".025"/><stop offset="1" stop-color="#000000" stop-opacity=".21"/></linearGradient>
    <linearGradient id="mb-brass-${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#E6D5A4"/><stop offset=".46" stop-color="#B79B60"/><stop offset="1" stop-color="#806B44"/></linearGradient>
    <linearGradient id="mb-post-${uid}" x1="411" y1="270" x2="438" y2="270" gradientUnits="userSpaceOnUse"><stop stop-color="#958B77"/><stop offset=".36" stop-color="#A69B85"/><stop offset="1" stop-color="#756D5D"/></linearGradient>
    <radialGradient id="mb-gnd-${uid}"><stop stop-color="#17241F" stop-opacity=".26"/><stop offset=".5" stop-color="#17241F" stop-opacity=".09"/><stop offset="1" stop-color="#17241F" stop-opacity="0"/></radialGradient>
  </defs>`;

  const backSvg = `<svg viewBox="0 0 600 400" width="100%" height="100%" style="overflow:visible;pointer-events:none;position:absolute;inset:0;">
    ${defs}
    <ellipse cx="414" cy="357" rx="132" ry="23" fill="url(#mb-gnd-${uid})"/>
    <path d="M411 245 L430 240 L445 249 L426 255 Z" fill="#B0A38B"/>
    <path d="M411 245 L426 251 L426 352 L411 346 Z" fill="url(#mb-post-${uid})"/>
    <path d="M426 251 L442 247 L442 347 L426 352 Z" fill="#716A5A"/>
    <path d="M387 261 L446 245 L469 250 L412 267 Z" fill="#26352F"/>
    <path d="M412 267 L469 250 L469 256 L412 272 Z" fill="#16221D"/>
    <path d="M387 261 L412 267 L412 272 L387 266 Z" fill="#43534A"/>
    <path d="M270 155 L425 115 C425 81.86 449.174 59.298 479 64.6 L324 104.6 C294.174 99.298 270 121.86 270 155 Z" fill="${color}"/>
    <path d="M270 155 L425 115 C425 81.86 449.174 59.298 479 64.6 L324 104.6 C294.174 99.298 270 121.86 270 155 Z" fill="url(#mb-roof-${uid})"/>
    <path d="M270 255 L270 155 C270 121.86 294.174 99.298 324 104.6 C353.826 109.902 378 141.06 378 174.2 L378 274.2 Z" fill="url(#mb-in-${uid})"/>
    <path d="M274 253 L371 269 L506 234 L410 217 Z" fill="#314238"/>
    <path d="M280 251 L368 267 L501 233" fill="none" stroke="#526255" stroke-width="1" stroke-opacity=".55"/>
    <path d="M270 255 L270 155 C270 121.86 294.174 99.298 324 104.6" fill="none" stroke="#15241D" stroke-width="6" stroke-linejoin="round"/>
    <path d="M270 254 L270 155 C270 121.86 294.174 99.298 324 104.6" fill="none" stroke="${color}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M271 152 C272 120 295 100.3 324 105.6" fill="none" stroke="#FFFFFF" stroke-width=".85" stroke-opacity=".27"/>
  </svg>`;

  const frontSvg = `<svg viewBox="0 0 600 400" width="100%" height="100%" style="overflow:visible;pointer-events:none;position:absolute;inset:0;">
    ${defs}
    <path d="M324 104.6 L479 64.6 C508.826 69.902 533 101.06 533 134.2 L378 174.2 C378 141.06 353.826 109.902 324 104.6 Z" fill="${color}"/>
    <path d="M324 104.6 L479 64.6 C508.826 69.902 533 101.06 533 134.2 L378 174.2 C378 141.06 353.826 109.902 324 104.6 Z" fill="url(#mb-roof-${uid})"/>
    <path d="M378 174.2 L533 134.2 L533 234.2 L378 274.2 Z" fill="${color}"/>
    <path d="M378 174.2 L533 134.2 L533 234.2 L378 274.2 Z" fill="url(#mb-side-${uid})"/>
    <path d="M529 133.4 L529 230.8 L381 269.1" fill="none" stroke="#070C0A" stroke-width="1.1" stroke-opacity=".27"/>
    <path d="M378 270.3 L533 230.3" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity=".13"/>
    <path d="M331 104 L482 65.2" fill="none" stroke="#FFFFFF" stroke-width="1" stroke-opacity=".20"/>
    <path d="M324 104.6 C353.826 109.902 378 141.06 378 174.2 L378 274.2 L270 255" fill="none" stroke="#15241D" stroke-width="6" stroke-linejoin="round"/>
    <path d="M324 104.6 C353.826 109.902 378 141.06 378 174.2 L378 273" fill="none" stroke="${color}" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M324 105.6 C352.5 110.7 376.7 142 377 172" fill="none" stroke="#FFFFFF" stroke-width=".85" stroke-opacity=".27"/>
    <path class="mb-door-base" fill="${color}" stroke="#14221B" stroke-width="1.7" stroke-linejoin="round"/>
    <path class="mb-door-grad" fill="url(#mb-door-${uid})"/>
    <path class="mb-door-shade" fill="#07120C" opacity="0.09"/>
    <path class="mb-door-inset" fill="none" stroke="#FFFFFF" stroke-opacity=".13" stroke-width=".8"/>
    <path class="mb-door-hl" fill="none" stroke="#FFFFFF" stroke-opacity=".19" stroke-width=".8" stroke-linecap="round"/>
    <path class="mb-latch" fill="url(#mb-brass-${uid})" stroke="#6B593A" stroke-width=".8" stroke-linejoin="round"/>
    <path class="mb-latch-edge" fill="none" stroke="#F2E3BD" stroke-width=".7" stroke-linecap="round"/>
    <path d="M283.5 257.4 L305.5 261.3 M341.5 267.7 L363.5 271.6" stroke="#17261D" stroke-width="6" stroke-linecap="round"/>
    <path d="M283.5 256.8 L305.5 260.7 M341.5 267.1 L363.5 271" stroke="#6D7A6D" stroke-width="2" stroke-linecap="round"/>
    <path class="mb-flag" fill="${flagColor}" stroke="#612623" stroke-width=".8" stroke-linejoin="round"/>
    <path class="mb-flag-hl" fill="none" stroke="#FFFFFF" stroke-opacity=".22" stroke-width="1.1" stroke-linecap="round"/>
    <ellipse cx="470" cy="189" rx="5" ry="5.3" fill="#17281D"/>
    <ellipse cx="470" cy="189" rx="3.1" ry="3.3" fill="url(#mb-brass-${uid})"/>
    <path d="M468.7 189.7 L471.3 188.3" stroke="#796640" stroke-width=".8" stroke-linecap="round"/>
  </svg>`;

  return { backSvg, frontSvg };
}

export const MOTION_SUBMIT_EFFECT = {
  id: 'motion-submit-mailbox',
  name: 'Motion Submit Mailbox (3D Envelope)',
  category: 'buttons',
  catLabel: 'Botón · Sobre 3D & Buzón 1:1',
  desc: 'Port 1:1 de Motion Submit Button: al pulsar "Send message", el formulario entero se pliega en un sobre de papel, recibe un sello de lacre botánico y vuela dentro de un buzón isométrico 3D que abre su puerta, traga la carta y levanta la bandera.',
  mount({ stage, extraControls }) {
    const uid = Math.random().toString(36).slice(2, 8);
    const wrap = document.createElement('div');
    wrap.style.cssText = 'position:absolute;inset:0;background:radial-gradient(circle at 50% 42%, #17181d 0%, #090a0d 76%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:70px 16px 110px;overflow-y:auto;user-select:none;font-family:Inter,system-ui,-apple-system,sans-serif;';

    const head = document.createElement('div');
    head.style.cssText = 'text-align:center;pointer-events:none;z-index:2;';
    head.innerHTML = `
      <div style="font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:0.22em;text-transform:uppercase;color:#a1a1aa;margin-bottom:6px;">ENVELOPE FOLD · WAX SEAL · 3D MAILBOX</div>
      <h2 style="font-size:clamp(22px,3.2vw,36px);font-weight:800;letter-spacing:-0.03em;color:#f4f3ef;margin:0;">Motion Submit Button</h2>
      <p style="font-size:12.5px;color:#8e9099;margin:6px 0 0;">Pulsa "Send message" para ver el formulario plegarse, lacrarse y entrar en el buzón 3D</p>
    `;

    const style = document.createElement('style');
    style.textContent = `
      .ms-host{ position:relative;width:min(90vw,480px);z-index:3; }
      .ms-form{
        position:relative;display:flex;flex-direction:column;gap:8px;padding:12px;
        border-radius:26px;background:#ffffff;
        box-shadow:0 2px 4px -2px rgba(24,22,20,0.1), 0 18px 36px -18px rgba(0,0,0,0.42), 0 44px 80px -36px rgba(0,0,0,0.35);
        transform-origin:50% 50%;will-change:transform,opacity;
      }
      .ms-inp, .ms-area{
        width:100%;box-sizing:border-box;border:1px solid rgba(24,22,20,0.14);
        background:rgba(24,22,20,0.02);color:#181614;font-family:Inter,system-ui,sans-serif;
        font-size:15px;letter-spacing:-0.015em;outline:none;transition:border-color 0.2s ease;
      }
      .ms-inp{ height:44px;padding:0 16px;border-radius:100px; }
      .ms-area{ height:104px;padding:14px 16px;border-radius:18px;resize:none;line-height:1.45; }
      .ms-inp::placeholder, .ms-area::placeholder{ color:#8e8b86; }
      .ms-inp:focus, .ms-area:focus{ border-color:rgba(24,22,20,0.45);background:rgba(24,22,20,0.01); }
      .ms-submit{
        position:relative;height:48px;width:100%;border-radius:100px;border:none;
        background:#181614;color:#ffffff;font-family:Inter,system-ui,sans-serif;
        font-size:15px;font-weight:500;letter-spacing:-0.015em;cursor:pointer;
        display:inline-flex;align-items:center;justify-content:center;gap:9px;overflow:hidden;
        transition:background 0.22s ease, transform 0.16s ease;
      }
      .ms-submit:hover{ background:#2b2825; }
      .ms-submit:active{ transform:scale(0.985); }
      .ms-success-panel{
        position:absolute;inset:0;border-radius:inherit;background:#CDD0CB;color:#414640;
        display:flex;align-items:center;justify-content:center;font-weight:500;
        opacity:0;pointer-events:none;transition:opacity 0.35s ease;z-index:2;
      }
      .ms-submit.is-done .ms-success-panel{ opacity:1; }
    `;
    document.head.appendChild(style);

    const host = document.createElement('div');
    host.className = 'ms-host';

    const form = document.createElement('form');
    form.className = 'ms-form';
    form.noValidate = true;
    form.innerHTML = `
      <input class="ms-inp" type="text" placeholder="Your name" value="Franxu Diaz" />
      <input class="ms-inp" type="email" placeholder="Your email address" value="hola@franxudiaz.es" />
      <textarea class="ms-area" placeholder="A big idea, a small question, or just a little hello…">Let's craft something unforgettable.</textarea>
      <button class="ms-submit" type="submit">
        <svg width="20" height="20" viewBox="0 2 32 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">
          <rect x="5" y="10" width="22" height="14" rx="3"/>
          <path d="M6 11l10 6.5L26 11"/>
        </svg>
        <span>Send message</span>
        <span class="ms-success-panel">Thank you, message received.</span>
      </button>
    `;

    host.appendChild(form);
    wrap.append(head, host);
    stage.appendChild(wrap);

    const submitBtn = form.querySelector('.ms-submit');
    let sealColor = '#A82B32';
    let running = false;
    let raf = 0;
    let overlayEl = null;

    form.addEventListener('input', () => { submitBtn.classList.remove('is-done'); });

    function runDelivery() {
      if (running) return;
      running = true;
      submitBtn.classList.remove('is-done');

      const bw = form.offsetWidth;
      const bh = form.offsetHeight;
      const envH = Math.min(bw * 0.54, 250);

      overlayEl?.remove();
      overlayEl = document.createElement('div');
      overlayEl.style.cssText = `position:absolute;left:0;top:0;width:${bw}px;height:${bh}px;pointer-events:none;perspective:1200px;z-index:20;overflow:visible;`;

      const stageBox = document.createElement('div');
      stageBox.style.cssText = 'position:absolute;inset:0;transform-origin:50% 50%;';

      const mbBack = document.createElement('div');
      mbBack.style.cssText = `position:absolute;left:0;top:${bh / 2 - bw / 3}px;width:${bw}px;height:${(bw * 2) / 3}px;opacity:0;z-index:0;`;

      const mbFront = document.createElement('div');
      mbFront.style.cssText = `position:absolute;left:0;top:${bh / 2 - bw / 3}px;width:${bw}px;height:${(bw * 2) / 3}px;opacity:0;z-index:2;`;

      const { backSvg, frontSvg } = buildMailboxLayers(uid, sealColor);
      mbBack.innerHTML = backSvg;
      mbFront.innerHTML = frontSvg;

      // Envelope card (z-index: 1 — passes BETWEEN mbBack and mbFront!)
      const envCard = document.createElement('div');
      envCard.style.cssText = `position:absolute;left:0;top:50%;width:100%;height:${bh}px;margin-top:${-bh / 2}px;z-index:1;opacity:0;background:#ffffff;border:1px solid rgba(24,22,20,0.12);border-radius:26px;transform-origin:50% 50%;box-sizing:border-box;will-change:transform;`;
      envCard.innerHTML = `
        <svg class="ms-env-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" width="100%" height="100%" style="position:absolute;inset:0;overflow:visible;opacity:0;">
          <defs>
            <linearGradient id="ms-lg-${uid}" x1="0" y1="0" x2="1" y2=".5"><stop stop-color="#181614" stop-opacity="0"/><stop offset="1" stop-color="#181614" stop-opacity=".065"/></linearGradient>
            <linearGradient id="ms-rg-${uid}" x1="1" y1="0" x2="0" y2=".5"><stop stop-color="#181614" stop-opacity="0"/><stop offset="1" stop-color="#181614" stop-opacity=".055"/></linearGradient>
            <linearGradient id="ms-tg-${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#181614" stop-opacity="0"/><stop offset="1" stop-color="#181614" stop-opacity=".045"/></linearGradient>
            <linearGradient id="ms-pg-${uid}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#181614" stop-opacity=".07"/><stop offset=".5" stop-color="#181614" stop-opacity="0"/><stop offset="1" stop-color="#181614" stop-opacity=".015"/></linearGradient>
          </defs>
          <rect width="1000" height="600" rx="14" fill="#ffffff"/>
          <rect width="1000" height="600" rx="14" fill="#181614" fill-opacity=".045"/>
          <path class="ms-lf" fill="#ffffff" stroke="rgba(24,22,20,.12)" stroke-width=".6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
          <path class="ms-lf-g" fill="url(#ms-lg-${uid})"/>
          <path class="ms-rf" fill="#ffffff" stroke="rgba(24,22,20,.12)" stroke-width=".6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
          <path class="ms-rf-g" fill="url(#ms-rg-${uid})"/>
          <path d="M0 592 L0 586 L480 259 Q500 245 520 259 L1000 586 L1000 592 Q1000 600 992 600 L8 600 Q0 600 0 592Z" fill="#ffffff"/>
          <path d="M0 592 L0 586 L480 259 Q500 245 520 259 L1000 586 L1000 592 Q1000 600 992 600 L8 600 Q0 600 0 592Z" fill="url(#ms-pg-${uid})"/>
          <path d="M0 586 L480 259 Q500 245 520 259 L1000 586" fill="none" stroke="rgba(24,22,20,.11)" stroke-width=".65" vector-effect="non-scaling-stroke"/>
          <path class="ms-tf" fill="#ffffff" stroke="rgba(24,22,20,.14)" stroke-width=".75" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
          <path class="ms-tf-g" fill="url(#ms-tg-${uid})"/>
          <path class="ms-tf-s" fill="#181614" fill-opacity=".025"/>
        </svg>
        <div class="ms-seal" style="position:absolute;left:50%;top:63%;margin-left:-32px;margin-top:-32px;width:64px;height:64px;opacity:0;pointer-events:none;">
          ${buildWaxSealSVG(sealColor, uid)}
        </div>
        <div class="ms-in-sh" style="position:absolute;left:0;top:0;width:100%;height:0%;border-radius:inherit;background:linear-gradient(to bottom,rgba(10,18,14,.18),rgba(10,18,14,.10) 70%,transparent);pointer-events:none;"></div>
      `;

      stageBox.append(mbBack, envCard, mbFront);
      overlayEl.appendChild(stageBox);
      host.appendChild(overlayEl);

      const envSvg = envCard.querySelector('.ms-env-svg');
      const lf = envCard.querySelector('.ms-lf');
      const lfg = envCard.querySelector('.ms-lf-g');
      const rf = envCard.querySelector('.ms-rf');
      const rfg = envCard.querySelector('.ms-rf-g');
      const tf = envCard.querySelector('.ms-tf');
      const tfg = envCard.querySelector('.ms-tf-g');
      const tfs = envCard.querySelector('.ms-tf-s');
      const sealEl = envCard.querySelector('.ms-seal');
      const inSh = envCard.querySelector('.ms-in-sh');

      const dBase = mbFront.querySelector('.mb-door-base');
      const dGrad = mbFront.querySelector('.mb-door-grad');
      const dShade = mbFront.querySelector('.mb-door-shade');
      const dInset = mbFront.querySelector('.mb-door-inset');
      const dHl = mbFront.querySelector('.mb-door-hl');
      const latch = mbFront.querySelector('.mb-latch');
      const latchEdge = mbFront.querySelector('.mb-latch-edge');
      const flag = mbFront.querySelector('.mb-flag');
      const flagHl = mbFront.querySelector('.mb-flag-hl');

      const mbPt = (u, v, th) => {
        const dp = -(160 - v) * Math.sin(th);
        return `${(270 + 0.9 * u + dp * 0.62).toFixed(2)},${(95 + 0.16 * u + 160 + (v - 160) * Math.cos(th) - dp * 0.35).toFixed(2)}`;
      };
      const mbFace = (th, ins = 0) => {
        const k = 33.14, l = ins, r = 120 - ins, t = ins, m = 60, b = 160 - ins, rad = 60 - ins;
        return `M${mbPt(l, b, th)} L${mbPt(l, 60, th)} C${mbPt(l, 60 - k * (rad / 60), th)} ${mbPt(m - k * (rad / 60), t, th)} ${mbPt(m, t, th)} C${mbPt(m + k * (rad / 60), t, th)} ${mbPt(r, 60 - k * (rad / 60), th)} ${mbPt(r, 60, th)} L${mbPt(r, b, th)} Z`;
      };
      const flPt = (x, y, ang) => `${(470 + (x - 470) * Math.cos(ang) - (y - 189) * Math.sin(ang)).toFixed(2)},${(189 + (x - 470) * Math.sin(ang) + (y - 189) * Math.cos(ang)).toFixed(2)}`;
      const flPath = (pts, ang, close) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${flPt(x, y, ang)}`).join(' ') + (close ? ' Z' : '');

      const durMs = 5200;
      const t0 = performance.now();

      const step = (now) => {
        const el = now - t0;
        const p = Math.min(1.08, (el / durMs) * 1.08);

        // Form hide / return
        const returning = p >= 1.01;
        if (returning) submitBtn.classList.add('is-done');
        form.style.opacity = String(returning ? soft(range(p, 1.01, 1.08)) : 1 - smooth(range(p, 0.08, 0.18)));
        if (!returning) {
          const q = pose(Math.min(p, 0.46), bw);
          form.style.transform = `translate3d(${q.x}px,${q.y}px,0) rotate(${q.rotate}deg) scale(${q.scale}) perspective(1200px) rotateX(${q.rx}deg)`;
        } else {
          form.style.transform = 'none';
        }

        // Stage fade out at end
        stageBox.style.opacity = String(1 - smooth(range(p, 1.0, 1.05)));

        // Envelope height & transform
        const curH = mix(p, [0, 0.1, 0.32], [bh, bh, envH]);
        envCard.style.height = `${curH}px`;
        envCard.style.marginTop = `${-curH / 2}px`;
        envCard.style.borderRadius = `${mix(p, [0, 0.15, 0.33], [26, 26, 7])}px`;
        envCard.style.opacity = String(mix(p, [0, 0.08, 0.18, 0.95, 0.965, 1], [0, 0, 1, 1, 0, 0]));
        envSvg.style.opacity = String(mix(p, [0, 0.1, 0.2, 1], [0, 0, 1, 1]));

        if (p <= 0.46) {
          const q = pose(p, bw);
          envCard.style.transform = `translate3d(0,${q.y}px,0) rotate(${q.rotate}deg) scale(${q.scale}) perspective(1200px) rotateX(${q.rx}deg)`;
        } else {
          const t = smooth(range(p, 0.49, 0.6));
          const unit = bw / 600;
          const depth = mix(p, [0.735, 0.875], [-225, 90]);
          const a = lerp(0.62 * Math.cos(-Math.PI / 90), 0.15, t);
          const bb = lerp(0.62 * Math.sin(-Math.PI / 90), 16 / 600, t);
          const c = lerp(-0.62 * Math.sin(-Math.PI / 90), (-100 * unit) / envH, t);
          const d = lerp(0.62 * Math.cos(-Math.PI / 90), ((100 * 40) / 155) * (unit / envH), t);
          const lift = 48 - 36 * smooth(range(depth, 20, 90));
          envCard.style.transform = `matrix(${a},${bb},${c},${d},${t * (24 + depth) * unit},${t * (64.6 - lift - (depth * 40) / 155) * unit})`;
          inSh.style.height = `${clamp((depth + 50) / 100) * 100}%`;
        }

        // Paper folds
        const lp = postalSideFold(mix(p, [0, 0.13, 0.27], [110, 110, 0]), false);
        const rp = postalSideFold(mix(p, [0, 0.16, 0.3], [-110, -110, 0]), true);
        const tp = postalTopFold(mix(p, [0, 0.23, 0.4], [178, 178, 0], soft));
        lf.setAttribute('d', lp); lfg.setAttribute('d', lp);
        rf.setAttribute('d', rp); rfg.setAttribute('d', rp);
        tf.setAttribute('d', tp); tfg.setAttribute('d', tp); tfs.setAttribute('d', tp);
        tfs.setAttribute('fill-opacity', mix(p, [0, 0.23, 0.31, 0.4], [0.025, 0.025, 0.13, 0.025]).toFixed(3));

        // Wax seal stamp
        const sOp = mix(p, [0, 0.35, 0.401, 1], [0, 0, 1, 1], soft);
        const sSc = mix(p, [0, 0.35, 0.405, 0.426, 0.46], [1.035, 1.035, 1, 0.985, 1], soft);
        const sY = mix(p, [0, 0.35, 0.405, 0.426, 0.46], [-9, -9, 0, 0.65, 0], soft);
        sealEl.style.opacity = sOp.toFixed(3);
        sealEl.style.transform = `translateY(${sY.toFixed(2)}px) scale(${sSc.toFixed(4)})`;

        // Mailbox layers + hinged door + red flag
        const mbOp = smooth(range(p, 0.58, 0.64));
        const mbX = mix(p, [0.58, 0.64], [16, 0]);
        const mbY = mix(p, [0.58, 0.64], [5, 0]);
        mbBack.style.opacity = mbFront.style.opacity = mbOp.toFixed(3);
        mbBack.style.transform = mbFront.style.transform = `translate3d(${mbX.toFixed(1)}px,${mbY.toFixed(1)}px,0)`;

        const doorAng = ((Math.PI / 180) * 96) * smooth(range(p, 0.64, 0.735)) * (1 - smooth(range(p, 0.875, 0.945)));
        const df = mbFace(doorAng);
        dBase.setAttribute('d', df);
        dGrad.setAttribute('d', df);
        dShade.setAttribute('d', df);
        dShade.setAttribute('opacity', (0.09 + 0.21 * Math.sin(doorAng)).toFixed(3));
        dInset.setAttribute('d', mbFace(doorAng, 5));
        dHl.setAttribute('d', `M${mbPt(9, 149, doorAng)} L${mbPt(9, 60, doorAng)} C${mbPt(9, 33, doorAng)} ${mbPt(32, 9, doorAng)} ${mbPt(60, 9, doorAng)}`);
        latch.setAttribute('d', `M${mbPt(50, 18, doorAng)} L${mbPt(70, 18, doorAng)} L${mbPt(70, 27, doorAng)} L${mbPt(50, 27, doorAng)} Z`);
        latchEdge.setAttribute('d', `M${mbPt(52, 19, doorAng)} L${mbPt(68, 19, doorAng)}`);

        const flAng = (-76 * (1 - smooth(range(p, 0.945, 0.985))) * Math.PI) / 180;
        flag.setAttribute('d', flPath([[467, 190], [467, 116], [470, 113], [493, 107], [495, 109], [495, 128], [473, 133.5], [473, 190]], flAng, true));
        flagHl.setAttribute('d', flPath([[470, 188], [470, 117], [492, 111]], flAng, false));

        if (p < 1.08) {
          raf = requestAnimationFrame(step);
        } else {
          overlayEl?.remove();
          overlayEl = null;
          form.style.opacity = '1';
          form.style.transform = 'none';
          running = false;
        }
      };
      raf = requestAnimationFrame(step);
    }

    form.onsubmit = (e) => {
      e.preventDefault();
      runDelivery();
    };

    let lightMode = false;
    if (extraControls) {
      const sendDemo = document.createElement('button');
      sendDemo.textContent = '✉️ Enviar Demo';
      sendDemo.onclick = () => runDelivery();
      extraControls.appendChild(sendDemo);

      const thBtn = document.createElement('button');
      thBtn.textContent = '☀️ Fondo Claro';
      thBtn.onclick = () => {
        lightMode = !lightMode;
        thBtn.textContent = lightMode ? '🌑 Fondo Oscuro' : '☀️ Fondo Claro';
        thBtn.classList.toggle('active', lightMode);
        wrap.style.background = lightMode ? '#eceae4' : 'radial-gradient(circle at 50% 42%, #17181d 0%, #090a0d 76%)';
        head.querySelector('h2').style.color = lightMode ? '#181614' : '#f4f3ef';
        head.querySelector('p').style.color = lightMode ? '#6b6863' : '#8e9099';
        head.querySelector('div').style.color = lightMode ? '#8a867f' : '#a1a1aa';
      };
      extraControls.appendChild(thBtn);

      [
        { n: '🔴 Lacre Rojo', c: '#A82B32' },
        { n: '🟡 Lacre Oro', c: '#B78A3E' },
        { n: '🟢 Lacre Bosque', c: '#2E614B' },
      ].forEach((m, i) => {
        const b = document.createElement('button');
        b.textContent = m.n;
        if (i === 0) b.classList.add('active');
        b.onclick = () => {
          sealColor = m.c;
          extraControls.querySelectorAll('[data-grp="s"]').forEach((x) => x.classList.remove('active'));
          b.classList.add('active');
        };
        b.dataset.grp = 's';
        extraControls.appendChild(b);
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      overlayEl?.remove();
      style.remove();
      wrap.remove();
    };
  },
};
