/**
 * Inclinación 3D de las cards, con dos modos:
 *
 * - follow: la card se hunde en la esquina donde está el mouse y lo sigue. Para cards
 *   sin interacción (clima, mapa, stack…).
 * - press: la card solo crece un poco con el mouse encima. Al apretar un control (botón,
 *   link, summary) o una slide de carrusel se hunde hacia el punto del click, y al
 *   soltar vuelve con un pequeño rebote. Para cards con botones, links o carruseles.
 *
 * `data-tilt` sin valor elige solo: press si la card tiene controles, follow si no.
 * `data-tilt="follow"` o `data-tilt="press"` lo fija. `data-tilt-zoom="off"` quita el
 * crecimiento al pasar el mouse (la inclinación queda), para cards cuyo contenido hace su propio zoom.
 *
 * Todo se mueve con un resorte (posición, velocidad, rigidez y amortiguación); cada
 * gesto usa uno distinto, y el de soltar es el único con poca amortiguación, que es
 * lo que da el rebote. El CSS (global.css, `.kc-card[data-tilting]`) lee --kc-rx,
 * --kc-ry y --kc-s; en reposo se quitan, para que el texto no quede con transform.
 * Solo con mouse y sin movimiento reducido.
 */

type Mode = 'follow' | 'press';

interface Spring {
  stiffness: number;
  damping: number;
}

/** Grados en los bordes. */
const MAX_ANGLE = 6;
const HOVER_SCALE = 1.02;
/** Movimiento, en px, desde el que apretar pasa a ser arrastrar (carruseles). */
const DRAG_THRESHOLD = 5;

/** Seguir al mouse: sin rebote, con algo de peso. */
const FOLLOW: Spring = { stiffness: 170, damping: 26 };
/** Hundirse al apretar: rápido y firme. */
const PRESS: Spring = { stiffness: 420, damping: 32 };
/** Soltar: poca amortiguación, se pasa un poco y vuelve. */
const RELEASE: Spring = { stiffness: 320, damping: 17 };

const CONTROLS = 'a[href], button, summary, [role="button"], input, select, textarea, label';
/** Lo que vuelve interactiva una card. Las islas de React cuentan aunque aún no hayan cargado sus botones. */
const INTERACTIVE = `${CONTROLS}, astro-island`;
/**
 * Donde un click inclina la card en modo press: los controles, y las slides de los
 * carruseles, que se tocan en cualquier punto (p. ej. las portadas de favoritos).
 */
const PRESS_TARGETS = `${CONTROLS}, [data-carousel-slide], [data-deck-slide]`;

interface Axis {
  value: number;
  velocity: number;
  target: number;
}

interface State {
  mode: Mode;
  rx: Axis;
  ry: Axis;
  s: Axis;
  spring: Spring;
  hovering: boolean;
  /** Escala con el mouse encima: HOVER_SCALE, o 1 si la card tiene `data-tilt-zoom="off"`. */
  hoverScale: number;
  /** Dónde empezó el click, para notar si se convierte en arrastre. */
  press: { x: number; y: number } | null;
  frame: number;
  last: number;
}

const states = new WeakMap<HTMLElement, State>();

const axis = (value: number): Axis => ({ value, velocity: 0, target: value });

function stepAxis(a: Axis, spring: Spring, dt: number) {
  const force = spring.stiffness * (a.target - a.value) - spring.damping * a.velocity;
  a.velocity += force * dt;
  a.value += a.velocity * dt;
}

const atRest = (a: Axis, epsilon: number) =>
  Math.abs(a.target - a.value) < epsilon && Math.abs(a.velocity) < epsilon;

function render(el: HTMLElement, state: State) {
  el.style.setProperty('--kc-rx', `${state.rx.value.toFixed(3)}deg`);
  el.style.setProperty('--kc-ry', `${state.ry.value.toFixed(3)}deg`);
  el.style.setProperty('--kc-s', state.s.value.toFixed(4));
}

function clear(el: HTMLElement) {
  el.removeAttribute('data-tilting');
  el.style.removeProperty('--kc-rx');
  el.style.removeProperty('--kc-ry');
  el.style.removeProperty('--kc-s');
}

