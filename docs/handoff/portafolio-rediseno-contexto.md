# Rediseño del portafolio personal — contexto para Claude Code

> Handoff de una conversación en Claude (11 dic 2026). Sirve para continuar el trabajo en Claude Code dentro del repo del portafolio.

## Objetivo

Rehacer el portafolio personal de **Kevin Castillo** (Frontend Engineer, Santiago, Chile).

| Decisión | Valor |
|---|---|
| Público principal | **Reclutadores** (apoyar postulaciones a cargos frontend) |
| Stack | **Astro** |
| Enfoque | **Diseño primero**: mockup desktop + mobile, luego implementación |
| Estilo base | **Bento box**, en la línea del portafolio actual |
| Posicionamiento | **Ingeniero frontend.** Ya no va hacia creador de contenido ni developer advocate: fuera el tono de "Geek, developer, writer" y la "community" del sitio actual |
| Idiomas | **Bilingüe ES/EN**, con i18n real y no un botón decorativo. **Idioma por defecto: inglés** |
| Proyectos | Destacar lo que va construyendo y sumar nuevos con el tiempo. Cada proyecto puede tener **su propia página de caso de estudio**. **Lanzamiento: Atril + email-builder.** Más adelante: un design system propio basado en el que hizo en Zapping (fuera del alcance por ahora) |
| Blog / posts | **No por ahora.** Los casos de estudio son el único contenido largo |
| Dominio | **No será `kevincastles.boo`.** Hay un dominio nuevo por definir |
| Hosting | **Sale Netlify.** Hosting nuevo por definir |
| Redes | Solo **GitHub, LinkedIn y email**. Se sacan Threads, TikTok e Instagram (quizás vuelvan más adelante) |
| Se elimina | Buy me a coffee, Spotify, "Star my portfolio" y la NavBar con Blog |
| Paleta | **Estilo Panic Mode de Bear** (navy + ámbar + morado + azul), la evolución del morado + amarillo. Light mode propuesto, por validar |
| CMS | **El contenido del portafolio se administra con Atril** |
| About | **Sí incluye** el camino autodidacta (2015, freeCodeCamp) y el trabajo freelance, aunque no estén en el CV |
| Estilos | **Tailwind v4** con `@tailwindcss/vite`, configurado en CSS (`@theme inline` mapeado a `tokens.css`). Solo tokens: sin valores arbitrarios ni la paleta por defecto, y con componentes en vez de utilidades sueltas (ver abajo) |
| Tipografía | Instrument Sans (texto) + JetBrains Mono (eyebrows y código) + **Bitcount Grid Double** como pixel de acento para textos grandes destacados que no sean el título principal (máximo una por vista, mínimo 32px) |
| Íconos | **Phosphor** (`@phosphor-icons/react`) |
| Logo | Se mantiene el logo actual (kanji 城 con fantasma), en versión blanca para dark y navy para light. Falta una versión SVG y confirmarlo con el dominio nuevo |
| Objetivo de fondo | **El sitio mismo tiene que demostrar dominio de frontend**, alineado con lo que piden las postulaciones recientes (ver sección abajo) |

### Atril (primer caso de estudio)
Repo público: `github.com/KevinCastle/atril`. CMS headless mínimo para sitios hechos a medida:
- Se define qué es editable en un archivo de configuración (`atril.config.ts`).
- La dueña o el dueño del sitio edita con formularios en un panel y aprieta "Publicar". Sin Git, Markdown ni PRs.
- Corre entero en Cloudflare: Worker (Hono) + D1 + R2 + KV. Para un sitio chico cabe en el plan gratuito.
- El panel está hecho en Vue 3 + Tiptap y Vite.
- Tiene una API pública de contenido en JSON para sitios en Astro, Nuxt, Next, etc.
- Usa un deploy hook al publicar para regenerar sitios estáticos.
- Tiene preview de borradores.
- Expone un **servidor MCP con OAuth** para que asistentes como Claude o ChatGPT editen contenido.
- Ya lo usa el sitio `carolina-ceron`, que tiene sus textos en JSON listos para un CMS headless. Sirve como prueba real en el caso de estudio.
- **Decidido:** el portafolio lee su contenido desde Atril, así que el caso de estudio puede mostrar "este sitio corre sobre Atril".

## Estado actual (auditoría del repo, 11 dic 2026)

