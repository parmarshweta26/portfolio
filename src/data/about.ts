export interface StoryChapter {
  id: string;
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  accentStyle: 'italic' | 'bold';
  accentFirst?: boolean;
  description: string;
  imageSide: 'left' | 'right';
  arrowDirection?: 'to-right' | 'to-left';
}

export interface EducationEntry {
  id: string;
  title: string;
  subtitle: string;
  year: string;
}

export const aboutBanner = {
  eyebrow: 'About me',
  headingStart: 'The Designer ',
  headingAccent: 'Behind the Work',
  subtitle:
    'From childhood paintings to professional product design — my entire life has been one long creative project. I just found the medium that lets me make things people use every day.',
};

export const storyChapters: StoryChapter[] = [
  {
    id: 'childhood',
    badge: 'Childhood',
    titlePrefix: 'Born with ',
    titleAccent: 'paint in her hands',
    accentStyle: 'italic',
    description:
      'Before I could spell "design," I was filling pages with color. Paintings, sketches, little worlds made from imagination alone. Art wasn\'t something I learned — it was something I already was. Every surface was a canvas, every moment an opportunity to make something.',
    imageSide: 'left',
    arrowDirection: 'to-right',
  },
  {
    id: 'growing-up',
    badge: 'growing up',
    titlePrefix: 'Every medium, ',
    titleAccent: 'every form',
    accentStyle: 'bold',
    description:
      'Crocheting, 3D art, string art, mixed media — I tried everything I could reach. The medium never mattered. What mattered was making something from nothing. Each new form taught me a different way to see, to plan, to create with intention.',
    imageSide: 'right',
    arrowDirection: 'to-left',
  },
  {
    id: 'covid',
    badge: '2020 — covid',
    titlePrefix: 'The moment ',
    titleAccent: 'everything clicked',
    accentStyle: 'italic',
    description:
      "Lockdown gave me stillness, and in that stillness — UI/UX design found me. I could use every creative instinct I'd built my whole life to design things people actually use. It wasn't a pivot. It was recognition. The laptop became my new canvas.",
    imageSide: 'left',
    arrowDirection: 'to-right',
  },
  {
    id: 'now',
    badge: 'now — 6 years in',
    titlePrefix: 'was the path',
    titleAccent: 'All of it ',
    accentStyle: 'bold',
    accentFirst: true,
    description:
      'The paintings, the yarn, the 3D structures — they were never detours. They were training. Today I design apps and websites with the same joy I had as a child with a paintbrush. Nothing is wasted when you love creating.',
    imageSide: 'right',
  },
];

export const educationEntries: EducationEntry[] = [
  {
    id: 'bachelor',
    title: 'Bachelor of Engineering',
    subtitle: 'Electrical Engineering · Bits Edu Campus, Varnama',
    year: 'Graduated 2019',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design Specialization',
    subtitle: 'Weltec Institute, Vadodara',
    year: '2020',
  },
  {
    id: 'ncc',
    title: 'National Cadet Corps',
    subtitle: '2 Guj Naval Wing',
    year: '2019',
  },
];
