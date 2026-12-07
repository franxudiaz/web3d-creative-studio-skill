// Catálogo local de fotos reales (10 horizontales + 30 verticales) con rutas relativas
// compatibles tanto con localhost:5174 como con GitHub Pages.

export const LANDSCAPE_PHOTOS = Array.from(
  { length: 10 },
  (_, i) => `./assets/gallery/land-${String(i + 1).padStart(2, '0')}.jpg`
);

export const PORTRAIT_PHOTOS = Array.from(
  { length: 30 },
  (_, i) => `./assets/gallery/port-${String(i + 1).padStart(2, '0')}.jpg`
);

export const ALL_PHOTOS = [...PORTRAIT_PHOTOS, ...LANDSCAPE_PHOTOS];

/**
 * Carga una imagen en un THREE.CanvasTexture recortada con object-fit: cover
 * al aspect ratio exacto del plano 3D (cero deformación).
 */
export function loadCoverTexture(THREE, url, targetAspect = 17 / 22, width = 640) {
  const height = Math.max(64, Math.round(width / targetAspect));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, width, height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    const iw = img.naturalWidth || 1;
    const ih = img.naturalHeight || 1;
    const scale = Math.max(width / iw, height / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(img, (width - dw) / 2, (height - dh) / 2, dw, dh);
    tex.needsUpdate = true;
  };
  img.src = url;
  return tex;
}
