import { useEffect, useState } from 'react';
import './ScrollToTopButton.css';

interface ScrollToTopButtonProps {
  hidden?: boolean;
}

export function ScrollToTopButton({ hidden = false }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setVisible(window.scrollY > 300);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleClick = () => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  const isShown = visible && !hidden;

  return (
    <button
      type="button"
      className={`scroll-top-btn${isShown ? ' is-visible' : ''}`}
      onClick={handleClick}
      aria-label="Scroll back to top"
      title="Back to top"
      tabIndex={isShown ? 0 : -1}
      aria-hidden={!isShown || undefined}
    >
      <svg
        className="scroll-top-btn__icon"
        viewBox="0 0 20 20"
        width="18"
        height="18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M10 15.5V4.5M10 4.5L5.25 9.25M10 4.5L14.75 9.25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
