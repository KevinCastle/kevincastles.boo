/**
 * Contenido de prueba de la home, sacado del canvas "Portafolio — Home".
 * Se reemplaza por el contenido de Atril en el paso de integración.
 * Los textos entre corchetes son placeholders pendientes (ver HANDOFF.md).
 */
import type {
  Activity,
  Experience,
  Favorite,
  Profile,
  Project,
  StackGroup,
  Uses,
  Weather,
} from './types';
import deskPhoto from '../assets/images/desk-keyboard.webp';

export const profile: Profile = {
  name: 'Kevin Castillo',
  greeting: "Hi, I'm Kevin.",
  summary: [
    { text: 'Frontend engineer in ' },
    { text: 'Santiago, Chile', highlight: true },
    { text: '. I build design systems, Smart TV apps and fast, accessible web apps at ' },
    // TODO: en el diseño es un link; falta confirmar la URL del sitio de Zapping.
    { text: 'Zapping', highlight: true },
    { text: '.' },
  ],
  location: 'Santiago, Chile',
  timeZone: 'America/Santiago',
  github: 'https://github.com/KevinCastle',
  githubLogin: 'KevinCastle',
  linkedin: 'https://linkedin.com/in/kevincastillo-dev',
  email: 'kevcastlesboo@gmail.com',
  // TODO: agregar el PDF generado con RenderCV.
  cvUrl: '/cv/kevin-castillo-cv.pdf',
  status: 'open to opportunities',
  codingSince: 2015,
  codingSinceNote: 'From a freeCodeCamp meetup to leading frontend.',
};

export const experience: Experience[] = [
  {
    company: 'Zapping',
    role: 'Frontend Engineer',
    start: 'Aug 2024',
    end: 'Now',
    open: true,
    achievements: [
      'Built the design system, published as a versioned npm package and used across internal tools and customer-facing products.',
      'Led the migration from monolithic MVC templates to micro-frontend SPAs with independent repos, coordinating two developers.',
      'Built the Smart TV apps for Tizen, webOS and Whale OS with Preact and TypeScript.',
    ],
  },
  {
    company: 'Modyo',
    role: 'Frontend Developer',
    start: 'Oct 2020',
    end: 'Aug 2024',
    open: false,
    achievements: [
      'Built public websites for fintech clients, with a focus on accessibility and technical SEO.',
      'Implemented analytics and tagging with Google Tag Manager and Google Analytics.',
      '[Third achievement]',
    ],
  },
];

export const funFacts: string[] = [
  'Started coding in 2015 after a freeCodeCamp meetup',
  "Used to think JavaScript wasn't a real language",
  'English C2, Spanish native',
  '[Your fun fact]',
];

export const projects: Project[] = [
  {
    slug: 'atril',
    name: 'Atril',
    skillsTitle: 'Serverless architecture, DX & AI tooling',
    summary: 'A tiny headless CMS for custom sites — and the CMS behind this portfolio.',
    stack: ['Vue 3', 'TypeScript', 'Hono', 'Cloudflare'],
    repoUrl: 'https://github.com/KevinCastle/atril-cms',
  },
  {
    slug: 'email-builder',
    name: 'Email builder',
    skillsTitle: '[What it demonstrates]',
    summary: '[One line about the email builder]',
    stack: ['[Stack]'],
    repoUrl: 'https://github.com/KevinCastle/email-builder',
  },
];

export const favorites: Favorite[] = [
  { title: 'Persona 5 Royal', kind: 'Playing' },
  { title: 'The Stormlight Archive', kind: 'Reading' },
  { title: 'Sly', kind: 'Warlock, Half-Elf' },
  { title: '[Title]', kind: '[Watching]' },
  { title: '[Title]', kind: '[Listening]' },
  { title: '[Title]', kind: '[Favorite]' },
];

export const uses: Uses = {
  photo: { src: deskPhoto, alt: 'NuPhy keyboard being rebuilt, with switches scattered on the desk' },
  items: [
    { name: 'MacBook Pro', detail: 'M4 Pro', icon: 'laptop' },
    { name: 'NuPhy keyboard', detail: 'Keyboard', icon: 'keyboard' },
    { name: '[Mouse]', detail: 'Mouse', icon: 'mouse' },
    { name: 'Ultrawide monitor', detail: '3440×1440 · 100Hz', icon: 'monitor' },
    { name: 'Gaming PC', detail: 'Ryzen 5 7500F · RTX 4060', icon: 'desktop' },
  ],
};

export const stack: StackGroup[] = [
  { name: 'Frameworks', items: ['React', 'Vue 3', 'Preact', 'Next.js', 'Astro'] },
  { name: 'Language & styling', items: ['TypeScript', 'Tailwind', 'Storybook'] },
  { name: 'Testing', items: ['Vitest', 'Jest', 'Playwright'] },
];

/** Mock: en el paso de datos vivos viene del clima real de Santiago. */
export const weather: Weather = { temperature: 24, description: 'Clear sky' };

/**
 * Fallback cuando no hay GITHUB_TOKEN: la grilla pseudoaleatoria del canvas.
 * Los datos reales vienen de src/lib/github.ts. total es null para no publicar un número falso.
 */
export const activity: Activity = {
  levels: (() => {
    const levels: number[] = [];
    let seed = 7;
    for (let i = 0; i < 26 * 7; i++) {
      seed = (seed * 9301 + 49297) % 233280;
      const r = seed / 233280;
      levels.push(r < 0.38 ? 0 : r < 0.62 ? 1 : r < 0.82 ? 2 : r < 0.95 ? 3 : 4);
    }
    return levels;
  })(),
  total: null,
};