- Repo: `github.com/KevinCastle/kevincastles.boo` (ahora público).
- Dominio `kevincastles.boo`: no cargaba (no resuelve o no hay deploy). El mail del sitio usa otro dominio, `me@kevcastles.boo`; hay que decidir cuál queda.
- Último commit: 13 dic 2024 ("fix: comment spotify bc error on link"). Lleva un año sin tocarse.

### Stack actual
Next.js 14 (pages router), React 18, Tailwind 3, framer-motion, next-themes y react-icons. Deploy en Netlify (`netlify.toml`). El README sigue siendo el del starter de Netlify.

**Se migra a Astro.** No hay nada en el código que justifique Next. Se rescatan la grilla, los assets, la paleta y algunas ideas de cards.

### Estructura actual (una sola página, grilla de 12 columnas, cards bento)
| Sección | Contenido | Estado |
|---|---|---|
| **Hero** | Card con nombre y "Frontend web developer". Stats "3+ Years exp." y "9+ Projects". Card de contacto (mailto). Bio ("Geek, developer, writer…"). Avatar con blob SVG animado. Card "Santiago, Chile" y hora local en vivo (es-CL). Íconos de GitHub, LinkedIn, Threads y TikTok | Desactualizado: los años, el cargo y la URL de LinkedIn (`/in/kevin-castillo11/`; la actual es `/in/kevincastillo-dev`) |
| **About** | Card "Journey before destination" y card placeholder "BLOG POST :D". Hay un borrador de about comentado en el código | Placeholder |
| **Experience** | Solo Modyo "2020 - Present", con un texto sobre liderazgo de frontend. Card "Resume" con href vacío | Desactualizado: falta Zapping y el link al CV está roto |
| **Projects** | Card "My personal projects" sin proyectos y una grilla de íconos de tecnologías con tooltip (HTML, JS, TS, Sass, Bootstrap, Tailwind, React, Vue, Next) | No hay proyectos (había un TODO para hacerlo carrusel) |
| **Miscellaneous** | Card de Spotify (comentada porque fallaba). Cards con video de fondo: Playing *Persona 5 Royal*, Coding *This page*, Reading *The Stormlight Archive*, Roleplaying *Sly – Warlock Half-Elf*. Card "Setup" con foto de un teclado NuPhy | Funciona, pero todos los links apuntan a `/` |
| **NavBar** | Píldora flotante abajo con Home, Blog, toggle light/dark y "ES/EN" | El blog y el cambio de idioma no existen |
| **Footer** | "Designed & Built by…", botón "Star my Portfolio" (API de GitHub), stats de stars y forks, "Buy me a coffee" | — |

### Identidad visual actual
- Cards en glassmorphism: fondo translúcido, `backdrop-blur`, borde sutil, `rounded-2xl`, sombra y un leve hover hacia arriba. Las cards con link llevan un ícono de flecha arriba a la derecha.
- Fondo con círculos SVG fijos. Modo claro y oscuro.
- Paleta (`tailwind.config.js`):
  - dark `#241926`, darkless `#2c212e`, light `#F7F2F2`
  - accent morado `#7f2f8e`, primary amarillo `#ffd900`
  - secondary `#754b7c`, tertiary teal `#48e5cd`, pink `#ea546c`
  - más colores de marca por card: LinkedIn, Threads, TikTok
- Tipografía: la del sistema, más Caveat para el título manuscrito del about.
- Assets reutilizables: `avatar.webp`, logo `kevcastles-logo`, videos webm (persona-5, coding, stormlight, role-cat) y `nuphy-75.webp`.

### Diagnóstico pensando en reclutadores
- **Lo que hoy le falla:**
  - Datos desactualizados.
  - Cero proyectos y cero casos de Zapping o Modyo.
  - Links vacíos o rotos (CV, experiencia, proyectos, misceláneos).
  - Promete un blog y un ES/EN que no existen.
  - Placeholders visibles.
  - El título de la página es "Kevin Castillo's Blog".
  - Un reclutador tarda en saber qué haces, dónde y con qué stack.
- **Ruido visual:** cada card tiene su propio color (amarillo, morado, rosado, teal y los de marca), así que nada destaca. El rediseño debería bajar a 1 o 2 acentos.
- **Lo que vale la pena conservar:**
  - El concepto bento.
  - Las cards personales (gaming, lectura, rol, setup). Le dan personalidad, pero deberían pesar menos que experiencia y proyectos.
  - La hora local en vivo y la ubicación.
  - El avatar.
  - La idea de la flecha en las cards clicables.
