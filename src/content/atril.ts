/**
 * Contenido de la home desde Atril (el CMS en cms/).
 *
 * Con ATRIL_URL definido, el build lee lo publicado en Atril en el idioma de la página. Sin
 * ATRIL_URL se usa el mock (home.mock.ts), útil para trabajar en el diseño sin levantar el CMS.
 *
 * Si Atril no responde, el build falla a propósito: así queda en línea la última versión buena
 * en vez de publicar contenido viejo sin que nadie se entere.
 */
import { ATRIL_URL } from 'astro:env/server';
import type { Locale } from '../i18n/ui';
import * as mock from './home.mock';
import { CASE_SECTION_KINDS, USES_ICONS, type CaseSection, type CaseSectionKind, type Experience, type Favorite, type Profile, type Project, type StackGroup, type Uses, type UsesIcon } from './types';

export interface HomeContent {
  profile: Profile;
  experience: Experience[];
  funFacts: string[];
  projects: Project[];
  favorites: Favorite[];
  uses: Uses;
  stack: StackGroup[];
}

const fromMock = (): HomeContent => ({
  profile: mock.profile,
  experience: mock.experience,
  funFacts: mock.funFacts,
  projects: mock.projects,
  favorites: mock.favorites,
  uses: mock.uses,
  stack: mock.stack,
});

const cache = new Map<Locale, Promise<HomeContent>>();

export function getHomeContent(locale: Locale): Promise<HomeContent> {
  if (!ATRIL_URL) return Promise.resolve(fromMock());
  // En dev se lee en cada request, para ver al tiro lo que se publica en Atril.
  if (import.meta.env.DEV) return load(ATRIL_URL, locale);
  if (!cache.has(locale)) cache.set(locale, load(ATRIL_URL, locale));
  return cache.get(locale)!;
}

// ---------------------------------------------------------------------------
// Lo que entrega Atril (ver cms/atril.config.ts)
// ---------------------------------------------------------------------------

interface Entry<T> {
  slug: string;
  data: T;
}

interface AtrilImage {
  url: string;
  alt: string;
  width: number | null;
  height: number | null;
}

interface AtrilProfile {
  name: string;
  avatar?: AtrilImage | null;
  greeting: string;
  summary: string;
  location: string;
  timeZone: string;
  status: string;
  codingSince: number | null;
  codingSinceNote: string;
  /** PDF subido al panel. */
  cv?: { url: string } | null;
  github: string;
  githubLogin: string;
  linkedin: string;
  email: string;
}

interface AtrilExperience {
  company: string;
  logo?: AtrilImage | null;
  role: string;
  start: string;
  end: string;
  open: boolean;
  achievements: { text: string }[];
}

interface AtrilProject {
  name: string;
  skillsTitle: string;
  summary: string;
  stack: { tech: string }[];
  repoUrl: string;
  demoUrl: string;
  facts?: { label: string; value: string }[];
  cover?: AtrilImage | null;
  highlights?: { text: string }[];
  sections?: AtrilSection[];
}

interface AtrilSection {
  kind: string;
  eyebrow?: string;
  heading?: string;
  body?: string;
  images?: { image: AtrilImage | null; caption?: string }[];
  quote?: string;
  cite?: string;
  stats?: { value: string; label: string }[];
}

const sectionKind = (kind: string): CaseSectionKind =>
  (CASE_SECTION_KINDS as readonly string[]).includes(kind) ? (kind as CaseSectionKind) : 'text';

/** Quita lo vacío: el panel guarda "" en los campos sin llenar. */
function caseSection(s: AtrilSection): CaseSection {
  const images = (s.images ?? []).flatMap(({ image, caption }) =>
    image ? [{ src: image.url, alt: image.alt, ...(caption ? { caption } : {}) }] : [],
  );
  return {
    kind: sectionKind(s.kind),
    ...(s.eyebrow ? { eyebrow: s.eyebrow } : {}),
    ...(s.heading ? { heading: s.heading } : {}),
    ...(s.body && s.body !== '<p></p>' ? { body: s.body } : {}),
    ...(images.length ? { images } : {}),
    ...(s.quote ? { quote: s.quote } : {}),
    ...(s.cite ? { cite: s.cite } : {}),
    ...(s.stats?.length ? { stats: s.stats } : {}),
  };
}

interface AtrilFavorite {
  title: string;
  kind: string;
  image: AtrilImage | null;
  href: string;
}

interface AtrilUses {
  photo: AtrilImage | null;
  items?: { name: string; detail: string; icon: string }[];
}

const usesIcon = (icon: string): UsesIcon => (USES_ICONS as readonly string[]).includes(icon) ? (icon as UsesIcon) : 'other';

