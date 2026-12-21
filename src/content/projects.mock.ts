/**
 * Casos de estudio de prueba: lo que muestra el sitio sin ATRIL_URL. Es también el borrador del
 * contenido que se carga en Atril (en inglés; la versión en español se escribe en el panel).
 *
 * Las capturas viven en src/assets/projects/<slug>/. Las de TataCare usan datos ficticios de demo.
 * Solo cifras reales y comprobables en el repo de cada proyecto.
 */
import type { Project } from './types';

import tcMyTatas from '../assets/projects/tatacare/my-tatas.png';
import tcFicha from '../assets/projects/tatacare/ficha.png';
import tcEmergency from '../assets/projects/tatacare/emergency.png';
import tcMedications from '../assets/projects/tatacare/medications.png';
import tcDailyLog from '../assets/projects/tatacare/daily-log.png';
import tcShifts from '../assets/projects/tatacare/shifts.png';
import tcSharing from '../assets/projects/tatacare/sharing.png';
import tcMirror from '../assets/projects/tatacare/mirror.png';

import ccOg from '../assets/projects/carolina-ceron/og.png';
import ccHome from '../assets/projects/carolina-ceron/home-desktop.png';
import ccMobile from '../assets/projects/carolina-ceron/home-mobile.png';
import ccServices from '../assets/projects/carolina-ceron/services.png';
import ccProcess from '../assets/projects/carolina-ceron/process.png';

import cuReactLight from '../assets/projects/citadel-ui/react-light.png';
import cuReactDark from '../assets/projects/citadel-ui/react-dark.png';
import cuThemes from '../assets/projects/citadel-ui/themes.png';
import cuThemesDark from '../assets/projects/citadel-ui/themes-dark.png';

import emEmailDesigner from '../assets/projects/email-builder/email-designer.png';
import emTemplateDesigner from '../assets/projects/email-builder/template-designer.png';
import emPreviewMobile from '../assets/projects/email-builder/preview-mobile.png';

