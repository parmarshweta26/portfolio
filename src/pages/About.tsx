import { useRef, type CSSProperties } from 'react';
import { Footer } from '../components/Footer';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import {
  aboutBanner,
  educationEntries,
  storyChapters,
} from '../data/about';
import aboutChildhood from '../assets/images/about/about-childhood.jpg';
import aboutGrowingUp from '../assets/images/about/about-growing-up.jpg';
import aboutCovid from '../assets/images/about/about-covid.jpg';
import aboutNow from '../assets/images/about/about-now.jpg';
import arrowRight from '../assets/icons/about-arrow-right.svg';
import arrowLeft from '../assets/icons/about-arrow-left.svg';
import './About.css';

const storyArtMap: Record<string, { src: string; alt: string }> = {
  childhood: {
    src: aboutChildhood,
    alt: 'Child painting with paint-covered hands beside an easel',
  },
  'growing-up': {
    src: aboutGrowingUp,
    alt: 'Designer crocheting with a string art geometric artwork in the background',
  },
  covid: {
    src: aboutCovid,
    alt: 'Designer creating UI/UX wireframes and user flows on a desktop monitor',
  },
  now: {
    src: aboutNow,
    alt: 'Product designer presenting wireframes and interface flows at a studio desk',
  },
};

function ChapterIllustration({ id }: { id: string }) {
  const art = storyArtMap[id] ?? storyArtMap.now;

  return (
    <div className="story-art">
      <img src={art.src} alt={art.alt} className="story-art__img" />
    </div>
  );
}

export function About() {
  const pageRef = useRef<HTMLElement | null>(null);
  useEditorialReveal(pageRef);

  return (
    <>
      <section ref={pageRef} className="about-page">
        <div className="about-banner" data-editorial-reveal="banner">
          {/* Subtle selective botanical accents in empty outer banner corners */}
          <div className="about-botanical-accent about-botanical-accent--banner-top" aria-hidden="true">
            <span className="about-botanical-dot" />
            <svg className="about-botanical-petal" viewBox="0 0 24 24" width="16" height="16" fill="none">
              <path d="M12 2C16.5 6.8 17 14 12 19.5C7 14 7.5 6.8 12 2Z" fill="#EC6A9B" fillOpacity="0.45" />
            </svg>
          </div>

          <div className="container">
            <div className="about-banner__inner">
              <div className="eyebrow about-anim about-anim--eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                <span className="eyebrow__text">{aboutBanner.eyebrow}</span>
              </div>

              <h1 className="section-heading about-anim about-anim--heading">
                {aboutBanner.headingStart}
                <span className="section-heading__accent">
                  {aboutBanner.headingAccent}
                </span>
              </h1>

              <p className="about-banner__subtitle about-anim about-anim--subtitle">
                {aboutBanner.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="container about-content">
          {/* Very subtle floating dots in outer page whitespace, unobstructed */}
          <div className="about-botanical-accent about-botanical-accent--mid-left" aria-hidden="true">
            <span className="about-botanical-dot about-botanical-dot--soft" />
          </div>
          <div className="about-botanical-accent about-botanical-accent--mid-right" aria-hidden="true">
            <svg className="about-botanical-petal about-botanical-petal--reverse" viewBox="0 0 24 24" width="14" height="14" fill="none">
              <path d="M12 3C16 7 16.5 13.5 12 18.5C7.5 13.5 8 7 12 3Z" fill="#DCA0B1" fillOpacity="0.55" />
            </svg>
          </div>

          <section className="origin-section">
            <div className="about-section-head" data-editorial-reveal="head">
              <div className="eyebrow eyebrow--compact about-anim about-anim--eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                <span className="eyebrow__text">Origin story</span>
              </div>
              <h2 className="about-section-head__title about-anim about-anim--heading">
                How everything{' '}
                <span className="section-heading__accent">aligned</span>
              </h2>
            </div>

            <div className="story-list">
              {storyChapters.map((chapter) => {
                const isRightImage = chapter.imageSide === 'right';
                return (
                  <div
                    key={chapter.id}
                    className="story-step"
                    data-editorial-reveal="chapter"
                  >
                    <div
                      className={`story-row ${
                        isRightImage ? 'story-row--reverse' : ''
                      }`}
                    >
                      <div className="story-row__media">
                        <ChapterIllustration id={chapter.id} />
                      </div>

                      <div className="story-row__text">
                        <span className="story-badge">{chapter.badge}</span>
                        <h3 className="story-row__heading">
                          {chapter.accentFirst ? (
                            <>
                              <span
                                className={
                                  chapter.accentStyle === 'italic'
                                    ? 'story-accent--italic'
                                    : 'story-accent--bold'
                                }
                              >
                                {chapter.titleAccent}
                              </span>
                              <span>{chapter.titlePrefix}</span>
                            </>
                          ) : (
                            <>
                              <span>{chapter.titlePrefix}</span>
                              <span
                                className={
                                  chapter.accentStyle === 'italic'
                                    ? 'story-accent--italic'
                                    : 'story-accent--bold'
                                }
                              >
                                {chapter.titleAccent}
                              </span>
                            </>
                          )}
                        </h3>
                        <p className="story-row__body">{chapter.description}</p>
                      </div>
                    </div>

                    {chapter.arrowDirection === 'to-right' && (
                      <div className="story-arrow story-arrow--to-right" aria-hidden="true">
                        <img src={arrowRight} alt="" />
                      </div>
                    )}

                    {chapter.arrowDirection === 'to-left' && (
                      <div className="story-arrow story-arrow--to-left" aria-hidden="true">
                        <img src={arrowLeft} alt="" className="story-arrow__flip" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="education-section">
            <div className="about-section-head" data-editorial-reveal="head">
              <div className="eyebrow eyebrow--compact about-anim about-anim--eyebrow">
                <span className="eyebrow__line" aria-hidden="true" />
                <span className="eyebrow__text">Education &amp; training</span>
              </div>
              <h2 className="about-section-head__title about-anim about-anim--heading">
                How I <span className="section-heading__accent">Learned</span>
              </h2>
            </div>

            <div className="education-list" data-editorial-reveal="cards">
              {educationEntries.map((edu, index) => (
                <article
                  key={edu.id}
                  className="education-card"
                  style={
                    {
                      '--card-stagger': `${index * 115}ms`,
                    } as CSSProperties
                  }
                >
                  <div className="education-card__top-bar" aria-hidden="true" />
                  <div className="education-card__inner">
                    <div className="education-card__info">
                      <h3 className="education-card__title">{edu.title}</h3>
                      <p className="education-card__subtitle">{edu.subtitle}</p>
                    </div>
                    <span className="education-card__year">{edu.year}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <Footer />
    </>
  );
}
