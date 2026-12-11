import { useEffect, useRef } from 'react';
import realPetalSrc from '../assets/images/bougainvillea-petal-real.png';
import './BougainvilleaHeroAnimation.css';

export type BloomPhase = 'opening' | 'bloom' | 'reveal' | 'settled';

interface BougainvilleaHeroAnimationProps {
  runId: number;
  skipRequested: boolean;
  onPhaseChange?: (phase: BloomPhase) => void;
}

type DepthTier = 0 | 1 | 2; // 0 = far/mist, 1 = mid/sharp + studio shadow, 2 = near/DOF-blurred

interface ToneVariant {
  filterCss: string;
  glaze?: string;
}

// Natural bougainvillea palette derived directly from the real photographed bract:
// Vibrant bougainvillea pink, sunlit blush, dusty rose, warm petal pink, and deep magenta.
const TONE_VARIANTS: ToneVariant[] = [
  { filterCss: 'none' },
  {
    filterCss: 'brightness(1.18) saturate(0.72) hue-rotate(-5deg)',
    glaze: 'rgba(255, 226, 236, 0.28)',
  },
  {
    filterCss: 'brightness(1.06) saturate(0.64) hue-rotate(-9deg)',
    glaze: 'rgba(218, 152, 174, 0.22)',
  },
  {
    filterCss: 'brightness(1.1) saturate(0.9) hue-rotate(-2deg)',
    glaze: 'rgba(248, 168, 196, 0.16)',
  },
  {
    filterCss: 'brightness(0.86) saturate(1.05) hue-rotate(4deg)',
    glaze: 'rgba(130, 14, 58, 0.18)',
  },
];

interface PetalItem {
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  z: number;
  tier: DepthTier;
  variantIdx: number;
  mirror: 1 | -1;
  baseScale: number;
  baseRot: number;
  rotSpeed: number;
  tumblePhase: number;
  tumbleFreq: number;
  swayPhase: number;
  swayFreq: number;
  appearAt: number;
  exitDirX: number;
  exitDirY: number;
  exitSpeed: number;
  exitDelay: number;
  opacityScale: number;
  dissolved: boolean;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  twinkle: number;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - Math.pow(1 - x, 3);
}

function easeInOutSine(t: number): number {
  const x = clamp(t, 0, 1);
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

function easeInCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x * x;
}

function createRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

<<<<<<< HEAD
/** Pre-bake real photographed petal stamps once per session with tonal palette, soft cast shadow & DOF blur */
let cachedAtlasData: {
  atlas: HTMLCanvasElement[][];
  baseW: number;
  baseH: number;
} | null = null;

