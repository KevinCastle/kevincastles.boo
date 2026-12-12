export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'theme';

export function isTheme(value: unknown): value is Theme {
  return value === 'dark' || value === 'light';
}

/**
 * La elección guardada manda; si no hay, se sigue prefers-color-scheme.
 * El tema primario del sistema es dark.
 * Ojo: el script inline de BaseLayout repite esta lógica porque corre
 * antes del primer pintado y no puede importar módulos.
 */
export function resolveTheme(stored: string | null, prefersLight: boolean): Theme {
  if (isTheme(stored)) return stored;
  return prefersLight ? 'light' : 'dark';
}

export function nextTheme(current: Theme): Theme {
  return current === 'dark' ? 'light' : 'dark';
}

export function readTheme(root: HTMLElement = document.documentElement): Theme {
  const value = root.dataset.theme;
  return isTheme(value) ? value : 'dark';
}

export function applyTheme(theme: Theme, root: HTMLElement = document.documentElement): void {
  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Almacenamiento bloqueado (modo privado, etc.): el tema cambia igual, solo no se recuerda.
  }
}
