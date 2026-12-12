import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react';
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
  children,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const [total, setTotal] = useState(0);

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
        setTotal(m.offsets.length);
        setActive(Math.min(nearestIndex(m.offsets, m.scrollLeft), lastReachableIndex(m.offsets, m.maxScroll)));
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
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="kc-carousel__heading font-mono text-label uppercase">{heading}</h2>
        {/* Reservan su espacio antes de hidratar (invisible) para que el layout no salte. */}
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
      </div>

      <div
        ref={trackRef}
        className="kc-carousel__track"
        // Contenedor con scroll: tiene que poder recibir foco para usarse con teclado.
        tabIndex={0}
      >
        {children}
      </div>

      {dots && enhanced && multiple && (
        <div className="kc-carousel__dots" aria-hidden="true">
          {Array.from({ length: total }, (_, index) => (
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
