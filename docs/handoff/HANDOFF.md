# Portafolio de Kevin Castillo: handoff a Claude Code

Este paquete trae todo lo necesario para implementar la home diseñada en Claude Design. El contexto completo del proyecto (decisiones, audiencia, referencias y auditoría del sitio anterior) está en `portafolio-rediseno-contexto.md`. **Léelo primero.**

## Fuentes de verdad

| Qué | Dónde | Notas |
|---|---|---|
| Diseño de la home | Canvas "Portafolio — Home": https://claude.ai/artifact/5nHcHVWhSc9Hds9RuKWSfr | Artboards desktop (1440) y mobile (390), con tweak dark/light |
| Sistema de diseño | "Kevin Castillo": https://claude.ai/artifact/VwAEdCiQK7pxgHxr7UdaTn | Copia local en `design-system/` |
| Referencia estática | `reference/home-desktop.html`, `reference/home-mobile.html` | Ábrelas en el navegador. El botón de luna alterna el tema. Los carruseles están congelados en el primer slide. **Son referencia visual, no código de producción** |

Si el diseño y este documento no coinciden, manda el diseño. Si el diseño y el README del sistema de diseño no coinciden, manda el README.

## Contenido del paquete

```
HANDOFF.md                         ← este archivo
portafolio-rediseno-contexto.md    ← decisiones y contexto completo
reference/                         ← la home exportada como HTML estático (desktop y mobile)
design-system/
  README.md                        ← reglas de uso: color, tipografía, vidrio, movimiento, responsive, Tailwind
  tokens.css                       ← variables CSS por tema ([data-theme="dark"|"light"]): ÚNICA fuente de valores
  tokens.json                      ← los mismos tokens como datos
  reference-components.css         ← clases kc-* de los previews (referencia, no para importar tal cual)
  components/                      ← guías de BentoCard, Button y Tag
assets/
  kevcastles-logo-white.png        ← logo 城 para dark (240×224)
  kevcastles-logo-navy.png         ← logo 城 para light
  avatar.webp                      ← foto, 500×500
  grain.png                        ← textura de grano/estática, 160×160 en mosaico
  icons/                           ← SVG de Phosphor (referencia; en código usa @phosphor-icons/react)
```

## Stack y setup

- **Astro** con islas de **React + TypeScript** (`strict`).
- **Tailwind v4** con `@tailwindcss/vite`, configurado en CSS. Ver "Implementación con Tailwind v4" en `design-system/README.md`. `tokens.css` se importa tal cual y se mapea con `@theme inline`.
- **Fuentes:** Instrument Sans, JetBrains Mono y Bitcount Grid Double. Mejor autoalojadas (Fontsource) que desde Google Fonts, por rendimiento y privacidad.
- **Íconos:** `@phosphor-icons/react`.
- **Contenido:** **Atril** (`github.com/KevinCastle/atril`). El sitio lee su contenido desde la API pública de Atril en build, y el deploy hook de Atril dispara un rebuild al publicar.
- **i18n:** inglés por defecto en `/` y español en `/es`, con `hreflang` y sitemap.
- **Hosting:** por definir. La sugerencia es Cloudflare Pages, el mismo ecosistema que Atril. **No es Netlify.**
- **Dominio:** por definir. **No es `kevincastles.boo`.**

## Estructura de la home

Columna izquierda (340–380px) más una grilla de 4 columnas a la derecha. Debajo van el CTA de cierre y el footer.

| Bloque | Componente sugerido | Isla | Datos |
|---|---|---|---|
| Logo, nav en píldora liquid glass (Home, Projects, CV), EN/ES y tema | `SiteHeader`, `LangToggle`, `ThemeToggle` | Solo el toggle de tema | — |
| Intro: avatar, "Hi, I'm Kevin.", bajada, Download CV, GitHub, LinkedIn, Email | `IntroCard` | No | Atril: perfil |
| Experiencia expandible (`<details>`): Zapping abierto, Modyo cerrado, 3 logros cada uno, link "Full CV" | `ExperienceList` | No (`<details>` nativo) | Atril: experiencia |
| Fun facts | `FunFacts` | No | Atril |
| Status en modo terminal (`status.sh`): "open to opportunities" + hora en Santiago con cursor | `StatusTerminal` | Sí (la hora se calcula en el cliente) | Atril: texto del estado |
| Clima de Santiago | `WeatherCard` | No | Se obtiene en build o en el edge, con caché |
| Mapa de Santiago con el logo como pin | `MapCard` | No | Estático |
| "Writing code since 2015" (pixel, 96px) | `SinceCard` | No | Atril |
| Actividad de GitHub (grilla de contribuciones) | `ActivityCard` | No | API GraphQL de GitHub en build, con token en una variable de entorno |
| **Casos de estudio:** card ámbar **compacta** (2 columnas), carrusel con etiqueta "01 · Atril", título por habilidades, bajada de una línea, chips y botones "Case study" + "GitHub". **Sin screenshot ni bullets en la home:** van en la página del caso de estudio | `CaseStudyCarousel` | Sí | Atril: proyectos |
| "Things I'm into": galería de portadas en carrusel | `FavoritesCarousel` | Sí | Atril: favoritos con imagen |
| "What I use" (Hardware / Software) | `UsesCard` | No | Atril |
| Stack agrupado (Frameworks / Language & styling / Testing) | `StackCard` | No | Atril |
| CTA final con el estilo de la nav: "Looking for a frontend engineer?" + Contact me + Download CV | `ClosingCTA` | No | — |
| Footer: "Designed & built by…" / "Content managed with Atril" | `SiteFooter` | No | — |

