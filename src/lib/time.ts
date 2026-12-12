/** Hora local en formato 24 h ("10:42") para una zona horaria IANA. */
export function formatLocalTime(date: Date, timeZone: string, locale = 'en-GB'): string {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone,
  }).format(date);
}

/** Milisegundos hasta el próximo cambio de minuto, para refrescar justo a tiempo. */
export function msUntilNextMinute(date: Date): number {
  return 60_000 - (date.getSeconds() * 1000 + date.getMilliseconds());
}
