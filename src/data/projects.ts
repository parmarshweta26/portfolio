import { sortGlobImages } from './caseStudies/utils';
import blendHealthCover from '../assets/images/projects/01-blendhealth/cover.webp';
import careBridgeCover from '../assets/images/projects/02-carebridge/cover.webp';
import veyraCover from '../assets/images/projects/04-veyra/cover.webp';
import mediVaultCover from '../assets/images/projects/05-medivault/cover.webp';
import nexoraImg from '../assets/images/projects/06-nexora.png';
import proficiencyImg from '../assets/images/projects/07-proficiency.jpg';
import innovativeSolutionsImg from '../assets/images/projects/08-innovative-solutions.jpg';
import irctcCover from '../assets/images/projects/09-irctc-redesign/page-01.webp';
import theConicalsImg from '../assets/images/projects/12-theconicals.jpg';
import healthyBowlImg from '../assets/images/projects/13-healthy-bowl.jpg';
import g3niusCover from '../assets/images/projects/14-g3nius/cover.webp';
import g3niusFull from '../assets/images/projects/14-g3nius/full.jpg';
import kebtogoImg from '../assets/images/projects/16-kebtogo.jpg';
import aboodBurgerImg from '../assets/images/projects/19-abood-burger.jpg';
import pizzaRushImg from '../assets/images/projects/20-pizza-rush.jpg';
import acantiaCardImg from '../assets/images/projects/21-acantia-card.jpg';
import pitchTabletImg from '../assets/images/projects/22-pitch-tablet.jpg';
import newsPostImg from '../assets/images/projects/23-news-post.jpg';
import nexusCardImg from '../assets/images/projects/24-nexus-card.jpg';
import ancientGreekImg from '../assets/images/projects/25-ancient-greek-sculpture.jpg';
import parallaxImg from '../assets/images/projects/26-parallax-animation.jpg';

const blendHealthSlices = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../assets/images/projects/01-blendhealth/slice-*.webp',
    { eager: true }
  )
);

const careBridgeSlices = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../assets/images/projects/02-carebridge/slice-*.webp',
    { eager: true }
  )
);

const veyraSlices = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../assets/images/projects/04-veyra/slice-*.webp',
    { eager: true }
  )
);

const mediVaultSlices = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../assets/images/projects/05-medivault/slice-*.webp',
    { eager: true }
  )
);

const irctcPages = sortGlobImages(
  import.meta.glob<{ default: string }>(
    '../assets/images/projects/09-irctc-redesign/page-*.webp',
    { eager: true }
  )
);

export type ProjectKind = 'pdf-scroll' | 'pdf-slides' | 'image' | 'image-scroll';

export interface ProjectItem {
  id: string;
  order: number;
  title: string;
  subtitle?: string;
  kind: ProjectKind;
  coverImage: string;
  naturalWidth: number;
  naturalHeight: number;
  pages?: string[];
  /** Optional surface backdrop color inside uniform 10:7 grid boxes */
  tileBg?: string;
  /** Optional Behance / prototype flow video URL opened from the project modal */
  videoUrl?: string;
  videoLabel?: string;
}

<<<<<<< HEAD
export const projectsIntro =
  'Selected web experiences, product interfaces, and brand systems shaped through curiosity, structure, and an eye for subtle detail.';

