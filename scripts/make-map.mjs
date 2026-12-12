#!/usr/bin/env node
/**
 * Genera las imágenes de la card del mapa (src/assets/images/map-dark.webp y map-light.webp)
 * con los estilos Alidade Smooth Dark y Alidade Smooth de Stadia Maps. Tienen el mismo
 * trazado, así que las dos quedan alineadas. La card muestra el crédito que piden
 * (© Stadia Maps © OpenMapTiles © OpenStreetMap).
 *
 * Uso (la clave va en .env, que no se sube a git; solo se usa aquí, nunca llega al sitio):
 *   npm run map -- [--lat -33.4389798] [--lon -70.6480377] [--zoom 16.12]
 *
 * lat, lon y zoom salen de una URL de Google Maps: .../@<lat>,<lon>,<zoom>z/...
 * El punto queda donde va el pin de la card: al centro, a 46% del alto.
 *
 * sharp viene con Astro (lo usa para optimizar imágenes), así que no es una dependencia aparte.
 */
import { parseArgs } from 'node:util';
import sharp from 'sharp';

const { values } = parseArgs({
  options: {
    lat: { type: 'string', default: '-33.4389798' },
    lon: { type: 'string', default: '-70.6480377' },
    zoom: { type: 'string', default: '16.12' },
  },
});

const apiKey = process.env.STADIA_API_KEY;
if (!apiKey) {
  console.error('Falta STADIA_API_KEY en .env. Corre: node --env-file=.env scripts/make-map.mjs');
  process.exit(1);
}

const lat = Number(values.lat);
const lon = Number(values.lon);
const zoom = Number(values.zoom);

/** Tamaño final: más ancho que alto, como la card (343×150 a 472×230). */
const WIDTH = 1200;
const HEIGHT = 560;
/** Alto del pin en la card (.kc-map__pin, top: 46%). */
const PIN_Y = 0.46;
/** Piezas @2x: 512px, nítidas en pantallas retina. */
const TILE = 512;

const STYLES = { dark: 'alidade_smooth_dark', light: 'alidade_smooth' };
/** El oscuro de Stadia es gris verdoso: se tiñe hacia el azul marino del sitio (--surface #131a26). */
const TINT = { dark: '#1f2c47', light: null };

/** Posición en píxeles del mundo (Web Mercator) a un zoom entero. */
function project(latitude, longitude, z) {
  const size = TILE * 2 ** z;
  const sin = Math.sin((latitude * Math.PI) / 180);
  return {
    x: ((longitude + 180) / 360) * size,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * size,
  };
}

async function fetchTile(style, z, x, y) {
  const url = `https://tiles.stadiamaps.com/tiles/${style}/${z}/${x}/${y}@2x.png`;
  const response = await fetch(`${url}?api_key=${encodeURIComponent(apiKey)}`);
  // El mensaje de error no incluye la clave.
  if (!response.ok) throw new Error(`${response.status} al pedir ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

async function render(theme) {
  // Piezas al zoom entero de arriba, achicadas al zoom fraccionario: así queda nítido.
  const tileZoom = Math.ceil(zoom);
  const scale = 2 ** (zoom - tileZoom);
  const width = Math.ceil(WIDTH / scale);
  const height = Math.ceil(HEIGHT / scale);

  const center = project(lat, lon, tileZoom);
  const left = Math.round(center.x - width / 2);
  const top = Math.round(center.y - height * PIN_Y);

  const firstX = Math.floor(left / TILE);
  const firstY = Math.floor(top / TILE);
  const lastX = Math.floor((left + width - 1) / TILE);
  const lastY = Math.floor((top + height - 1) / TILE);

  const tiles = [];
  for (let x = firstX; x <= lastX; x++) {
    for (let y = firstY; y <= lastY; y++) {
      tiles.push({ input: await fetchTile(STYLES[theme], tileZoom, x, y), left: (x - firstX) * TILE, top: (y - firstY) * TILE });
    }
  }

  const mosaic = await sharp({
    create: { width: (lastX - firstX + 1) * TILE, height: (lastY - firstY + 1) * TILE, channels: 3, background: '#000' },
  })
    .composite(tiles)
    .png()
    .toBuffer();

  const file = `src/assets/images/map-${theme}.webp`;
  let image = sharp(mosaic)
    .extract({ left: left - firstX * TILE, top: top - firstY * TILE, width, height })
    .resize(WIDTH, HEIGHT);
  if (TINT[theme]) image = image.tint(TINT[theme]);
  await image.webp({ quality: 82 }).toFile(file);
  console.log(`${file} (${tiles.length} piezas, zoom ${tileZoom} → ${zoom})`);
}

await render('dark');
await render('light');
