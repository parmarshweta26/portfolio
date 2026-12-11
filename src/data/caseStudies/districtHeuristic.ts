import type { CaseStudy } from '../caseStudyTypes';
import { sortGlobImages } from './utils';
import coverImage from '../../assets/images/case-studies/thumbnails/district-heuristic.jpg';

const pdfPages = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../../assets/images/case-studies/district-heuristic-evaluation/slice-*.webp',
    { eager: true }
  )
);

export const districtHeuristicStudy: CaseStudy = {
  id: 'case-study-district-heuristic',
  slug: 'district-heuristic-evaluation',
  title: 'Heuristic Evaluation of District App',
  category: 'UX AUDIT | NIELSEN USABILITY HEURISTICS',
  shortDescription:
    "Usability evaluation of Zomato's District event, dining, and movie ticket booking platform against Jakob Nielsen's 10 Usability Heuristics — examining what works well alongside targeted fixes.",
  coverImage,
  role: 'UX Designer',
  tools: ['Figma', "Nielsen's 10 Heuristics", 'Usability Audit'],
  timeline: 'iOS · Android · Heuristic Evaluation',
  pdfPages,
};
