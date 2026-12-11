import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
<<<<<<< HEAD
import { projectsIntro, projectsList } from '../data/projects';
=======
import { projectsList } from '../data/projects';
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import './Projects.css';

export function Projects() {
  const pageRef = useRef<HTMLElement | null>(null);
  const pdfScrollRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEditorialReveal(pageRef);

  const activeItem = activeIndex !== null ? projectsList[activeIndex] : null;
  const totalItems = projectsList.length;

  useEffect(() => {
    if (activeIndex === null) return;

    if (pdfScrollRef.current) {
      pdfScrollRef.current.scrollTop = 0;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % totalItems
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + totalItems) % totalItems
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, totalItems]);

  const showPrevious = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + totalItems) % totalItems
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % totalItems
    );
  };

  const activeOrientation =
    activeItem && activeItem.naturalWidth >= activeItem.naturalHeight
      ? 'landscape'
      : 'portrait';

  return (
    <section ref={pageRef} className="projects-page">
      <div className="container">
<<<<<<< HEAD
        <div className="projects-page__content">
          <p className="projects-page__intro" data-editorial-reveal="intro">
            {projectsIntro}
          </p>

          <div className="projects-grid">
=======
        <div className="projects-grid">
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
          {projectsList.map((item, index) => {
            const tileStyle = {
              '--tile-stagger': `${(index % 3) * 75}ms`,
              backgroundColor: item.tileBg ?? '#ffffff',
            } as CSSProperties;

            return (
              <div
                key={item.id}
                className="projects-grid__tile"
                data-editorial-reveal="tile"
                style={tileStyle}
              >
                <button
                  type="button"
                  className="projects-grid__trigger"
                  aria-label={`View ${item.title}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="projects-grid__image"
                    loading="lazy"
                  />
                </button>
                {item.videoUrl && (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-grid__behance-pill"
                    aria-label={`Open ${item.title} flow on Behance in a new tab`}
                  >
                    Behance Flow ↗
                  </a>
                )}
              </div>
            );
          })}
<<<<<<< HEAD
          </div>
=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
        </div>
      </div>

      {activeItem &&
        createPortal(
          <div
            className="projects-modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              className="projects-modal__close"
              aria-label="Close full view"
              onClick={() => setActiveIndex(null)}
            >
              ✕
            </button>

            <div
              className="projects-modal__stage"
              onClick={(event) => event.stopPropagation()}
            >
              {activeItem.kind === 'image' ? (
                <img
                  src={activeItem.coverImage}
                  alt={activeItem.title}
                  className={`projects-modal__image projects-modal__image--${activeOrientation}`}
                  style={
                    {
                      '--item-ratio':
                        activeItem.naturalWidth / activeItem.naturalHeight,
                    } as CSSProperties
                  }
                />
              ) : (
                <div
                  ref={pdfScrollRef}
                  className={`projects-modal__pdf-board ${
                    activeItem.kind === 'pdf-slides'
                      ? 'projects-modal__pdf-board--slides'
                      : activeItem.kind === 'image-scroll'
                        ? 'projects-modal__pdf-board--image-scroll'
                        : ''
                  }`}
                >
                  {(activeItem.pages ?? [activeItem.coverImage]).map(
                    (pageSrc, idx) => (
                      <img
                        key={idx}
                        src={pageSrc}
                        alt={
                          idx === 0
                            ? activeItem.title
                            : `${activeItem.title} page ${idx + 1}`
                        }
                        className="projects-modal__pdf-slice"
                        loading={idx < 2 ? 'eager' : 'lazy'}
                      />
                    )
                  )}
                </div>
              )}

              <div className="projects-modal__controls">
                <button
                  type="button"
                  className="projects-modal__nav"
                  aria-label="Previous project"
                  onClick={showPrevious}
                >
                  ←
                </button>
                <span className="projects-modal__counter">
                  {(activeIndex ?? 0) + 1} / {totalItems}
                </span>
                {activeItem.videoUrl && (
                  <a
                    href={activeItem.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects-modal__video-link"
                  >
                    {activeItem.videoLabel ?? 'Watch Flow ↗'}
                  </a>
                )}
                <button
                  type="button"
                  className="projects-modal__nav"
                  aria-label="Next project"
                  onClick={showNext}
                >
                  →
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
