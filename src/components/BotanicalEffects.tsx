import { useEffect, useRef, useState } from 'react';
import './BotanicalEffects.css';

interface BotanicalEffectsProps {
  /** Current router pathname to trigger a light petal breeze across page transitions */
  pathname: string;
  /** True while Home's full-screen intro petal blanket is active */
  suppressOverlay?: boolean;
}

type ParticleKind = 'dot' | 'bract' | 'petal';
type ParticleSource = 'ambient' | 'cursor' | 'transition' | 'scroll';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  kind: ParticleKind;
  color: string;
  veinColor: string;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  source: ParticleSource;
}

const PETAL_COLORS = [
  { fill: '#D92F75', vein: 'rgba(130, 18, 66, 0.34)' },
  { fill: '#EC6A9B', vein: 'rgba(175, 42, 95, 0.3)' },
  { fill: '#DCA0B1', vein: 'rgba(145, 72, 96, 0.26)' },
  { fill: '#F9E5EB', vein: 'rgba(217, 47, 117, 0.25)' },
];

const LEAF_ACCENT = { fill: '#657C50', vein: 'rgba(52, 77, 58, 0.42)' };

function pickPalette(index: number) {
  const safeIndex = Math.abs(Math.trunc(index)) % PETAL_COLORS.length;
  return PETAL_COLORS[safeIndex];
}

function createAmbientParticle(width: number, height: number, seed: number): Particle {
  const isLeftBand = seed % 2 === 0;
  // Bias gently toward outer margins so center copy/cards stay unobstructed
  const marginSpan = Math.max(80, Math.min(240, width * 0.18));
  const x = isLeftBand
    ? Math.random() * marginSpan
    : width - Math.random() * marginSpan;
  const y = Math.random() * height;
  const roll = Math.random();
  const kind: ParticleKind = roll < 0.46 ? 'dot' : roll < 0.8 ? 'petal' : 'bract';
  const palette = pickPalette(seed);
  const maxLife = 8 + Math.random() * 6;

  return {
    x,
    y,
    vx: (isLeftBand ? 1 : -1) * (2 + Math.random() * 5),
    vy: -4 - Math.random() * 7,
    size: kind === 'dot' ? 2.2 + Math.random() * 2.2 : 5.5 + Math.random() * 4.5,
    rotation: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.26,
    alpha: 0,
    maxAlpha: kind === 'dot' ? 0.32 + Math.random() * 0.2 : 0.26 + Math.random() * 0.22,
    life: Math.random() * maxLife,
    maxLife,
    kind,
    color: palette.fill,
    veinColor: palette.vein,
    swayPhase: Math.random() * Math.PI * 2,
    swayFreq: 0.7 + Math.random() * 0.7,
    swayAmp: 6 + Math.random() * 9,
    source: 'ambient',
  };
}

function drawBract(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string,
  veinColor: string
) {
  ctx.beginPath();
  ctx.moveTo(0, -size * 1.15);
  ctx.bezierCurveTo(
    size * 0.92,
    -size * 0.45,
    size * 0.95,
    size * 0.58,
    0,
    size
  );
  ctx.bezierCurveTo(
    -size * 0.95,
    size * 0.58,
    -size * 0.92,
    -size * 0.45,
    0,
    -size * 1.15
  );
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  // Delicate center vein
  ctx.beginPath();
  ctx.moveTo(0, size * 0.85);
  ctx.lineTo(0, -size * 0.85);
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = Math.max(0.6, size * 0.08);
  ctx.stroke();
}

function drawSlenderPetal(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string,
  veinColor: string
) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(size * 0.78, -size * 0.1, 0, size * 0.92);
  ctx.quadraticCurveTo(-size * 0.78, -size * 0.1, 0, -size);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, size * 0.7);
  ctx.lineTo(0, -size * 0.68);
  ctx.strokeStyle = veinColor;
  ctx.lineWidth = Math.max(0.5, size * 0.07);
  ctx.stroke();
}

