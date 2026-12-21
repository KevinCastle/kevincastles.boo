/**
 * Modelos de contenido de la home. Siguen la propuesta de modelos de Atril
 * (docs/handoff/HANDOFF.md). Cuando se conecte Atril, cada texto pasará a
 * tener versión en y es; por ahora el mock está solo en inglés.
 */

export interface Link {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  /** Foto subida a Atril. Sin ella, va la de `src/assets/images/avatar.webp`. */
  avatar?: { src: string; alt: string };
  greeting: string;
  /** Bajada del intro. Las partes con `highlight` van en ink; `href` las vuelve link. */
  summary: Array<{ text: string; highlight?: boolean; href?: string }>;
  location: string;
  /** Zona horaria IANA para la hora del status. */
  timeZone: string;
  github: string;
  /** Usuario de GitHub para la API de contribuciones. */
  githubLogin: string;
  linkedin: string;
  email: string;
  /** Dirección del PDF en el sitio (ver `src/lib/cv.ts`). */
  cvUrl: string;
  /** El PDF subido a Atril, si hay; se copia al sitio en el build. */
  cvSource?: string;
  status: string;
  codingSince: number;
  codingSinceNote: string;
}

export interface Experience {
  company: string;
  /** Logo de la empresa: una imagen local o la URL de una subida a Atril. Sin logo, va la inicial. */
  logo?: ImageMetadata | string;
  role: string;
  start: string;
  end: string;
  achievements: string[];
  open: boolean;
}

export interface Project {
  slug: string;
  name: string;
  /** Título por habilidades: qué demuestra el proyecto. */
  skillsTitle: string;
  summary: string;
  stack: string[];
  /** Sin repo público (proyectos privados) no hay botón de GitHub. */
  repoUrl?: string;
  demoUrl?: string;
  /** Datos de la página del caso de estudio. Todo opcional: lo que falte, no se muestra. */
  /** Ficha: pares libres como Año, Rol, Plataforma, Duración o Estado. */
  facts?: { label: string; value: string }[];
  cover?: CaseImage;
  /** Resultados clave: 3 o 4 frases cortas. */
  highlights?: string[];
  /** El cuerpo del caso, en bloques que se combinan libremente. */
  sections?: CaseSection[];
}

export interface CaseImage {
  src: ImageMetadata | string;
  alt: string;
  caption?: string;
}

/**
 * text: título y texto. split: texto con una imagen al lado. media: una imagen ancha o una
 * galería. quote: una cita destacada. callout: un recuadro (una decisión, algo que aprendí).
 * stats: cifras reales y medibles, nunca inventadas.
 */
export const CASE_SECTION_KINDS = ['text', 'split', 'media', 'quote', 'callout', 'stats'] as const;
export type CaseSectionKind = (typeof CASE_SECTION_KINDS)[number];

export interface CaseSection {
  kind: CaseSectionKind;
  eyebrow?: string;
  heading?: string;
  /** HTML del texto enriquecido de Atril. */
  body?: string;
  images?: CaseImage[];
  quote?: string;
  cite?: string;
  stats?: { value: string; label: string }[];
}

export interface Favorite {
  title: string;
  /** Playing, Reading, Watching… */
  kind: string;
  /** Una imagen local o la URL de una subida a Atril. */
  image?: ImageMetadata | string;
  href?: string;
}

export const USES_ICONS = ['laptop', 'keyboard', 'mouse', 'monitor', 'desktop', 'headphones', 'other'] as const;
export type UsesIcon = (typeof USES_ICONS)[number];

export interface UsesItem {
  name: string;
  /** El modelo o el tipo: "M4 Pro", "Keyboard"… */
  detail: string;
  icon: UsesIcon;
}

export interface Uses {
  /** Foto del escritorio: una imagen local o la URL de una subida a Atril. */
  photo?: { src: ImageMetadata | string; alt: string };
  items: UsesItem[];
}

export interface StackGroup {
  name: string;
  items: string[];
}

export interface Activity {
  /** Niveles 0–4 por día, de la semana más antigua a la más nueva, columna por columna. */
  levels: number[];
  /**
   * Fecha (YYYY-MM-DD) y contribuciones de cada día, en el mismo orden que `levels`.
   * Solo viene con datos reales: sin él, la grilla no muestra tooltip.
   */
  days?: Array<{ date: string; count: number }>;
  total: number | null;
}
