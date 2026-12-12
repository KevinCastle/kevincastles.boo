# BentoCard

La unidad del portafolio: una card dentro de la grilla bento de 12 columnas. Cada bloque de contenido (experiencia, un proyecto, el stack, la ubicación, el CV) es una BentoCard.

## Qué recibe
- **Ancho:** lo define quien la usa con `grid-column: span N` dentro de `.kc-bento`. En mobile todas van a 12 columnas.
- **Contenido:** opcionalmente un eyebrow (`.kc-eyebrow`), un título (`h2` o `h3`) y texto (`body-sm` en `ink-muted`). Las cards de proyecto pueden llevar tags o una imagen.
- **Variantes:**
  - `.kc-card`: card base, estática.
  - `.kc-card--link`: card clicable. Es un `<a>` y lleva la flecha `.kc-card__arrow` arriba a la derecha.
  - `.kc-card--accent`: relleno `amber` con texto `on-amber`.
  - `.kc-card--glass`: vidrio frosted (`glass`, `glass-border`, `shadow-glass` y `blur-glass`). Es la card por defecto de la home y va siempre dentro de un `.kc-backdrop`. Si el navegador no soporta `backdrop-filter` o el usuario pide menos transparencia, cae a `surface-raised`.
  - `.kc-static`: suma estática de TV en hover. Úsalo solo en cards de proyecto.

## Reglas
- Usa **una sola card `--accent` por pantalla**, para lo más importante (el caso de estudio destacado o el CTA de contacto).
- Si una card es clicable, toda la card es el link: un `<a>` con un nombre accesible claro. Nada de links anidados.
- La flecha solo va en las cards clicables. Es decorativa (`aria-hidden`).
- El hover sube la card 4px y aumenta la sombra (`shadow-hover`). Con `prefers-reduced-motion` no se mueve.
- Las cards no usan colores de marca de terceros (LinkedIn, GitHub). La paleta es solo la del sistema.
- El vidrio es un solo nivel: nunca pongas una card de vidrio dentro de otra. El texto largo, como los casos de estudio, va en cards sólidas.
