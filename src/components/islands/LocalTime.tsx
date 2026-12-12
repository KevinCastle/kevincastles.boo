import { useEffect, useState } from 'react';
import { formatLocalTime, msUntilNextMinute } from '../../lib/time';

interface Props {
  timeZone: string;
}

/**
 * Hora actual en la zona dada. Se calcula en el cliente: en un sitio
 * estático la hora del build no sirve. Antes de hidratar muestra --:--.
 */
export default function LocalTime({ timeZone }: Props) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const date = new Date();
      setNow(date);
      timer = setTimeout(tick, msUntilNextMinute(date));
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  if (!now) return <span>--:--</span>;
  return <time dateTime={now.toISOString()}>{formatLocalTime(now, timeZone)}</time>;
}
