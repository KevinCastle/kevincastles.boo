/**
 * Posiciones del mazo infinito (islands/Deck.tsx). Cada slide existe una sola vez;
 * su lugar se calcula girando en círculo desde el activo, así que el mazo no termina.
 *
 *   before · prev · center · next · after
 *
 * prev y next se ven a los lados, más chicos y detrás. before y after están ocultos,
 * detrás de los lados: de ahí entra el siguiente y ahí se va el que sale.
 */
export type DeckPosition = 'before' | 'prev' | 'center' | 'next' | 'after';

/** Distancia con signo desde el activo, por el camino más corto del círculo. */
export function deckOffset(index: number, active: number, total: number): number {
  if (total <= 0) return 0;
  const forward = (((index - active) % total) + total) % total;
  // Empate (total par): el que está justo enfrente va a la derecha.
  return forward > total / 2 ? forward - total : forward;
}

export function deckPosition(index: number, active: number, total: number): DeckPosition {
  const offset = deckOffset(index, active, total);
  if (offset === 0) return 'center';
  if (offset === -1) return 'prev';
  if (offset === 1) return 'next';
  return offset < 0 ? 'before' : 'after';
}

/** Índice siguiente o anterior, dando la vuelta. */
export function wrapIndex(index: number, total: number): number {
  return total > 0 ? ((index % total) + total) % total : 0;
}