function tick(el: HTMLElement, state: State, now: number) {
  // Pasos chicos y fijos: el resorte es estable aunque un cuadro llegue tarde.
  let remaining = Math.min((now - state.last) / 1000, 0.064);
  state.last = now;
  while (remaining > 0) {
    const dt = Math.min(remaining, 1 / 240);
    stepAxis(state.rx, state.spring, dt);
    stepAxis(state.ry, state.spring, dt);
    stepAxis(state.s, state.spring, dt);
    remaining -= dt;
  }

  const settled = atRest(state.rx, 0.01) && atRest(state.ry, 0.01) && atRest(state.s, 0.0005);
  if (!settled) {
    render(el, state);
    state.frame = requestAnimationFrame((t) => tick(el, state, t));
    return;
  }

  state.frame = 0;
  for (const a of [state.rx, state.ry, state.s]) {
    a.value = a.target;
    a.velocity = 0;
  }
  if (state.s.target === 1 && state.rx.target === 0 && state.ry.target === 0) clear(el);
  else render(el, state);
}

function animate(el: HTMLElement, state: State, spring: Spring) {
  state.spring = spring;
  el.setAttribute('data-tilting', '');
  if (state.frame) return;
  state.last = performance.now();
  state.frame = requestAnimationFrame((t) => tick(el, state, t));
}

/** El ángulo que hunde la card en el punto (x, y) de la pantalla. */
function aim(el: HTMLElement, state: State, x: number, y: number) {
  const rect = el.getBoundingClientRect();
  // -1 a 1 desde el centro.
  const nx = ((x - rect.left) / rect.width) * 2 - 1;
  const ny = ((y - rect.top) / rect.height) * 2 - 1;
  state.rx.target = -ny * MAX_ANGLE;
  state.ry.target = nx * MAX_ANGLE;
}

function level(state: State) {
  state.rx.target = 0;
  state.ry.target = 0;
}

function attach(el: HTMLElement) {
  const preset = el.dataset.tilt;
  const mode: Mode = preset === 'follow' || preset === 'press' ? preset : el.matches(CONTROLS) || el.querySelector(INTERACTIVE) ? 'press' : 'follow';
  const state: State = {
    mode,
    rx: axis(0),
    ry: axis(0),
    s: axis(1),
    spring: FOLLOW,
    hovering: false,
    hoverScale: el.dataset.tiltZoom === 'off' ? 1 : HOVER_SCALE,
    press: null,
    frame: 0,
    last: 0,
  };
  states.set(el, state);

  el.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    state.hovering = true;
    state.s.target = state.hoverScale;
    animate(el, state, state.press ? PRESS : FOLLOW);
  });

  el.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return;
    state.hovering = false;
    state.s.target = 1;
    // Si sigue apretado, el rebote llega al soltar (en window).
    if (!state.press) {
      level(state);
      animate(el, state, FOLLOW);
    }
  });

  el.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;

    if (state.press) {
      // Se movió lo suficiente: es un arrastre, no un click. La card se endereza.
      const moved = Math.hypot(event.clientX - state.press.x, event.clientY - state.press.y);
      if (moved > DRAG_THRESHOLD) {
        state.press = null;
        level(state);
        animate(el, state, FOLLOW);
      }
      return;
    }

    if (state.mode !== 'follow') return;
    // Con un botón apretado (seleccionando texto) se queda derecha.
    if (event.buttons !== 0) level(state);
    else aim(el, state, event.clientX, event.clientY);
    animate(el, state, FOLLOW);
  });

  if (mode !== 'press') return;

  el.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const control = (event.target as Element).closest(PRESS_TARGETS);
    if (!control || !el.contains(control)) return;

    state.press = { x: event.clientX, y: event.clientY };
    aim(el, state, event.clientX, event.clientY);
    animate(el, state, PRESS);

    const release = () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      if (!state.press) return;
      state.press = null;
      level(state);
      state.s.target = state.hovering ? state.hoverScale : 1;
      animate(el, state, RELEASE);
    };
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
  });
}

let initialized = false;

export function initTilt() {
  if (initialized) return;
  initialized = true;

  const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (!canTilt.matches) return;

  for (const el of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    if (!states.has(el)) attach(el);
  }
}
