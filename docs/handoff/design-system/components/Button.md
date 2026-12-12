# Button

Acciones explícitas: descargar el CV, ir a un repo o cambiar de idioma. Si navega es un `<a>`; si ejecuta algo en la página es un `<button>`.

## Variantes
- `.kc-btn--primary`: relleno `amber` con texto `on-amber`. **Máximo uno por vista**, para la acción principal (por ejemplo, "Download CV").
- `.kc-btn`: ghost, con borde `line` y texto `ink`. Para todo lo demás.

## Reglas
- Escribe el texto en sentence case y empezando por el verbo: "View on GitHub", no "GITHUB".
- Si el botón lleva ícono, el texto se mantiene. Un botón de solo ícono necesita `aria-label`.
- El foco de teclado usa `focus` (2px, con 2px de offset). No se le quita el outline.
