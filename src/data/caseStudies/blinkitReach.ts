import type { CaseStudy } from '../caseStudyTypes';
import { sortGlobImages } from './utils';
import coverImage from '../../assets/images/case-studies/thumbnails/blinkit-reach.jpg';

const pdfPages = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../../assets/images/case-studies/blinkit-reach/slice-*.webp',
    { eager: true }
  )
);

export const blinkitReachStudy: CaseStudy = {
  id: 'case-study-blinkit-reach',
  slug: 'blinkit-reach',
  title: 'Blinkit Reach',
  category: 'UX CASE STUDY | BLINKIT FEATURE DESIGN',
  shortDescription:
    "Blinkit's existing multi-store split works within a 2–3 km radius, then hits a dead end on local stock-outs. Blinkit Reach picks up where the current system ends with opt-in extended delivery, scheduled batches, and parent–child order architecture.",
  coverImage,
  role: 'UX Designer',
  tools: ['Figma', 'Design Thinking', 'User Research', 'System Architecture'],
  timeline: 'iOS · Android · Feature Concept',
  pdfPages,
};