function getOrBuildPetalAtlas(img: HTMLImageElement): {
  atlas: HTMLCanvasElement[][];
  baseW: number;
  baseH: number;
} {
  if (cachedAtlasData) return cachedAtlasData;

  const blurs: Record<DepthTier, number> = { 0: 1.2, 1: 0, 2: 3.2 };
  const targetMaxW = 240;
  const downRatio = img.width > targetMaxW ? targetMaxW / img.width : 1;
  const baseW = Math.round(img.width * downRatio);
  const baseH = Math.round(img.height * downRatio);
  const stampW = Math.round(baseW * 1.24);
  const stampH = Math.round(baseH * 1.24);

  const atlas = ([0, 1, 2] as DepthTier[]).map((tier) =>
    TONE_VARIANTS.map((tone) => {
      // 1. Tinted intermediate canvas so glaze clips cleanly to exact petal alpha
      const tinted = document.createElement('canvas');
      tinted.width = baseW;
      tinted.height = baseH;
=======
/** Pre-bake real photographed petal stamps with tonal palette, soft cast shadow & DOF blur */
function buildPetalAtlas(img: HTMLImageElement): HTMLCanvasElement[][] {
  const blurs: Record<DepthTier, number> = { 0: 1.6, 1: 0, 2: 4.5 };
  const stampW = Math.round(img.width * 1.35);
  const stampH = Math.round(img.height * 1.35);

  return ([0, 1, 2] as DepthTier[]).map((tier) =>
    TONE_VARIANTS.map((tone) => {
      // 1. Tinted intermediate canvas so glaze clips cleanly to exact petal alpha
      const tinted = document.createElement('canvas');
      tinted.width = img.width;
      tinted.height = img.height;
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      const tCtx = tinted.getContext('2d');
      if (tCtx) {
        if (tone.filterCss !== 'none' && 'filter' in tCtx) {
          tCtx.filter = tone.filterCss;
        }
<<<<<<< HEAD
        tCtx.drawImage(img, 0, 0, baseW, baseH);
=======
        tCtx.drawImage(img, 0, 0);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
        if ('filter' in tCtx) tCtx.filter = 'none';
        if (tone.glaze) {
          tCtx.globalCompositeOperation = 'source-atop';
          tCtx.fillStyle = tone.glaze;
<<<<<<< HEAD
          tCtx.fillRect(0, 0, baseW, baseH);
=======
          tCtx.fillRect(0, 0, img.width, img.height);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
          tCtx.globalCompositeOperation = 'source-over';
        }
      }

      // 2. Final optical-depth stamp with soft realistic lighting shadow or DOF blur
      const stamp = document.createElement('canvas');
      stamp.width = stampW;
      stamp.height = stampH;
      const sCtx = stamp.getContext('2d');
      if (!sCtx) return stamp;

<<<<<<< HEAD
      const ox = (stampW - baseW) / 2;
      const oy = (stampH - baseH) / 2;
=======
      const ox = (stampW - img.width) / 2;
      const oy = (stampH - img.height) / 2;
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0

      sCtx.save();
      if (tier === 1) {
        sCtx.shadowColor = 'rgba(92, 22, 48, 0.16)';
<<<<<<< HEAD
        sCtx.shadowBlur = 14;
        sCtx.shadowOffsetX = 4;
        sCtx.shadowOffsetY = 8;
=======
        sCtx.shadowBlur = 18;
        sCtx.shadowOffsetX = 6;
        sCtx.shadowOffsetY = 10;
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      } else if (blurs[tier] > 0 && 'filter' in sCtx) {
        sCtx.filter = `blur(${blurs[tier]}px)`;
      }
      sCtx.drawImage(tinted, ox, oy);
      sCtx.restore();

      return stamp;
    })
  );
<<<<<<< HEAD

  cachedAtlasData = { atlas, baseW, baseH };
  return cachedAtlasData;
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
}

function buildPetalUniverse(
  width: number,
  height: number,
  imgWidth: number,
  imgHeight: number,
  runSeed: number
): PetalItem[] {
  const rng = createRng(21491 + runSeed * 7919);
  const items: PetalItem[] = [];
  const isCompact = width < 768;

  // Responsive scale keeps petals naturally proportioned — large enough to cover the full
  // viewport cleanly without heavy density
  const refSpan = Math.min(width, height * 1.15);
  const baseUnitScale = clamp((refSpan / 860) * (isCompact ? 1.28 : 1.02), 0.55, 1.2) * (315 / imgWidth);
  void imgHeight;

  /**
   * Generate blue-noise / organically scattered coordinates (zero horizontal/vertical grid rows)
   * using Halton-like jitter + light Lloyd relaxation so petals cover the viewport edge to edge
   * without bare gaps or heavy clumping.
   */
  const scatterLayer = (
    count: number,
    tier: DepthTier,
    scaleMin: number,
    scaleMax: number,
    zMin: number,
    zMax: number,
    opacityMin: number,
    opacityMax: number
  ) => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      // Golden-ratio quasi-random base spanning beyond edges [-0.06..1.06] so borders stay filled
      const u = ((i * 0.61803398875 + rng() * 0.24) % 1) * 1.14 - 0.07;
      const v = (((i + 0.5) / count) * 1.14 - 0.07) + (rng() - 0.5) * 0.12;
      pts.push({ x: clamp(u, -0.07, 1.07), y: clamp(v, -0.07, 1.07) });
    }

    // 4 gentle relaxation passes keep spacing natural without leaving bare viewport holes
    const minSpacing = Math.sqrt(1.25 / Math.max(1, count)) * 0.8;
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = pts[j].x - pts[i].x;
          const dy = pts[j].y - pts[i].y;
          const dist = Math.hypot(dx, dy) || 0.001;
          if (dist < minSpacing) {
            const push = ((minSpacing - dist) / dist) * 0.35;
            pts[i].x = clamp(pts[i].x - dx * push, -0.07, 1.07);
            pts[i].y = clamp(pts[i].y - dy * push, -0.07, 1.07);
            pts[j].x = clamp(pts[j].x + dx * push, -0.07, 1.07);
            pts[j].y = clamp(pts[j].y + dy * push, -0.07, 1.07);
          }
        }
      }
    }

    for (let i = 0; i < count; i++) {
      const nx = pts[i].x;
      const ny = pts[i].y;
      const dx = nx - 0.5;
      const dy = ny - 0.5;
      const dist = Math.hypot(dx, dy) || 0.01;
      const exitDirX = dx / dist + (rng() - 0.5) * 0.34;
      const exitDirY = dy / dist + (rng() - 0.5) * 0.34;

      items.push({
        nx,
        ny,
        vx: (rng() - 0.5) * 0.016,
        vy: -0.005 - rng() * 0.012,
        z: zMin + rng() * (zMax - zMin),
        tier,
        variantIdx: Math.floor(rng() * TONE_VARIANTS.length),
        mirror: rng() > 0.5 ? 1 : -1,
        baseScale: baseUnitScale * (scaleMin + rng() * (scaleMax - scaleMin)),
        // Natural upright posture with gentle organic tilt (±14 deg), never 360-degree flipped
        baseRot: (rng() - 0.5) * 0.48,
        rotSpeed: (rng() - 0.5) * 0.08,
        tumblePhase: rng() * Math.PI * 2,
        tumbleFreq: 0.75 + rng() * 0.75,
        swayPhase: rng() * Math.PI * 2,
        swayFreq: 0.75 + rng() * 0.65,
        appearAt: 0,
        exitDirX,
        exitDirY,
        exitSpeed: (tier === 2 ? 0.92 : tier === 1 ? 0.72 : 0.52) + rng() * 0.24,
        exitDelay: (2 - tier) * 0.08 + rng() * 0.26,
        opacityScale: opacityMin + rng() * (opacityMax - opacityMin),
        dissolved: false,
      });
    }
  };

  scatterLayer(isCompact ? 22 : 34, 0, 0.68, 0.94, 0.35, 0.58, 0.94, 1.0);
  scatterLayer(isCompact ? 24 : 38, 1, 0.78, 1.08, 0.75, 1.05, 0.98, 1.0);

  // Gap-guarantee pass: check every viewport point (including edges & corners) against existing
  // far/mid petals and fill any remaining bare spot organically so zero background shows through.
  const petalW = imgWidth * 0.84;
  const petalH = imgHeight * 0.84;
  const checkCols = isCompact ? 14 : 24;
  const checkRows = isCompact ? 22 : 14;

  const isPointCovered = (gx: number, gy: number): boolean => {
    const px = gx * width;
    const py = gy * height;
    for (const item of items) {
      const rx = (petalW * item.baseScale) * 0.44;
      const ry = (petalH * item.baseScale) * 0.44;
      const dx = (px - item.nx * width) / rx;
      const dy = (py - item.ny * height) / ry;
      if (dx * dx + dy * dy <= 1) return true;
    }
    return false;
  };

  for (let r = 0; r <= checkRows; r++) {
    for (let c = 0; c <= checkCols; c++) {
      const gx = c / checkCols;
      const gy = r / checkRows;
      if (isPointCovered(gx, gy)) continue;

      const nx = gx + (rng() - 0.5) * 0.035;
      const ny = gy + (rng() - 0.5) * 0.035;
      const dx = nx - 0.5;
      const dy = ny - 0.5;
      const dist = Math.hypot(dx, dy) || 0.01;
      const tier: DepthTier = rng() > 0.45 ? 1 : 0;

      items.push({
        nx,
        ny,
        vx: (rng() - 0.5) * 0.014,
        vy: -0.005 - rng() * 0.01,
        z: tier === 0 ? 0.42 + rng() * 0.18 : 0.82 + rng() * 0.22,
        tier,
        variantIdx: Math.floor(rng() * TONE_VARIANTS.length),
        mirror: rng() > 0.5 ? 1 : -1,
        baseScale: baseUnitScale * (0.74 + rng() * 0.28),
        baseRot: (rng() - 0.5) * 0.44,
        rotSpeed: (rng() - 0.5) * 0.08,
        tumblePhase: rng() * Math.PI * 2,
        tumbleFreq: 0.75 + rng() * 0.7,
        swayPhase: rng() * Math.PI * 2,
        swayFreq: 0.75 + rng() * 0.65,
        appearAt: 0,
        exitDirX: dx / dist + (rng() - 0.5) * 0.3,
        exitDirY: dy / dist + (rng() - 0.5) * 0.3,
        exitSpeed: (tier === 1 ? 0.72 : 0.54) + rng() * 0.22,
        exitDelay: (2 - tier) * 0.08 + rng() * 0.24,
        opacityScale: tier === 0 ? 0.92 : 0.98,
        dissolved: false,
      });
    }
  }

  scatterLayer(isCompact ? 8 : 12, 2, 1.06, 1.4, 1.25, 1.55, 0.88, 0.96);

