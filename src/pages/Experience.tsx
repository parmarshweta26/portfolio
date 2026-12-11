import { useRef, type CSSProperties } from 'react';
import { Footer } from '../components/Footer';
import {
  experienceEntries,
  experienceHeader,
  toolGroups,
} from '../data/experience';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import timelineDot from '../assets/icons/timeline-dot.svg';
import './Experience.css';

export function Experience() {
  const pageRef = useRef<HTMLElement | null>(null);
  useEditorialReveal(pageRef);

  return (
    <>
      <section ref={pageRef} className="experience-page">
        <div className="experience-banner">
          <div className="container">
            <div className="experience-header" data-editorial-reveal="exp-header">
              <div className="experience-header__left">
                <div className="eyebrow about-anim about-anim--eyebrow">
                  <span className="eyebrow__line" aria-hidden="true" />
                  <span className="eyebrow__text">{experienceHeader.eyebrow}</span>
                </div>

                <h1 className="section-heading about-anim about-anim--heading">
                  {experienceHeader.headingStart}
                  <span className="section-heading__accent">
                    {experienceHeader.headingAccent}
                  </span>
                </h1>

                <p className="experience-header__subtitle about-anim about-anim--subtitle">
                  {experienceHeader.subtitle}
                </p>
              </div>

              {/* View Resume button temporarily commented out
              <div className="experience-header__actions about-anim about-anim--action">
                {siteConfig.resumeUrl ? (
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-button"
                  >
                    View Resume
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      className="resume-button"
                      onClick={() => setResumeNotice((prev) => !prev)}
                    >
                      View Resume
                    </button>
                    {resumeNotice && (
                      <span className="resume-notice">
                        Resume PDF will be linked once uploaded.
                      </span>
                    )}
                  </>
                )}
              </div>
              */}
            </div>
          </div>
        </div>

        <div className="container">
          <div className="experience-body">
            <aside
              className="tools-card"
              aria-label="Tools and craft"
              data-editorial-reveal="tools"
            >
              <h2 className="tools-card__title">Tools &amp; Craft</h2>
              <div className="tools-card__groups">
                {toolGroups.map((group, groupIdx) => (
<<<<<<< HEAD
                  <div key={group.title} className="tools-card__section">
                    <h3 className="tools-card__group-title">{group.title}</h3>
                    <div className="tools-card__group">
                      {group.items.map((item, itemIdx) => (
                        <span
                          key={item}
                          className="tools-card__pill"
                          style={
                            {
                              '--pill-stagger': `${Math.min(480, (groupIdx * 4 + itemIdx) * 28)}ms`,
                            } as CSSProperties
                          }
                        >
                          {item}
                        </span>
                      ))}
                    </div>
=======
                  <div key={groupIdx} className="tools-card__group">
                    {group.map((item, itemIdx) => (
                      <span
                        key={item}
                        className="tools-card__pill"
                        style={
                          {
                            '--pill-stagger': `${Math.min(480, (groupIdx * 4 + itemIdx) * 32)}ms`,
                          } as CSSProperties
                        }
                      >
                        {item}
                      </span>
                    ))}
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
                  </div>
                ))}
              </div>
            </aside>

            <div className="timeline">
              {experienceEntries.map((entry) => (
                <article
                  key={entry.id}
                  className="timeline-item"
                  data-editorial-reveal="timeline"
                >
                  <div className="timeline-item__rail" aria-hidden="true">
                    <img
                      src={timelineDot}
                      alt=""
                      className="timeline-item__dot"
                    />
                  </div>

                  <div className="timeline-item__content">
                    <div className="timeline-item__top">
                      <div className="timeline-item__identity">
                        <h2 className="timeline-item__company">
                          {entry.company}
                        </h2>
                        <p className="timeline-item__role">{entry.role}</p>
                      </div>
                      <span className="timeline-item__period">
                        {entry.period}
                      </span>
                    </div>

                    <ul className="timeline-item__highlights">
                      {entry.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
