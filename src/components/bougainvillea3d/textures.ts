import * as THREE from 'three';

export type BractShadeName =
  | 'bougainvilleaPink'
  | 'fuchsia'
  | 'dustyRose'
  | 'softMagenta';

export interface BractTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture;
  emissiveTint: THREE.Color;
}

export interface LeafTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture;
}

interface ShadeSpec {
  baseDark: string;
  baseMid: string;
  baseEdge: string;
  veinColor: string;
  midribColor: string;
  emissive: string;
}

const BRACT_SHADES: Record<BractShadeName, ShadeSpec> = {
  bougainvilleaPink: {
    baseDark: '#b12456',
    baseMid: '#d9487a',
    baseEdge: '#f18bae',
    veinColor: 'rgba(130, 18, 58, 0.34)',
    midribColor: 'rgba(116, 46, 56, 0.62)',
    emissive: '#e8567a',
  },
  fuchsia: {
    baseDark: '#94174c',
    baseMid: '#c92d6d',
    baseEdge: '#ea75a4',
    veinColor: 'rgba(112, 12, 52, 0.36)',
    midribColor: 'rgba(104, 38, 48, 0.64)',
    emissive: '#d63374',
  },
  dustyRose: {
    baseDark: '#9e4464',
    baseMid: '#c66d8d',
    baseEdge: '#e6a5bc',
    veinColor: 'rgba(122, 42, 70, 0.3)',
    midribColor: 'rgba(108, 56, 60, 0.56)',
    emissive: '#cf7495',
  },
  softMagenta: {
    baseDark: '#a62662',
    baseMid: '#cf528c',
    baseEdge: '#ef99c1',
    veinColor: 'rgba(126, 22, 68, 0.32)',
    midribColor: 'rgba(108, 42, 56, 0.58)',
    emissive: '#da649b',
  },
};

