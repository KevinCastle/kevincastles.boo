/**
 * Lógica pura de los carruseles, separada del DOM para poder testearla.
 *
 * El carrusel es un contenedor con scroll horizontal y scroll-snap: el swipe
 * y el fallback sin JavaScript son nativos. Estas funciones deciden a qué
 * slide ir y cuál está activo a partir de las posiciones de los slides.
 */

/** Índice del slide cuyo borde izquierdo está más cerca de la posición de scroll. */
export function nearestIndex(offsets: readonly number[], scrollLeft: number): number {
  if (offsets.length === 0) return 0;
  let best = 0;
  let bestDistance = Infinity;
  offsets.forEach((offset, index) => {
    const distance = Math.abs(offset - scrollLeft);
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  });
  return best;
}

/**
 * Último índice al que se puede llegar haciendo scroll. Cuando se ven varios
 * items a la vez, los últimos nunca quedan alineados a la izquierda: el
 * scroll se acaba antes.
 */
export function lastReachableIndex(offsets: readonly number[], maxScroll: number): number {
  const index = offsets.findIndex((offset) => offset >= maxScroll - 1);
  return index === -1 ? Math.max(offsets.length - 1, 0) : index;
}

export interface CarouselPosition {
  offsets: readonly number[];
  scrollLeft: number;
  maxScroll: number;
}

/** Tolerancia en px para considerar que el scroll llegó a un borde (subpíxeles, zoom). */
const EDGE_TOLERANCE = 2;

/**
 * Siguiente índice en la dirección pedida. Da la vuelta en los bordes,
 * como en el diseño: después del último vuelve al primero y viceversa.
 */
export function targetIndex(position: CarouselPosition, direction: 1 | -1): number {
  const { offsets, scrollLeft, maxScroll } = position;
  if (offsets.length <= 1) return 0;

  const last = lastReachableIndex(offsets, maxScroll);
  const current = Math.min(nearestIndex(offsets, scrollLeft), last);
  const atStart = scrollLeft <= EDGE_TOLERANCE;
  const atEnd = scrollLeft >= maxScroll - EDGE_TOLERANCE;

  if (direction === 1) return atEnd ? 0 : Math.min(current + 1, last);
  return atStart ? last : Math.max(current - 1, 0);
}

/** Posición de scroll para un índice, sin pasarse del máximo. */
export function scrollLeftFor(offsets: readonly number[], index: number, maxScroll: number): number {
  const offset = offsets[index] ?? 0;
  return Math.min(Math.max(offset, 0), Math.max(maxScroll, 0));
}

/** Reemplaza {current} y {total} en un texto traducido, p. ej. "{current} of {total}". */
export function formatPosition(template: string, current: number, total: number): string {
  return template.replace('{current}', String(current)).replace('{total}', String(total));
}

export type CarouselKeyAction = 'prev' | 'next' | 'first' | 'last' | null;

/** Teclas que maneja el carrusel cuando el foco está dentro. */
export function keyAction(key: string): CarouselKeyAction {
  switch (key) {
    case 'ArrowLeft':
      return 'prev';
    case 'ArrowRight':
      return 'next';
    case 'Home':
      return 'first';
    case 'End':
      return 'last';
    default:
      return null;
  }
}
