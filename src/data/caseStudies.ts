import type { CaseStudy } from './caseStudyTypes';
import { blinkitReachStudy } from './caseStudies/blinkitReach';
import { gpayExpenseTrackerStudy } from './caseStudies/gpayExpenseTracker';
import { districtHeuristicStudy } from './caseStudies/districtHeuristic';

export type { CaseStudy, CaseStudySection } from './caseStudyTypes';

export const caseStudiesIntro =
  'Heads up! These case studies are a bit lengthy. I share a lot about my approach and design thinking. Not a ton of pictures, but hopefully plenty of insights. Thanks for stopping by—I hope you find something useful.';

/**
 * Add new case studies to this array.
 * Every entry automatically renders on /case-studies and gets its own route at /case-studies/:slug.
 */
export const caseStudies: CaseStudy[] = [
  districtHeuristicStudy,
  blinkitReachStudy,
  gpayExpenseTrackerStudy,
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}
