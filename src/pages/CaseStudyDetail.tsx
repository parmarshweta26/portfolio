import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { caseStudies, getCaseStudyBySlug } from '../data/caseStudies';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import './CaseStudyDetail.css';

export function CaseStudyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? getCaseStudyBySlug(slug) : undefined;
  const articleRef = useRef<HTMLElement | null>(null);
  useEditorialReveal(articleRef, slug);

  if (!study) {
    return (
      <>
        <section className="case-detail case-detail--empty">
          <div className="container case-detail__container">
            <Link to="/case-studies" className="case-detail__back">
              ← Back to Case Studies
            </Link>
            <h1 className="section-heading">Case study not found</h1>
            <p className="case-detail__lead">
              The requested case study could not be found. Browse all case
              studies from the Selected Work section.
            </p>
          </div>
        </section>
        <Footer />
      </>
    );
  }

  const currentIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const previousStudy =
    currentIndex > 0 ? caseStudies[currentIndex - 1] : undefined;
  const nextStudy =
    currentIndex >= 0 && currentIndex < caseStudies.length - 1
      ? caseStudies[currentIndex + 1]
      : undefined;

  return (
    <>
      <article ref={articleRef} className="case-detail">
        <div className="container case-detail__container">
          <div className="case-detail__topbar" data-editorial-reveal="topbar">
            <Link to="/case-studies" className="case-detail__back">
              ← Back to Case Studies
            </Link>
          </div>

          {study.pdfPages && study.pdfPages.length > 0 ? (
            <div
              className="case-detail__pdf-board"
              aria-label={study.title}
              data-editorial-reveal="board"
            >
              {study.pdfPages.map((pageSrc, idx) => (
                <img
                  key={idx}
                  src={pageSrc}
                  alt={idx === 0 ? `${study.title} case study` : ''}
                  className="case-detail__pdf-slice"
                  loading={idx < 2 ? 'eager' : 'lazy'}
                />
              ))}
            </div>
          ) : (
            <>
              <header
                className="case-detail__header"
                data-editorial-reveal="detail-header"
              >
                <div className="eyebrow about-anim about-anim--eyebrow">
                  <span className="eyebrow__line" aria-hidden="true" />
                  <span className="eyebrow__text">{study.category}</span>
                </div>

                <h1 className="section-heading about-anim about-anim--heading">
                  {study.title}
                </h1>
                <p className="case-detail__lead about-anim about-anim--subtitle">
                  {study.shortDescription}
                </p>
              </header>

              {study.overview && (
                <section
                  className="case-detail__section"
                  data-editorial-reveal="detail-section"
                >
                  <h2 className="case-detail__section-heading">Overview</h2>
                  <p className="case-detail__paragraph">{study.overview}</p>
                </section>
              )}

              {study.sections?.map((section) => (
                <section
                  key={section.id}
                  className="case-detail__section"
                  data-editorial-reveal="detail-section"
                >
                  <h2 className="case-detail__section-heading">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph, idx) => (
                    <p key={idx} className="case-detail__paragraph">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </>
          )}

          <nav
            className="case-detail__pager"
            aria-label="Case study pagination"
            data-editorial-reveal="pager"
          >
            <div>
              {previousStudy && (
                <Link
                  to={`/case-studies/${previousStudy.slug}`}
                  className="case-detail__pager-link"
                >
                  <span className="case-detail__pager-eyebrow">Previous</span>
                  <span className="case-detail__pager-title">
                    ← {previousStudy.title}
                  </span>
                </Link>
              )}
            </div>
            <div className="case-detail__pager-next">
              {nextStudy && (
                <Link
                  to={`/case-studies/${nextStudy.slug}`}
                  className="case-detail__pager-link"
                >
                  <span className="case-detail__pager-eyebrow">Next</span>
                  <span className="case-detail__pager-title">
                    {nextStudy.title} →
                  </span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </article>

      <Footer />
    </>
  );
}