const tatacare: Project = {
  slug: 'tatacare',
  name: 'TataCare',
  skillsTitle: 'Full-stack product, privacy & offline-first PWA',
  summary: 'A care-coordination app for families looking after an older relative. Live, and used by my own family.',
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind'],
  demoUrl: 'https://tatacare.app',
  facts: [
    { label: 'Year', value: '2024 · rebuilt 2026' },
    { label: 'Role', value: 'Product, design & development' },
    { label: 'Platform', value: 'Mobile-first PWA' },
    { label: 'Status', value: 'Live at tatacare.app' },
  ],
  highlights: [
    'One shared record per person cared for: medications, allergies, contacts, a daily log and shifts.',
    'An emergency screen that opens without signal, saved on the phone by a hand-written service worker.',
    'Caregivers join with a one-time code or QR; doctors read a summary with a temporary code, no account.',
    'Privacy first: every query is scoped to one record, files are private and backups are encrypted.',
  ],
  sections: [
    {
      kind: 'text',
      eyebrow: 'The problem',
      heading: 'Care, scattered across chats',
      body:
        '<p>In Chile, <em>tata</em> is an affectionate word for a grandparent. When several people share the care of one — a daughter on weekdays, a grandson on weekends, a paid caregiver at night — the important information ends up spread across group chats, notebooks and people’s memory.</p>' +
        '<p>Which pills does he take, and until when? Is he allergic to anything? Who do we call first? How was his day? I wanted whoever is with the tata today to see the same up-to-date picture, and the essentials to be one tap away in an emergency.</p>',
    },
    {
      kind: 'media',
      images: [
        { src: tcMyTatas, alt: 'TataCare home screen listing the people you care for, with allergies, medications and who covers today', caption: 'My tatas: everyone you care for, at a glance.' },
        { src: tcFicha, alt: 'The Ficha of a fictional patient: blood type, two allergies in red and a button to call his daughter', caption: 'The Ficha: allergies always first, in red.' },
        { src: tcMedications, alt: 'Medications list with dose, frequency and a countdown chip for treatments that end soon', caption: 'Medications, with a countdown when a treatment ends.' },
      ],
    },
    {
      kind: 'split',
      eyebrow: 'Key feature',
      heading: 'An emergency screen that works without signal',
      body:
        '<p>Emergency mode is one screen, in large type, made to hand to a paramedic: name, age, insurance, blood type, allergies in a red banner, conditions, current medication and a big button to call the priority contact.</p>' +
        '<p>A hand-written service worker saves it on the phone together with the Ficha, so it opens even without a connection. A “Sin conexión” notice says when the data was saved, and signing out clears every saved copy.</p>',
      images: [{ src: tcEmergency, alt: 'Emergency screen with a red frame, blood type O+, allergies and a call button' }],
    },
    {
      kind: 'text',
      eyebrow: 'Approach',
      heading: 'Server-first, with almost no client state',
      body:
        '<p>The first version was a university project with raw SQL. For version 2 I rebuilt it around what the app actually needs on a cheap phone:</p>' +
        '<ul>' +
        '<li><strong>Next.js 16 App Router</strong>: pages read from the database in Server Components and forms call Server Actions. No client-side state library and no API layer for app data.</li>' +
        '<li><strong>Prisma on Neon Postgres</strong> and <strong>Better Auth</strong>, hosted in São Paulo to stay close to Chile.</li>' +
        '<li><strong>Tailwind v4</strong> with my own design tokens.</li>' +
        '<li>Medication reminders through web push, checked every 15 minutes by a small Cloudflare Worker.</li>' +
        '</ul>',
    },
    {
      kind: 'callout',
      eyebrow: 'Decision',
      heading: 'Privacy before features',
      body:
        '<p>This app holds health data about vulnerable people, so it is built conservatively. Every page and action checks the user’s role on that specific record, and someone without access gets “not found” rather than a hint that the record exists. Files are never public: they are streamed only to authorized users. Sign-in, sign-up and code entry are rate-limited, and the database is backed up every night, encrypted before it leaves the runner.</p>' +
        '<p>Opening it to more families comes with recorded consent: existing records pause until the person cared for, or their representative, authorizes them.</p>',
    },
    {
      kind: 'split',
      eyebrow: 'Sharing',
      heading: 'Family, caregivers and doctors, each with the right access',
      body:
        '<p>The owner invites people with a one-time code that expires after seven days, sent as a link or shown as a QR to scan in person. Each caregiver is an owner, an editor or a viewer, and access can be revoked at any time.</p>' +
        '<p>A doctor gets a temporary code (24 hours, 48 hours or 7 days) and a read-only clinical summary without creating an account. They can leave a clinical note that the family then sees in the daily log.</p>',
      images: [{ src: tcSharing, alt: 'Sharing screen with an invitation code and the list of caregivers and their roles' }],
    },
    {
      kind: 'stats',
      stats: [
        { value: '3', label: 'caregiver roles: owner, editor and viewer' },
        { value: '7 days', label: 'before an unused invitation expires' },
        { value: '30 days', label: 'of encrypted nightly database backups' },
      ],
    },
    {
      kind: 'media',
      heading: 'Everyday care',
      images: [
        { src: tcDailyLog, alt: 'Daily log form with blood pressure, ratings for the day and mood, and a note for the next shift', caption: 'Daily log: passing the baton between shifts.' },
        { src: tcShifts, alt: 'Shifts for the coming days, with unclaimed days marked “Nadie aún”', caption: 'Shifts: gaps show up in time.' },
        { src: tcMirror, alt: 'Mirror mode PIN screen for a large-type view meant for the tata', caption: 'Mirror mode: a large-type view for the tata themself.' },
      ],
    },
    {
      kind: 'text',
      eyebrow: 'What I learned',
      heading: '[Your takeaway, in one line]',
      body:
        '<p>[Placeholder: what using it with your own family taught you, in your own words.]</p>' +
        '<p>Next: a redesign, native apps for iOS and Android, and opening it carefully to more families.</p>',
    },
  ],
};

