import { Link } from 'react-router-dom';
import type { CaseStudy } from '../data/caseStudies';
import './CaseStudyCard.css';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export function CaseStudyCard({ caseStudy }: CaseStudyCardProps) {
  const detailPath = `/case-studies/${caseStudy.slug}`;

  return (
    <article className="case-study-card" data-editorial-reveal="card">
      <Link
        to={detailPath}
        className="case-study-card__media"
        aria-label={`Open ${caseStudy.title} case study`}
      >
        {caseStudy.coverImage ? (
          <img
            src={caseStudy.coverImage}
            alt={caseStudy.title}
            className="case-study-card__image"
          />
        ) : (
          <div className="case-study-card__placeholder" aria-hidden="true" />
        )}
      </Link>

      <div className="case-study-card__body">
        <div className="case-study-card__header">
          <h2 className="case-study-card__title">
            <Link to={detailPath}>{caseStudy.title}</Link>
          </h2>
          <p className="case-study-card__category">{caseStudy.category}</p>
        </div>

        <p className="case-study-card__description">
          {caseStudy.shortDescription}
        </p>

        <Link to={detailPath} className="case-study-card__cta">
          View Project
        </Link>
      </div>
    </article>
  );
}