<<<<<<< HEAD
  items.sort((a, b) => a.tier - b.tier);
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
  return items;
}

export function BougainvilleaHeroAnimation({
  runId,
  skipRequested,
  onPhaseChange,
}: BougainvilleaHeroAnimationProps) {
<<<<<<< HEAD
  const veilRef = useRef<HTMLDivElement | null>(null);
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<BloomPhase>('opening');
  const onPhaseRef = useRef(onPhaseChange);

  useEffect(() => {
    onPhaseRef.current = onPhaseChange;
  }, [onPhaseChange]);

  useEffect(() => {
    const canvas = canvasRef.current;
<<<<<<< HEAD
    const veil = veilRef.current;
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || skipRequested) {
<<<<<<< HEAD
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (veil) {
        veil.style.opacity = '0';
        veil.style.display = 'none';
      }
=======
      ctx.clearRect(0, 0, canvas.width, canvas.height);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      phaseRef.current = 'settled';
      onPhaseRef.current?.('settled');
      return;
    }

<<<<<<< HEAD
    if (veil) {
      veil.style.display = '';
      veil.style.opacity = '1';
    }

=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
    let cancelled = false;
    let rafId = 0;
    let ro: ResizeObserver | null = null;
    let handlePointerMove: ((e: PointerEvent) => void) | null = null;
    let handleResize: (() => void) | null = null;

    const updatePhase = (next: BloomPhase) => {
      if (phaseRef.current !== next) {
        phaseRef.current = next;
        onPhaseRef.current?.(next);
      }
    };

    updatePhase('opening');

    const img = new Image();
    img.src = realPetalSrc;

    const startSequence = () => {
      if (cancelled) return;
<<<<<<< HEAD
      const { atlas, baseW, baseH } = getOrBuildPetalAtlas(img);
=======
      const atlas = buildPetalAtlas(img);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      const stampW = atlas[0][0].width;
      const stampH = atlas[0][0].height;

      let width = 0;
      let height = 0;
      let dpr = 1;

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
<<<<<<< HEAD
        const nextW = Math.max(1, rect.width || window.innerWidth);
        const nextH = Math.max(1, rect.height || window.innerHeight);
        const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const nextBufW = Math.round(nextW * nextDpr);
        const nextBufH = Math.round(nextH * nextDpr);

        width = nextW;
        height = nextH;
        dpr = nextDpr;

        if (
          Math.abs(canvas.width - nextBufW) > 1 ||
          Math.abs(canvas.height - nextBufH) > 1
        ) {
          canvas.width = nextBufW;
          canvas.height = nextBufH;
        }
      };

      resize();
      const petals = buildPetalUniverse(width, height, baseW, baseH, runId);
=======
        width = Math.max(1, rect.width || window.innerWidth);
        height = Math.max(1, rect.height || window.innerHeight);
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      resize();
      const petals = buildPetalUniverse(width, height, img.width, img.height, runId);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
      const dustMotes: DustMote[] = [];

      const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
      handlePointerMove = (e: PointerEvent) => {
        if (!width || !height) return;
        pointer.targetX = (e.clientX / width - 0.5) * 2;
        pointer.targetY = (e.clientY / height - 0.5) * 2;
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(resize);
        ro.observe(canvas);
      } else {
        handleResize = resize;
        window.addEventListener('resize', handleResize);
      }

      const spawnBotanicalDust = (x: number, y: number, count: number, spread: number) => {
        const colors = ['#f4c6d4', '#e8567a', '#d73c73', '#faf2ea', '#ce7d98'];
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const speed = 14 + Math.random() * 58;
          dustMotes.push({
            x: x + (Math.random() - 0.5) * spread,
            y: y + (Math.random() - 0.5) * spread,
            vx: Math.cos(a) * speed,
            vy: Math.sin(a) * speed - 20,
            size: 1.4 + Math.random() * 2.8,
            alpha: 0.65 + Math.random() * 0.3,
            life: 0,
            maxLife: 1.2 + Math.random() * 1.1,
            color: colors[i % colors.length],
            twinkle: Math.random() * Math.PI * 2,
          });
        }
      };

      const TOTAL_DURATION = 4.9;
      let startTs: number | null = null;
      let prevTs: number | null = null;

      const frame = (ts: number) => {
        if (cancelled) return;
        if (startTs === null) startTs = ts;
        if (prevTs === null) prevTs = ts;
<<<<<<< HEAD
        const dt = Math.min(0.033, Math.max(0.001, (ts - prevTs) / 1000));
=======
        const dt = Math.min(0.05, (ts - prevTs) / 1000);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
        prevTs = ts;
        const t = (ts - startTs) / 1000;

        if (t < 0.7) updatePhase('opening');
        else if (t < 1.85) updatePhase('bloom');
        else if (t < TOTAL_DURATION) updatePhase('reveal');
        else updatePhase('settled');

        pointer.x = lerp(pointer.x, pointer.targetX, Math.min(1, dt * 4));
        pointer.y = lerp(pointer.y, pointer.targetY, Math.min(1, dt * 4));

<<<<<<< HEAD
        // Drive the GPU-composited radial veil opacity cleanly without canvas gradient allocation
        const veilOpacity =
          t < 1.9 ? 1 : clamp(1 - easeInOutSine((t - 1.9) / 1.85), 0, 1);
        if (veil) {
          if (veilOpacity > 0.004) {
            veil.style.opacity = veilOpacity.toFixed(3);
          } else if (veil.style.display !== 'none') {
            veil.style.opacity = '0';
            veil.style.display = 'none';
          }
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const introFade = easeOutCubic(clamp(t / 0.28, 0, 1));
=======
        ctx.clearRect(0, 0, width, height);

        // Deep dusty-magenta/rose backdrop veil under initial petal blanket so no white space peeks anywhere
        const veilOpacity =
          t < 1.9 ? 1 : clamp(1 - easeInOutSine((t - 1.9) / 1.85), 0, 1);

        if (veilOpacity > 0.005) {
          ctx.save();
          ctx.globalAlpha = veilOpacity;
          const bgGrad = ctx.createRadialGradient(
            width * 0.52,
            height * 0.48,
            width * 0.06,
            width * 0.5,
            height * 0.5,
            Math.max(width, height) * 0.85
          );
          bgGrad.addColorStop(0, '#d86d94');
          bgGrad.addColorStop(0.55, '#c6507d');
          bgGrad.addColorStop(1, '#ae3867');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, width, height);
          ctx.restore();
        }

>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
        const camZoom =
          t < 1.9
            ? 0.98 + easeInOutSine(t / 1.9) * 0.05
            : 1.03 + easeOutCubic((t - 1.9) / 2.8) * 0.05;

        // Render photorealistic bougainvillea petals across depth tiers (far -> mid -> near)
        for (const p of petals) {
          const exitStart = 1.8 + p.exitDelay;
          const exitLocal = clamp((t - exitStart) / 2.45, 0, 1);
          const exitEase = easeInCubic(exitLocal);

<<<<<<< HEAD
=======
          // Subtle organic drift + outward parting lift
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
          const breezeX = t > exitStart ? 0.024 * p.z * dt : 0;
          const breezeY = t > exitStart ? -0.02 * p.z * dt : 0;
          p.nx +=
            (p.vx * p.z + Math.sin(t * p.swayFreq + p.swayPhase) * 0.008) * dt +
            breezeX;
          p.ny +=
            (p.vy * p.z + Math.cos(t * p.swayFreq * 0.8 + p.swayPhase) * 0.006) * dt +
            breezeY;

          const x =
            width * 0.5 +
            ((p.nx - 0.5) * camZoom + p.exitDirX * exitEase * p.exitSpeed) * width +
            pointer.x * 24 * p.z;

          const y =
            height * 0.5 +
            ((p.ny - 0.5) * camZoom + p.exitDirY * exitEase * p.exitSpeed) * height +
            pointer.y * 18 * p.z;

          if (exitLocal > 0.18 && !p.dissolved) {
            p.dissolved = true;
            if (x > -60 && x < width + 60 && y > -60 && y < height + 60) {
<<<<<<< HEAD
              spawnBotanicalDust(x, y, p.tier === 1 ? 3 : 2, 48 * p.baseScale);
=======
              spawnBotanicalDust(x, y, p.tier === 1 ? 4 : 2, 48 * p.baseScale);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
            }
          }

          const alpha =
            p.opacityScale *
<<<<<<< HEAD
            introFade *
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
            (1 - clamp(exitEase * 1.15, 0, 1));
          if (alpha <= 0.01) continue;

          const rot =
            p.baseRot +
            Math.sin(t * p.swayFreq + p.swayPhase) * 0.075 +
            exitEase * p.rotSpeed * 1.4;

<<<<<<< HEAD
          const perspectiveTilt =
            0.9 + 0.1 * Math.cos(t * p.tumbleFreq + p.tumblePhase);
          const drawScale =
            p.baseScale *
            (0.94 + 0.06 * easeOutCubic(t / 1.2)) *
            (1 + exitEase * (p.tier === 2 ? 0.28 : 0.1));
          const dw = stampW * drawScale;
          const dh = stampH * drawScale;

          const cos = Math.cos(rot);
          const sin = Math.sin(rot);
          const m00 = cos * p.mirror * dpr;
          const m01 = sin * p.mirror * dpr;
          const m10 = -sin * perspectiveTilt * dpr;
          const m11 = cos * perspectiveTilt * dpr;

          ctx.globalAlpha = alpha;
          ctx.setTransform(m00, m01, m10, m11, x * dpr, y * dpr);
          ctx.drawImage(atlas[p.tier][p.variantIdx], -dw / 2, -dh / 2, dw, dh);
        }

        // Delicate botanical dust motes during Scene 3 dissolution
        if (dustMotes.length > 0) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          for (let i = dustMotes.length - 1; i >= 0; i--) {
            const m = dustMotes[i];
            m.life += dt;
            if (m.life >= m.maxLife) {
              dustMotes.splice(i, 1);
              continue;
            }
            m.x += m.vx * dt;
            m.y += m.vy * dt;
            m.vx *= 0.985;
            m.vy -= 7 * dt;

            const lifeRatio = m.life / m.maxLife;
            const opacity =
              m.alpha *
              Math.sin(lifeRatio * Math.PI) *
              (0.75 + 0.25 * Math.sin(t * 6 + m.twinkle));

            ctx.globalAlpha = clamp(opacity, 0, 1);
            ctx.fillStyle = m.color;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1;
=======
          // Subtle gentle breathing tilt while staying upright (no 360-degree flip)
          const perspectiveTilt =
            0.9 + 0.1 * Math.cos(t * p.tumbleFreq + p.tumblePhase);
          const drawScale = p.baseScale * (0.94 + 0.06 * easeOutCubic(t / 1.2)) * (1 + exitEase * (p.tier === 2 ? 0.28 : 0.1));
          const dw = stampW * drawScale;
          const dh = stampH * drawScale;

          const sprite = atlas[p.tier][p.variantIdx];
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.scale(p.mirror, perspectiveTilt);
          ctx.drawImage(sprite, -dw / 2, -dh / 2, dw, dh);
          ctx.restore();
        }

        // Delicate botanical dust motes during Scene 3 dissolution
        for (let i = dustMotes.length - 1; i >= 0; i--) {
          const m = dustMotes[i];
          m.life += dt;
          if (m.life >= m.maxLife) {
            dustMotes.splice(i, 1);
            continue;
          }
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.vx *= 0.985;
          m.vy -= 7 * dt;

          const lifeRatio = m.life / m.maxLife;
          const opacity =
            m.alpha *
            Math.sin(lifeRatio * Math.PI) *
            (0.75 + 0.25 * Math.sin(t * 6 + m.twinkle));

          ctx.save();
          ctx.globalAlpha = clamp(opacity, 0, 1);
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0

        if (t < TOTAL_DURATION || dustMotes.length > 0) {
          rafId = requestAnimationFrame(frame);
        } else {
<<<<<<< HEAD
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
=======
          ctx.clearRect(0, 0, width, height);
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
          updatePhase('settled');
        }
      };

      rafId = requestAnimationFrame(frame);
    };

    if (img.complete && img.naturalWidth > 0) {
      startSequence();
    } else {
      img.onload = startSequence;
<<<<<<< HEAD
      img.onerror = () => {
        if (veil) {
          veil.style.opacity = '0';
          veil.style.display = 'none';
        }
        updatePhase('settled');
      };
=======
      img.onerror = () => updatePhase('settled');
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (handlePointerMove) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
      if (ro) ro.disconnect();
      else if (handleResize) window.removeEventListener('resize', handleResize);
    };
  }, [runId, skipRequested]);

  return (
<<<<<<< HEAD
    <>
      <div
        ref={veilRef}
        className={`bloom-veil${skipRequested ? ' bloom-veil--hidden' : ''}`}
        aria-hidden="true"
      />
      <canvas
        ref={canvasRef}
        className="bloom-canvas"
        aria-hidden="true"
      />
    </>
=======
    <canvas
      ref={canvasRef}
      className="bloom-canvas"
      aria-hidden="true"
    />
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
  );
}
