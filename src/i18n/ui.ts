/**
 * Textos de interfaz (no de contenido). El contenido viene de Atril;
 * esto es lo que el sitio dice por sí mismo: nav, etiquetas y controles.
 */
export const languages = { en: 'English', es: 'Español' } as const;
export type Locale = keyof typeof languages;
export const defaultLocale: Locale = 'en';

export const ui = {
  en: {
    'meta.title': 'Kevin Castillo — Frontend engineer',
    'meta.description':
      'Frontend engineer in Santiago, Chile. Design systems, Smart TV apps and fast, accessible web apps.',
    'nav.label': 'Main',
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.cv': 'CV',
    'lang.switch': 'Switch to Spanish',
    'theme.switch': 'Switch theme',
    'intro.avatarAlt': 'Kevin Castillo',
    'intro.downloadCv': 'Download CV',
    'experience.title': 'Experience',
    'experience.fullCv': 'Full CV',
    'funFacts.title': 'Fun facts',
    'funFacts.next': 'Another one',
    'funFacts.position': 'Fact {current} of {total}',
    'status.label': 'Status',
    'weather.title': 'Weather',
    'weather.in': 'in',
    'map.label': 'Map of Santiago, Chile',
    'since.title': 'Writing code since',
    'activity.title': 'GitHub activity',
    'activity.total': '{total} contributions in the last 6 months',
    'activity.pending': '[N] contributions in the last 6 months',
    'activity.less': 'Less',
    'activity.more': 'More',
    'caseStudies.title': 'Case studies',
    'caseStudies.prev': 'Previous project',
    'caseStudies.next': 'Next project',
    'caseStudies.position': 'Project {current} of {total}',
    'caseStudies.cta': 'Case study',
    'favorites.title': "Things I'm into",
    'favorites.prev': 'Previous item',
    'favorites.next': 'Next item',
    'favorites.position': 'Item {current} of {total}',
    'favorites.drag': 'drag',
    'favorites.scroll': 'Favorites, scroll horizontally',
    'favorites.cover': 'cover',
    'uses.title': 'What I use',
    'stack.title': 'Stack',
    'slide.position': '{current} of {total}',
    'cta.title': 'Looking for a frontend engineer?',
    'cta.body': "I'm open to new roles. Let's talk, or grab my CV.",
    'cta.contact': 'Contact me',
    'footer.builtBy': 'Designed & built by',
    'footer.content': 'Content managed with',
  },
  es: {
    'meta.title': 'Kevin Castillo — Ingeniero frontend',
    'meta.description':
      'Ingeniero frontend en Santiago, Chile. Design systems, apps para Smart TV y aplicaciones web rápidas y accesibles.',
    'nav.label': 'Principal',
    'nav.home': 'Inicio',
    'nav.projects': 'Proyectos',
    'nav.cv': 'CV',
    'lang.switch': 'Cambiar a inglés',
    'theme.switch': 'Cambiar tema',
    'intro.avatarAlt': 'Kevin Castillo',
    'intro.downloadCv': 'Descargar CV',
    'experience.title': 'Experiencia',
    'experience.fullCv': 'CV completo',
    'funFacts.title': 'Datos curiosos',
    'funFacts.next': 'Otro',
    'funFacts.position': 'Dato {current} de {total}',
    'status.label': 'Estado',
    'weather.title': 'Clima',
    'weather.in': 'en',
    'map.label': 'Mapa de Santiago, Chile',
    'since.title': 'Programando desde',
    'activity.title': 'Actividad en GitHub',
    'activity.total': '{total} contribuciones en los últimos 6 meses',
    'activity.pending': '[N] contribuciones en los últimos 6 meses',
    'activity.less': 'Menos',
    'activity.more': 'Más',
    'caseStudies.title': 'Casos de estudio',
    'caseStudies.prev': 'Proyecto anterior',
    'caseStudies.next': 'Proyecto siguiente',
    'caseStudies.position': 'Proyecto {current} de {total}',
    'caseStudies.cta': 'Caso de estudio',
    'favorites.title': 'Lo que me gusta',
    'favorites.prev': 'Anterior',
    'favorites.next': 'Siguiente',
    'favorites.position': 'Elemento {current} de {total}',
    'favorites.drag': 'arrastra',
    'favorites.scroll': 'Favoritos, desplázate horizontalmente',
    'favorites.cover': 'portada',
    'uses.title': 'Lo que uso',
    'stack.title': 'Stack',
    'slide.position': '{current} de {total}',
    'cta.title': '¿Buscas un ingeniero frontend?',
    'cta.body': 'Estoy abierto a nuevos roles. Conversemos, o descarga mi CV.',
    'cta.contact': 'Contáctame',
    'footer.builtBy': 'Diseñado y desarrollado por',
    'footer.content': 'Contenido gestionado con',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(locale: Locale) {
  return function t(key: UiKey): string {
    // Si falta un texto en un idioma, se usa el inglés.
    const dict = (ui as Record<string, Partial<Record<UiKey, string>>>)[locale] ?? ui.en;
    return dict[key] ?? ui.en[key];
  };
}
