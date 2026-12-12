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
    'status.label': 'Status',
    'weather.title': 'Weather',
    'weather.in': 'in',
    'map.label': 'Map of Santiago, Chile',
    'since.title': 'Writing code since',
    'activity.title': 'GitHub activity',
    'activity.total': '{total} contributions in the last 6 months',
    'activity.pending': '[N] contributions in the last 6 months',
    'activity.legend': 'Contribution activity, from less to more',
    'caseStudies.title': 'Case studies',
    'caseStudies.prev': 'Previous project',
    'caseStudies.next': 'Next project',
    'caseStudies.position': 'Project {current} of {total}',
    'caseStudies.cta': 'Case study',
    'favorites.title': "Things I'm into",
    'favorites.prev': 'Previous item',
    'favorites.next': 'Next item',
    'favorites.position': 'Item {current} of {total}',
    'favorites.cover': 'cover',
    'uses.title': 'What I use',
    'uses.hardware': 'Hardware',
    'uses.software': 'Software',
    'stack.title': 'Stack',
    'slide.position': '{current} of {total}',
    'cta.title': 'Looking for a frontend engineer?',
    'cta.body': "I'm open to new roles. Let's talk, or grab my CV.",
    'cta.contact': 'Contact me',
    'footer.builtBy': 'Designed & built by',
    'footer.content': 'Content managed with',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(locale: Locale) {
  return function t(key: UiKey): string {
    // Mientras no exista la versión en español, se usa la inglesa.
    const dict = (ui as Record<string, Partial<Record<UiKey, string>>>)[locale] ?? ui.en;
    return dict[key] ?? ui.en[key];
  };
}
