/**
 * Escena de la mascota: carga el .glb, la ilumina según el tema y la hace mirar al cursor.
 * Se importa de forma diferida desde Mascot.astro, así three.js no pesa en la carga inicial.
 * El modelo se genera con scripts/mascot/build_head.py.
 */
import {
  DirectionalLight,
  Group,
  HemisphereLight,
  MathUtils,
  type Object3D,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import dracoJs from 'three/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js?url';
import dracoWasm from 'three/examples/jsm/libs/draco/gltf/draco_decoder.wasm?url';
import modelUrl from '../assets/models/mascot.glb?url';
import { readTheme } from './theme';

const { clamp, degToRad: rad } = MathUtils;

/** Franja vertical del modelo que se ve: de debajo de la boca a la punta del pelo. */
const VIEW = { bottom: -0.43, top: 1.34 };
const FOV = 18;

const MAX_YAW = 25; // giro de la cabeza, en grados
const MAX_PITCH = 14;
const REACH = 420; // px hasta el cursor con los que se llega al tope
const REST = { yaw: -10, pitch: 0 };
const TILT = rad(-4); // la cabeza va apenas ladeada, como en el dibujo original
const EASE_HEAD = 7; // 1/s: los ojos llegan antes que la cabeza
const EASE_EYES = 16;
const BLINK_MS = 170;

export async function mountMascot(canvas: HTMLCanvasElement): Promise<void> {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  const draco = new DRACOLoader().setDecoderPath({ js: dracoJs, wasm: dracoWasm }).setWorkerLimit(1);
  const gltf = await new GLTFLoader()
    .setDRACOLoader(draco)
    .loadAsync(modelUrl)
    .finally(() => draco.dispose());

  const scene = new Scene();
  const head = new Group();
  head.add(gltf.scene);
  head.rotation.order = 'YXZ';
  scene.add(head);
  const gaze = gltf.scene.getObjectByName('Gaze');
  const eyes = ['EyeL', 'EyeR'].map((n) => gltf.scene.getObjectByName(n)).filter((o): o is Object3D => !!o);

  const camera = new PerspectiveCamera(FOV, 1, 1, 20);
  const middle = (VIEW.top + VIEW.bottom) / 2;
  camera.position.set(0, middle, (VIEW.top - VIEW.bottom) / 2 / Math.tan(rad(FOV / 2)));

  // Luz: relleno + principal, y dos de borde por detrás que separan el pelo del fondo.
  const fill = new HemisphereLight('#fff6ee', '#a98a78');
  const key = new DirectionalLight('#fff3e4');
  key.position.set(-2.2, 3, 3.2);
  const rimLeft = new DirectionalLight('#9d87f0');
  rimLeft.position.set(-2.4, 1.8, -4.2);
  const rimRight = new DirectionalLight('#f6b93b');
  rimRight.position.set(2.4, 1.8, -4.2);
  scene.add(fill, key, rimLeft, rimRight);

  const applyTheme = () => {
    const dark = readTheme() === 'dark';
    fill.intensity = dark ? 1.7 : 2.1;
    key.intensity = dark ? 2 : 2.2;
    rimLeft.intensity = dark ? 5 : 1.2;
    rimRight.intensity = dark ? 3.5 : 1;
  };

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = { yaw: REST.yaw, pitch: REST.pitch };
  const now = { yaw: REST.yaw, pitch: REST.pitch, eyeYaw: 0, eyePitch: 0 };
  let raf = 0;
  let last = 0;
  let visible = false;
  let blinkStart = -1;
  let blinkTimer = 0;

  const draw = () => {
    head.rotation.set(rad(now.pitch), rad(now.yaw), TILT);
    // Hacia arriba casi no se mueven: el párpado los tapa.
    gaze?.rotation.set(rad(clamp(now.eyePitch, -1, 5)), rad(now.eyeYaw), 0);
    renderer.render(scene, camera);
  };

  const frame = (time: number) => {
    const dt = Math.min(0.05, last ? (time - last) / 1000 : 1 / 60);
    last = time;
    const headStep = 1 - Math.exp(-EASE_HEAD * dt);
    const eyeStep = 1 - Math.exp(-EASE_EYES * dt);
    const eyeYaw = clamp((target.yaw - REST.yaw) * 0.3, -7, 7);
    const eyePitch = clamp(target.pitch * 0.35, -1, 5);
    now.yaw += (target.yaw - now.yaw) * headStep;
    now.pitch += (target.pitch - now.pitch) * headStep;
    now.eyeYaw += (eyeYaw - now.eyeYaw) * eyeStep;
    now.eyePitch += (eyePitch - now.eyePitch) * eyeStep;

    let blinking = false;
    if (blinkStart >= 0) {
      const t = (time - blinkStart) / BLINK_MS;
      blinking = t < 1;
      const open = blinking ? Math.abs(1 - 2 * clamp(t, 0, 1)) : 1;
      for (const eye of eyes) eye.scale.y = Math.max(0.05, open);
      if (!blinking) blinkStart = -1;
    }
    draw();

    const settled =
      Math.abs(target.yaw - now.yaw) < 0.05 &&
      Math.abs(target.pitch - now.pitch) < 0.05 &&
      Math.abs(eyeYaw - now.eyeYaw) < 0.05 &&
      Math.abs(eyePitch - now.eyePitch) < 0.05;
    if (visible && (blinking || !settled)) {
      raf = requestAnimationFrame(frame);
    } else {
      raf = 0; // asentada o fuera de pantalla: se detiene el bucle
      last = 0;
    }
  };
  const wake = () => {
    if (!raf && visible) raf = requestAnimationFrame(frame);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };

  applyTheme();
  resize();
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(() => {
    applyTheme();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  canvas.dataset.ready = '';

  if (reduceMotion) return; // queda quieta en su pose de reposo

  const lookAt = (x: number, y: number) => {
    if (!visible) return;
    const r = canvas.getBoundingClientRect();
    target.yaw = clamp((x - (r.left + r.width / 2)) / REACH, -1, 1) * MAX_YAW;
    target.pitch = clamp((y - (r.top + r.height * 0.7)) / REACH, -1, 1) * MAX_PITCH;
    wake();
  };
  const rest = () => {
    Object.assign(target, REST);
    wake();
  };
  const scheduleBlink = () => {
    clearTimeout(blinkTimer);
    if (!visible) return;
    blinkTimer = window.setTimeout(() => {
      blinkStart = performance.now();
      wake();
      scheduleBlink();
    }, 2400 + Math.random() * 3600);
  };

  window.addEventListener('pointermove', (e) => e.pointerType !== 'touch' && lookAt(e.clientX, e.clientY), { passive: true });
  // En táctil mira al último toque.
  window.addEventListener('pointerdown', (e) => lookAt(e.clientX, e.clientY), { passive: true });
  document.documentElement.addEventListener('pointerleave', (e) => e.pointerType !== 'touch' && rest());

  new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    scheduleBlink();
    wake();
  }).observe(canvas);
}
