import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';
import { handCraftItems, madeWithHandsIntro } from '../data/madeWithHands';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import './MadeWithHands.css';

export function MadeWithHands() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEditorialReveal(pageRef);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevModal = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + handCraftItems.length) % handCraftItems.length
    );
  }, []);

  const showNextModal = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % handCraftItems.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowLeft') {
        showPrevModal();
      } else if (e.key === 'ArrowRight') {
        showNextModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeModal, showPrevModal, showNextModal]);

  const activeItem =
    activeIndex !== null ? handCraftItems[activeIndex] : undefined;

  return (
    <section ref={pageRef} className="hands-page">
      <div className="container">
        <p className="hands-page__quote" data-editorial-reveal="quote">
          {madeWithHandsIntro}
        </p>

        <div className="hands-grid">
          {handCraftItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className="hands-grid__tile"
              data-editorial-reveal="tile"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${item.alt} full size`}
              style={
                {
                  '--item-aspect': `${item.naturalWidth} / ${item.naturalHeight}`,
                  '--tile-stagger': `${(index % 3) * 85}ms`,
                } as CSSProperties
              }
            >
              <img
                src={item.image}
                alt={item.alt}
                width={item.naturalWidth}
                height={item.naturalHeight}
                className="hands-grid__image"
                loading={index < 4 ? 'eager' : 'lazy'}
              />
            </button>
          ))}
        </div>
      </div>

      {activeItem &&
        createPortal(
          <div
            className="hands-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.alt}
            onClick={closeModal}
          >
            <button
              type="button"
              className="hands-modal__close"
              onClick={(e) => {
                e.stopPropagation();
                closeModal();
              }}
              aria-label="Close full image view"
            >
              ✕
            </button>

            <button
              type="button"
              className="hands-modal__nav hands-modal__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrevModal();
              }}
              aria-label="Previous artwork"
            >
              ←
            </button>

            <div
              className="hands-modal__stage"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                width={activeItem.naturalWidth}
                height={activeItem.naturalHeight}
                style={
                  {
                    '--item-aspect': `${activeItem.naturalWidth} / ${activeItem.naturalHeight}`,
                    '--item-ratio': activeItem.naturalWidth / activeItem.naturalHeight,
                  } as CSSProperties
                }
                className={`hands-modal__image ${
                  activeItem.naturalWidth >= activeItem.naturalHeight
                    ? 'hands-modal__image--landscape'
                    : 'hands-modal__image--portrait'
                }`}
              />
              <span className="hands-modal__counter">
                {(activeIndex ?? 0) + 1} / {handCraftItems.length}
              </span>
            </div>

            <button
              type="button"
              className="hands-modal__nav hands-modal__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                showNextModal();
              }}
              aria-label="Next artwork"
            >
              →
            </button>
          </div>,
          document.body
        )}
    </section>
  );
}
