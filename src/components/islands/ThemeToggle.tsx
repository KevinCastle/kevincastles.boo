import { useEffect, useState } from 'react';
import { MoonStarsIcon, SunIcon } from '@phosphor-icons/react';
import { applyTheme, nextTheme, readTheme, type Theme } from '../../lib/theme';

interface Props {
  /** Nombre accesible del botón, traducido por la página. */
  label: string;
}

/**
 * Alterna dark/light. Los dos íconos se renderizan en el servidor y el CSS
 * muestra el del tema activo, así no hay salto antes de hidratar.
 */
export default function ThemeToggle({ label }: Props) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(readTheme());
  }, []);

  function toggle() {
    const target = nextTheme(readTheme());
    const update = () => {
      applyTheme(target);
      setTheme(target);
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(update);
    } else {
      update();
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === null ? undefined : theme === 'light'}
      className="kc-glass grid size-11 cursor-pointer place-items-center rounded-full text-ink"
    >
      <MoonStarsIcon size={20} aria-hidden="true" className="hidden dark:block" />
      <SunIcon size={20} aria-hidden="true" className="block dark:hidden" />
    </button>
  );
}
