import type { CaseStudy } from '../caseStudyTypes';
import { sortGlobImages } from './utils';
import coverImage from '../../assets/images/case-studies/thumbnails/gpay-expense-tracker.jpg';

const pdfPages = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../../assets/images/case-studies/gpay-expense-tracker/slice-*.webp',
    { eager: true }
  )
);

export const gpayExpenseTrackerStudy: CaseStudy = {
  id: 'case-study-gpay-expense-tracker',
  slug: 'gpay-expense-tracker',
  title: 'Google Pay Expense Tracker',
  category: 'FINTECH | GOOGLE PAY FEATURE DESIGN',
  shortDescription:
    'Introducing a feature inside Google Pay that enables users to create personalized expense categories, tag UPI payments inline or after payment, and track spending effectively in real time.',
  coverImage,
  role: 'UX / UI Designer',
  tools: ['Figma', 'User Research', 'Wireframing', 'Prototyping'],
  timeline: 'iOS · Android · Feature Design',
  pdfPages,
};
