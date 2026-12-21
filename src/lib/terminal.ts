/**
 * Lógica de la terminal interactiva de la home (src/components/islands/Terminal.tsx).
 * Funciones puras: reciben lo que se escribió y el contenido del sitio, y devuelven
 * las líneas a imprimir. Los comandos van en inglés, como en cualquier terminal;
 * las respuestas salen en el idioma de la página.
 */

/** Un trozo de una línea: texto plano, con tono, un link o un comando clickeable. */
export type Segment =
  | string
  | { text: string; tone: 'muted' | 'amber' | 'link' | 'strong' }
  | { text: string; href: string; external?: boolean }
  | { text: string; run: string };

export type Line = Segment[];

export interface TerminalJob {
  company: string;
  role: string;
  dates: string;
}

export interface TerminalProject {
  name: string;
  skillsTitle: string;
  href: string;
  repoUrl?: string;
}

export interface TerminalStrings {
  welcome: string;
  hint: string;
  notFound: string;
  helpTitle: string;
  help: Record<CommandName, string>;
  whoami: string;
  cvDownload: string;
  projectsCase: string;
  projectsRepo: string;
  sudo: string;
  noFacts: string;
}

export interface TerminalContent {
  name: string;
  summary: string;
  status: string;
  city: string;
  timeZone: string;
  experience: TerminalJob[];
  stack: Array<{ name: string; items: string[] }>;
  projects: TerminalProject[];
  email: string;
  github: string;
  linkedin: string;
  cvUrl: string;
  facts: string[];
  strings: TerminalStrings;
}

/** Comandos que aparecen en `help`, en ese orden. */
export const COMMANDS = [
  'help',
  'whoami',
  'status',
  'date',
  'experience',
  'projects',
  'stack',
  'contact',
  'cv',
  'fact',
  'clear',
  'exit',
] as const;

export type CommandName = (typeof COMMANDS)[number];

const HELP_WIDTH = Math.max(...COMMANDS.map((command) => command.length)) + 2;

/** Comandos que funcionan pero no se listan (pequeñas sorpresas). */
const HIDDEN = ['ls', 'echo', 'sudo', 'pwd'] as const;

export type TerminalResult = { lines: Line[]; clear?: boolean; exit?: boolean };

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);

/** Hora local 24 h de la ciudad, como en la card. */
export function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone }).format(
    date,
  );
}

/**
 * Ejecuta una línea. `factIndex` elige el dato de `fact` (lo decide quien llama, para
 * que esta función siga siendo pura y se pueda probar).
 */
export function runCommand(
  input: string,
  content: TerminalContent,
  { now = new Date(), factIndex = 0 }: { now?: Date; factIndex?: number } = {},
): TerminalResult {
  const s = content.strings;
  const [rawName = '', ...args] = input.trim().split(/\s+/);
  const name = rawName.toLowerCase();

  switch (name) {
    case '':
      return { lines: [] };

    case 'help':
      return {
        lines: [
          [{ text: s.helpTitle, tone: 'muted' }],
          // Las descripciones van en columna: cada comando se rellena hasta el más largo.
          ...COMMANDS.map((command): Line => [
            { text: command, run: command },
            ' '.repeat(HELP_WIDTH - command.length),
            { text: s.help[command], tone: 'muted' },
          ]),
        ],
      };

    case 'whoami':
      return {
        lines: [[{ text: fill(s.whoami, { name: content.name }), tone: 'strong' }], [content.summary]],
      };

    case 'status':
      return { lines: [[{ text: content.status, tone: 'strong' }]] };

    case 'date':
      return { lines: [[formatClock(now, content.timeZone), ' · ', content.city]] };

    case 'experience':
      return {
        lines: content.experience.flatMap((job, index): Line[] => [
          ...(index > 0 ? [[] as Line] : []),
          [{ text: job.company, tone: 'strong' }, ' — ', { text: job.role, tone: 'amber' }],
          [{ text: job.dates, tone: 'muted' }],
        ]),
      };

    case 'projects':
      return {
        lines: content.projects.flatMap((project, index): Line[] => [
          ...(index > 0 ? [[] as Line] : []),
          [{ text: project.name, tone: 'strong' }, ' — ', project.skillsTitle],
          [
            { text: s.projectsCase, href: project.href },
            ...(project.repoUrl
              ? [{ text: '  ·  ', tone: 'muted' as const }, { text: s.projectsRepo, href: project.repoUrl, external: true }]
              : []),
          ],
        ]),
      };

    case 'stack':
      return {
        lines: content.stack.map((group): Line => [{ text: `// ${group.name}`, tone: 'muted' }, ' ', group.items.join(', ')]),
      };

    case 'contact':
      return {
        lines: [
          [{ text: 'email    ', tone: 'muted' }, { text: content.email, href: `mailto:${content.email}` }],
          [{ text: 'linkedin ', tone: 'muted' }, { text: shortUrl(content.linkedin), href: content.linkedin, external: true }],
          [{ text: 'github   ', tone: 'muted' }, { text: shortUrl(content.github), href: content.github, external: true }],
        ],
      };

    case 'cv':
      return { lines: [[{ text: s.cvDownload, href: content.cvUrl }]] };

    case 'fact': {
      if (content.facts.length === 0) return { lines: [[{ text: s.noFacts, tone: 'muted' }]] };
      const fact = content.facts[factIndex % content.facts.length];
      return { lines: [[{ text: '★ ', tone: 'amber' }, fact]] };
    }

    case 'clear':
      return { lines: [], clear: true };

    case 'exit':
      return { lines: [], exit: true };

    case 'ls':
      return {
        lines: [
          [
            { text: 'experience/', run: 'experience' },
            '  ',
            { text: 'projects/', run: 'projects' },
            '  ',
            { text: 'stack/', run: 'stack' },
            '  ',
            { text: 'contact.txt', run: 'contact' },
            '  ',
            { text: 'cv.pdf', run: 'cv' },
          ],
        ],
      };

    case 'pwd':
      return { lines: [[`/home/${content.name.split(' ')[0].toLowerCase()}`]] };

    case 'echo':
      return { lines: [[args.join(' ')]] };

    case 'sudo':
      return { lines: [[{ text: s.sudo, tone: 'amber' }]] };

    default:
      return {
        lines: [
          [{ text: fill(s.notFound, { command: rawName }), tone: 'muted' }],
          [{ text: s.hint, tone: 'muted' }],
        ],
      };
  }
}

/** Autocompletado con Tab: los comandos (visibles y ocultos) que empiezan con lo escrito. */
export function completions(input: string): string[] {
  const prefix = input.trimStart().toLowerCase();
  if (!prefix || /\s/.test(prefix)) return [];
  return [...COMMANDS, ...HIDDEN].filter((command) => command.startsWith(prefix));
}

function shortUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}
