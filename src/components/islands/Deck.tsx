import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { HandGrabbingIcon } from '@phosphor-icons/react';
import { formatPosition } from '../../lib/carousel';
import { deckPosition, wrapIndex } from '../../lib/deck';

interface Props {
  /** Nombre accesible del mazo y eyebrow visible, p. ej. "Things I'm into". */
  label: string;
  /** Aviso corto junto al título, p. ej. "drag". */
  hint?: string;
  /** Anuncio del slide activo, con {current} y {total}. */
  positionTemplate: string;
  /** Nombre de cada punto, con {current} y {total}: "Show item {current}". */
  showTemplate: string;
  /** Nombre accesible de la zona que se arrastra. */
  stageLabel: string;
  /** Cantidad de slides: Astro la sabe y así los puntos se dibujan antes de hidratar. */
  total: number;
  /** Slides con `data-deck-slide`, desde Astro. Astro ya les pone la posición inicial. */
  children: ReactNode;
}

const SLIDE_SELECTOR = '[data-deck-slide]';
/** Píxeles de arrastre por cada paso. */
const STEP_DISTANCE = 56;
/** Hasta aquí un arrastre todavía cuenta como click. */
const CLICK_SLOP = 5;

/**
 * Mazo infinito: un slide al centro, los vecinos a los lados más chicos y detrás, y
 * el resto oculto. Avanzar hace girar el mazo; el que entra aparece desde atrás.
 * Cada slide existe una sola vez, así que el lector de pantalla y el teclado no ven
 * copias. Esta isla solo mueve `data-deck-pos` en los slides; el CSS hace el resto.
 */
export default function Deck({ label, hint, positionTemplate, showTemplate, stageLabel, total, children }: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  /** El anuncio solo después de que la persona movió el mazo, no al cargar. */
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      setActive(wrapIndex(index, total));
      setTouched(true);
    },
    [total],
  );

  useEffect(() => setEnhanced(true), []);

  // Cada slide toma su lugar en el círculo. Solo el del centro queda para el lector de pantalla.
  useEffect(() => {
    const slides = stageRef.current?.querySelectorAll<HTMLElement>(SLIDE_SELECTOR) ?? [];
    slides.forEach((slide, index) => {
      const position = deckPosition(index, active, slides.length);
      slide.dataset.deckPos = position;
      slide.toggleAttribute('aria-hidden', position !== 'center');
    });
  }, [active]);

  // Arrastre (mouse y touch): cada STEP_DISTANCE píxeles avanza uno, y se puede seguir.
  const drag = useRef<{ id: number; x: number; startX: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  function setNudge(px: number) {
    stageRef.current?.style.setProperty('--deck-drag', `${px}px`);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, startX: event.clientX, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    if (!state.moved) {
      if (Math.abs(event.clientX - state.startX) < CLICK_SLOP) return;
      state.moved = true;
      setDragging(true);
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // El puntero ya no existe (se soltó justo antes): el arrastre sigue sin captura.
      }
    }
    const dx = event.clientX - state.x;
    if (Math.abs(dx) >= STEP_DISTANCE) {
      // Arrastrar a la izquierda trae el de la derecha.
      setActive((current) => wrapIndex(current + (dx < 0 ? 1 : -1), total));
      setTouched(true);
      state.x = event.clientX;
      setNudge(0);
    } else {
      // Un poco de seguimiento mientras se arrastra, para que se sienta en la mano.
      setNudge(dx * 0.35);
    }
  }

  function endDrag() {
    const state = drag.current;
    drag.current = null;
    setNudge(0);
    if (!state?.moved) return;
    setDragging(false);
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    // Click en un vecino: pasa al centro (y no abre su link).
    const slide = (event.target as Element).closest<HTMLElement>(SLIDE_SELECTOR);
    const position = slide?.dataset.deckPos;
    if (slide && (position === 'prev' || position === 'next')) {
      event.preventDefault();
      event.stopPropagation();
      goTo(active + (position === 'next' ? 1 : -1));
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, () => void> = {
      ArrowLeft: () => goTo(active - 1),
      ArrowRight: () => goTo(active + 1),
      Home: () => goTo(0),
      End: () => goTo(total - 1),
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    move();
  }

  return (
    <section className="kc-deck" aria-roledescription="carousel" aria-label={label} data-enhanced={enhanced || undefined}>
      <div className="kc-deck__header flex items-center justify-between gap-3">
        <h2 className="kc-deck__heading font-mono text-label uppercase">{label}</h2>
        {hint && (
          <span className="kc-deck__hint font-mono text-label" aria-hidden="true">
            <HandGrabbingIcon size={14} weight="duotone" />
            {hint}
          </span>
        )}
      </div>

      <div
        ref={stageRef}
        className="kc-deck__stage"
        tabIndex={0}
        aria-label={stageLabel}
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>

      {total > 1 && (
        <div className="kc-deck__dots">
          {Array.from({ length: total }, (_, index) => (
            <button
              key={index}
              type="button"
              className="kc-deck__dot"
              aria-label={formatPosition(showTemplate, index + 1, total)}
              aria-current={index === active ? 'true' : undefined}
              disabled={!enhanced}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {touched ? formatPosition(positionTemplate, active + 1, total) : ''}
      </p>
    </section>
  );
}
