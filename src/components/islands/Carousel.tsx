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
import { CaretLeftIcon, CaretRightIcon, HandGrabbingIcon } from '@phosphor-icons/react';
import {
  formatPosition,
  keyAction,
  lastReachableIndex,
  nearestIndex,
  scrollLeftFor,
  targetIndex,
} from '../../lib/carousel';

interface Props {
  /** Nombre accesible del carrusel, p. ej. "Case studies". */
  label: string;
  /** Eyebrow visible arriba a la izquierda. Por defecto, el mismo label. */
  heading?: string;
  /** Textos traducidos de los controles. */
  prevLabel: string;
  nextLabel: string;
  /** Plantilla del anuncio para lectores de pantalla, con {current} y {total}. */
  positionTemplate: string;
  /**
   * one: un slide por vista (casos de estudio).
   * auto: cada slide mide lo que mide su contenido y se ven varios (galería).
   */
  perView?: 'one' | 'auto';
  /** Puntos de posición debajo. Pensados para perView="one". */
  dots?: boolean;
  /** Colores de flechas y puntos según la card que lo contiene. */
  tone?: 'glass' | 'accent';
  /**
   * arrows: flechas arriba a la derecha.
   * drag: sin flechas; la pista se arrastra con el mouse y muestra el aviso dragHint.
   * En los dos modos funcionan el swipe, el teclado y el anuncio de posición.
   */
  controls?: 'arrows' | 'drag';
  /** Texto corto del aviso en modo drag, p. ej. "drag". */
  dragHint?: string;
  /** Nombre accesible de la pista con scroll. */
  trackLabel?: string;
  /** Slides, normalmente <CarouselSlide> desde Astro. */
  children: ReactNode;
}

const SLIDE_SELECTOR = '[data-carousel-slide]';

/**
 * Comportamiento compartido de los carruseles. El contenido de los slides
 * viene de Astro (HTML estático); esta isla solo agrega flechas, teclado,
 * puntos y el anuncio del slide activo. El swipe es scroll-snap nativo, y
 * sin JavaScript queda una fila con scroll horizontal.
 */
export default function Carousel({
  label,
  heading = label,
  prevLabel,
  nextLabel,
  positionTemplate,
  perView = 'one',
  dots = false,
  tone = 'glass',
  controls = 'arrows',
  dragHint,
  trackLabel,
  children,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const [total, setTotal] = useState(0);
  /** Posiciones a las que el carrusel puede llegar: con varias cards a la vista, menos que `total`. */
  const [stops, setStops] = useState(0);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return null;
    const slides = Array.from(track.querySelectorAll<HTMLElement>(SLIDE_SELECTOR));
    return {
      track,
      offsets: slides.map((slide) => slide.offsetLeft),
      scrollLeft: track.scrollLeft,
      maxScroll: track.scrollWidth - track.clientWidth,
    };
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const m = measure();
      if (!m) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      m.track.scrollTo({
        left: scrollLeftFor(m.offsets, index, m.maxScroll),
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    },
    [measure],
  );

  const step = useCallback(
    (direction: 1 | -1) => {
      const m = measure();
      if (m) goTo(targetIndex(m, direction));
    },
    [goTo, measure],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    setEnhanced(true);

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const m = measure();
        if (!m) return;
        const last = lastReachableIndex(m.offsets, m.maxScroll);
        setTotal(m.offsets.length);
        setStops(last + 1);
        // En el tope derecho el último punto queda activo, aunque el snap no calce exacto.
        const atEnd = m.maxScroll > 0 && m.scrollLeft >= m.maxScroll - 2;
        setActive(atEnd ? last : Math.min(nearestIndex(m.offsets, m.scrollLeft), last));
      });
    };

    update();
    track.addEventListener('scroll', update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(track);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', update);
      resize.disconnect();
    };
  }, [measure]);

  // Arrastre con mouse (en touch el scroll ya es nativo). Mientras se arrastra se apaga el
  // scroll-snap para que la pista siga al puntero; al soltar vuelve y se acomoda sola.
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  /** Se activa al soltar después de arrastrar, para que ese click no abra un link. */
  const suppressClick = useRef(false);
  const [dragging, setDragging] = useState(false);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (controls !== 'drag' || event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { x: event.clientX, left: track.scrollLeft, moved: false };
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    const track = trackRef.current;
    if (!state || !track) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) < 5) return;
    if (!state.moved) {
      state.moved = true;
      setDragging(true);
      track.setPointerCapture(event.pointerId);
    }
    track.scrollLeft = state.left - dx;
  }

  function endDrag() {
    const moved = drag.current?.moved ?? false;
    drag.current = null;
    if (!moved) return;
    setDragging(false);
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
  }

  function onClickCapture(event: MouseEvent<HTMLDivElement>) {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    const action = keyAction(event.key);
    if (!action) return;
    // Home y End solo cuando el foco está en la pista, para no robarle esas teclas a los links.
    const onTrack = event.target === trackRef.current;
    if ((action === 'first' || action === 'last') && !onTrack) return;
    event.preventDefault();
    if (action === 'prev') step(-1);
    else if (action === 'next') step(1);
    else if (action === 'first') goTo(0);
    else {
      const m = measure();
      if (m) goTo(lastReachableIndex(m.offsets, m.maxScroll));
    }
  }

  const multiple = total > 1;

  return (
    <section
      className="kc-carousel"
      aria-roledescription="carousel"
      aria-label={label}
      data-tone={tone}
      data-per-view={perView}
      data-enhanced={enhanced || undefined}
      data-controls={controls}
      onKeyDown={onKeyDown}
    >
      <div className="kc-carousel__header flex items-center justify-between gap-3">
        <h2 className="kc-carousel__heading font-mono text-label uppercase">{heading}</h2>
        {controls === 'drag' && dragHint && (
          <span className="kc-carousel__hint font-mono text-label" aria-hidden="true">
            <HandGrabbingIcon size={14} weight="duotone" />
            {dragHint}
          </span>
        )}
        {/* Reservan su espacio antes de hidratar (invisible) para que el layout no salte. */}
        {controls === 'arrows' && (
          <div
            className={`kc-carousel__controls flex gap-1.5${enhanced ? '' : ' invisible'}`}
            hidden={total > 0 && !multiple}
          >
            <button type="button" className="kc-carousel__arrow" aria-label={prevLabel} onClick={() => step(-1)}>
              <CaretLeftIcon size={18} weight="bold" aria-hidden="true" />
            </button>
            <button type="button" className="kc-carousel__arrow" aria-label={nextLabel} onClick={() => step(1)}>
              <CaretRightIcon size={18} weight="bold" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="kc-carousel__track"
        // Contenedor con scroll: tiene que poder recibir foco para usarse con teclado.
        tabIndex={0}
        aria-label={trackLabel}
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        {children}
      </div>

      {dots && enhanced && stops > 1 && (
        <div className="kc-carousel__dots" aria-hidden="true">
          {Array.from({ length: stops }, (_, index) => (
            <span key={index} className="kc-carousel__dot" data-active={index === active || undefined} />
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {enhanced && total > 0 ? formatPosition(positionTemplate, active + 1, total) : ''}
      </p>
    </section>
  );
}
