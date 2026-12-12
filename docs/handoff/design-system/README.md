Sistema de diseño del portafolio personal de Kevin Castillo, frontend engineer en Santiago, Chile. La identidad viene del tema **Panic Mode de Bear**: fondo navy, ámbar como firma, tags en violeta y links en azul. El layout es una grilla **bento**. El sitio se lee primero en inglés y existe también en español.

## Principios

- **Primero lo que busca un reclutador.** Quién es, qué hace, dónde trabaja y con qué stack tienen que leerse en los primeros segundos. Lo personal (juegos, lectura, setup) va después y ocupa poco espacio.
- **Un acento, no un arcoíris.** El ámbar es el único color que llama la atención. Cada card **no** lleva su propio color.
- **Vidrio y ruido, con reglas.** Frosted glass sobre un fondo con grano; estática de TV solo como acento. Ver "Vidrio y textura".
- **El sitio es la demostración.** Accesibilidad AA, foco visible, movimiento opcional y HTML semántico no son extras: son parte del portafolio.

## Contenido y voz

- Idioma por defecto: inglés. Todo texto existe en EN y en ES; el español es neutro, sin modismos.
- Tono directo y en primera persona: "I lead frontend at…", no "Kevin is a passionate…".
- Títulos y botones en sentence case: "Where I've worked", "Download CV".
- **Sin métricas inventadas.** Un número aparece solo si es real y verificable.
- Sin emoji decorativos.

## Color

Hay dos temas: **Dark**, el primario (el Panic Mode original), y **Light**.

- Fondo de página: `surface`. Cards: `surface-raised` con borde `line` y `shadow-card`. Footer, código e inputs: `surface-sunken`.
- Texto: `ink`; texto secundario, fechas y metadatos: `ink-muted`. Ambos pasan 4.5:1 sobre las tres superficies en los dos temas.
- **Ámbar:**
  - `amber` es un **relleno**: CTA principal, una card destacada por vista, subrayado de títulos y estado activo. Lo que va encima usa `on-amber`.
  - `amber` **nunca** va como texto en light (1.6:1). Para ámbar como texto usa `amber-ink`: igual al ámbar en dark y `#8a5a00` en light.
- Links en el cuerpo: `link`. Tags: relleno `violet` con `on-violet`; si el tag va sin relleno, `violet-ink`.
- **Acento secundario:** una sola card por vista puede ir en relleno sólido `violet`, con texto `on-violet` (5.6:1). En la home es Stack, porque es información clave para un reclutador. Sus tiles van sobre `rgba(19,26,38,.25)` con íconos y texto blancos (7.6:1). Nunca va al lado de otra card de acento del mismo color, y no compite con la card `amber`, que sigue siendo la principal.
- Foco de teclado: outline sólido de 2px en `focus` con `outline-offset: 2px`, en todo elemento interactivo. Pasa 3:1 en ambos temas.
- No uses colores de marca de terceros (LinkedIn, GitHub, Spotify) en las cards. Los íconos de redes van en `ink` o `ink-muted`.

## Tipografía

- **Instrument Sans** (`--font-sans`) para todo el texto. **JetBrains Mono** (`--font-mono`) para eyebrows, etiquetas y código. **Bitcount Grid Double** (`--font-pixel`) es la pixel de acento. Las tres vienen de Google Fonts.
- **La pixel rompe el estilo a propósito.** Úsala para destacar algo grande que **no** sea el título principal: un año ("2015"), el nombre de un proyecto en su card, una palabra clave. Reglas:
  - Máximo **una por card**, en `amber-ink` o `ink`, para números y nombres cortos. En la home va en: el nombre del header, el año de "Writing code since", los años de experiencia, el número de cada fun fact, el nombre de cada proyecto en los casos de estudio y el total de contribuciones. No sumar más sin una razón: si está en todas partes deja de destacar.
  - Nunca en párrafos, botones, navegación ni el nombre del hero.
  - Mínimo `feature-sm` (32px). Más chica se vuelve ilegible; ahí va `label`. Única excepción: el nombre del header, a 18px (16px bajo 360px), que es una marca corta y no texto para leer.
  - Siempre como texto real, no como imagen, para que se pueda leer, traducir e indexar.
  - Cuando sea solo decorativa, repite el contenido en texto accesible o márcala con `aria-hidden`.
- Escala:
  - `display`: el nombre en el hero, una vez por página.
  - `h1`: título de un caso de estudio.
  - `h2`: título de una card grande o de una sección.
  - `h3`: título de una card chica.
  - `lead`: bajada del hero.
  - `body`: texto corrido, con interlineado amplio como en Bear.
  - `body-sm`: metadatos.
  - `label`: eyebrows en mayúsculas.
  - `code`: código.
  - `feature`, `feature-md`, `feature-sm`: la pixel de acento (96, 56 y 32px).
