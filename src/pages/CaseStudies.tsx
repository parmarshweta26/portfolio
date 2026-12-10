import { useRef } from 'react';
import { CaseStudyCard } from '../components/CaseStudyCard';
import { caseStudies, caseStudiesIntro } from '../data/caseStudies';
import { useEditorialReveal } from '../hooks/useEditorialReveal';
import './CaseStudies.css';

export function CaseStudies() {
  const pageRef = useRef<HTMLElement | null>(null);
  useEditorialReveal(pageRef);

  return (
    <section ref={pageRef} className="case-studies-page">
      <div className="container">
        <div className="case-studies-page__content">
          <p className="case-studies-page__intro" data-editorial-reveal="intro">
            {caseStudiesIntro}
          </p>

          <div className="case-studies-page__list">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.id} caseStudy={study} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
