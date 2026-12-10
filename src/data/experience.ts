export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export const experienceHeader = {
  eyebrow: 'Experience & craft',
  headingStart: 'Career ',
  headingAccent: 'History',
  subtitle:
    '6+ years across industrial UX, health-tech, AI apps, e-commerce, and branding — each role a new layer of craft.',
};

export const toolGroups: string[][] = [
  ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator', 'HTML', 'CSS', 'Bootstrap'],
  [
    'User Research',
    'Wireframing',
    'Prototyping',
    'Responsive Design',
    'Visual Design',
    'Logo Design',
    'Brand Identity',
  ],
  ['Crocheting', 'String Art', 'Painting', 'Textured Art', 'Pottery'],
];

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'av-devs',
    company: 'AV DEVS Solutions',
    role: 'Senior Product & UI/UX Designer',
    period: 'Dec 2024 — Present',
    highlights: [
      'Led ideation and client brainstorming for HMI software enabling manual/auto integrity testing of HEPA filters in cleanrooms. Developed UI/UX for both the core HMI app and web-based admin panel.',
      'Designed comprehensive user flows, product pipelines, and dashboards in collaboration with clients, streamlining login, parameter checks, test execution, reporting, and multi-user mesh connectivity.',
    ],
  },
  {
    id: 'sidlabs',
    company: 'SidLabs™ LLP',
    role: 'User-Centric Design Specialist and Marketing Innovator',
    period: 'Oct 2023 — Dec 2024',
    highlights: [
      'Designed Chromodiversity tool for parents of neurodiverse children and those with DNA variations, including parent surveys, assessment reports, and interactive results pages to support early care.',
      'Built AI-driven applications with detailed wireframes, interactive prototypes, and mockups; collaborated with cross-functional teams to resolve pain points, reducing app crashes.',
    ],
  },
  {
    id: 'ethics-infotech',
    company: 'Ethics Infotech',
    role: 'Graphic / UI Designer',
    period: 'May 2023 — Aug 2023',
    highlights: [
      'Worked on visually appealing graphics for marketing materials, social media, and company websites.',
      'Designed e-commerce strategies for an online clothing retailer including optimizing advertisements and promotional communication; increased online sales.',
    ],
  },
  {
    id: 'friendly-it',
    company: 'Friendly It Solution',
    role: 'UI Designer',
    period: 'Jul 2020 — May 2023',
    highlights: [
      'Designed user interfaces for AI-integrated applications, including AI roleplay tools, agents, and learning module generators.',
      'Collaborated with developers to prototype and refine features, ensuring seamless responsive designs across devices.',
    ],
  },
  {
    id: 'numerator',
    company: 'Numerator',
    role: 'Associate Researcher',
    period: 'Dec 2019 — Jun 2020',
    highlights: [
      'Collected, organized, and analyzed large datasets to identify trends, patterns, and insights.',
    ],
  },
];