const atril: Project = {
  slug: 'atril',
  name: 'Atril',
  skillsTitle: 'Serverless architecture, DX & AI tooling',
  summary: 'A tiny headless CMS for custom sites — and the CMS behind this portfolio.',
  stack: ['TypeScript', 'Hono', 'Vue 3', 'Cloudflare Workers', 'D1', 'MCP'],
  repoUrl: 'https://github.com/KevinCastle/atril-cms',
  demoUrl: 'https://www.npmjs.com/package/atril-cms',
  facts: [
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Design & development' },
    { label: 'Type', value: 'Open source, on npm' },
    { label: 'Runs on', value: 'Cloudflare Workers' },
  ],
  highlights: [
    'One config file defines what is editable; the panel, validation and JSON API come from it.',
    'Runs on one Cloudflare Worker with D1, R2 and KV, inside the free plan for a small site.',
    'Owners can edit from Claude or ChatGPT through a built-in MCP server with OAuth.',
    'Used by two sites: this portfolio and carolinaceron.cl, which extends it with its own tools.',
  ],
  sections: [
    {
      kind: 'text',
      eyebrow: 'The problem',
      heading: 'Custom sites, stuck owners',
      body:
        '<p>I build small sites by hand, the way I like: Astro, my own design, no theme. The catch came after launch. Every typo, price or opening-hours change became a message to me, because the content lived in the code.</p>' +
        '<p>The headless CMSs I tried were either too big to host for free or too generic for a one-page site, and asking a client to learn Git or Markdown was never an option.</p>',
    },
    {
      kind: 'text',
      eyebrow: 'Approach',
      heading: 'A panel generated from one file',
      body:
        '<p>Each site describes what can be edited in <code>atril.config.ts</code>: single pages, lists, and fields like text, rich text, images, links or selects. Atril builds the forms, the validation and a public JSON API from that file. Changing the schema needs no migration.</p>' +
        '<ul>' +
        '<li><strong>Worker:</strong> Hono on Cloudflare Workers, with D1 for content, R2 for images and KV for sessions.</li>' +
        '<li><strong>Panel:</strong> Vue 3 and Tiptap, written in plain Spanish for non-technical owners.</li>' +
        '<li><strong>Client:</strong> a typed client that infers content types from the schema.</li>' +
        '</ul>',
    },
    {
      kind: 'callout',
      eyebrow: 'Decision',
      heading: 'Made for people who are not developers',
      body:
        '<p>The hard part was not the API: it was making the panel calm. Clear Draft, Published and Unpublished changes states; version history with one-click restore; a trash with 30-day recovery; autosave that survives a closed tab; and photos resized in the browser before upload, so a 10 MB phone picture becomes about 300 KB.</p>',
    },
    {
      kind: 'text',
      eyebrow: 'AI',
      heading: 'Edit your site by asking an assistant',
      body:
        '<p>Atril ships an MCP server, so the owner can connect Claude or ChatGPT and say “change the opening hours to 9 to 6”. Assistants sign in with OAuth 2.1 and PKCE, go through the same validation and version checks as the panel, and save drafts by default: publishing is a separate permission that starts off. The history shows who did what, like “Ana via Claude”.</p>',
    },
    {
      kind: 'stats',
      stats: [
        { value: '1', label: 'config file describes everything editable' },
        { value: '4', label: 'Cloudflare services: Workers, D1, R2 and KV' },
        { value: '2', label: 'sites run on it, this one included' },
      ],
    },
    {
      kind: 'text',
      eyebrow: 'In production',
      heading: 'This site runs on it',
      body:
        '<p>Everything you read on this portfolio is published from Atril: publishing calls a deploy hook and the static site rebuilds. <a href="/projects/carolina-ceron">Carolina Cerón’s site</a> uses it too, with an extension that adds a garden planner to her panel — proof that a site can add its own routes, pages and tables without forking.</p>',
    },
    {
      kind: 'text',
      eyebrow: 'What’s next',
      heading: 'Small scope is a feature',
      body:
        '<p>Atril stays small on purpose. The roadmap is short: password reset by email, a draft preview button, cleanup of unused images and an English panel.</p>',
    },
  ],
};