=======
>>>>>>> e6ed42eda7485d9feb3213a09e160488ce399fc0
export const projectsList: ProjectItem[] = [
  {
    id: 'project-01-blendhealth',
    order: 1,
    title: 'BlendHealth — Telehealth Web Design',
    kind: 'pdf-scroll',
    coverImage: blendHealthCover,
    naturalWidth: 1600,
    naturalHeight: 813,
    pages: blendHealthSlices,
    tileBg: '#ffffff',
  },
  {
    id: 'project-02-carebridge',
    order: 2,
    title: 'CareBridge Digital — Healthcare Growth Agency',
    kind: 'pdf-scroll',
    coverImage: careBridgeCover,
    naturalWidth: 1656,
    naturalHeight: 1035,
    pages: careBridgeSlices,
    tileBg: '#edf2f7',
  },
  {
    id: 'project-03-ancient-greek-sculpture',
    order: 3,
    title: 'Ancient Greek Sculpture — Museum Landing Experience',
    kind: 'image',
    coverImage: ancientGreekImg,
    naturalWidth: 1024,
    naturalHeight: 665,
    tileBg: '#000000',
    videoUrl:
      'https://www.behance.net/gallery/199847391/Ancient-Greek-Sculpture',
    videoLabel: 'View Flow on Behance ↗',
  },
  {
    id: 'project-04-veyra',
    order: 4,
    title: 'VEYRA — Cold-Chain Data Loggers',
    kind: 'pdf-scroll',
    coverImage: veyraCover,
    naturalWidth: 1656,
    naturalHeight: 1087,
    pages: veyraSlices,
    tileBg: '#ffffff',
  },
  {
    id: 'project-05-medivault',
    order: 5,
    title: 'MediVault — Narcotics Safe Storage E-Commerce',
    kind: 'pdf-scroll',
    coverImage: mediVaultCover,
    naturalWidth: 1600,
    naturalHeight: 950,
    pages: mediVaultSlices,
    tileBg: '#ffffff',
  },
  {
    id: 'project-06-parallax-animation',
    order: 6,
    title: 'Parallax Animation — Start Your Journey',
    kind: 'image',
    coverImage: parallaxImg,
    naturalWidth: 940,
    naturalHeight: 788,
    tileBg: '#0b1413',
    videoUrl: 'https://www.behance.net/gallery/200905441/Parallax-animation',
    videoLabel: 'View Flow on Behance ↗',
  },
  {
    id: 'project-07-nexora',
    order: 7,
    title: 'Nexora — Event Booking & Forecast Dashboard',
    kind: 'image',
    coverImage: nexoraImg,
    naturalWidth: 1024,
    naturalHeight: 576,
    tileBg: '#e4e4e6',
  },
  {
    id: 'project-08-proficiency',
    order: 8,
    title: 'Proficiency — Technical Talent Assessment SaaS',
    kind: 'image',
    coverImage: proficiencyImg,
    naturalWidth: 1024,
    naturalHeight: 665,
    tileBg: '#cedbff',
    videoUrl:
      'https://www.behance.net/gallery/207862953/Proficiency-Talent-Assessment-Platform',
    videoLabel: 'View Flow on Behance ↗',
  },
  {
    id: 'project-09-innovative-solutions',
    order: 9,
    title: 'Innovative Solutions — Digital Agency Concept',
    kind: 'image',
    coverImage: innovativeSolutionsImg,
    naturalWidth: 1024,
    naturalHeight: 671,
    tileBg: '#000000',
    videoUrl:
      'https://www.behance.net/gallery/207486537/Interactive-Hero-Page',
    videoLabel: 'View Flow on Behance ↗',
  },
  {
    id: 'project-10-theconicals',
    order: 10,
    title: 'TheConicals — Ice-Cream House Mobile App',
    kind: 'image',
    coverImage: theConicalsImg,
    naturalWidth: 1024,
    naturalHeight: 768,
    tileBg: '#1e1e1e',
  },
  {
    id: 'project-11-healthy-bowl',
    order: 11,
    title: 'Healthy Bowl — Brand & Packaging Mockup',
    kind: 'image',
    coverImage: healthyBowlImg,
    naturalWidth: 1024,
    naturalHeight: 1024,
    tileBg: '#ebebec',
  },
  {
    id: 'project-12-g3nius',
    order: 12,
    title: 'G3NIUS — Video Editing Suite Landing Page',
    kind: 'image-scroll',
    coverImage: g3niusCover,
    naturalWidth: 842,
    naturalHeight: 704,
    pages: [g3niusFull],
    tileBg: '#0c0811',
  },
  {
    id: 'project-13-irctc-redesign',
    order: 13,
    title: 'IRCTC App Redesign — Train Booking Flow',
    kind: 'pdf-slides',
    coverImage: irctcCover,
    naturalWidth: 1684,
    naturalHeight: 1190,
    pages: irctcPages,
    tileBg: '#f6dfcb',
  },
  {
    id: 'project-14-kebtogo',
    order: 14,
    title: 'Kebtogo — Fresh Kebab Packaging Design',
    kind: 'image',
    coverImage: kebtogoImg,
    naturalWidth: 756,
    naturalHeight: 1024,
    tileBg: '#ffffff',
  },
  {
    id: 'project-15-abood-burger',
    order: 15,
    title: 'Abood Burger — Brand Bag Packaging',
    kind: 'image',
    coverImage: aboodBurgerImg,
    naturalWidth: 756,
    naturalHeight: 1024,
    tileBg: '#e9e8e6',
  },
  {
    id: 'project-16-pizza-rush',
    order: 16,
    title: 'Pizza Rush — Delivery Box Packaging',
    kind: 'image',
    coverImage: pizzaRushImg,
    naturalWidth: 1024,
    naturalHeight: 685,
    tileBg: '#c0c0c0',
  },
  {
    id: 'project-17-acantia-card',
    order: 17,
    title: 'Acantia Union Concept — Identity Card',
    kind: 'image',
    coverImage: acantiaCardImg,
    naturalWidth: 1024,
    naturalHeight: 768,
    tileBg: '#d9d9d9',
  },
  {
    id: 'project-18-pitch-tablet',
    order: 18,
    title: 'Pitch — Win More Deals Web Concept',
    kind: 'image',
    coverImage: pitchTabletImg,
    naturalWidth: 1024,
    naturalHeight: 768,
    tileBg: '#040404',
  },
  {
    id: 'project-19-news-post',
    order: 19,
    title: 'NEWS.POST — Multilingual News App UI',
    kind: 'image',
    coverImage: newsPostImg,
    naturalWidth: 682,
    naturalHeight: 1024,
    tileBg: '#8db0b2',
  },
  {
    id: 'project-20-nexus-card',
    order: 20,
    title: 'NEXUS Valuation & Consultants — Business Card',
    kind: 'image',
    coverImage: nexusCardImg,
    naturalWidth: 1024,
    naturalHeight: 1024,
    tileBg: '#dadada',
  },
];
