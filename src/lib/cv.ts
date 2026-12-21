/**
 * El PDF del CV. El sitio lo sirve desde su propio dominio aunque venga de Atril: el navegador
 * ignora `download` en enlaces a otro dominio y lo abriría en vez de descargarlo.
 */
import bundledCv from '../assets/cv/kevin-castillo-cv.pdf?inline';
import { getHomeContent } from '../content/atril';
import type { Locale } from '../i18n/ui';

/** El CV subido a Atril en ese idioma o, si no hay, el del repo. */
export async function cvResponse(locale: Locale): Promise<Response> {
  const { profile } = await getHomeContent(locale);
  const source = profile.cvSource ?? bundledCv;
  const res = await fetch(source);
  const pdf = await res.arrayBuffer();
  // Igual que con el contenido: si el archivo no llega bien, el build falla y queda en línea el anterior.
  if (!res.ok || new TextDecoder().decode(pdf.slice(0, 5)) !== '%PDF-') {
    throw new Error(`El CV no es un PDF válido (${res.status}) en ${profile.cvSource ?? 'el repo'}`);
  }
  return new Response(pdf, { headers: { 'Content-Type': 'application/pdf' } });
}