const citadel: Project = {
  slug: 'citadel-ui',
  name: 'CitadelUI',
  skillsTitle: 'Design systems, theming & accessibility',
  summary: 'A multi-framework design system: one CSS for HTML, Astro, React and Vue, with themes that check their own contrast.',
  stack: ['TypeScript', 'CSS', 'React', 'Vue 3', 'Style Dictionary', 'Vitest'],
  facts: [
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Design & development' },
    { label: 'Packages', value: '6 in one monorepo' },
    { label: 'Status', value: 'In progress' },
  ],
  highlights: [
    'One CSS layer serves HTML, Astro, React and Vue with the same markup.',
    'White-label themes generated from a brand color, with contrast checked in light and dark mode.',
    'Nested light and dark islands resolved by the browser with light-dark(), at any depth.',
    'Accessible by construction: native dialog and switch, IconButton that does not compile without a label.',
  ],
  sections: [
    {
      kind: 'text',
      eyebrow: 'Why',
      heading: 'One system, every framework I use',
      body:
        '<p>My projects jump between Astro, React and Vue. I wanted one set of components I could trust in all of them, and that would let a client’s brand in without breaking accessibility.</p>' +
        '<p>CitadelUI is my personal design system, built from a written spec of 13 components before any code: each one has a usage sheet with its states, API and accessibility notes.</p>',
    },
    {
      kind: 'split',
      eyebrow: 'Architecture',
      heading: 'CSS first, frameworks on top',
      body:
        '<p>Styles live in <code>@kevincastle/citadel-css</code>, in cascade layers (<code>ds.tokens</code>, <code>ds.base</code>, <code>ds.components</code>) and plain classes. React and Vue adapters don’t import CSS: they render the same markup, so a static button or field also works in Astro without hydration.</p>' +
        '<p>Because everything lives in layers, any unlayered style from the consumer wins without <code>!important</code>.</p>',
      images: [{ src: cuReactLight, alt: 'Demo form built with CitadelUI React components: text fields, select, radio buttons and a status badge' }],
    },
    {
      kind: 'text',
      eyebrow: 'Theming',
      heading: 'Bring a brand color, get a theme that passes',
      body:
        '<p>Components only use roles (<code>accent</code>, <code>ink</code>, <code>line</code>, <code>focus</code>…), and each role points to a step of an OKLCH scale. <code>createTheme</code> and the <code>citadel-theme</code> CLI generate the scales from a brand color, then pick for each role the step that meets contrast. The accent keeps the exact brand color if it passes 4.5:1, and otherwise moves to the nearest step that does. The CLI exits with an error if anything fails.</p>',
    },
    {
      kind: 'media',
      images: [
        { src: cuThemes, alt: 'Theme demo with brand color inputs and the generated primary scale in light mode', caption: 'Themes, light mode.' },
        { src: cuThemesDark, alt: 'The same theme demo in dark mode, marking which scale steps dark mode uses', caption: 'Dark mode marks the steps it uses.' },
      ],
    },
    {
      kind: 'callout',
      eyebrow: 'Decision',
      heading: 'light-dark() instead of media queries',
      body:
        '<p>A first version used <code>prefers-color-scheme</code> and selectors per scheme, but selectors can’t make the nearest ancestor win: a dark island with its own theme inside a page forced to light came out light. Declaring every role as <code>light-dark()</code> lets the browser resolve it through the inherited <code>color-scheme</code>, so nesting works at any depth.</p>',
    },
    {
      kind: 'split',
      eyebrow: 'Accessibility',
      heading: 'Native first, tested always',
      body:
        '<ul>' +
        '<li>Modal uses the native <code>&lt;dialog&gt;</code>: focus trap, inert background and Escape come from the browser.</li>' +
        '<li>Switch is a native checkbox with <code>role="switch"</code>, so it works in Astro without JavaScript.</li>' +
        '<li>IconButton has a required <code>label</code>: an unnamed button does not compile.</li>' +
        '<li>Contrast tests run against the real token values; changing a color that breaks a target fails <code>pnpm test</code>.</li>' +
        '</ul>',
      images: [{ src: cuReactDark, alt: 'The same demo form in dark mode' }],
    },
    {
      kind: 'stats',
      stats: [
        { value: '14', label: 'components with a written spec' },
        { value: '4', label: 'targets from one CSS: HTML, Astro, React and Vue' },
        { value: '4.5:1', label: 'minimum contrast for text, checked in both modes' },
      ],
    },
    {
      kind: 'text',
      eyebrow: 'What’s next',
      heading: 'Grow only when two projects need it',
      body:
        '<p>The rule for adding a component: it serves more than one project, it is built only from tokens and foundations, and it has a usage sheet before any code. Next comes using it in this portfolio and in client sites.</p>',
    },
  ],
};