function seededNoise(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Trace an organic ovate-cordate bract contour with slight irregular margin ripples */
function traceBractOutline(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  seed: number
): void {
  const rng = seededNoise(seed);
  const cx = w * 0.5;
  const steps = 64;

  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    // y goes from tip (0.06h) around base lobes (0.90h) and back to tip
    const cosT = Math.cos(t); // 1 at top tip? Let's parameterize u in [-1, 1] left/right
    const sinT = Math.sin(t);
    const wave = 1 + 0.028 * Math.sin(t * 7 + seed) + (rng() - 0.5) * 0.012;

    // Botanical cordate-ovate shape: narrow pointed tip at top (cosT = 1), rounded wide lobes below mid
    const yNorm = 0.5 - 0.44 * cosT;
    // Width envelope narrower at tip, fullest around yNorm = 0.65, heart-notch dip near yNorm = 0.94
    const fromTip = (1 - cosT) * 0.5; // 0 at tip, 1 at base
    const baseNotch = Math.pow(fromTip, 4) * 0.055;
    const widthProfile =
      Math.sin(Math.pow(fromTip, 0.72) * Math.PI * 0.96) * 0.44 * wave;

    const x = cx + Math.sign(sinT) * Math.pow(Math.abs(sinT), 0.92) * widthProfile * w;
    const y = (yNorm - baseNotch) * h;

    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

export function createBractTextureSet(
  shade: BractShadeName,
  seed = 101
): BractTextureSet {
  const size = 512;
  const spec = BRACT_SHADES[shade];
  const rng = seededNoise(seed);

  // 1. Alpha mask (solid white bract inside contour, crisp feathered black outside)
  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = size;
  alphaCanvas.height = size;
  const aCtx = alphaCanvas.getContext('2d');
  if (aCtx) {
    aCtx.fillStyle = '#000000';
    aCtx.fillRect(0, 0, size, size);
    aCtx.filter = 'blur(0.75px)';
    traceBractOutline(aCtx, size, size, seed);
    aCtx.fillStyle = '#ffffff';
    aCtx.fill();
  }

  // 2. Diffuse botanical map (rich color gradient + fine cellular grain + arched veins)
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  // 3. Relief bump map (veins + subtle papery crinkle shadows)
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    // Fill base pigment radially/vertically
    const grad = cCtx.createRadialGradient(
      size * 0.5,
      size * 0.72,
      size * 0.04,
      size * 0.5,
      size * 0.46,
      size * 0.52
    );
    grad.addColorStop(0, spec.baseDark);
    grad.addColorStop(0.55, spec.baseMid);
    grad.addColorStop(1, spec.baseEdge);
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    // Subtle longitudinal lighting asymmetry & crinkled paper tonal variation
    const halfGrad = cCtx.createLinearGradient(0, 0, size, 0);
    halfGrad.addColorStop(0, 'rgba(255, 232, 240, 0.14)');
    halfGrad.addColorStop(0.49, 'rgba(255, 255, 255, 0)');
    halfGrad.addColorStop(0.51, 'rgba(85, 10, 38, 0.12)');
    halfGrad.addColorStop(1, 'rgba(255, 215, 230, 0.08)');
    cCtx.fillStyle = halfGrad;
    cCtx.fillRect(0, 0, size, size);

    // Fine cellular papery texture (subtle organic speckles & delicate network)
    for (let i = 0; i < 650; i++) {
      const px = rng() * size;
      const py = rng() * size;
      const rad = 1.5 + rng() * 5.5;
      const bright = rng() > 0.5;
      cCtx.fillStyle = bright
        ? `rgba(255, 224, 236, ${0.03 + rng() * 0.05})`
        : `rgba(102, 14, 46, ${0.03 + rng() * 0.05})`;
      cCtx.beginPath();
      cCtx.arc(px, py, rad, 0, Math.PI * 2);
      cCtx.fill();

      bCtx.fillStyle = bright
        ? `rgba(170, 170, 170, ${0.05 + rng() * 0.08})`
        : `rgba(92, 92, 92, ${0.05 + rng() * 0.08})`;
      bCtx.beginPath();
      bCtx.arc(px, py, rad, 0, Math.PI * 2);
      bCtx.fill();
    }

    // Secondary branching curved lateral veins + fine tertiary reticulation
    const veinPairs = 6;
    for (let v = 0; v < veinPairs; v++) {
      const t = 0.22 + (v / (veinPairs - 1)) * 0.6;
      const startY = size * (0.86 - t * 0.66);
      const reachX = size * (0.37 * Math.sin(t * Math.PI * 0.85 + 0.25));
      const tipY = startY - size * (0.14 + (1 - t) * 0.06);

      for (const dir of [-1, 1]) {
        const cx1 = size * 0.5 + dir * reachX * 0.45;
        const cy1 = startY - size * 0.025;
        const ex = size * 0.5 + dir * reachX;

        cCtx.strokeStyle = spec.veinColor;
        cCtx.lineWidth = 2.4 - t * 1.1;
        cCtx.lineCap = 'round';
        cCtx.beginPath();
        cCtx.moveTo(size * 0.5, startY);
        cCtx.quadraticCurveTo(cx1, cy1, ex, tipY);
        cCtx.stroke();

        bCtx.strokeStyle = 'rgba(215, 215, 215, 0.55)';
        bCtx.lineWidth = 2.8 - t * 1.2;
        bCtx.beginPath();
        bCtx.moveTo(size * 0.5, startY);
        bCtx.quadraticCurveTo(cx1, cy1, ex, tipY);
        bCtx.stroke();

        // Fine tertiary branchlet from each lateral vein
        const midVx = (size * 0.5 + ex) * 0.52;
        const midVy = (startY + tipY) * 0.5;
        cCtx.lineWidth = 1.05;
        cCtx.beginPath();
        cCtx.moveTo(midVx, midVy);
        cCtx.quadraticCurveTo(
          midVx + dir * 24,
          midVy - 10,
          midVx + dir * 40,
          midVy - 28
        );
        cCtx.stroke();
      }
    }

    // Central woody-rose midrib tapering cleanly to apex
    const ribGrad = cCtx.createLinearGradient(0, size * 0.94, 0, size * 0.08);
    ribGrad.addColorStop(0, '#5a3a28');
    ribGrad.addColorStop(0.35, spec.midribColor);
    ribGrad.addColorStop(1, spec.veinColor);

    cCtx.strokeStyle = ribGrad;
    cCtx.lineWidth = 4.2;
    cCtx.beginPath();
    cCtx.moveTo(size * 0.5, size * 0.95);
    cCtx.quadraticCurveTo(size * 0.506, size * 0.5, size * 0.5, size * 0.08);
    cCtx.stroke();

    bCtx.strokeStyle = '#ececec';
    bCtx.lineWidth = 5;
    bCtx.beginPath();
    bCtx.moveTo(size * 0.5, size * 0.95);
    bCtx.quadraticCurveTo(size * 0.506, size * 0.5, size * 0.5, size * 0.08);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.needsUpdate = true;

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.needsUpdate = true;

  return {
    map,
    bumpMap,
    alphaMap,
    emissiveTint: new THREE.Color(spec.emissive),
  };
}

/**
 * Generates real photographic bougainvillea bract texture sets (color map, vein relief bump map,
 * and alpha mask) directly from the extracted petal photograph across rich pink/magenta variants.
 */
export function createRealBractTextureSets(
  img: HTMLImageElement
): Record<BractShadeName, BractTextureSet> {
  const w = img.naturalWidth || img.width || 315;
  const h = img.naturalHeight || img.height || 385;

  // Build shared alpha map + cellular-vein relief bump map directly from the photograph
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sCtx = srcCanvas.getContext('2d');
  if (sCtx) sCtx.drawImage(img, 0, 0, w, h);

  const srcData = sCtx ? sCtx.getImageData(0, 0, w, h) : null;

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = w;
  alphaCanvas.height = h;
  const aCtx = alphaCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  if (srcData && aCtx && bCtx) {
    const aImg = aCtx.createImageData(w, h);
    const bImg = bCtx.createImageData(w, h);
    const d = srcData.data;

    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3];
      aImg.data[i] = a;
      aImg.data[i + 1] = a;
      aImg.data[i + 2] = a;
      aImg.data[i + 3] = 255;

      // Invert green channel slightly so dark vascular veins read as crisp physical ridges
      const gVal = d[i + 1];
      const rVal = d[i];
      const veinSignal = Math.min(255, Math.max(0, 128 + (rVal * 0.45 - gVal * 0.85)));
      bImg.data[i] = veinSignal;
      bImg.data[i + 1] = veinSignal;
      bImg.data[i + 2] = veinSignal;
      bImg.data[i + 3] = 255;
    }

    aCtx.putImageData(aImg, 0, 0);
    bCtx.putImageData(bImg, 0, 0);
  }

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.needsUpdate = true;

  const variantSpecs: Record<
    BractShadeName,
    { filter: string; glaze?: string; emissive: string }
  > = {
    bougainvilleaPink: {
      filter: 'brightness(1.06) saturate(1.04)',
      emissive: '#e83e7c',
    },
    fuchsia: {
      filter: 'brightness(0.95) saturate(1.1) hue-rotate(4deg)',
      glaze: 'rgba(182, 16, 86, 0.12)',
      emissive: '#d6276d',
    },
    dustyRose: {
      filter: 'brightness(1.16) saturate(0.84) hue-rotate(-6deg)',
      glaze: 'rgba(255, 206, 224, 0.2)',
      emissive: '#e47ea2',
    },
    softMagenta: {
      filter: 'brightness(1.12) saturate(0.94) hue-rotate(-3deg)',
      glaze: 'rgba(248, 134, 178, 0.16)',
      emissive: '#ea5c93',
    },
  };

  const result = {} as Record<BractShadeName, BractTextureSet>;

  (Object.keys(variantSpecs) as BractShadeName[]).forEach((name) => {
    const spec = variantSpecs[name];
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (ctx) {
      if ('filter' in ctx && spec.filter !== 'none') {
        ctx.filter = spec.filter;
      }
      ctx.drawImage(img, 0, 0, w, h);
      if ('filter' in ctx) ctx.filter = 'none';
      if (spec.glaze) {
        ctx.globalCompositeOperation = 'source-atop';
        ctx.fillStyle = spec.glaze;
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.needsUpdate = true;

    result[name] = {
      map,
      bumpMap,
      alphaMap,
      emissiveTint: new THREE.Color(spec.emissive),
    };
  });

  return result;
}

export function createLeafTextureSet(toneIndex: number, seed = 303): LeafTextureSet {
  const size = 512;
  const tones = [
    { dark: '#38683c', mid: '#4e8851', edge: '#6aa467', vein: 'rgba(196, 224, 178, 0.44)' },
    { dark: '#417644', mid: '#589659', edge: '#75b270', vein: 'rgba(208, 232, 188, 0.46)' },
    { dark: '#2f5d35', mid: '#457949', edge: '#5f9460', vein: 'rgba(182, 214, 166, 0.4)' },
  ];
  const spec = tones[toneIndex % tones.length];
  const rng = seededNoise(seed);

  const alphaCanvas = document.createElement('canvas');
  alphaCanvas.width = size;
  alphaCanvas.height = size;
  const aCtx = alphaCanvas.getContext('2d');
  if (aCtx) {
    aCtx.fillStyle = '#000000';
    aCtx.fillRect(0, 0, size, size);
    aCtx.filter = 'blur(0.6px)';
    aCtx.beginPath();
    aCtx.moveTo(size * 0.5, size * 0.94);
    aCtx.bezierCurveTo(size * 0.14, size * 0.78, size * 0.18, size * 0.34, size * 0.5, size * 0.05);
    aCtx.bezierCurveTo(size * 0.82, size * 0.34, size * 0.86, size * 0.78, size * 0.5, size * 0.94);
    aCtx.closePath();
    aCtx.fillStyle = '#ffffff';
    aCtx.fill();
  }

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    const grad = cCtx.createRadialGradient(
      size * 0.5,
      size * 0.65,
      size * 0.05,
      size * 0.5,
      size * 0.45,
      size * 0.5
    );
    grad.addColorStop(0, spec.dark);
    grad.addColorStop(0.55, spec.mid);
    grad.addColorStop(1, spec.edge);
    cCtx.fillStyle = grad;
    cCtx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    for (let i = 0; i < 320; i++) {
      const px = rng() * size;
      const py = rng() * size;
      cCtx.fillStyle =
        rng() > 0.5 ? 'rgba(130, 178, 118, 0.04)' : 'rgba(20, 44, 24, 0.04)';
      cCtx.beginPath();
      cCtx.arc(px, py, 2 + rng() * 5, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Herringbone leaf veins
    for (let v = 0; v < 6; v++) {
      const t = 0.18 + (v / 5) * 0.62;
      const y = size * (0.86 - t * 0.66);
      const span = size * (0.28 * Math.sin(t * Math.PI * 0.85 + 0.25));
      for (const dir of [-1, 1]) {
        cCtx.strokeStyle = spec.vein;
        cCtx.lineWidth = 2.0 - t * 0.9;
        cCtx.beginPath();
        cCtx.moveTo(size * 0.5, y);
        cCtx.quadraticCurveTo(size * 0.5 + dir * span * 0.5, y - 14, size * 0.5 + dir * span, y - 48);
        cCtx.stroke();

        bCtx.strokeStyle = 'rgba(208, 208, 208, 0.55)';
        bCtx.lineWidth = 2.4 - t * 0.9;
        bCtx.beginPath();
        bCtx.moveTo(size * 0.5, y);
        bCtx.quadraticCurveTo(size * 0.5 + dir * span * 0.5, y - 14, size * 0.5 + dir * span, y - 48);
        bCtx.stroke();
      }
    }

    // Central leaf midrib
    cCtx.strokeStyle = 'rgba(188, 214, 162, 0.52)';
    cCtx.lineWidth = 3.8;
    cCtx.beginPath();
    cCtx.moveTo(size * 0.5, size * 0.94);
    cCtx.lineTo(size * 0.5, size * 0.07);
    cCtx.stroke();

    bCtx.strokeStyle = '#ebebeb';
    bCtx.lineWidth = 4.6;
    bCtx.beginPath();
    bCtx.moveTo(size * 0.5, size * 0.94);
    bCtx.lineTo(size * 0.5, size * 0.07);
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.needsUpdate = true;

  const alphaMap = new THREE.CanvasTexture(alphaCanvas);
  alphaMap.needsUpdate = true;

  return { map, bumpMap, alphaMap };
}

export function createStemTexture(): THREE.CanvasTexture {
  const w = 128;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Transition vertically: soft woody olive-sage lower shoot to fresh tender botanical green
    const grad = ctx.createLinearGradient(0, h, 0, 0);
    grad.addColorStop(0, '#556544');
    grad.addColorStop(0.35, '#4e7544');
    grad.addColorStop(0.75, '#5b8a4e');
    grad.addColorStop(1, '#6fa15e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const rng = seededNoise(911);
    for (let i = 0; i < 90; i++) {
      const x = rng() * w;
      ctx.strokeStyle =
        rng() > 0.5 ? 'rgba(98, 134, 78, 0.18)' : 'rgba(34, 46, 26, 0.18)';
      ctx.lineWidth = 1 + rng() * 1.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (rng() - 0.5) * 6, h);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
