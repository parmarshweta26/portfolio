import { useEffect, type RefObject } from 'react';

/**
 * Triggers a smooth, once-per-visit scroll entrance animation (`.is-in-view`)
 * on all `[data-editorial-reveal]` elements inside `rootRef`.
 */
export function useEditorialReveal(
  rootRef: RefObject<HTMLElement | null>,
  resetKey?: string
) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof window === 'undefined') return;

    const targets = Array.from(
      root.querySelectorAll<HTMLElement>('[data-editorial-reveal]')
    );
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-in-view'));
      return;
    }

    // Clear previous state if route slug changed cleanly inside the same mounted component
    if (resetKey !== undefined) {
      targets.forEach((el) => el.classList.remove('is-in-view'));
    }

    let observer: IntersectionObserver | null = null;

    const rafId = requestAnimationFrame(() => {
      const vh = window.innerHeight || 800;

      // Immediately reveal items already within or above the initial viewport after paint frame
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('is-in-view');
        }
      });

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add('is-in-view');
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );

      targets.forEach((el) => {
        if (!el.classList.contains('is-in-view')) {
          observer?.observe(el);
        }
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [rootRef, resetKey]);
}
