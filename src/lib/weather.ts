/**
 * Clima actual con Open-Meteo (https://open-meteo.com): gratis, sin clave y con CORS,
 * así que se pide directo desde el navegador. En un sitio estático el clima del build
 * quedaría viejo, por eso no se pide en el servidor.
 */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

/** Tipos de clima que distingue la card: cada uno tiene su texto y su ícono. */
export const WEATHER_KINDS = [
  'clear',
  'mainlyClear',
  'partlyCloudy',
  'overcast',
  'fog',
  'drizzle',
  'rain',
  'showers',
  'snow',
  'storm',
] as const;

export type WeatherKind = (typeof WEATHER_KINDS)[number];

export interface CurrentWeather {
  /** Grados Celsius, redondeados. */
  temperature: number;
  kind: WeatherKind;
  isDay: boolean;
}

/** Agrupa los códigos WMO que devuelve Open-Meteo en los tipos de la card. */
export function weatherKind(code: number): WeatherKind {
  if (code === 0) return 'clear';
  if (code === 1) return 'mainlyClear';
  if (code === 2) return 'partlyCloudy';
  if (code === 3) return 'overcast';
  if (code === 45 || code === 48) return 'fog';
  if (code >= 51 && code <= 57) return 'drizzle';
  if (code >= 61 && code <= 67) return 'rain';
  if (code >= 80 && code <= 82) return 'showers';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if (code >= 95) return 'storm';
  return 'overcast';
}

export function weatherUrl({ latitude, longitude }: Coordinates): string {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,weather_code,is_day',
    timezone: 'auto',
  });
  return `https://api.open-meteo.com/v1/forecast?${params}`;
}

interface OpenMeteoResponse {
  current?: { temperature_2m?: number; weather_code?: number; is_day?: number };
}

/** Convierte la respuesta de Open-Meteo. Devuelve null si le falta algún dato. */
export function parseWeather(json: OpenMeteoResponse): CurrentWeather | null {
  const current = json.current;
  if (typeof current?.temperature_2m !== 'number' || typeof current.weather_code !== 'number') return null;
  return {
    temperature: Math.round(current.temperature_2m),
    kind: weatherKind(current.weather_code),
    isDay: current.is_day !== 0,
  };
}

export async function fetchWeather(coordinates: Coordinates, signal?: AbortSignal): Promise<CurrentWeather | null> {
  try {
    const response = await fetch(weatherUrl(coordinates), { signal });
    if (!response.ok) return null;
    return parseWeather((await response.json()) as OpenMeteoResponse);
  } catch {
    return null;
  }
}