- Los eyebrows (`label`, uppercase) van en `amber-ink` cuando anuncian algo ("CASE STUDY") y en `ink-muted` cuando solo clasifican.
- La columna de lectura en los casos de estudio mide máximo ~46rem (720px).

## Layout y espaciado

- La home es una grilla bento: `.kc-bento`, de 12 columnas con gap `space-4`. Cada bloque es una BentoCard con `grid-column: span N`. En mobile, todas las cards van a 12 columnas.
- Padding de las cards: `space-5` en mobile y `space-6` desde 768px.
- Entre secciones: `space-12`. Antes del hero: `space-16`.
- Jerarquía por tamaño y posición en la grilla: lo importante ocupa más columnas y va arriba a la izquierda.

## Radios y elevación

- `radius-lg` (16px) para cards, `radius-sm` (8px) para botones, inputs y código, y `radius-full` para tags, la nav y el avatar.
- Las cards sólidas usan `shadow-card` en reposo y `shadow-hover` cuando son clicables. Las de vidrio usan `shadow-glass`.

## Vidrio y textura

La home combina dos texturas opuestas: **vidrio frosted** en las superficies y **grano / estática de TV** como textura y acento.

- **Fondo (`.kc-backdrop`):** `surface` con un `glow-amber` arriba a la izquierda, un `glow-violet` abajo a la derecha y el grano (`assets/Textures/grain.png`) encima, a `grain-opacity` con `mix-blend-mode: overlay`. Es lo que el vidrio desenfoca.
- **Cards de la home:** `.kc-card--glass`, con `glass`, borde `glass-border`, `shadow-glass` y `backdrop-filter: blur(var(--blur-glass))`. La opacidad de `glass` está calculada para que `ink-muted` pase AA sobre el punto más intenso de los glows. No la bajes.
- **Un solo nivel de vidrio.** Nunca pongas vidrio sobre vidrio: multiplica el costo en GPU y destruye el contraste.
- **Vidrio elevado (`glass-raised`):** un tono más claro y opaco, con brillo superior (`shadow-glass-raised`, borde `glass-raised-border`), para la card más importante de la vista. En la home es el intro ("Hi, I'm Kevin."). Su texto secundario usa `ink-muted-raised`. Máximo uno por vista, y no cuenta como vidrio sobre vidrio porque está al mismo nivel que las demás cards.
- **Texto largo en sólido.** Los casos de estudio, el about extendido y cualquier párrafo de más de 3 líneas van sobre `surface` o `surface-raised`, no sobre vidrio.
- **Fallbacks obligatorios:** sin soporte de `backdrop-filter`, o con `prefers-reduced-transparency: reduce`, el vidrio pasa a `surface-raised`.
- **Liquid glass solo como mejora progresiva**, en la nav flotante y el toggle de tema: un filtro SVG de desplazamiento en navegadores que lo soportan (Chromium), con el frosted normal como base para el resto.
- **Estática de TV (`.kc-static`) solo como acento.** Aparece en el hover de las cards de proyecto y en la transición de cambio de tema, a `static-opacity`. Nunca como fondo permanente. Con `prefers-reduced-motion` no se anima.

## Movimiento

El movimiento confirma una acción o muestra un cambio de estado; nunca es decoración que el usuario tenga que esperar.

- **Tokens:** `duration-fast` (150ms) para color y foco, `duration-base` (300ms) para hover de cards, expandir y cambio de tema, `duration-slow` (400ms) para los carruseles. El easing es `ease-standard` para todo, y `ease-exit` para lo que se cierra.
- **Se anima:**
  - El hover de una card clicable: `translateY(-4px)` más `shadow-hover`, con `duration-base`.
  - La estática de TV (`.kc-static`) en las cards de proyecto: aparece en `duration-fast` y se mueve con `steps(4)`.
  - El carrusel: `transform` con `duration-slow`. Los puntos cambian de ancho, de 6 a 20px.
  - La experiencia expandible: la altura del contenido, con `duration-base` (`interpolate-size: allow-keywords` donde exista; si no, sin animar).
  - El cambio de tema: una transición con View Transitions donde el navegador la soporte, más un destello breve de estática. Sin soporte, el cambio es instantáneo.
  - El cursor del status en terminal: parpadeo con `steps(1)` cada 1s.
- **No se anima:** la entrada de secciones al hacer scroll, el texto, los glows del fondo ni nada en bucle, salvo el cursor.
- **Solo `transform` y `opacity`**, que no provocan reflow. Nunca animes `width`, `top` ni `box-shadow` en bucle.
- **`prefers-reduced-motion: reduce`:** sin desplazamientos ni bucles. Los carruseles cambian de slide sin deslizar, la estática no se mueve y el cursor queda fijo.

