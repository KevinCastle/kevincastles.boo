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
  cvUrl: string;
  status: string;
  codingSince: number;
  codingSinceNote: string;
}

export interface Experience {
  company: string;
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
  repoUrl: string;
  demoUrl?: string;
}

export interface Favorite {
  title: string;
  /** Playing, Reading, Watching… */
  kind: string;
  /** Una imagen local o la URL de una subida a Atril. */
  image?: ImageMetadata | string;
  href?: string;
}

export interface UsesItem {
  name: string;
  category: string;
}

export interface StackGroup {
  name: string;
  items: string[];
}

export interface Weather {
  temperature: number;
  description: string;
}

export interface Activity {
  /** Niveles 0–4 por día, de la semana más antigua a la más nueva, columna por columna. */
  levels: number[];
  total: number | null;
}
