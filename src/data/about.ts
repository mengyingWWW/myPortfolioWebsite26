import type { CityKey } from './citySketches';

/**
 * All copy for the About page. Wrap words in *asterisks* to emphasise them (see Em.astro).
 */

export const aboutHero = {
  /** Transparent cut-out at 2× the 140px circle, made from public/images/about/avatar-portrait.png; the hatching behind it is drawn live. */
  portrait: { src: '/images/about/avatar-portrait.webp', alt: 'Portrait of Mengying Wang' },
  /** One entry per line. */
  headline: [
    'A UX designer & researcher',
    "who *starts with people* and *learns by making*, an architect's habit I now bring to AI products.",
  ],
  /** One entry per line. */
  bio: [
    'I used to design how people interact with *space*.',
    'Now I design how they interact with *interfaces*.',
  ],
  scrollHint: 'More about me',
  /** Bottom hint once the sundial has played (or been used). */
  nextHint: 'Education · Experience · Skills',
};

export type SundialStop = {
  /** Sketch drawn for this place (see src/data/citySketches.ts). */
  key: CityKey;
  place: string;
  /** Degrees north; sets the height of the sun's day arc. */
  latitude: number;
  /** The sun sweeps this window of the equinox day (solar time, hours) while the place is shown. */
  hours: [number, number];
  /** The scene's accessible name. */
  sceneLabel: string;
  /** Shown under the city selector; two or three lines at most. */
  caption: string;
};

export const sundial = {
  storyLabel: 'Places I have lived',
  /** Played in this order by the story. */
  stops: [
    {
      key: 'benxi',
      place: 'Benxi',
      latitude: 41.3,
      hours: [13.0, 16.8],
      sceneLabel: 'Hand-drawn sketch of Benxi: hills, smoking chimneys and a stopped clock on the factory, with the sun and their shadows',
      caption:
        'Home, where time seems to pause. A quiet place I carry with me, and the reason I design for people, not just products.',
    },
    {
      key: 'beijing',
      place: 'Beijing',
      latitude: 39.9,
      hours: [7.6, 10.8],
      sceneLabel: 'Line sketch of a Beijing hutong wall with a bicycle parked in front.',
      caption:
        'In architecture, I kept looking past the walls, to the people moving between them. Their stories drew me into human factors research, and then to HCI.',
    },
    {
      key: 'singapore',
      place: 'Singapore',
      latitude: 1.3,
      hours: [10.2, 13.8],
      sceneLabel: 'Hand-drawn sketch of Singapore: a tower and a palm tree with a coconut, under the midday sun',
      caption:
        'Under an almost vertical sun, I designed a space that never touches the ground, and began to imagine spaces that need no ground at all.',
    },
    {
      key: 'seattle',
      place: 'Seattle',
      latitude: 47.6,
      hours: [13.6, 17.2],
      sceneLabel: 'Hand-drawn sketch of Seattle: a mountain and pine trees with a crow on a tree, in the late-afternoon sun',
      caption:
        'Leaf shadows drift across my window as I learn to design the spaces people now spend their days in: the ones on their screens.',
    },
  ] satisfies SundialStop[],
};

export const sectionLabels = {
  education: 'Education',
  experience: 'Experience',
  skills: 'Skills',
};

/** One labelled line of content. Separate list items with " / ". */
export type Field = { label: string; value: string };

export const education: { school: string; fields: Field[] }[] = [
  {
    school: 'University of Washington',
    fields: [
      { label: 'Degree', value: 'Master of Science in Human Centered Design & Engineering' },
      { label: 'Year', value: '2025.9 – 2027.6 (Expected)' },
      {
        label: 'Relevant Courses',
        value:
          'User Centered Design / Usability Studies / Computational Concepts in HCDE / Experimental Research Methods / Qualitative Research Methods',
      },
    ],
  },
  {
    school: 'Tsinghua University',
    fields: [
      { label: 'Degree', value: 'Bachelor of Engineering in Architecture' },
      { label: 'Year', value: '2020.9 – 2025.6' },
      { label: 'Relevant Courses', value: 'Design Studio / Media Programming / Interactive Design' },
      { label: 'Distinctions', value: 'Graduated with top 10% ranking / Tsinghua Overall Excellence Scholarship' },
    ],
  },
];

export const experience: { org: string; role: string; year: string }[] = [
  { org: 'IDEA Enterprises', role: 'UX / Product Designer Intern', year: '2026.6 – 2026.9' },
  { org: 'Colleague.AI', role: 'UX Researcher · Industry-Sponsored Course Project', year: '2026.1 – 2026.3' },
  { org: 'City University of Hong Kong · KnowVis Lab', role: 'UX Researcher Intern', year: '2025.6 – 2025.12' },
  { org: 'NetEase Games', role: 'UX / Product Designer Intern', year: '2024.6 – 2024.9' },
  { org: 'Tsinghua Future Lab', role: 'UX / Product Designer Intern', year: '2023.6 – 2023.9' },
];

/** Items render joined with " / ". */
export const skills: { label: string; items: string[] }[] = [
  {
    label: 'UX Design',
    items: ['Interaction Design', 'Prototyping', 'Responsive Design', 'Design Systems', 'Information Architecture'],
  },
  {
    label: 'UX Research',
    items: ['User Interviews', 'Usability Testing', 'Mixed Methods', 'Eye Tracking', 'A/B Testing', 'Data Analysis'],
  },
  {
    label: 'AI Product Design',
    items: ['Generative AI', 'AI Agents & Automation', 'Human-AI Interaction', 'LLM-powered Workflows'],
  },
  { label: 'Vibe Coding', items: ['Claude Code', 'Cursor', 'Figma Make', 'Lovable', 'Bolt'] },
  {
    label: 'Tools',
    items: ['Figma', 'Framer', 'Adobe Suite', 'Rhino', 'Blender', 'HTML & CSS', 'JavaScript', 'Python'],
  },
];
