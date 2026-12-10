export interface CaseStudySection {
  id: string;
  heading: string;
  body: string[];
  image?: string;
  imageCaption?: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  /** Thumbnail image shown on /case-studies cards (369×477 portrait). */
  coverImage?: string;
  role?: string;
  tools?: string[];
  timeline?: string;
  overview?: string;
  /** Full untouched PDF pages rendered seamlessly top-to-bottom on /case-studies/:slug. */
  pdfPages?: string[];
  /** Optional structured narrative sections if not using full-page PDF slides. */
  sections?: CaseStudySection[];
}
