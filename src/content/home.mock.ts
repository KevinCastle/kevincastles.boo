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
} from './types';
import deskPhoto from '../assets/images/desk-keyboard.webp';
// Imágenes de relleno para probar la plantilla del caso de estudio.
import mapDark from '../assets/images/map-dark.webp';
import mapLight from '../assets/images/map-light.webp';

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
    facts: [
      { label: 'Year', value: '2026' },
      { label: 'Role', value: 'Design & development' },
      { label: 'Type', value: 'Open source' },
      { label: 'Runs on', value: 'Cloudflare Workers' },
    ],
    cover: { src: mapDark, alt: '[Placeholder: screenshot of the Atril panel]' },
    highlights: [
      'Runs entirely on Cloudflare, inside the free plan for a small site.',
      'Editors publish from a form: no Git, Markdown or pull requests.',
      'Exposes an MCP server with OAuth so an assistant can edit content.',
    ],
    sections: [
      {
        kind: 'text',
        eyebrow: 'The problem',
        heading: 'Custom sites, stuck owners',
        body: '<p>Small custom sites need a way for their owners to edit text without learning Git. [Placeholder: write the full story here.]</p><p>Existing headless CMSs were either too big to host for free or too rigid for a one-page site.</p>',
      },
      {
        kind: 'stats',
        heading: 'At a glance',
        stats: [
          { value: '1', label: 'config file defines everything editable' },
          { value: '4', label: 'Cloudflare services: Worker, D1, R2 and KV' },
          { value: '2', label: 'sites run on it, this one included' },
        ],
      },
      {
        kind: 'split',
        eyebrow: 'Approach',
        heading: 'A panel generated from one file',
        body: '<p>Fields are declared once in <code>atril.config.ts</code>. The panel, the validation and the public JSON API all come from that file.</p><ul><li>A <strong>Hono</strong> Worker with D1, R2 and KV.</li><li>A Vue 3 + Tiptap panel.</li></ul>',
        images: [{ src: deskPhoto, alt: '[Placeholder: the config file next to the panel it generates]', caption: '[Placeholder caption]' }],
      },
      {
        kind: 'callout',
        eyebrow: 'Decision',
        heading: 'Drafts by default for AI assistants',
        body: '<p>Assistants connected through MCP save drafts unless the owner says otherwise, so nothing goes live without a person looking at it.</p>',
      },
      {
        kind: 'media',
        heading: 'Screens',
        images: [
          { src: mapDark, alt: '[Placeholder: panel, dark theme]', caption: '[Placeholder caption]' },
          { src: mapLight, alt: '[Placeholder: panel, light theme]', caption: '[Placeholder caption]' },
        ],
      },
      {
        kind: 'quote',
        quote: '[Placeholder: a line from someone who uses Atril to edit their site.]',
        cite: '[Name, role]',
      },
      {
        kind: 'text',
        eyebrow: 'What I learned',
        heading: 'Small scope is a feature',
        body: '<p>[Placeholder: what went well, what I would do differently and what comes next.]</p>',
      },
    ],
  },
  {
    slug: 'email-builder',
    name: 'Email builder',
    skillsTitle: '[What it demonstrates]',
    summary: '[One line about the email builder]',
    stack: ['[Stack]'],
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