Las primitivas del sistema son `BentoCard` (variantes `glass`, `link`, `accent`, `static`), `Button` (`primary` y `ghost`) y `Tag` (`filled` y `outline`).

**Carruseles:** deben funcionar con flechas, swipe (`scroll-snap`) y las flechas del teclado. Usa `aria-roledescription="carousel"`, etiquetas en los botones y anuncia el slide activo. Sin JavaScript, muestran sus items en una fila con scroll horizontal.

## Modelos de contenido en Atril (propuesta)

Defínelos en `atril.config.ts` y haz que todos los campos de texto tengan versión `en` y `es`.

- **profile:** nombre, rol, bajada, avatar, links (GitHub, LinkedIn, email), URL del CV (PDF), texto del status y año de inicio (2015).
- **experience[]:** empresa, rol, fechas, 3 logros, orden y si parte abierta.
- **projects[]:** slug, nombre, título por habilidades, bajada, stack, URL del repo, URL de la demo (opcional) y orden. Para la página del caso de estudio: screenshot, 3 bullets de resultado y contenido largo.
- **favorites[]:** título, tipo (Playing, Reading, Watching…), imagen y link opcional.
- **uses:** hardware[] y software[], cada uno con nombre y categoría.
- **stack:** grupos[], cada uno con nombre y tecnologías.
- **funFacts[]**.

## Páginas

- `/` y `/es`: la home (diseñada).
- `/projects/[slug]` y `/es/projects/[slug]`: **la plantilla de caso de estudio todavía no está diseñada.** Reglas mínimas mientras tanto: texto largo sobre superficies sólidas (nunca vidrio), columna de lectura de ~46rem y la pixel solo para el nombre del proyecto. Conviene diseñarla en el canvas antes de pulirla.
- CV: link a un PDF (generado con RenderCV, el YAML vive aparte).

## Movimiento, responsive y fallbacks

Todo está en `design-system/README.md`, en las secciones **Movimiento**, **Responsive** y **Fallbacks**. Resumen:
- Tokens `duration-fast/base/slow` (150, 300 y 400ms) y `ease-standard` / `ease-exit`.
- Solo se animan `transform` y `opacity`. Nada de animaciones de entrada al hacer scroll. Con `prefers-reduced-motion` no hay desplazamientos ni bucles.
- Container queries para la grilla: 4 columnas desde 1200px, 2 columnas entre 900 y 1199, columna izquierda arriba entre 600 y 899, y 1 columna bajo 600.
- Un solo nivel de vidrio. Fallback a `surface-raised` sin `backdrop-filter` o con `prefers-reduced-transparency`. En mobile, el blur baja a 12px.

## Checklist técnico (el sitio es la demostración)

- [ ] TypeScript `strict`. Tailwind solo con tokens: sin `bg-[#…]`, sin la paleta por defecto y sin `!important`.
- [ ] Vitest para la lógica: hora local, i18n y helpers de los carruseles.
- [ ] Playwright en CI (GitHub Actions) contra **Chromium, Firefox y WebKit**.
- [ ] Tests automáticos de accesibilidad con axe en Playwright. WCAG 2.2 AA: teclado, foco visible (token `focus`), contraste y áreas táctiles de 44px.
- [ ] Lighthouse CI con presupuesto de Core Web Vitals (LCP, INP, CLS). JS mínimo por isla.
- [ ] SEO: HTML semántico, `hreflang`, sitemap, metadatos y OG por página, datos estructurados (`Person`, `CreativeWork`).
- [ ] Imágenes optimizadas con `astro:assets`.
- [ ] README del repo con las decisiones técnicas y el deploy automatizado.
- [ ] **No publicar métricas que no existan o no se puedan medir.**

## Placeholders por completar

- **Email builder:** título por habilidades, bajada y stack (más screenshot y bullets para su caso de estudio). El caso de estudio se basa en el repo público `KevinCastle/email-builder`. Si se le suman mejoras hechas en Zapping, deben reimplementarse sin copiar código ni assets de la empresa.
- Screenshot de Atril (para su página de caso de estudio).
- Tercer logro de Modyo.
- Un fun fact propio.
- Laptop y monitor en "What I use".
- Portadas y títulos libres de "Things I'm into" (las de Persona 5, Stormlight y Sly vienen del sitio anterior; confirmar que sigan vigentes).
- Número de contribuciones: viene de la API, no se escribe a mano.
- Logo en SVG (hoy es PNG) y confirmar que siga con el dominio nuevo.

## Para el futuro (fuera del alcance de esta primera versión)

- Card **playground**: un componente del sistema que cambia en vivo al tocar sus props o el tema.
- Slide "Design system: coming soon" en casos de estudio, cuando arranque ese proyecto.

## Orden de trabajo sugerido

1. Scaffold de Astro + React + Tailwind v4 + `tokens.css` + fuentes + toggle de tema (con `prefers-color-scheme` y la elección guardada).
2. Primitivas (`BentoCard`, `Button`, `Tag`) y el fondo (glows y grano).
3. Maquetar la home estática con contenido mock, en desktop y mobile, comparándola con `reference/`.
4. Islas: tema, carruseles y hora del status.
5. Conectar Atril (modelos, fetch en build, deploy hook) e i18n.
6. Datos vivos: clima y actividad de GitHub.
7. Movimiento, responsive intermedio y fallbacks.
8. Tests, CI, Lighthouse y deploy.
9. Diseñar e implementar la plantilla de caso de estudio.
