import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BougainvilleaHeroAnimation,
  type BloomPhase,
} from '../components/BougainvilleaHeroAnimation';
import { BougainvilleaBranch3D } from '../components/bougainvillea3d/BougainvilleaBranch3D';
import { siteConfig } from '../data/siteConfig';
import './Home.css';

interface HomeProps {
  playIntroOnMount?: boolean;
  onIntroCoveringChange?: (covering: boolean) => void;
}

export function Home({
  playIntroOnMount = true,
  onIntroCoveringChange,
}: HomeProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [runId, setRunId] = useState(1);
  const [skipRequested, setSkipRequested] = useState(() => !playIntroOnMount);
  const [instantMount, setInstantMount] = useState(() => !playIntroOnMount);
  const [textEntered, setTextEntered] = useState(false);
  const [phase, setPhase] = useState<BloomPhase>(() =>
    playIntroOnMount ? 'opening' : 'settled'
  );

  const isRevealed = phase === 'reveal' || phase === 'settled';
  const isSettled = phase === 'settled';
  const shouldAnimateText = isRevealed && textEntered;

  useEffect(() => {
    onIntroCoveringChange?.(!isRevealed);
  }, [isRevealed, onIntroCoveringChange]);

  useEffect(() => {
    return () => {
      onIntroCoveringChange?.(false);
    };
  }, [onIntroCoveringChange]);

  // Trigger editorial text reveal once visible (on petal reveal or direct route arrival)
  useEffect(() => {
    if (!isRevealed) return;
    const rafId = requestAnimationFrame(() => {
      setTextEntered(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [isRevealed, runId]);

  // Subtle ambient pointer micro-depth balancing the 3D bougainvillea branch
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const handleMove = (e: MouseEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      targetX = (e.clientX / vw - 0.5) * -7;
      targetY = (e.clientY / vh - 0.5) * -5;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      heroEl.style.setProperty('--hero-px', `${curX.toFixed(2)}px`);
      heroEl.style.setProperty('--hero-py', `${curY.toFixed(2)}px`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSkip = () => {
    setInstantMount(false);
    setSkipRequested(true);
    setPhase('settled');
    setTextEntered(true);
  };

  const handleReplay = () => {
    setInstantMount(false);
    setSkipRequested(false);
    setTextEntered(false);
    setPhase('opening');
    setRunId((id) => id + 1);
  };

  const locationClean = siteConfig.heroLocation.replace('✦', '').trim();
  const hasLocationSparkle = siteConfig.heroLocation.includes('✦');
  const ctaClean = siteConfig.heroCtaText.replace('→', '').trim();
  const hasCtaArrow = siteConfig.heroCtaText.includes('→');

  return (
    <section
      ref={heroRef}
      className={`home-hero${isRevealed ? ' is-revealed' : ''}${
        shouldAnimateText ? ' is-text-entered' : ''
      }${isSettled ? ' is-settled' : ''}${skipRequested ? ' is-skipped' : ''}${
        instantMount ? ' is-instant' : ''
      }`}
    >
      <div className="home-hero__art" aria-hidden="true">
        <BougainvilleaBranch3D
          startGrowth={isRevealed}
          growthRunId={runId}
          instantComplete={skipRequested}
        />
      </div>

      <div className="container home-hero__container">
        <div className="home-hero__left">
          <div className="eyebrow home-hero__reveal-item home-hero__reveal-item--1">
            <span className="eyebrow__line" aria-hidden="true" />
            <span className="eyebrow__text">{siteConfig.heroEyebrow}</span>
          </div>

          <h1 className="home-hero__name home-hero__reveal-item home-hero__reveal-item--2">
            <span className="home-hero__name-mask">
              <span className="home-hero__name-first">
                {siteConfig.heroNameFirst}
              </span>
            </span>
            <span className="home-hero__name-mask">
              <span className="home-hero__name-last">
                {siteConfig.heroNameLast}
              </span>
            </span>
          </h1>

          <p className="home-hero__subtitle home-hero__reveal-item home-hero__reveal-item--3">
            {siteConfig.heroSubtitle}
          </p>
          <p className="home-hero__location home-hero__reveal-item home-hero__reveal-item--4">
            <span className="home-hero__location-text">{locationClean}</span>
            {hasLocationSparkle && (
              <span className="home-hero__sparkle" aria-hidden="true">
                ✦
              </span>
            )}
          </p>

          <Link
            to="/case-studies"
            className="home-hero__cta home-hero__reveal-item home-hero__reveal-item--5"
          >
            <span>{ctaClean}</span>
            {hasCtaArrow && (
              <span className="home-hero__cta-arrow" aria-hidden="true">
                →
              </span>
            )}
          </Link>
        </div>
      </div>

      <BougainvilleaHeroAnimation
        runId={runId}
        skipRequested={skipRequested}
        onPhaseChange={setPhase}
      />

      <div className="home-hero__controls">
        {!isSettled ? (
          <button
            type="button"
            className="home-hero__control-btn"
            onClick={handleSkip}
          >
            Skip intro →
          </button>
        ) : (
          <button
            type="button"
            className="home-hero__control-btn home-hero__control-btn--replay"
            onClick={handleReplay}
          >
            ✿ Replay bloom
          </button>
        )}
      </div>
    </section>
  );
}
