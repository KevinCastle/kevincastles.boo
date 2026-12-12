import { useEffect, useState } from 'react';
import {
  CloudFogIcon,
  CloudIcon,
  CloudLightningIcon,
  CloudMoonIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudSunIcon,
  MoonIcon,
  SunIcon,
  type Icon,
} from '@phosphor-icons/react';
import { fetchWeather, type Coordinates, type CurrentWeather, type WeatherKind } from '../../lib/weather';

interface Props {
  coordinates: Coordinates;
  /** Texto de cada tipo de clima, en el idioma de la página. */
  descriptions: Record<WeatherKind, string>;
  loading: string;
  unavailable: string;
}

/** Open-Meteo actualiza el clima actual cada 15 minutos. */
const REFRESH_MS = 15 * 60 * 1000;

function iconFor({ kind, isDay }: CurrentWeather): { Icon: Icon; tone: string } {
  switch (kind) {
    case 'clear':
      return isDay ? { Icon: SunIcon, tone: 'text-amber-ink' } : { Icon: MoonIcon, tone: 'text-amber-ink' };
    case 'mainlyClear':
    case 'partlyCloudy':
      return { Icon: isDay ? CloudSunIcon : CloudMoonIcon, tone: 'text-amber-ink' };
    case 'fog':
      return { Icon: CloudFogIcon, tone: 'text-ink-muted' };
    case 'drizzle':
    case 'rain':
    case 'showers':
      return { Icon: CloudRainIcon, tone: 'text-link' };
    case 'snow':
      return { Icon: CloudSnowIcon, tone: 'text-link' };
    case 'storm':
      return { Icon: CloudLightningIcon, tone: 'text-amber-ink' };
    default:
      return { Icon: CloudIcon, tone: 'text-ink-muted' };
  }
}

/**
 * Temperatura, descripción e ícono del clima actual. Se pide en el navegador al cargar
 * y cada 15 minutos mientras la pestaña está visible. Mientras carga, o si la API falla,
 * muestra "--°C" en vez de un número inventado.
 */
export default function WeatherNow({ coordinates, descriptions, loading, unavailable }: Props) {
  const [weather, setWeather] = useState<CurrentWeather | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    const load = async () => {
      controller.abort();
      controller = new AbortController();
      const result = await fetchWeather(coordinates, controller.signal);
      if (controller.signal.aborted) return;
      // Si falla una actualización, se queda el último dato bueno.
      if (result) setWeather(result);
      setFailed(!result);
      timer = setTimeout(load, REFRESH_MS);
    };

    // Al volver a la pestaña después de un rato, se actualiza en vez de esperar.
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        clearTimeout(timer);
        void load();
      }
    };

    void load();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [coordinates.latitude, coordinates.longitude]);

  const { Icon, tone } = weather ? iconFor(weather) : { Icon: CloudIcon, tone: 'text-ink-muted' };
  const description = weather ? descriptions[weather.kind] : failed ? unavailable : loading;

  return (
    <div className="flex items-end justify-between gap-2">
      <div>
        <p className="text-h1">{weather ? `${weather.temperature}°C` : '--°C'}</p>
        <p className="text-body-sm text-ink-muted">{description}</p>
      </div>
      <Icon size={40} aria-hidden="true" className={`${tone} ${weather ? '' : 'opacity-40'}`} />
    </div>
  );
}