async function load(base: string, locale: Locale): Promise<HomeContent> {
  async function get<T>(path: string): Promise<T> {
    const url = new URL(`/api/content/${path}`, base);
    url.searchParams.set('locale', locale);
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Atril respondió ${res.status} en ${url}`);
    return res.json() as Promise<T>;
  }

  const [profile, experience, projects, favorites, uses, stack, funFacts] = await Promise.all([
    get<Entry<AtrilProfile>>('profile'),
    get<Entry<AtrilExperience>[]>('experience'),
    get<Entry<AtrilProject>[]>('projects'),
    get<Entry<AtrilFavorite>[]>('favorites'),
    get<Entry<AtrilUses>>('uses'),
    get<Entry<{ groups: { name: string; items: { tech: string }[] }[] }>>('stack'),
    get<Entry<{ facts: { text: string }[] }>>('fun_facts'),
  ]);

  const p = profile.data;
  return {
    profile: {
      name: p.name,
      ...(p.avatar ? { avatar: { src: p.avatar.url, alt: p.avatar.alt } } : {}),
      greeting: p.greeting,
      summary: summaryParts(p.summary),
      location: p.location,
      timeZone: p.timeZone,
      github: p.github,
      githubLogin: p.githubLogin,
      linkedin: p.linkedin,
      email: p.email,
      cvUrl: `${locale === 'en' ? '' : `/${locale}`}/cv/kevin-castillo-cv.pdf`,
      ...(p.cv ? { cvSource: p.cv.url } : {}),
      status: p.status,
      codingSince: p.codingSince ?? mock.profile.codingSince,
      codingSinceNote: p.codingSinceNote,
    },
    experience: experience.map(({ data: e }) => ({
      company: e.company,
      ...(e.logo ? { logo: e.logo.url } : {}),
      role: e.role,
      start: e.start,
      end: e.end,
      open: e.open,
      achievements: e.achievements.map((a) => a.text),
    })),
    funFacts: funFacts.data.facts.map((f) => f.text),
    projects: projects.map(({ slug, data: pr }) => ({
      slug,
      name: pr.name,
      skillsTitle: pr.skillsTitle,
      summary: pr.summary,
      stack: pr.stack.map((s) => s.tech),
      ...(pr.repoUrl ? { repoUrl: pr.repoUrl } : {}),
      ...(pr.demoUrl ? { demoUrl: pr.demoUrl } : {}),
      ...(pr.facts?.length ? { facts: pr.facts } : {}),
      ...(pr.cover ? { cover: { src: pr.cover.url, alt: pr.cover.alt } } : {}),
      ...(pr.highlights?.length ? { highlights: pr.highlights.map((h) => h.text) } : {}),
      ...(pr.sections?.length ? { sections: pr.sections.map(caseSection) } : {}),
    })),
    favorites: favorites.map(({ data: f }) => ({
      title: f.title,
      kind: f.kind,
      ...(f.image ? { image: f.image.url } : {}),
      ...(f.href ? { href: f.href } : {}),
    })),
    uses: {
      ...(uses.data.photo ? { photo: { src: uses.data.photo.url, alt: uses.data.photo.alt } } : {}),
      // Una entrada guardada con el modelo anterior no tiene items: la card queda vacía hasta editarla.
      items: (uses.data.items ?? []).map((item) => ({ name: item.name, detail: item.detail, icon: usesIcon(item.icon) })),
    },
    stack: stack.data.groups.map((g) => ({ name: g.name, items: g.items.map((i) => i.tech) })),
  };
}

// ---------------------------------------------------------------------------
// Bajada: el texto enriquecido de Atril a las partes que pinta IntroCard
// ---------------------------------------------------------------------------

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');

const plain = (html: string) => decode(html.replace(/<[^>]*>/g, ''));

/** "<p>Hola en <strong>Santiago</strong> y <a href="…">Zapping</a></p>" → partes con highlight y href. */
export function summaryParts(html: string): Profile['summary'] {
  const parts: Profile['summary'] = [];
  const body = html.replace(/<\/p>\s*<p>/g, ' ').replace(/<\/?p>/g, '');
  const re = /<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>|<strong>([\s\S]*?)<\/strong>/g;
  let last = 0;
  for (const m of body.matchAll(re)) {
    if (m.index > last) parts.push({ text: plain(body.slice(last, m.index)) });
    if (m[1] !== undefined) parts.push({ text: plain(m[2]), highlight: true, href: decode(m[1]) });
    else parts.push({ text: plain(m[3]), highlight: true });
    last = m.index + m[0].length;
  }
  if (last < body.length) parts.push({ text: plain(body.slice(last)) });
  return parts.filter((part) => part.text);
}
