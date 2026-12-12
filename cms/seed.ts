/**
 * Contenido inicial: el de src/content/home.mock.ts en inglés, más un primer borrador en español.
 * Se carga una vez en una base vacía (`pnpm seed`, o `pnpm seed --remote` en producción).
 * Los textos entre corchetes son placeholders pendientes; en español quedan vacíos y el sitio
 * muestra el inglés hasta que se traduzcan.
 */
const t = (en: string, es: string) => ({ en, es })

export default {
  profile: {
    name: 'Kevin Castillo',
    greeting: t("Hi, I'm Kevin.", 'Hola, soy Kevin.'),
    summary: t(
      '<p>Frontend engineer in <strong>Santiago, Chile</strong>. I build design systems, Smart TV apps and fast, accessible web apps at <strong>Zapping</strong>.</p>',
      '<p>Ingeniero frontend en <strong>Santiago, Chile</strong>. Construyo design systems, apps para Smart TV y aplicaciones web rápidas y accesibles en <strong>Zapping</strong>.</p>',
    ),
    location: 'Santiago, Chile',
    timeZone: 'America/Santiago',
    status: t('open to opportunities', 'abierto a oportunidades'),
    codingSince: 2015,
    codingSinceNote: t('From a freeCodeCamp meetup to leading frontend.', 'De un meetup de freeCodeCamp a liderar frontend.'),
    cvUrl: t('/cv/kevin-castillo-cv.pdf', ''),
    github: 'https://github.com/KevinCastle',
    githubLogin: 'KevinCastle',
    linkedin: 'https://linkedin.com/in/kevincastillo-dev',
    email: 'kevcastlesboo@gmail.com',
  },

  experience: [
    {
      company: 'Zapping',
      role: t('Frontend Engineer', 'Ingeniero Frontend'),
      start: t('Aug 2024', 'ago 2024'),
      end: t('Now', 'Hoy'),
      open: true,
      achievements: [
        {
          text: t(
            'Built the design system, published as a versioned npm package and used across internal tools and customer-facing products.',
            'Construí el design system, publicado como paquete npm versionado y usado en herramientas internas y productos para clientes.',
          ),
        },
        {
          text: t(
            'Led the migration from monolithic MVC templates to micro-frontend SPAs with independent repos, coordinating two developers.',
            'Lideré la migración de plantillas MVC monolíticas a SPAs con micro-frontends en repositorios independientes, coordinando a dos desarrolladores.',
          ),
        },
        {
          text: t(
            'Built the Smart TV apps for Tizen, webOS and Whale OS with Preact and TypeScript.',
            'Desarrollé las apps de Smart TV para Tizen, webOS y Whale OS con Preact y TypeScript.',
          ),
        },
      ],
    },
    {
      company: 'Modyo',
      role: t('Frontend Developer', 'Desarrollador Frontend'),
      start: t('Oct 2020', 'oct 2020'),
      end: t('Aug 2024', 'ago 2024'),
      open: false,
      achievements: [
        {
          text: t(
            'Built public websites for fintech clients, with a focus on accessibility and technical SEO.',
            'Desarrollé sitios públicos para clientes fintech, con foco en accesibilidad y SEO técnico.',
          ),
        },
        {
          text: t(
            'Implemented analytics and tagging with Google Tag Manager and Google Analytics.',
            'Implementé analítica y etiquetado con Google Tag Manager y Google Analytics.',
          ),
        },
        { text: t('[Third achievement]', '') },
      ],
    },
  ],

  projects: [
    {
      name: 'Atril',
      skillsTitle: t('Serverless architecture, DX & AI tooling', 'Arquitectura serverless, DX y herramientas de IA'),
      summary: t(
        'A tiny headless CMS for custom sites — and the CMS behind this portfolio.',
        'Un CMS headless mínimo para sitios a medida, y el CMS detrás de este portafolio.',
      ),
      stack: ['Vue 3', 'TypeScript', 'Hono', 'Cloudflare'].map((tech) => ({ tech })),
      repoUrl: 'https://github.com/KevinCastle/atril-cms',
      demoUrl: '',
    },
    {
      name: 'Email builder',
      skillsTitle: t('[What it demonstrates]', ''),
      summary: t('[One line about the email builder]', ''),
      stack: [{ tech: '[Stack]' }],
      repoUrl: 'https://github.com/KevinCastle/email-builder',
      demoUrl: '',
    },
  ],

  favorites: [
    { title: 'Persona 5 Royal', kind: t('Playing', 'Jugando') },
    { title: 'The Stormlight Archive', kind: t('Reading', 'Leyendo') },
    { title: 'Sly', kind: t('Warlock, Half-Elf', 'Brujo, semielfo') },
    { title: '[Title]', kind: t('[Watching]', '') },
    { title: '[Title]', kind: t('[Listening]', '') },
    { title: '[Title]', kind: t('[Favorite]', '') },
  ],

  uses: {
    // La foto se sube desde el panel: el seed no carga imágenes.
    items: [
      { name: t('MacBook Pro', 'MacBook Pro'), detail: t('M4 Pro', 'M4 Pro'), icon: 'laptop' },
      { name: t('NuPhy keyboard', 'Teclado NuPhy'), detail: t('Keyboard', 'Teclado'), icon: 'keyboard' },
      { name: t('[Mouse]', ''), detail: t('Mouse', 'Mouse'), icon: 'mouse' },
      { name: t('Ultrawide monitor', 'Monitor ultrawide'), detail: t('3440×1440 · 100Hz', '3440×1440 · 100Hz'), icon: 'monitor' },
      { name: t('Gaming PC', 'PC gamer'), detail: t('Ryzen 5 7500F · RTX 4060', 'Ryzen 5 7500F · RTX 4060'), icon: 'desktop' },
    ],
  },

  stack: {
    groups: [
      { name: t('Frameworks', 'Frameworks'), items: ['React', 'Vue 3', 'Preact', 'Next.js', 'Astro'].map((tech) => ({ tech })) },
      { name: t('Language & styling', 'Lenguaje y estilos'), items: ['TypeScript', 'Tailwind', 'Storybook'].map((tech) => ({ tech })) },
      { name: t('Testing', 'Testing'), items: ['Vitest', 'Jest', 'Playwright'].map((tech) => ({ tech })) },
    ],
  },

  fun_facts: {
    facts: [
      { text: t('Started coding in 2015 after a freeCodeCamp meetup', 'Empecé a programar en 2015 después de un meetup de freeCodeCamp') },
      { text: t("Used to think JavaScript wasn't a real language", 'Pensaba que JavaScript no era un lenguaje de verdad') },
      { text: t('English C2, Spanish native', 'Inglés C2, español nativo') },
      { text: t('[Your fun fact]', '') },
    ],
  },
}
