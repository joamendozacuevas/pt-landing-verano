# Guía completa · Landing «Verano protegido» (Cruz Verde)

Desktop 1440 px · HTML + CSS + JS vanilla · Desarrollo en VS Code con Claude Code + Figma MCP


---

## 0. Qué hay que construir (inventario leído en Figma)

**Entrega (de la hoja «Instrucciones»):** desktop 1440 px fiel al diseño; estados según la «Hoja de estados»; mobile **bajo tu criterio**; productos, textos e imágenes salen del archivo de Figma; el trabajo se envía al correo indicado en la hoja y el plazo es hasta las 18:00 del día siguiente a tu entrevista. Las «zonas abiertas» (magenta) no tienen transiciones definidas: **las propones tú**. La hoja dice además que el trabajo no se publicará.

| # | Sección (orden en página) | Qué contiene | Estados / reglas de la hoja |
|---|---|---|---|
| 1 | **Barra de anuncio** (componente `Toast`, 1440×40, azul #2774D3) | «Entregamos en 2 horas si compras hasta las 17:00 horas - Envío gratis en compras por sobre $45.000» con ícono y botón cerrar (X) | Propiedades: Device, Lines, Marca, Show x |
| 2 | **Header** (`CV/Header`) | Logo Cruz Verde, etiqueta «Verano protegido», nav: Productos · Más vendidos · Encuentra tu protector · Preguntas frecuentes | **Header de campaña:** inicial sobre el hero; al pasar el hero queda fijo arriba, se compacta (sombra) y subraya la sección visible (ej. «Más vendidos») |
| 3 | **Hero** (fondo #FFF9E6, alto 616) | Etiqueta «Temporada de verano», H1 «Protégete del sol todo el verano», bajada, botones «Ver productos» y «Encuentra tu protector», nota «Válido hasta el 28 de febrero de 2027 o hasta agotar stock.», sello «Hasta 30% DCTO», imagen de productos | **Zona abierta: entrada del hero** |
| 4 | **Vitrina** «Protección para cada necesidad» | Tabs (Todos 12 · Rostro 5 · Cuerpo 3 · Niños 2 · Deportistas 2), cards, «Ver más productos» | Tabs, botones y card con variantes y casos borde. **Zona abierta: transición al filtrar** |
| 5 | **Marcas** «Nuestras marcas destacadas» | 5 tarjetas (the purest solutions, Institut Esthederm, Empírica, Bioderma, MartiDerm) en 2+3, botón «Ver todas las marcas» | — |
| 6 | **Banner Skin Analyzer** (`Virales`) | «Encuentra la rutina perfecta para tu piel con Skin Analyzer» + botón «Analizar mi piel» | — |
| 7 | **Quiz** «Encuentra tu protector ideal» (degradado #F8DCC8 → #7F91E8, alto 649) | Texto + tarjeta de 3 preguntas y resultado | **Zona abierta: progreso, feedback y resultado.** Volver desde la pregunta 2; la última lleva a «Ver mi resultado» |
| 8 | **FAQ** «Preguntas frecuentes sobre protección solar» | 5 preguntas en acordeón | Cerrado, hover, foco, abierto; abre con clic, Enter o Espacio; `aria-expanded` |
| 9 | **Footer** (`CV/Footer`, 1440×50, verde oscuro) | «© 2025 Cruz Verde. Todos los derechos reservados.» | — |

**Quiz (textos a verificar contra Figma):**
- P1 «¿Cómo es tu piel?»: Seca, Mixta, Grasa, Sensible.
- P2 «¿Dónde vas a estar al sol?»: Ciudad, Playa o piscina, Deporte, Montaña.
- P3 «¿Dónde lo vas a aplicar?»: Rostro, Cuerpo, Rostro y cuerpo.
- Resultado: «Te recomendamos este protector», chips con tus respuestas (ej. Piel mixta · Uso en la ciudad · Rostro), una card de producto (en el diseño: Dermaluz Protector facial toque seco FPS 50+ 50 ml, $13.290, −30%), «Agregar al carro» y «Volver a empezar».

**FAQ:** ¿Qué FPS necesito? (única respuesta escrita en el diseño) · ¿Cada cuánto tengo que volver a aplicarlo? · ¿Puedo usar el mismo protector en el rostro y el cuerpo? · ¿Desde qué edad pueden usar protector los niños? · ¿Cómo aprovecho el descuento de la campaña?

> Todo lo anterior lo leí a baja resolución. El agente debe confirmar textos, medidas y colores en Figma antes de escribir código.

---

## 1. Qué no pude ver y lo que debes decidir

- No tengo tipografías, colores, radios ni gaps exactos. Se extraen con Figma MCP. Ojo: el componente Toast usa **variables de Figma** (nombres como `dimension/gap/lg`, `font/height/lg`). Pide al agente que reutilice esos nombres como custom properties.
- **Mobile no está diseñado.** Es parte de lo que evalúan (sección 9).
- **Respuestas 2 a 5 del FAQ no existen en el diseño.** Es contenido de salud: no dejes que el agente las invente (sección 7).
- **Recomendación del quiz:** no hay reglas. Hay que definirlas (sección 6).
- **Destinos de los enlaces** (marcas, «Analizar mi piel», «Ver todas las marcas», «Escríbenos»): no existen. Define a dónde llevan o usa anclas internas.

---

## 2. Correcciones a la guía de la vitrina

1. **El `Toast` de Figma es la barra azul de anuncio del tope, no un aviso de «Agregar».** En la guía anterior dije que se usaba para confirmar «Agregar»: era un error. El diseño **no define** feedback para «Agregar al carro»; hay que proponerlo (sección 5.3, paso 10).
2. El repo es **plano** (`index.html`, `style.css`, `javascript.js`). Ignora los `css/…` y `js/…` de la guía anterior.
3. Lo demás de la guía de la vitrina (reglas de card, carrusel, «Ver más», tabs, transición al filtrar) sigue vigente.

---

## 3. `CLAUDE.md` definitivo (reemplaza el actual)

````md
# Proyecto: Landing «Verano protegido» (Cruz Verde) · prueba técnica

Desktop 1440 px fiel a Figma. HTML, CSS y JS vanilla, sin dependencias ni librerías externas.

## Archivos
- `index.html`, `style.css`, `javascript.js` (repo plano). Si un archivo pasa de ~800 líneas, pregúntame antes de dividirlo.
- `assets/img/products/`, `assets/img/brand/`, `assets/fonts/`.
- Guías: `docs/Guia_landing_completa_Verano_protegido.md` (manda) y `docs/Guia_vitrina_Verano_protegido.md` (detalle de la vitrina; ignora su estructura de carpetas).

## Reglas obligatorias
- PROHIBIDO cambiar tipografías, tamaños, píxeles, colores, imágenes o textos respecto a Figma (desktop).
- Todo valor visual sale de custom properties en `:root` extraídas de las variables/estilos de Figma. Cero valores "a ojo".
- Si un valor no está en Figma, no lo inventes: pregúntame o deja `/* TODO figma: ... */`.
- No inventes contenido de salud (respuestas del FAQ, recomendaciones). Déjalo marcado `TODO contenido` y pídemelo.
- No modifiques, recortes ni redimensiones las imágenes exportadas; solo renombra o comprime.
- HTML semántico primero, CSS después, JS al final. Foco visible con `:focus-visible` en todo lo interactivo.
- Una sola card de producto para grilla, carrusel y resultado del quiz.
- Trabaja una fase a la vez. Al terminar cada una: lista qué valores vinieron de Figma, qué decidiste tú y qué dejaste pendiente.

## Movimiento (criterios NN/g)
- Solo en zonas abiertas y feedback de interacción.
- Feedback simple (hover, foco, pressed): 100 ms. Entrada: 250 ms. Salida: 150 ms. Carrusel: 300 ms.
- Entrada con `cubic-bezier(0, 0, .2, 1)`; salida con `cubic-bezier(.4, 0, 1, 1)`. Nunca lineal.
- Animar solo `opacity`, `transform`, `color`, `border-color`, `box-shadow`. Única excepción: `grid-template-rows` en paneles que se despliegan (Ver más, FAQ).
- Respetar `prefers-reduced-motion`. Sin parallax, scroll-jacking ni auto-avance de carruseles.

## Accesibilidad y calidad
- `lang="es-CL"`, landmarks (header, nav, main, footer), un solo `h1`, orden de títulos correcto.
- Contraste AA, objetivos táctiles cómodos, teclado completo, lectores de pantalla (aria-live para estados).
- Imágenes con `alt` útil, `width` y `height` reales, `loading="lazy"` salvo la imagen del hero.
- Sin layout shift al filtrar, abrir paneles o cambiar de paso.
- Sin scripts ni fuentes de terceros en tiempo de ejecución.
````

---

## 4. Fases de trabajo (orden recomendado)

Orden pensado para empezar por la **vitrina**, como pediste, y construir lo común una sola vez.

| Fase | Qué se construye | Depende de |
|---|---|---|
| 0 | Repo, MCP, `CLAUDE.md`, assets, fuentes | — |
| 1 | Tokens + átomos (botones, tabs, chips, badges, foco) | 0 |
| 2 | **Vitrina** (card, carrusel, tabs, filtro, «Ver más») | 1 |
| 3 | Barra de anuncio + header + subnav + estado sticky | 1 |
| 4 | Hero + entrada del hero | 1 |
| 5 | Marcas + banner Skin Analyzer | 1 |
| 6 | Quiz | 1, 2 (card) |
| 7 | FAQ + footer | 1 |
| 8 | Mobile y tablet | 1–7 |
| 9 | Accesibilidad, rendimiento, SEO | 1–8 |
| 10 | QA final y publicación | todo |

Haz un commit por fase (`git commit -m "fase 2: vitrina"`) para poder volver atrás.

---

## 5. Detalle por fase

### Fase 0 · Preparación
1. `.mcp.json` con Figma (ya lo tienes) y `CLAUDE.md` de la sección 3.
2. Copia las guías a `docs/`.
3. Crea `assets/img/products`, `assets/img/brand`, `assets/fonts`.
4. **Fuentes:** el agente identifica las familias y pesos en Figma. Si son Google Fonts, descarga los `.woff2` a `assets/fonts/` (autoalojadas) y declara `@font-face` con `font-display: swap`. Sin enlaces a fuentes externas.

**Prompt:**
> Lee `CLAUDE.md` y `docs/Guia_landing_completa_Verano_protegido.md`. Con Figma MCP, abre el frame «Desktop» [link]. Lista, sin escribir código: (1) tipografías y pesos usados, (2) colores, (3) variables de Figma disponibles (nombres), (4) todas las imágenes y íconos por sección. Dime qué falta o es ambiguo.

### Fase 1 · Tokens y átomos
- Tokens en `:root` con los nombres de las variables de Figma (`--dimension-gap-lg`, etc.). Más los tokens de movimiento de la guía de la vitrina (paso 2) y `--motion-carousel: 300ms`.
- Átomos: `.btn--primary`, `.btn--secondary` (y sus variantes sobre fondo de color del hero/banner, que son blancos u outline blanco), `.tab` con chip de conteo, `.chip` (etiquetas del quiz), `.badge` (Oferta, Nuevo, Agotado, descuento).
- Estados exactos de la hoja: default, hover, foco, deshabilitado (+ activa en tabs). Hover solo con `@media (hover: hover)`. Foco con `:focus-visible` y **sin transición**.
- Crea `_estados.html` para comparar lado a lado con Figma. **No se publica** (bórralo o ignóralo en el despliegue).

**Prompt:** el del paso 3 de la guía de la vitrina, adaptado a archivo plano (todo en `style.css`).

### Fase 2 · Vitrina
Sigue **los pasos 4 a 9 de `Guia_vitrina_Verano_protegido.md`** (card, datos, carrusel de una fila con flechas y steps, tabs ARIA, transición al filtrar, «Ver más»). Resumen de reglas:
- 4 cards visibles; avance de 1 por clic; sin loop; steps = N − 3; flechas y steps solo si hay más de 4.
- «Ver más productos» solo con más de 4; despliega los restantes (Todos: 8 más).
- Filtro: 100 ms para el tab, 150 ms sale, 250 ms entra, sin stagger.
- Card: reglas de la hoja (2 líneas, precio tachado con altura reservada, agotado, imagen en área fija).

**Paso 10 corregido, feedback de «Agregar al carro» (propuesta, no está en Figma):**
- Pressed inmediato (≤100 ms).
- El botón cambia a «Agregado ✓» durante ~1,5 s **sin cambiar de tamaño** y vuelve a «Agregar» (reversible, junto al disparador, como pide NN/g).
- `aria-live="polite"`: «Producto agregado al carro».
- Sin backend: guarda un contador en memoria. No hay ícono de carro en el header, así que no se muestra contador.
- Confírmalo con tu criterio; es una decisión de diseño tuya.

### Fase 3 · Barra de anuncio, header y subnav
**Barra de anuncio (`Toast`):** texto centrado y botón X. Al cerrarla, se anima 150 ms (opacidad) y se colapsa con `grid-template-rows` 250 ms para que el resto suba sin salto. Recordar el cierre con `sessionStorage` (envuelto en `try/catch`) es opcional.

**Header:** logo + etiqueta «Verano protegido» + nav. Enlaces de la nav a anclas de página (ver decisión 2).

**Estados de la «Hoja de estados» (Header de campaña):**
1. **Inicial**, sobre el hero: transparente/blanco según Figma, sin ítem subrayado.
2. **Sticky**, al pasar el hero: `position: sticky; top: 0`, **compacto** (menos alto) y con sombra; el ítem de la sección visible lleva subrayado verde.
   - Detecta «pasó el hero» con un `IntersectionObserver` sobre un elemento centinela al final del hero (no con `scroll` + `getBoundingClientRect`).
   - **Scroll-spy** con otro `IntersectionObserver` sobre las secciones (`rootMargin` negativo para decidir cuál «está visible»), no con `scroll`.
   - Transición de la compactación: `transform`/`box-shadow`/`opacity` en 250 ms; la altura no se anima: cambia por clase sin transición, o se resuelve con padding fijo y sombra. Evita layout shift reservando el alto original del header en el flujo.
3. Los enlaces con ancla usan `scroll-margin-top` igual al alto del header sticky, para que el título no quede tapado. `scroll-behavior: smooth` solo si no hay `prefers-reduced-motion`.
4. Teclado: skip link «Ir al contenido» al inicio; `aria-current="true"` en el ítem activo.

**Prompt:**
> Implementa la barra de anuncio, el header y la subnav según el frame Desktop y la hoja «Header de campaña». Estados: inicial y sticky compacto con scroll-spy. Usa IntersectionObserver (centinela tras el hero y observación de secciones). `scroll-margin-top` en las secciones. Skip link y `aria-current`. Respeta `prefers-reduced-motion`. Sin layout shift.

### Fase 4 · Hero + «entrada del hero» (zona abierta)
- Maqueta fiel: etiqueta, H1, bajada, 2 botones, nota legal, sello «Hasta 30% DCTO», composición de productos sobre el sol.
- **«Ver productos»** lleva a la vitrina; **«Encuentra tu protector»** al quiz.
- **Propuesta de entrada (se hace una vez por carga):** cada bloque de texto (etiqueta → H1 → bajada → botones → nota) entra con `opacity` 0→1 y `translateY(12px)→0` en 250 ms ease-out, con un escalonado corto de 60 ms entre bloques (acción única, no repetida); el sello «Hasta 30% DCTO» hace una entrada de `scale(.9)→1` en 250 ms. La imagen de productos **no se oculta** al cargar: solo un `translateX(16px)→0` + fade de 250 ms, para no retrasar el LCP.
- `prefers-reduced-motion`: sin animación, todo visible desde el primer cuadro.
- Imagen del hero: `fetchpriority="high"`, sin `loading="lazy"`.

**Antes de proponer, pide al agente que consulte `get_motion_context` / `get_interaction_context` de Figma** sobre el hero: si hubiera algo definido, mándalo.

### Fase 5 · Marcas y banner Skin Analyzer
- **Marcas:** grilla 2 + 3 de tarjetas (logo en caja blanca sobre degradado con producto), botón secundario «Ver todas las marcas». Tarjetas como enlaces (`<a>`) con `alt` descriptivo. Hover/foco: lo que dé Figma; si no hay, solo foco visible (no inventes efecto).
- **Banner:** imagen de fondo con teléfonos; el titular y el botón «Analizar mi piel» deben ser **texto real** (no dentro de la imagen) si Figma lo permite; si el titular viene dentro de la imagen, ponlo igual como texto accesible (`alt` o texto oculto).
- Destinos de enlaces: decisión 3.

### Fase 6 · Quiz «Encuentra tu protector ideal» (zona abierta)

**Estructura:** `section#quiz` con columna de texto (kicker «TEST DE 1 MINUTO», título, bajada, lista de 3 ítems) y tarjeta del test.

**Semántica:** cada pregunta es un `<fieldset>` con `<legend>` (la pregunta); cada opción es un `<input type="radio">` real (oculto visualmente) con un `<label>` con forma de tarjeta (ícono, título, descripción). Así el teclado y los lectores de pantalla funcionan sin trabajo extra: flechas para moverse entre opciones, Espacio para elegir.

**Estados de la tarjeta de opción (propuesta, no están definidos):** default, hover, foco, **seleccionada** (borde y fondo con los verdes del diseño + marca de check). Transición de 100 ms; foco instantáneo.

**Máquina de estados:**
```
paso 1 → paso 2 → paso 3 → resultado
  └ «Siguiente» deshabilitado hasta elegir (estado deshabilitado de la hoja)
paso 2 y 3: «Volver» activo · paso 3: botón «Ver mi resultado»
resultado: «Volver a empezar» limpia respuestas y vuelve al paso 1
```
```js
const quiz = { step: 1, answers: { skin: null, activity: null, zone: null } };
const canNext = () => quiz.answers[['skin','activity','zone'][quiz.step - 1]] !== null;
```

**Progreso (propuesta):** además de «PREGUNTA 2 DE 3», una barra de 3 segmentos que se rellena al avanzar (transición de `transform: scaleX` en 250 ms); `role="progressbar"` con `aria-valuenow`/`aria-valuemax` o texto equivalente.

**Feedback al elegir:** la tarjeta seleccionada cambia en ≤100 ms y «Siguiente» pasa de deshabilitado a habilitado (cambio de color en 100 ms). Sin avance automático: el diseño tiene botón.

**Transición entre pasos:** el paso actual sale con fade + `translateX(-16px)` en 150 ms (ease-in) y el siguiente entra desde `translateX(16px)` en 250 ms (ease-out); al ir hacia atrás, la dirección se invierte. La tarjeta mantiene un `min-height` para que no salte; no animes `height`. Con `prefers-reduced-motion`, cambio instantáneo.

**Foco y anuncios:** al cambiar de paso, mueve el foco al título de la pregunta (`tabindex="-1"`) y anúncialo en `aria-live="polite"` («Pregunta 2 de 3»). Al mostrar el resultado, el foco va a su título.

**Resultado:** panel verde oscuro con tarjeta blanca: «TU RESULTADO», «Te recomendamos este protector», chips con las respuestas, card de producto (**la misma card de la vitrina**, en versión compacta si Figma la define así), «Agregar al carro» (mismo feedback que en la vitrina) y «Volver a empezar» con ícono.

**Lógica de recomendación (decisión tuya, ver sección 7):** define una tabla de datos editable, no `if` anidados:
```js
// cada producto declara con qué perfiles encaja (ejemplo de estructura, valores tuyos)
{ id: 'dermaluz-toque-seco-50', tags: { skin: ['mixta','grasa'], activity: ['ciudad'], zone: ['rostro'] } }
// puntaje = coincidencias en piel + actividad + zona; gana el de mayor puntaje que tenga stock; empate = primero
```
Cubre las 4 × 4 × 3 combinaciones sin dejar «sin resultado». Es una recomendación de ejemplo para la prueba, no asesoría médica: dilo en una línea discreta si el diseño lo permite.

**Persistencia (opcional):** guarda respuestas en `sessionStorage` con `try/catch` para no perderlas al recargar.

**Prompt:**
> Implementa el quiz según el frame Desktop y la hoja «Panel · Quiz preguntas 2 y 3». Radios nativos con labels-tarjeta, estados definidos en la sección 5 de la guía, progreso de 3 segmentos, transición entre pasos (150/250 ms, dirección según avance/retroceso), foco al título de cada paso y aria-live. Resultado con la misma card de producto. La recomendación sale de una tabla `quizProducts` con tags; déjala con valores de ejemplo marcados `TODO contenido` y no inventes beneficios médicos.

### Fase 7 · FAQ y footer
**FAQ:** títulos con botón: `<h3><button aria-expanded aria-controls="p1">…</button></h3>` y panel `<div id="p1" role="region" aria-labelledby="b1">`.
- Abre con clic, Enter o Espacio (un `<button>` nativo ya lo hace).
- Estados: cerrado, hover, foco, abierto (como la hoja). Chevron gira 180° en 150 ms.
- Despliegue con `grid-template-rows: 0fr → 1fr` + opacidad, 250 ms; panel cerrado con `inert`.
- **Primera pregunta abierta al cargar**, como en el diseño. Permitir varias abiertas a la vez (la hoja no pide lo contrario).
- Texto lateral «¿Tienes otra duda? Escríbenos y te ayudamos a elegir.»: destino de «Escríbenos» (decisión 3).
- Opcional: JSON-LD `FAQPage` con las mismas preguntas y respuestas. Úsalo solo cuando todas las respuestas sean reales y revisadas.

**Footer:** barra verde oscura, texto centrado. Mantén el texto exacto del diseño («© 2025 Cruz Verde…»); si quieres actualizar el año, hazlo como decisión tuya, no del agente.

---

## 6. Datos de contenido que debes aportar (no los inventa el agente)

1. **Productos:** los 12 de la vitrina + el de resultado del quiz (y los que necesite tu tabla de recomendación). Marca, nombre, precio, precio de lista, stock, categorías, imagen.
2. **Respuestas FAQ 2 a 5.** Redáctalas tú con fuentes confiables o pregunta al equipo.
3. **Tabla del quiz** (tags por producto).
4. **Destinos** de enlaces y botones.

---

## 7. Decisiones abiertas

1. **Texto del botón de «Agregar»** tras pulsar («Agregado ✓» por 1,5 s) y si hay contador en algún lado.
2. **Mapa de la nav → secciones.** En la hoja, «Más vendidos» está activo al pasar el hero, o sea, **corresponde a la vitrina**. Propuesta: Productos → «Nuestras marcas destacadas», Más vendidos → vitrina, Encuentra tu protector → quiz, Preguntas frecuentes → FAQ. «Ver productos» del hero → vitrina.
3. **Destinos de enlaces:** (a) enlaces reales a cruzverde.cl, (b) anclas internas o (c) `href="#"` con aviso. Para «lista para publicar», evita enlaces muertos.
4. **¿Se recuerda el cierre de la barra de anuncio?** Recomiendo sí, solo en la sesión.
5. **Después de desplegar «Ver más»:** botón «Ver menos» (recomendado) u ocultarlo.
6. **Mobile:** sección 8.
7. **Publicación:** sección 10. La hoja dice que el trabajo no se publicará.

---

## 8. Mobile y tablet (a tu criterio, con una propuesta)

El desktop no se toca. Mobile se resuelve con los **mismos tokens** (colores, tipografías); los tamaños de texto pueden escalarse con `clamp()` a partir de los del diseño. Puntos de quiebre propuestos: ≥1200 (diseño), 768–1199 (tablet), <768 (móvil).

| Sección | Móvil (<768) | Tablet |
|---|---|---|
| Barra de anuncio | Texto en 2 líneas, X alcanzable con el pulgar | Igual a desktop |
| Header | Logo + etiqueta; nav como **fila desplazable horizontal** o menú desplegable. Sticky compacto igual | Nav completa |
| Hero | Una columna: texto arriba, imagen debajo; botones a ancho completo | Dos columnas si cabe |
| Vitrina | Carrusel de **2 cards** (o 1,2 con «asomo»), arrastre táctil; flechas ocultas, steps visibles; «Ver más» despliega en 2 columnas | 3 cards |
| Marcas | 1 o 2 columnas | 2 + 3 reducido |
| Banner | Texto sobre imagen apilado | — |
| Quiz | Texto arriba, tarjeta debajo; opciones en 1 columna; botones a ancho completo | 2 columnas |
| FAQ | Ilustración arriba, acordeón debajo | Igual a desktop |

Reglas: objetivos táctiles ≥ 44 px, sin scroll horizontal de página, hover solo con `@media (hover: hover)`, arrastre táctil del carrusel con `scroll-snap` o eventos de puntero.

---

## 9. Accesibilidad, rendimiento y SEO

**Accesibilidad**
- `lang="es-CL"`; landmarks (`header`, `nav`, `main`, `footer`); un solo `h1` (el del hero).
- Skip link; orden de foco igual al visual; foco siempre visible.
- Contraste AA: revisa textos grises sobre crema y blanco sobre degradados (hero y quiz). Si algo no pasa en el diseño, **no lo cambies**: anótalo en tu entrega como observación.
- Estados anunciados: filtro, «Ver más», pasos del quiz, «Agregado».
- Emoji o ícono de la barra de anuncio: usa SVG exportado si es un emoji (se ve distinto en cada sistema).

**Rendimiento**
- Imágenes en WebP (o PNG con transparencia si hace falta), 2×, comprimidas; `width`/`height` reales; `loading="lazy"` salvo el hero; `fetchpriority="high"` en la imagen principal del hero.
- Fuentes `.woff2` autoalojadas con `font-display: swap`; precarga solo las 1–2 críticas.
- Sin librerías: JS pequeño, un `<script defer>`.
- Objetivo: Lighthouse ≥ 90 en Rendimiento, Accesibilidad, Buenas prácticas y SEO; CLS ≈ 0.

**SEO básico**
- `<title>` y `<meta name="description">`, Open Graph (título, descripción, imagen), favicon, `rel="canonical"` si hay URL final.
- **`<meta name="robots" content="noindex">`** mientras sea una prueba: usa marca, productos e imágenes de Cruz Verde y la hoja dice que no se publicará.

---

## 10. QA final y publicación

### QA (antes de publicar)
1. **Pixel:** compara cada sección a 1440 px sobre Figma (superposición al 50 %).
2. **Hoja de estados:** tabs y botones, card (6 variantes), header (inicial/sticky), acordeón (4 estados), quiz (pasos 1 a 3 y resultado).
3. **Teclado:** recorre toda la página sin mouse; foco visible; nada atrapado.
4. **Lector de pantalla** (VoiceOver: `Cmd+F5` en Mac): tabs, carrusel, quiz, FAQ.
5. **Reducir movimiento** activado: todo instantáneo, nada se oculta.
6. **Consola sin errores** y sin recursos 404.
7. **Lighthouse y axe** sin críticos.
8. **Navegadores:** Chrome, Safari y Firefox. Ojo con `inert`, `lh` y `:has` en versiones viejas de Safari; ten una alternativa si no funcionan.
9. **Responsive:** 1440, 1280, 1024, 768, 390 px.
10. **Enlaces y textos:** ortografía, destinos, sin lorem ni `TODO` visibles (`grep -rn "TODO" .`).

### Publicación (decide con la decisión 7)
Si decides publicar una **vista previa privada o sin indexar** para compartir con quien evalúa:
- **GitHub Pages:** repo en GitHub → Settings → Pages → rama `main`, carpeta raíz. Requiere que el repo sea público en planes gratuitos.
- **Netlify:** arrastra la carpeta del proyecto a app.netlify.com/drop. Sin cuenta de GitHub.
- **Vercel:** `npx vercel` en la carpeta, o conecta el repo.
- Antes de subir: borra o excluye `_estados.html`, `_cards.html`, `docs/`, `.mcp.json` y `CLAUDE.md` (o ponlos en `.gitignore` si el repo es público).
- Confirma que el `noindex` está en producción.
- Para entregar: envía la URL o el repo al correo de la hoja de «Instrucciones», dentro del plazo, junto con una nota breve con tus decisiones (zonas abiertas, mobile, contenido pendiente).

**Prompt de cierre:**
> Haz una revisión final del proyecto: (1) busca `TODO`, valores hardcodeados fuera de `:root`, colores o tamaños que no estén en tokens; (2) revisa alt, landmarks, orden de títulos y aria; (3) lista imágenes sin width/height o sobre 100 KB; (4) revisa `prefers-reduced-motion` en cada animación; (5) revisa meta tags, favicon y noindex. No corrijas nada sin avisarme; entrégame el informe.

---

## 11. Entrega: nota para quien evalúa (plantilla breve)

- **Zonas abiertas:** qué propuse para la entrada del hero, la transición al filtrar y el progreso/feedback/resultado del quiz, con las duraciones y el criterio NN/g que usé.
- **Mobile:** qué decidí y por qué.
- **Decisiones donde el diseño no decía nada:** feedback de «Agregar», estados de opción del quiz, destinos de enlaces.
- **Contenido que quedó pendiente** y por qué no lo inventé.
- **Observaciones de accesibilidad** sobre el diseño (contrastes, año del footer, etc.).

---

## Fuentes

- NN/g · Microinteractions in User Experience: https://www.nngroup.com/articles/microinteractions/
- NN/g · Executing UX Animations: Duration and Motion Characteristics: https://www.nngroup.com/articles/animation-duration/
- NN/g · Response Times: The 3 Important Limits: https://www.nngroup.com/articles/response-times-3-important-limits/
- Figma: archivo «Prueba técnica Joaquín Mendoza» (Instrucciones, Hoja de estados, Desktop).
- Comportamiento del carrusel: https://www.cruzverde.cl/novedades-belleza-y-lanzamientos/