- **Borrador de about** (comentado en `About.js`): dice que es autodidacta, que empezó en 2015 gracias a un amigo y a freeCodeCamp, que venía de Python, que trabajó como freelancer y que después entró a Modyo. Ojo: en el CV el freelance quedó fuera. Hay que decidir si la narrativa del portafolio lo menciona.

## Referencias visuales

### Bases referenciales
- Vinto, plantilla de Framer (Spatial UI): https://www.behance.net/gallery/174628779/Vinto-Framer-Template-(Spatial-UI)
- Portfolio CV, diseño gráfico y marketing digital: https://www.behance.net/gallery/168450357/Portfolio-CV-Graphic-Design-Digital-Marketing
- Artículo "Building perfect portfolio": https://dev.to/brainbuzzer/building-perfect-portfolio-261b

### Portafolios que le gustan
- https://www.andresfermin.com/
- https://uxanarangel.com/
- https://sergio.naitlabs.com/
- https://v4.brittanychiang.com/

### Favoritos (los más cercanos a lo que ya tenía, estilo bento)
- https://ana.sh/
- https://nevflynn.com/posts/how-it-started-vs-how-its-going (el home de nevflynn.com da error 500)

## Contenido disponible

Datos confirmados por Kevin al actualizar su CV y LinkedIn (dic 2026). **No inventar métricas ni logros.**

- **Cargo:** Frontend Engineer en Zapping (IPTV/streaming), desde ago 2024. Se presenta como "Frontend Engineer", no como "Architect".
  - Coordina a 2 desarrolladores.
  - Construyó el design system de Zapping y un email builder.
  - Hace apps para Smart TV en Tizen, webOS y Whale OS.
  - Lideró la migración de una arquitectura MVC legacy a microfrontends con repos separados.
- **Antes:** Frontend Developer en Modyo (oct 2020 – ago 2024), con foco en sitios públicos, accesibilidad y SEO.
- **Estudios:** Ingeniería en Computación Multimedia, UNIACC (2018–2024).
- **Idiomas:** español nativo, inglés C2.
- **Stack:** Vue 3, React, Preact, Next.js (normalmente SSR), Astro (SSG), Redux, Tailwind, Storybook, Vitest, Jest y Playwright. También Google Tag Manager y Analytics.
- **Links:**
  - LinkedIn: https://linkedin.com/in/kevincastillo-dev
  - GitHub: https://github.com/KevinCastle
- **Fuente del CV:** YAML de RenderCV, que es la fuente que se edita. Úsalo como fuente de verdad para la experiencia.
- **Fuera del portafolio:** el trabajo freelance de 2017–2020 y la carrera inconclusa en la UCLA.

### Repos públicos que podrían ir como proyectos (por confirmar con Kevin)
- `carolina-ceron`: sitio de una ingeniera agrónoma. Astro, i18n, textos en JSON listos para un CMS headless.
- `rascador`: guía interactiva para armar una banca de balcón, con modelo 3D y cortes paramétricos.
- `email-builder`
- `subscription-flow` (Vue)
- `tour` (Astro)
- `atril`, `TataCare`, `Pokedex`

## Sistema de diseño