export function BotanicalEffects({
  pathname,
  suppressOverlay = false,
}: BotanicalEffectsProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({
    active: false,
    x: 0,
    y: 0,
    nx: 0,
    ny: 0,
    followerX: 0,
    followerY: 0,
    followerAlpha: 0,
    lastEmitTime: 0,
    lastEmitX: 0,
    lastEmitY: 0,
  });

  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
  const prevPathRef = useRef(pathname);
  const suppressRef = useRef(suppressOverlay);

  useEffect(() => {
    suppressRef.current = suppressOverlay;
  }, [suppressOverlay]);

  const isHomeRoute = pathname === '/';

  // Release a soft, brief breeze of petals across the viewport on in-app route changes
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    if (typeof window === 'undefined' || suppressRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;
    const count = w < 768 ? 5 : 8;

    for (let i = 0; i < count; i++) {
      const palette = pickPalette(i + 1);
      const fromRightEdge = i % 2 === 0;
      particlesRef.current.push({
        x: fromRightEdge ? w * (0.55 + Math.random() * 0.42) : w * (0.1 + Math.random() * 0.55),
        y: 74 + Math.random() * (h * 0.45),
        vx: -28 - Math.random() * 32,
        vy: 12 + Math.random() * 24,
        size: i % 3 === 0 ? 3.2 : 6 + Math.random() * 4.5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 1.4,
        alpha: 0,
        maxAlpha: 0.48 + Math.random() * 0.22,
        life: 0,
        maxLife: 0.95 + Math.random() * 0.45,
        kind: i % 3 === 0 ? 'dot' : 'bract',
        color: palette.fill,
        veinColor: palette.vein,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 2.2 + Math.random(),
        swayAmp: 12,
        source: 'transition',
      });
    }
  }, [pathname]);

  // Emit subtle floating sparkles when `[data-editorial-reveal]` sections enter viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-editorial-reveal]')
    );
    if (targets.length === 0) return;

    const emitted = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || emitted.has(entry.target)) continue;
          emitted.add(entry.target);

          if (!suppressRef.current && particlesRef.current.length < 34) {
            const rect = entry.target.getBoundingClientRect();
            const edgeX =
              rect.left > 90
                ? rect.left - 14
                : Math.min(window.innerWidth - 20, rect.right + 10);
            const edgeY = Math.max(
              78,
              Math.min(window.innerHeight - 40, rect.top + 28)
            );
            const palette = pickPalette(Math.floor(rect.top));
            particlesRef.current.push({
              x: edgeX,
              y: edgeY,
              vx: -6 + Math.random() * 12,
              vy: -14 - Math.random() * 14,
              size: 4.5 + Math.random() * 3,
              rotation: Math.random() * Math.PI * 2,
              vr: (Math.random() - 0.5) * 1.1,
              alpha: 0,
              maxAlpha: 0.44,
              life: 0,
              maxLife: 1.05,
              kind: 'petal',
              color: palette.fill,
              veinColor: palette.vein,
              swayPhase: Math.random() * Math.PI * 2,
              swayFreq: 2.0,
              swayAmp: 8,
              source: 'scroll',
            });
          }
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  // Main lightweight canvas animation + optional desktop fine-pointer response
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 800;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ambientTargetCount = width < 768 ? 7 : 12;
    const ambientPool: Particle[] = Array.from({ length: ambientTargetCount }, (_, i) =>
      createAmbientParticle(width, height, i + 1)
    );
    particlesRef.current = ambientPool;

    let rafId = 0;
    let prevTs: number | null = null;
    let totalTime = 0;
    let lastTiltSync = 0;

    const handlePointerMove = (e: MouseEvent) => {
      if (!isFinePointer || suppressRef.current) return;
      const p = pointerRef.current;
      const now = performance.now();
      p.active = true;
      p.x = e.clientX;
      p.y = e.clientY;
      p.nx = (e.clientX / (width || 1) - 0.5) * 2;
      p.ny = (e.clientY / (height || 1) - 0.5) * 2;

      if (p.followerAlpha === 0) {
        p.followerX = e.clientX + 14;
        p.followerY = e.clientY + 12;
      }

      const dist = Math.hypot(e.clientX - p.lastEmitX, e.clientY - p.lastEmitY);
      const cursorParticles = particlesRef.current.filter((item) => item.source === 'cursor').length;

      if (now - p.lastEmitTime >= 65 && dist >= 22 && cursorParticles < 9) {
        p.lastEmitTime = now;
        p.lastEmitX = e.clientX;
        p.lastEmitY = e.clientY;
        const idx = Math.floor((e.clientX + e.clientY) * 0.13);
        const isDot = idx % 3 === 0;
        const palette = pickPalette(idx);

        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 16,
          vy: 10 + Math.random() * 14,
          size: isDot ? 2.2 + Math.random() * 1.4 : 4.6 + Math.random() * 3.2,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 1.6,
          alpha: 0,
          maxAlpha: isDot ? 0.5 : 0.42,
          life: 0,
          maxLife: 0.85 + Math.random() * 0.35,
          kind: isDot ? 'dot' : idx % 5 === 0 ? 'bract' : 'petal',
          color: idx % 9 === 0 ? LEAF_ACCENT.fill : palette.fill,
          veinColor: idx % 9 === 0 ? LEAF_ACCENT.vein : palette.vein,
          swayPhase: Math.random() * Math.PI * 2,
          swayFreq: 3.1,
          swayAmp: 6,
          source: 'cursor',
        });
      }

      if (now - lastTiltSync > 50) {
        lastTiltSync = now;
        setPointerTilt({ x: p.nx, y: p.ny });
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      setPointerTilt({ x: 0, y: 0 });
    };

    window.addEventListener('resize', resize, { passive: true });
    if (isFinePointer) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    const animate = (ts: number) => {
      if (prevTs === null) prevTs = ts;
      const dt = Math.min(0.05, (ts - prevTs) / 1000);
      prevTs = ts;
      totalTime += dt;

      ctx.clearRect(0, 0, width, height);

      if (!suppressRef.current) {
        const list = particlesRef.current;

        for (let i = list.length - 1; i >= 0; i--) {
          const item = list[i];
          item.life += dt;

          if (item.life >= item.maxLife) {
            if (item.source === 'ambient') {
              list[i] = createAmbientParticle(width, height, Math.floor(totalTime * 17) + i);
            } else {
              list.splice(i, 1);
            }
            continue;
          }

          const swayOffset =
            Math.sin(totalTime * item.swayFreq + item.swayPhase) * item.swayAmp * dt;
          item.x += item.vx * dt + swayOffset;
          item.y += item.vy * dt;
          item.rotation += item.vr * dt;

          // Wrap ambient drift gracefully if offscreen
          if (item.source === 'ambient') {
            if (item.y < -20) item.y = height + 16;
            if (item.y > height + 20) item.y = -16;
          }

          const t = item.life / item.maxLife;
          const fadeIn = Math.min(1, t / 0.2);
          const fadeOut = Math.min(1, (1 - t) / 0.35);
          item.alpha = item.maxAlpha * Math.min(fadeIn, fadeOut);

          ctx.save();
          ctx.globalAlpha = item.alpha;
          ctx.translate(item.x, item.y);
          ctx.rotate(item.rotation);

          if (item.kind === 'dot') {
            ctx.beginPath();
            ctx.arc(0, 0, item.size, 0, Math.PI * 2);
            ctx.fillStyle = item.color;
            ctx.fill();
          } else if (item.kind === 'bract') {
            drawBract(ctx, item.size, item.color, item.veinColor);
          } else {
            drawSlenderPetal(ctx, item.size, item.color, item.veinColor);
          }

          ctx.restore();
        }

        // Whisper-soft companion micro-petal gently following desktop cursor
        const p = pointerRef.current;
        if (isFinePointer) {
          const targetAlpha = p.active ? 0.56 : 0;
          p.followerAlpha += (targetAlpha - p.followerAlpha) * Math.min(1, dt * 6);
          if (p.followerAlpha > 0.015) {
            const targetX = p.x + 14 + Math.sin(totalTime * 1.9) * 3;
            const targetY = p.y + 12 + Math.cos(totalTime * 1.5) * 3;
            p.followerX += (targetX - p.followerX) * Math.min(1, dt * 9);
            p.followerY += (targetY - p.followerY) * Math.min(1, dt * 9);

            ctx.save();
            ctx.globalAlpha = p.followerAlpha;
            ctx.translate(p.followerX, p.followerY);
            ctx.rotate(-0.35 + p.nx * 0.28 + Math.sin(totalTime * 1.6) * 0.12);
            drawBract(ctx, 5.4, '#EC6A9B', 'rgba(217, 47, 117, 0.32)');
            ctx.restore();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (isFinePointer) {
        window.removeEventListener('mousemove', handlePointerMove);
        document.removeEventListener('mouseleave', handlePointerLeave);
      }
    };
  }, []);

  return (
    <div
      className={`botanical-effects${suppressOverlay ? ' botanical-effects--suppressed' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="botanical-effects__canvas" />

      {/* Selective outer-margin decorative botanical sprigs that tilt subtly on cursor/ambient */}
      <div
        className="botanical-sprig botanical-sprig--top-left"
        style={{
          transform: `rotate(${(-8 + pointerTilt.x * 4.5 + pointerTilt.y * 2).toFixed(2)}deg)`,
        }}
      >
        <svg viewBox="0 0 36 36" width="26" height="26" fill="none">
          <path
            d="M17 4C22 10 23 19 17 25C11 19 12 10 17 4Z"
            fill="#DCA0B1"
            fillOpacity="0.46"
          />
          <path
            d="M25 14C29 19 27 27 20 30C18 24 20 17 25 14Z"
            fill="#657C50"
            fillOpacity="0.38"
          />
          <circle cx="17" cy="24" r="1.4" fill="#D92F75" fillOpacity="0.55" />
        </svg>
      </div>

      {!isHomeRoute && (
        <div
          className="botanical-sprig botanical-sprig--bottom-right"
          style={{
            transform: `rotate(${(6 - pointerTilt.x * 5 - pointerTilt.y * 2.5).toFixed(2)}deg)`,
          }}
        >
          <svg viewBox="0 0 44 44" width="32" height="32" fill="none">
            <path
              d="M22 6C29 13 30 24 22 31C14 24 15 13 22 6Z"
              fill="#EC6A9B"
              fillOpacity="0.34"
            />
            <path
              d="M11 18C18 20 22 27 20 35C13 32 10 25 11 18Z"
              fill="#D92F75"
              fillOpacity="0.26"
            />
            <path
              d="M32 22C34 28 31 35 24 37C24 30 27 25 32 22Z"
              fill="#657C50"
              fillOpacity="0.34"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