const carolina: Project = {
  slug: 'carolina-ceron',
  name: 'Carolina Cerón',
  skillsTitle: 'Client work: design, build & a custom CMS extension',
  summary: 'A one-page site for an agronomist in Santiago, with every text editable in Atril and a garden planner for her quotes.',
  stack: ['Astro', 'TypeScript', 'CSS', 'Atril', 'Cloudflare Pages'],
  repoUrl: 'https://github.com/KevinCastle/carolina-ceron',
  demoUrl: 'https://carolinaceron.cl',
  facts: [
    { label: 'Year', value: '2026' },
    { label: 'Role', value: 'Design & development' },
    { label: 'Client', value: 'Carolina Cerón, agronomist' },
    { label: 'Status', value: 'Live at carolinaceron.cl' },
  ],
  cover: { src: ccOg, alt: 'Carolina Cerón, agronomist: home visits in Santiago for diagnosis, pests, gardens and vegetable patches' },
  highlights: [
    'Every visible text is edited by the client in her own panel; publishing rebuilds the site.',
    'A garden planner added to her panel as an Atril extension: plan, catalog and quote.',
    'Built to survive missing data: an empty price becomes “Cotiza por WhatsApp”.',
    'Static on Cloudflare Pages, with security headers and structured data for local search.',
  ],
  sections: [
    {
      kind: 'text',
      eyebrow: 'The brief',
      heading: 'Plants in good hands',
      body:
        '<p>Carolina is an agronomist who visits homes in Santiago to diagnose sick plants, control pests and look after gardens and vegetable patches. The site had one job: explain what she does and make writing to her on WhatsApp the obvious next step.</p>',
    },
    {
      kind: 'media',
      images: [{ src: ccHome, alt: 'Home page hero: “Tus plantas, en buenas manos.” with a plant illustration and a WhatsApp button', caption: 'The hero: one message, one call to action.' }],
    },
    {
      kind: 'split',
      eyebrow: 'Design',
      heading: 'Warm, hand-made and mobile first',
      body:
        '<p>I designed a small system for her: deep greens, a sun yellow, a field-notebook label and hand-drawn plants, with six palettes to choose from (Sol, Musgo, Brote, Flor, Tierra and Arcilla).</p>' +
        '<p>The layout was designed mobile first, with a floating WhatsApp button always within reach.</p>',
      images: [{ src: ccMobile, alt: 'The site on a phone: the hero, the WhatsApp button and the start of the services section' }],
    },
    {
      kind: 'text',
      eyebrow: 'Content',
      heading: 'She edits everything, the layout holds',
      body:
        '<p>Every text on the page lives in <a href="/projects/atril">Atril</a>. When she publishes, Atril calls the site’s deploy hook and Cloudflare Pages rebuilds it. If Atril doesn’t respond, the build fails on purpose and the previous version stays online.</p>' +
        '<p>The design had to survive her edits: each service card takes its style from its position (the first is dark, the last is wide), so she can add or reorder services freely. Highlighted words in titles are just <code>{braces}</code>, also in the panel.</p>',
    },
    {
      kind: 'media',
      images: [
        { src: ccServices, alt: 'Services grid with cards in dark green, yellow, beige and white', caption: 'Services: the style follows the position.' },
        { src: ccProcess, alt: 'The “how I work” section with numbered steps', caption: 'How she works, step by step.' },
      ],
    },
    {
      kind: 'callout',
      eyebrow: 'Decision',
      heading: 'Missing data never shows',
      body:
        '<p>Pending content is written in brackets, like <code>[Comuna]</code> or <code>Desde $[PRECIO]</code>. The published site never shows it: a pending price says “Cotiza por WhatsApp”, an unknown detail disappears, and past works only appear when they have both a before and an after photo. The site could launch before every detail was ready.</p>',
    },
    {
      kind: 'text',
      eyebrow: 'Beyond the site',
      heading: 'A garden planner inside her panel',
      body:
        '<p>Carolina also needed to quote garden projects. Instead of a separate tool, I added a planner to her Atril panel as an extension: she lays out the plan, picks plants from a catalog and gets a numbered legend and a quote. It has its own routes, panel pages and database tables, without forking Atril.</p>',
    },
    {
      kind: 'text',
      eyebrow: 'Details',
      heading: 'Small things that add up',
      body:
        '<ul>' +
        '<li>Structured data and a sitemap so local searches find her.</li>' +
        '<li>A share image made for WhatsApp previews.</li>' +
        '<li>Security headers on Cloudflare Pages, and her panel only on its own domain.</li>' +
        '</ul>',
    },
  ],
};