Ya existe un sistema de diseño en Claude Design llamado **"Kevin Castillo"** (https://claude.ai/artifact/VwAEdCiQK7pxgHxr7UdaTn). **Es la fuente de verdad visual.** Incluye:
- `tokens.json` y `tokens.css`: 14 colores con temas dark (Panic Mode, el principal) y light, todos los pares de texto en AA; tipografía (display, h1–h3, lead, body, body-sm, label, code, feature, feature-md, feature-sm); espaciado de 4 a 64px; radios de 8, 16 y full; sombras.
- Componentes de referencia: BentoCard (estática, `--link` con flecha, `--accent` en ámbar), Button (primary y ghost) y Tag (violeta y outline). Sus clases `kc-*` están en `components/bundle.css`.
- Assets: el logo (blanco y navy), el avatar y los íconos Phosphor que se usan.
- Un README con las reglas de uso, incluida la sección "Implementación con Tailwind v4".

### Tailwind v4: reglas de implementación
- Importar `tokens.css` del sistema y mapear con `@theme inline { --color-surface: var(--surface); … }`, así las utilidades cambian solas con `data-theme`. Agregar `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`.
- Las fuentes y los radios van con su valor literal en `@theme`. Tienen el mismo nombre que en `tokens.css`, y un `var()` al mismo nombre sería circular.
- El espaciado no se mapea: la escala del sistema es igual a la de Tailwind (`p-4` = 16px).
- `--color-*: initial` para eliminar la paleta por defecto. Nada de `bg-[#…]` ni de `!important`.
- BentoCard, Button y Tag se implementan como componentes de Astro o React con sus variantes adentro.
- Container queries en las cards del bento y `@layer` para la cascada.

## Mockup de la home (Claude Design)

Canvas "Portafolio — Home" (https://claude.ai/artifact/5nHcHVWhSc9Hds9RuKWSfr), con artboards desktop y mobile. Ambos tienen un tweak de tema dark/light. Estructura validada con Kevin:
- **Nav:** píldora de liquid glass (Home, Projects, CV), más EN/ES y el toggle de tema.
- **Columna izquierda:**
  - Intro con avatar, "Download CV" y links.
  - **Experiencia expandible** (`<details>`) con 3 logros por empresa, sacados del CV y sin métricas inventadas.
  - Fun facts.
- **Grilla:**
  - **Status en modo terminal** ("open to opportunities").
  - Clima.
  - Mapa de Santiago con el 城 como pin.
  - "Writing code since 2015" (la pixel, una vez por vista).
  - Actividad de GitHub.
  - **Carrusel de casos de estudio:** card compacta (2 columnas) completa en ámbar. Cada proyecto va titulado por las habilidades que demuestra, con una bajada, chips de stack y links "Case study" + "GitHub". El screenshot y los bullets de resultado van en la página del caso de estudio: en la home la card grande rompía la estética.
  - Galería "Things I'm into" con portadas.
  - "What I use".
  - Stack agrupado.
- **CTA final** con el estilo de la nav: "Looking for a frontend engineer?" con Contact + Download CV.
- **Descartado:** "Currently building" y las tiles sueltas de Playing/Reading/Rolling (pasaron a la galería).

## Ideas para el futuro
- **Card "playground"** (inspirada en uxanarangel.com): un componente del sistema de diseño que cambia en vivo al tocar sus props o el tema. Es la que más demuestra frontend; queda para cuando el sitio ya esté en código.
- Slide "Design system — coming soon" en el carrusel de casos de estudio, cuando arranque ese proyecto.

## El portafolio como demostración técnica

Lo que se repite en las postulaciones recientes (Checkr, Front End Engineer; Copilot Money, Senior Web Engineer):
- React + TypeScript.
- Tests unitarios, de integración y de UI.
- Performance y Core Web Vitals.
- Accesibilidad y HTML semántico.
- SEO técnico.
- **Compatibilidad cross-browser** (requisito obligatorio en Copilot).
- Ojo para el diseño y el detalle (design systems, colaboración con Producto y Diseño).
- Ownership de punta a punta.

El sitio debe probar esto por sí mismo, no solo enumerarlo:

| Requisito | Cómo se demuestra en el portafolio |
|---|---|
| React + TypeScript | Islas interactivas de Astro en **React + TS** (TypeScript `strict`). Vue ya aparece en Atril; así quedan cubiertos ambos |
| Testing | Vitest para unitarios y Playwright para E2E/UI, corriendo en CI con GitHub Actions |
| Cross-browser | Playwright contra **Chromium, Firefox y WebKit** en CI |
| Accesibilidad | WCAG 2.2 AA: navegación por teclado, foco visible, `prefers-reduced-motion`, contraste validado y tests automáticos con axe en Playwright |
| Performance | Presupuesto de Core Web Vitals (LCP, INP, CLS), imágenes optimizadas, JS mínimo por isla y Lighthouse CI |
| SEO | HTML semántico, `hreflang` ES/EN, sitemap, metadatos por página y datos estructurados (`Person`, `CreativeWork`) |
| Design system | Tokens de diseño (colores, tipografía, espaciado) compartidos entre el diseño y el código; temas light y dark |
| Ownership | Repo público con un README sólido, decisiones técnicas documentadas y deploy automatizado |

Estas cifras y features **no se publican como logros hasta que existan y se puedan medir**. No inventar métricas.

## Sugerencias pendientes de validar

- **Paleta: basada en el tema Panic Mode de Bear** que Kevin replicó en Obsidian (navy + ámbar + morado + azul). Es la evolución del morado + amarillo del sitio actual: el amarillo pasa a ámbar y el morado queda en los tags. Los valores vienen del snippet original `panic-mode-bear.css`; si Kevin los ajustó después, usar los suyos. Contrastes WCAG calculados:

| Rol | Dark (Panic Mode) | Light (propuesta) | Notas |
|---|---|---|---|
| Fondo | `#131a26` | `#f7f5f0` (papel cálido) | |
| Superficie / card | `#0e141f` o `#1d2535` | `#ffffff` | En light, las cards se separan del fondo con borde y sombra suave, no con color |
| Borde | `#1f2838` | `#e4e1d8` | |
| Texto | `#e6e9f0` (14.4:1) | `#131a26` (16:1) | En light, el navy del dark pasa a ser el color del texto |
| Texto secundario | `#8b95a7` (5.8:1) | `#5b6476` (5.5:1) | |
| Ámbar de firma | `#f6b93b` como texto y títulos (9.9:1) | `#f6b93b` **solo como relleno**, con texto navy encima (9.9:1) | Como texto sobre fondo claro da 1.6:1 y no sirve |
| Ámbar como texto | — | `#8a5a00` (5.4:1) | Para eyebrows, números y acentos de texto en light |
| Links / íconos | `#4fa8e0` (6.7:1) | `#1a65a6` (5.6:1) | |
| Morado (tags) | Relleno `#6b4fd8` con texto blanco (5.6:1) | Igual | Como texto sobre dark da 3.1:1; si se necesita, usar `#9d87f0` (6:1) |

Reglas clave:
- El ámbar es la firma. En dark se usa en títulos y acentos; en light, en rellenos: CTA, subrayado del título, marcadores y estado activo.
- Los títulos en light van en navy, con un detalle ámbar (subrayado o marcador).
- Validar en el canvas con los dos temas lado a lado.
- **Hosting:** Cloudflare Pages, ya que Atril vive en Cloudflare (mismo ecosistema, plan gratuito y deploy hook directo). Vercel es alternativa válida si no.
- **Dominio:** algo neutro y profesional que no dependa de una marca de creador. Por ejemplo, variantes de nombre + apellido o de nombre + `dev`. Hay que revisar disponibilidad.
- **Cards personales** (gaming, lectura, rol, setup): conservar 1 o 2 como toque humano, por debajo de experiencia y proyectos.

## Próximos pasos

1. Revisar las referencias y sacar patrones concretos: grilla bento, jerarquía, interacciones y cómo muestran proyectos y casos de estudio.
2. Definir la arquitectura de información:
   - **Home bento:** quién soy, experiencia (Zapping, Modyo), stack, proyectos destacados, CV y contacto.
   - **Página de caso de estudio** por proyecto, partiendo por Atril.
   - Qué debe ver un reclutador en los primeros 10 segundos.
3. Diseñar en Claude Design el mockup desktop + mobile de la home y de la plantilla de caso de estudio, usando el sistema de diseño "Kevin Castillo". Validar con Kevin.
4. Hacer el handoff a Claude Code e implementar en Astro:
   - i18n con inglés por defecto en `/` y español en `/es`.
   - Contenido desde Atril: definir en `atril.config.ts` los modelos de perfil, experiencia, proyectos y casos de estudio, y conectar el deploy hook.
   - Islas en React + TS.
   - El checklist de la sección "El portafolio como demostración técnica".
5. Elegir dominio y hosting, y hacer el deploy.
6. Revisar que todo el contenido sea consistente con el CV, LinkedIn y GitHub.

## Preguntas abiertas

- Dominio nuevo: aún sin definir.
- Paleta light: validar en el mockup la propuesta que ya está en el sistema de diseño (fondo papel cálido `#f7f5f0`).
- Fuentes Instrument Sans + JetBrains Mono: las propuso Claude y Kevin aún no las valida.
- **Email builder:** el caso de estudio usa el **repo público**. Kevin quiere actualizarlo con las mejoras que hizo en Zapping. Antes de publicarlas, hay que reimplementarlas en el repo propio sin copiar código ni assets de la empresa, y revisar si su contrato dice algo sobre propiedad intelectual.
