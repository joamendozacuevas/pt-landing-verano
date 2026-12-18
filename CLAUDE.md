# Proyecto: Landing «Verano protegido» (Cruz Verde) · prueba técnica

Desktop 1440 px fiel a Figma. HTML, CSS y JS vanilla, sin dependencias ni librerías externas.

## Archivos
- `index.html`, `style.css`, `javascript.js` (repo plano). Si un archivo pasa de ~2000 líneas, pregúntame antes de dividirlo.
- `assets/img/products/`, `assets/img/brand/`, `assets/fonts/`.
- Guías: `docs/Guia_landing_completa_Verano_protegido.md` (manda) y `docs/Guia_vitrina_Verano_protegido.md` (detalle de la vitrina; ignora su estructura de carpetas).
- Contenido del FAQ y textos de salud: `docs/Contenido_FAQ.md` (usar solo estos textos).

## Reglas obligatorias
- PROHIBIDO cambiar tipografías, tamaños, píxeles, colores, imágenes o textos respecto a Figma (desktop).
- Todo valor visual sale de custom properties en `:root` extraídas de las variables/estilos de Figma. Cero valores "a ojo".
- Si un valor no está en Figma, no lo inventes: pregúntame o deja `/* TODO figma: ... */`.
- No inventes contenido de salud (respuestas del FAQ, recomendaciones). Usa solo el texto que yo te entregue; si falta, déjalo como `TODO contenido` y pídemelo.
- No modifiques, recortes ni redimensiones las imágenes exportadas; solo renombra o comprime.
- HTML semántico primero, CSS después, JS al final. Foco visible con `:focus-visible` en todo lo interactivo.
- Una sola card de producto para grilla, carrusel y resultado del quiz.
- Trabaja una fase a la vez. Al terminar cada una: lista qué valores vinieron de Figma, qué decidiste tú y qué dejaste pendiente.

## Movimiento (criterios NN/g)
- Solo en zonas abiertas y feedback de interacción.
- Feedback simple (hover, foco, pressed): 100 ms. Entrada: 250 ms. Salida: 150 ms. Carrusel: 300 ms.
- Entrada con `cubic-bezier(0, 0, .2, 1)`; salida con `cubic-bezier(.4, 0, 1, 1)`. Nunca lineal.
- Animar solo `opacity`, `transform`, `color`,  `background-color` `border-color`, `box-shadow`. Única excepción: `grid-template-rows` en paneles que se despliegan (Ver más, FAQ).
- Respetar `prefers-reduced-motion`. Sin parallax, scroll-jacking ni auto-avance de carruseles.

## Accesibilidad y calidad
- `lang="es-CL"`, landmarks (header, nav, main, footer), un solo `h1`, orden de títulos correcto.
- Contraste AA, objetivos táctiles cómodos, teclado completo, lectores de pantalla (aria-live para estados).
- Imágenes con `alt` útil, `width` y `height` reales, `loading="lazy"` salvo la imagen del hero.
- Sin layout shift al filtrar, abrir paneles o cambiar de paso.
- Sin scripts ni fuentes de terceros en tiempo de ejecución.
- Antes de dar una fase por terminada, revisa la sección 10 (QA) de la guía completa.