const emailBuilder: Project = {
  slug: 'email-builder',
  name: 'Easy Email Studio',
  skillsTitle: 'Complex editors, compilers & testing',
  summary: 'A visual editor for marketing emails that compiles to HTML Outlook can render. Built at Zapping as a proof of concept.',
  stack: ['Vue 3', 'TypeScript', 'Pinia', 'Tiptap', 'Zod', 'Vitest', 'Playwright'],
  facts: [
    { label: 'Year', value: '2025 – 2026' },
    { label: 'Role', value: 'Design & development' },
    { label: 'Context', value: 'Proof of concept at Zapping' },
    { label: 'Runs', value: 'In the browser, no backend' },
  ],
  highlights: [
    'A drag-and-drop editor with inline rich text, on top of an isolated iframe.',
    'A deterministic compiler to email HTML: nested tables, MSO conditionals and VML buttons.',
    'Templates own the header and footer; every email inherits them live.',
    'Covered by 205 unit tests and end-to-end flows in Playwright.',
  ],
  sections: [
    {
      kind: 'text',
      eyebrow: 'The problem',
      heading: 'Email HTML is stuck in 2005',
      body:
        '<p>Outlook for Windows renders mail with Word’s engine: no flexbox, no grid, barely any CSS, not even rounded buttons. Marketing emails end up either hand-written in tables or pasted from tools that produce fragile markup.</p>' +
        '<p>At Zapping I built this proof of concept to answer a question: can a non-technical person design a campaign visually and still get HTML that survives every client? The answer had to be a friendly editor on top and a strict compiler underneath.</p>',
    },
    {
      kind: 'media',
      images: [{ src: emEmailDesigner, alt: 'The email designer: a button selected on the canvas, with a floating toolbar and its properties in the inspector', caption: 'Editing an email: the toolbar and inspector follow the selected block.' }],
    },
    {
      kind: 'text',
      eyebrow: 'Approach',
      heading: 'Four layers, one direction',
      body:
        '<ul>' +
        '<li><strong>Domain</strong>: the document schema in Zod, ten typed commands, history and import/export. No DOM, no Vue.</li>' +
        '<li><strong>Compiler</strong>: turns a document into email HTML, block by block.</li>' +
        '<li><strong>Editor</strong>: a Pinia store, the canvas, an iframe bridge and the inspector.</li>' +
        '<li><strong>UI</strong>: a small component library of my own, so the app stands on its own.</li>' +
        '</ul>' +
        '<p>Storage sits behind a contract. Today it is IndexedDB in the browser, but an API or a CMS can plug in without touching the editor.</p>',
    },
    {
      kind: 'callout',
      eyebrow: 'Decision',
      heading: 'Every change is a command',
      body:
        '<p>The editor never mutates the document. It dispatches one of ten typed commands, which returns a new, validated document. Undo and redo (up to 100 steps, with a burst of typing counted as one) come almost for free, and rules like “a template must always keep its unsubscribe link” live in one place instead of in every button.</p>',
    },
    {
      kind: 'split',
      eyebrow: 'Compiler',
      heading: 'Same input, same bytes',
      body:
        '<p>The compiler builds nested tables with inline styles, a responsive media query, MSO conditionals and <code>v:roundrect</code> buttons for Outlook. It only accepts <code>https:</code> links and escapes every value a user typed.</p>' +
        '<p>It is deterministic: the same document produces byte-for-byte identical HTML, checked against a golden file. Missing variables raise warnings, and export is blocked while the document has errors.</p>',
      images: [{ src: emPreviewMobile, alt: 'Mobile preview of the compiled email' }],
    },
    {
      kind: 'split',
      eyebrow: 'Canvas',
      heading: 'Edit on top, never inside',
      body:
        '<p>The email is rendered inside an <code>iframe</code>, so its styles and the app’s never mix. A bridge draws selection, toolbars and insertion rails on an overlay layer and sends every change back to the store, so what you preview and export is exactly what the compiler produced.</p>' +
        '<p>Templates and emails are separate documents: the template owns the header, footer and styles; an email only edits its content and inherits the rest live.</p>',
      images: [{ src: emTemplateDesigner, alt: 'Template designer with the styles panel and a placeholder for the content area' }],
    },
    {
      kind: 'stats',
      stats: [
        { value: '205', label: 'unit and component tests' },
        { value: '10', label: 'typed commands behind every edit' },
        { value: '0', label: 'servers: it runs entirely in the browser' },
      ],
    },
    {
      kind: 'text',
      eyebrow: 'What happened next',
      heading: 'From proof of concept to foundation',
      body:
        '<p>The proof of concept did its job: it became the base of a larger project. Afterwards I made this version stand on its own, replacing internal dependencies with my own UI library and keeping all data local, so it can be shown and run by anyone.</p>',
    },
  ],
};

export const projects: Project[] = [tatacare, atril, citadel, carolina, emailBuilder];