## Responsive

El layout se adapta al **ancho del contenedor**, no solo al de la pantalla. La grilla de la home usa container queries.

- **≥ 1200px:** columna izquierda (340–380px) y grilla de 4 columnas a la derecha, como el mockup desktop.
- **900–1199px:** la columna izquierda se mantiene y la grilla pasa a 2 columnas. Las cards de 2 columnas ocupan el ancho completo, y el carrusel de casos de estudio apila el screenshot sobre el texto.
- **600–899px:** la columna izquierda sube arriba de la grilla (intro y experiencia lado a lado si caben). La grilla queda en 2 columnas.
- **< 600px:** una columna, en el orden del mockup mobile. El status en terminal va a ancho completo, y el clima con el "2015" lado a lado.
- Áreas táctiles de al menos 44px. Los carruseles se pueden deslizar con el dedo (`scroll-snap`) además de las flechas, y responden a las flechas del teclado.
- **Rendimiento en mobile:** el blur del vidrio baja a 12px y el grano se mantiene estático.

## Fallbacks

- Sin `backdrop-filter` o con `prefers-reduced-transparency: reduce`, el vidrio pasa a `surface-raised`.
- Sin JavaScript, los carruseles muestran todos sus items en una fila con scroll horizontal, y la experiencia se expande con `<details>` nativo.
- Light y dark siguen `prefers-color-scheme` la primera vez; la elección manual se guarda.

## Iconografía

- Íconos de **Phosphor**, en peso regular (bold solo para la flecha de las cards clicables) y a 16, 20 o 24px. Van en `currentColor` con la tinta del sistema (`ink`, `ink-muted` u `on-amber`).
- En el código se usa `@phosphor-icons/react`. Los SVG de referencia están en `assets/Icons/`.
- Un ícono que carga significado lleva texto visible o `aria-label`. Los decorativos llevan `aria-hidden`.

## Logo

- El logo es el kanji 城 (castillo) con un fantasma como apóstrofo. Es de una sola tinta: usa `assets/Logos/kevcastles-logo-white.png` en dark y `kevcastles-logo-navy.png` en light.
- Va en la nav y en el favicon. En el hero, el nombre en `display` es el protagonista y el logo no lo reemplaza.
- Hay que confirmar que siga con el dominio nuevo, y falta una versión en SVG.

## Componentes

- **BentoCard:** la unidad de la grilla. Tiene variantes estática, `--link` (con flecha) y `--accent` (ámbar, una por vista).
- **Button:** `--primary` en ámbar, uno por vista, y ghost para el resto.
- **Tag:** píldora violeta para tecnologías; `--outline` para categorías.

Las clases `kc-*` de `components/bundle.css` son la referencia visual de los previews. No hay bundle de JavaScript.

## Implementación con Tailwind v4

El sitio se construye en Astro con islas de React, y los estilos van con **Tailwind v4**, configurado en CSS (`@theme`, sin `tailwind.config.js`) mediante el plugin `@tailwindcss/vite`.

- `tokens.css` es la única fuente de verdad. Se importa tal cual y se mapea con `@theme inline` apuntando a las variables, así las utilidades cambian solas con `data-theme`:
  ```css
  @import "tailwindcss";
  @import "./tokens.css";
  @custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
  @theme inline {
    --color-*: initial; /* sin la paleta por defecto de Tailwind */
    --color-surface: var(--surface);
    --color-surface-raised: var(--surface-raised);
    --color-ink: var(--ink);
    --color-amber: var(--amber);
    /* …un --color-<token> por cada color del sistema */
    --radius-sm: 8px; --radius-lg: 16px;
    /* las fuentes van con su stack literal: tokens.css ya usa --font-sans, --font-mono
       y --font-pixel, y un var() al mismo nombre sería circular */
    --font-sans: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
    --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
    --font-pixel: "Bitcount Grid Double", "JetBrains Mono", ui-monospace, monospace;
  }
  ```
- Los radios y las fuentes tienen el mismo nombre en `tokens.css` y en Tailwind. Si se cambia un valor en el sistema, hay que actualizarlo en ambos lados.
- El espaciado no se mapea: `space-N` del sistema equivale a la escala por defecto de Tailwind (`p-4` = `space-4` = 16px).
- **Solo tokens.** Nada de valores arbitrarios (`bg-[#…]`, `p-[13px]`), nada de la paleta por defecto y nada de `!important`.
- **Componentes, no utilidades sueltas.** BentoCard, Button y Tag son componentes de Astro o React con sus variantes adentro. Las páginas componen componentes.
- `dark:` solo para excepciones. El cambio de tema lo resuelven los tokens.
- CSS moderno donde aporte: container queries en las cards del bento para adaptarlas a su ancho, y `@layer` para ordenar la cascada.
