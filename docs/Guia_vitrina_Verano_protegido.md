# Guía paso a paso · Vitrina «Protección para cada necesidad»

Landing «Verano protegido» (Cruz Verde) · Desktop 1440 px · Fase 1 de 4
Pensada para trabajar en VS Code con un agente de Claude Code.

---

## 0. Qué leí en Figma (hechos) y qué no pude ver

**Del archivo «Prueba técnica Joaquín Mendoza»**

- Instrucciones: el diseño desktop es 1440 px y se construye tal cual. Los estados salen de la «Hoja de estados». Mobile queda a tu criterio. Hay 3 «zonas abiertas» en magenta: entrada del hero, **transición al filtrar productos** y paso a paso del quiz. De esas, la vitrina usa la del filtro.
- Hoja de estados: Título, Header de campaña, Tabs y botones, Card de producto (variantes y casos borde), Acordeón de preguntas frecuentes, Panel Quiz.
- Vitrina en Desktop (`Container:margin`): 1440 de ancho, padding vertical 56 arriba y 72 abajo, contenedor interno de 1200 (120 px de margen a cada lado). Hug de 838 px de alto.
- Contenido: título «Protección para cada necesidad», subtítulo «Elige por zona del cuerpo o por tipo de uso. Precios exclusivos de la tienda online.», tabs **Todos 12 · Rostro 5 · Cuerpo 3 · Niños 2 · Deportistas 2**, grilla de 4 columnas (se ve 1 fila) y botón secundario «Ver más productos» con chevron.

**Reglas de la card (texto de la hoja)**

1. Nombre: máximo 2 líneas, se corta con «…».
2. Precio normal tachado solo si hay descuento; **la altura se mantiene** para alinear la grilla.
3. Agotado: imagen atenuada, badge «Agotado», botón deshabilitado «Sin stock».
4. La imagen se ajusta dentro de un área fija sin deformarse (vertical u horizontal).
5. La misma card se usa en la grilla **y en el carrusel**.

**Variantes de card en la hoja:** con descuento (hover: borde verde + sombra), sin descuento, agotado, nombre largo, doble badge («Oferta» arriba + «Nuevo» sobre la imagen), pack sin descuento.

**Estados de tabs y botones:** tabs (default, hover, activa, foco) con chip de conteo; botón primario y secundario (default, hover, foco, deshabilitado). «El foco visible es obligatorio en todos los elementos interactivos.»

**Lo que NO pude ver (te lo digo para no inventarlo)**

- El archivo es solo lectura para mí y el panel de propiedades no muestra tipografías, gaps, radios ni colores exactos. **Esos valores los debe extraer el agente desde Figma (Dev Mode / Figma MCP), no de mi lectura.**
- No inspeccioné aún Hero, Subnav, Menú, Header de campaña, Acordeón ni Quiz. Vienen en las fases siguientes.
- Qué pasa con el botón «Ver más» tras desplegar queda como decisión abierta (sección 7).

---

## 1. Reglas de oro (pégalas en `CLAUDE.md` del repo)

```md
# Reglas del proyecto
- Fidelidad 1:1 con Figma a 1440 px. PROHIBIDO cambiar tipografías, tamaños, píxeles, colores, imágenes o textos.
- Todo valor visual sale de tokens (`tokens.css`) extraídos de Figma. Cero valores "a ojo" en componentes.
- Si un valor no está en Figma, no lo inventes: pregunta o márcalo con `/* TODO figma: ... */`.
- Movimiento solo en las zonas abiertas y en feedback de interacción. Respetar `prefers-reduced-motion`.
- Foco visible en todo elemento interactivo (`:focus-visible`), usando el estilo de la hoja de estados.
- HTML semántico primero, CSS después, JS al final (mejora progresiva).
- Una card, un componente: la misma markup sirve en grilla y carrusel.
- Cada cambio termina con checklist de verificación (sección 5).
```

**Por qué:** el agente tiende a "mejorar" el diseño. Una regla escrita y repetida en cada prompt evita que cambie tamaños o colores sin avisarte.

> Supuesto de stack: HTML + CSS (custom properties, BEM) + JS vanilla, sin dependencias. Sirve en cualquier entorno y es fácil de portar. Si tu prueba exige framework, dilo y adapto los pasos.

---

## 2. Criterios NN/g aplicados (qué decide cada uno)

| Criterio (fuente) | Decisión en la vitrina |
|---|---|
| Microinteracción = **disparador + feedback** pequeño y contextual, junto al disparador (Microinteractions) | Cada acción (hover, clic en tab, «Agregar», «Ver más») tiene un feedback visible pegado al elemento. |
| Un botón sin feedback no es microinteracción (Microinteractions) | «Agregar» siempre responde: estado pressed + «Agregado ✓». |
| Mostrar estado del sistema y permitir deshacer (Microinteractions) | Tab activa visible; aviso del conteo al filtrar; Estado «Agregado ✓» reversible tras «Agregar». |
| El tono de la animación respeta la marca (Microinteractions) | Marca sobria de salud: nada juguetón (sin rebotes ni confeti). |
| 0,1 s se siente instantáneo; 0,2–1 s se nota la demora (Response Times) | El cambio de tab (color/borde) ocurre en ≤100 ms, sin esperar la grilla. |
| Feedback simple ≈100 ms; cambios mayores 200–300 ms; sobre 400–500 ms estorba (Animation Duration) | Hover/foco/pressed: 100 ms. Filtro y «Ver más»: 150 ms salida, 250 ms entrada. |
| Entrada un poco más larga que salida (Animation Duration) | 250 ms entra, 150 ms sale. |
| Easing: `ease-out` al entrar, `ease-in` al salir; evitar lineal (Animation Duration) | `cubic-bezier(0,0,.2,1)` entra; `cubic-bezier(.4,0,1,1)` sale. |
| Más frecuente = más sutil y corta (Animation Duration) | Filtrar es una acción repetida: sin stagger, solo opacidad y un desplazamiento mínimo. |
| Movimiento excesivo es un tema de accesibilidad; respetar «reducir movimiento» (Animation Duration) | `prefers-reduced-motion: reduce` → cambios instantáneos, sin desplazamiento. Sin parallax ni auto-avance de carrusel. |
| Mover una card por clic (Animation Duration) | `--motion-carousel` = 300 ms; el sitio actual usa 700 ms. |
| Animar propiedades simples: opacidad, posición, escala, color (Animation Duration) | Solo `opacity`, `transform`, `color`, `border-color`, `box-shadow`. Nunca `height`/`width`/`top`. |

---

## 3. Paso a paso

Orden pensado para que cada paso se pueda revisar contra Figma antes de seguir.

### Paso 1 · Preparar el repo y extraer tokens
**Qué haces:** carpeta `landing-verano/` con `index.html`, `css/tokens.css`, `css/base.css`, `css/components/`, `js/`. Conecta Figma MCP o usa Dev Mode y extrae colores, tipografías, tamaños, radios, sombras y espaciados que aparecen en **Tabs y botones**, **Card** y **Vitrina**.
**Por qué:** si los tokens nacen de Figma, "no modificar nada" se cumple por construcción.
**Prompt para Claude Code:**
> Lee `CLAUDE.md`. Con Figma MCP, extrae SOLO los tokens usados en el frame «Hoja de estados» (Tabs y botones, Card de producto) y en la vitrina del frame Desktop (1440 px). Genera `css/tokens.css` con custom properties (color, tipografía, espaciado, radio, sombra). No inventes valores: lo que falte, lístalo aparte. No escribas componentes todavía.

### Paso 2 · Base y tokens de movimiento
Agrega al final de `tokens.css` los tokens de movimiento (vienen de NN/g, no de Figma):

```css
:root {
  --motion-feedback: 100ms;   /* hover, foco, pressed */
  --motion-exit: 150ms;       /* sale */
  --motion-enter: 250ms;      /* entra */
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
}
@media (prefers-reduced-motion: reduce) {
  :root { --motion-feedback: 0ms; --motion-exit: 0ms; --motion-enter: 0ms; }
}
```
**Por qué:** un solo lugar para duraciones y curvas. Ajustar 250→300 ms es un cambio de una línea y puedes "sentirlo" como recomienda NN/g.

### Paso 3 · Botones y tabs (los átomos)
Componentes: `.btn--primary`, `.btn--secondary`, `.tab` (con chip de conteo). Estados exactos de la hoja: default, hover, foco, deshabilitado; en tabs: default, hover, activa, foco.
- Hover solo con `@media (hover: hover)`, para que en táctil no quede "pegado".
- Foco con `:focus-visible` (no `:focus`), con el estilo de la hoja.
- Transición solo de `background-color`, `border-color`, `color`, `box-shadow` en `--motion-feedback`.
- Foco **sin** transición (debe aparecer al instante).
- Deshabilitado: `disabled` real en `<button>`, no una clase.

**Prompt:**
> Crea `css/components/button.css` y `tab.css` replicando EXACTAMENTE los estados de «Tabs y botones» de Figma usando solo tokens. Hover bajo `@media (hover:hover)`. Foco con `:focus-visible`. Transición de color/borde/sombra en `var(--motion-feedback)`; sin transición en el foco. Muéstrame una página `_estados.html` con todos los estados lado a lado para compararla con Figma.

### Paso 4 · La card de producto
Estructura semántica (una sola markup para grilla y carrusel):

```html
<article class="card" data-id="eucerin-pigment-50" data-categories="rostro">
  <p class="card__ribbon">Oferta</p>                 <!-- solo si hay descuento -->
  <div class="card__media">
    <img src="..." alt="Protector Solar Pigment Control FPS 50+ 50ml" loading="lazy">
    <span class="card__badge">Nuevo</span>            <!-- Nuevo / Agotado -->
  </div>
  <p class="card__brand">Eucerin</p>
  <h3 class="card__name">Protector Solar Pigment Control FPS 50+ 50ml</h3>
  <ul class="card__delivery"> <li>Despacho</li> <li>Retiro</li> </ul>
  <p class="card__old-price"><span class="sr-only">Precio normal</span><s>$24.690</s></p>
  <p class="card__price"><span class="sr-only">Precio actual</span>$17.283
     <span class="card__discount" aria-label="30% de descuento">−30%</span></p>
  <button class="btn btn--primary card__cta" type="button">Agregar</button>
</article>
```

Cómo se resuelve cada regla (y por qué):

| Regla de la hoja | Técnica |
|---|---|
| Nombre máx. 2 líneas con «…» | `display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;` más `min-height: calc(2 * 1lh)` para reservar siempre 2 líneas. |
| Precio tachado solo con descuento, altura constante | La fila `.card__old-price` **siempre existe**; sin descuento queda vacía con `min-height` (no `display:none`). Así los botones quedan alineados. |
| Imagen en área fija sin deformarse | `.card__media { aspect-ratio: <de Figma>; } img { width:100%; height:100%; object-fit:contain; }` |
| Agotado | Clase `.card--soldout`: imagen con la opacidad de Figma, badge «Agotado», botón `disabled` con texto «Sin stock», precio en el gris de Figma. |
| Botón siempre abajo | Card en `display:flex; flex-direction:column;` y `.card__cta { margin-top:auto; }` |
| Misma card en grilla y carrusel | La card no define su ancho: lo define el contenedor. |
| Hover (variante «con descuento · hover») | Borde verde + sombra de Figma, en `--motion-feedback`, solo con `@media (hover:hover)`. Sin escalar ni mover la card. |

**Porcentaje de descuento:** en los 6 ejemplos de la hoja coincide con `Math.floor` (21.990→14.990 = 31,8% → «−31%»). Calcula con enteros para evitar errores de flotante y **valídalo contra los textos de Figma**:

```js
const discount = (list, price) => Math.floor(((list - price) * 100) / list);
const clp = new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
```

**Prompt:**
> Crea `css/components/card.css` y `js/render-card.js`. Una sola markup de card con las 6 variantes de la hoja (con descuento, sin descuento, agotado, nombre largo, doble badge, pack). Cumple las 5 reglas de la card. Genera `_cards.html` con las 6 variantes y una grilla de prueba para ver que todos los botones quedan alineados. No cambies ningún valor visual respecto a tokens.

### Paso 5 · Datos y render
Un arreglo de productos (los 12 salen del archivo de Figma: marca, nombre, precio, precio normal, stock, categorías, imagen). Los conteos de los tabs **se calculan**, no se escriben a mano.

```js
const products = [{ id, brand, name, img, alt, price, listPrice: null, inStock: true,
                    badges: [], categories: ['rostro'], delivery: { despacho: true, retiro: true } }];
const count = (cat) => cat === 'todos' ? products.length
                     : products.filter(p => p.categories.includes(cat)).length;
```
Valida: Todos 12 · Rostro 5 · Cuerpo 3 · Niños 2 · Deportistas 2.

### Paso 6 · Vitrina = carrusel de 1 fila (como el sitio actual) + estructura

**Lo que medí en cruzverde.cl/novedades-belleza-y-lanzamientos** (usa Swiper): 4 cards visibles, 20 px entre cards, avance de **1 card por clic**, sin loop, 700 ms de transición. Flechas circulares verdes a los costados (la «anterior» queda atenuada y sin acción en el inicio; la «siguiente», en el final). Debajo, **steps de puntos** con el activo alargado, uno por posición posible: N − 4 + 1 (10 cards → 7 steps).

Reglas que resultan de lo que pediste + el sitio:

| Productos en la pestaña | Flechas y steps | «Ver más productos» |
|---|---|---|
| 4 o menos (Cuerpo 3, Niños 2, Deportistas 2) | No se muestran | No se muestra |
| Más de 4 (Todos 12, Rostro 5) | Sí; steps = N − 3 (Todos 9, Rostro 2) | Sí; despliega los restantes (Todos 8, Rostro 1) |

Estructura: `section.showcase` → título, subtítulo, `div.tabs`, `div.carousel` (viewport + pista + flechas + steps), `div.more` (panel con los restantes), botón «Ver más productos». Medidas de la sección: padding 56 arriba / 72 abajo, contenedor 1200 (verificadas en Figma); gap y tamaños, desde tokens.

Técnica (sin librería): viewport con `overflow:hidden`; pista `display:flex` con `gap` del token; cada card mide `(100% - 3*gap) / 4`; el avance es un `translateX` con `transition: transform var(--motion-carousel) var(--ease-out)`.

```js
const VISIBLE = 4;
const state = { cat: 'todos', index: 0, expanded: false };
const maxIndex = (n) => Math.max(0, n - VISIBLE);
const step = () => track.children[0].offsetWidth + parseFloat(getComputedStyle(track).columnGap);

function updateCarousel(n) {
  track.style.transform = `translateX(${-state.index * step()}px)`;
  prev.setAttribute('aria-disabled', String(state.index === 0));
  next.setAttribute('aria-disabled', String(state.index === maxIndex(n)));
  [...track.children].forEach((c, i) => {             // lo que no se ve no recibe foco
    c.inert = i < state.index || i >= state.index + VISIBLE;
  });
  steps.querySelectorAll('i').forEach((d, i) => d.toggleAttribute('data-active', i === state.index));
  carousel.hidden = n <= VISIBLE;                      // sin flechas ni steps si caben
}
```
Agrega a `tokens.css`: `--motion-carousel: 300ms;` (y 0 ms con `prefers-reduced-motion`).

**Desviación consciente:** el sitio usa 700 ms; NN/g marca 500 ms como "un lastre" y 100–400 ms como rango útil (400 solo para movimientos grandes). Mantengo el **comportamiento** del sitio y uso 300 ms de **tiempo**. Si tu evaluador quiere el mismo tiempo que el sitio, cambia ese único token.

**Faltante en Figma:** las flechas y los steps no aparecen en el diseño. Toma la forma del sitio (círculo, punto activo alargado) pero los colores y tamaños, de los **tokens existentes** (el verde de marca ya usado en botones). Confírmalo antes de entregar.

**Accesibilidad del carrusel:** contenedor `role="region" aria-roledescription="carrusel" aria-label="Productos"`; flechas `<button aria-label="Anterior">` / `"Siguiente"` con `aria-disabled` (no `disabled`, para no perder el foco); steps como indicador con `aria-hidden="true"` y un texto oculto en el `aria-live`: «Productos 2 a 5 de 12». Soporta teclado (←/→ sobre las flechas) y arrastre táctil como mejora opcional.

### Paso 7 · Tabs con accesibilidad
Patrón WAI-ARIA de tabs, con **un solo panel** (la grilla) cuyo nombre es el tab activo:

```html
<div role="tablist" aria-label="Filtrar productos">
  <button role="tab" id="tab-todos" aria-selected="true"  aria-controls="grid" tabindex="0">Todos <span class="tab__count">12</span></button>
  <button role="tab" id="tab-rostro" aria-selected="false" aria-controls="grid" tabindex="-1">Rostro <span class="tab__count">5</span></button>
</div>
<div id="grid" role="tabpanel" aria-labelledby="tab-todos" class="grid"></div>
<p class="sr-only" aria-live="polite" id="status"></p>
```
Teclado: ← → mueve entre tabs, Home/End a los extremos, Tab entra al panel. (Alternativa más simple: botones con `aria-pressed`; la hoja los llama «tabs», así que sigo ese patrón.)

### Paso 8 · Zona abierta: transición al filtrar
**Disparador:** clic/Enter en un tab. **Feedback:** (1) tab activa cambia en ≤100 ms; (2) la grilla sale y entra; (3) el estado se anuncia: «Mostrando 5 productos de Rostro».

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const OUT = { duration: 150, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' };
const IN  = { duration: 250, easing: 'cubic-bezier(0,0,.2,1)', fill: 'both' };

async function filter(cat) {
  setActiveTab(cat);                                   // instantáneo (≤100 ms)
  const grid = document.getElementById('grid');
  grid.style.minHeight = grid.offsetHeight + 'px';     // evita saltos de layout
  if (!reduce.matches) {
    await Promise.all([...grid.children].map(c =>
      c.animate([{ opacity: 1 }, { opacity: 0 }], OUT).finished));
  }
  renderCards(cat);                                    // reemplaza las cards
  grid.style.minHeight = '';
  if (!reduce.matches) {
    [...grid.children].forEach(c => c.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], IN));
  }
  status.textContent = `Mostrando ${n} productos de ${label}`;
}
```
**Por qué así:** solo opacidad y 8 px de desplazamiento, sin stagger (acción frecuente → sutil), total ≈ 400 ms. Si el usuario hace clic rápido en otro tab, cancela las animaciones en curso (`getAnimations().forEach(a => a.cancel())`) para no encolar movimientos.

### Paso 9 · «Ver más productos» (solo si hay más de 4)
**Disparador:** clic/Enter. **Feedback:** la fila vuelve al inicio, las flechas y steps se ocultan y bajo la fila aparecen los restantes (Todos: **8 más**; Rostro: 1).

```html
<button class="btn btn--secondary" aria-expanded="false" aria-controls="more">Ver más productos</button>
<div id="more" class="more" inert>
  <div class="more__inner"><div class="more__grid"><!-- cards 5..N, misma markup --></div></div>
</div>
```
```css
.more { display: grid; grid-template-rows: 0fr; opacity: 0;
        transition: grid-template-rows var(--motion-enter) var(--ease-out), opacity var(--motion-enter) var(--ease-out); }
.more[data-open="true"] { grid-template-rows: 1fr; opacity: 1; }
.more__inner { overflow: hidden; }
.more__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--gap-grid); /* gap del token de Figma */ }
```
- Al abrir: `state.index = 0` (la fila se anima 300 ms), flechas y steps salen en 150 ms, el panel entra en 250 ms. En «Todos», la pista conserva solo las 4 primeras; las 8 restantes viven en el panel (así no se duplican en el DOM).
- Es la **única** animación de altura del proyecto: un solo contenedor, 250 ms, y con `prefers-reduced-motion` es instantánea.
- El botón mantiene el foco y anuncia «Se muestran 8 productos más». `aria-expanded` pasa a `true`; el chevron gira 180° en 150 ms (solo `transform`).
- Al cambiar de tab con el panel abierto: se cierra, la fila vuelve al inicio y se aplica la transición del paso 8.
- Con 4 o menos productos: `hidden` en el botón y el panel.
- Decisión 2: qué pasa con el botón después de desplegar.

### Paso 10 · Feedback de «Agregar al carro» (propuesta; no está en Figma)
> Corrección: el `Toast` de Figma es la barra azul de anuncio del tope de la página, no un aviso de «Agregar». El diseño no define este feedback, así que se propone.
- Clic en «Agregar»: pressed inmediato (≤100 ms) y el botón cambia a «Agregado ✓» durante ~1,5 s, **sin cambiar de tamaño**, y vuelve a «Agregar».
- `aria-live="polite"`: «Producto agregado al carro». Sin contador visible (el header no tiene ícono de carro).
- El botón no mueve la grilla.

**Prompt para pasos 5–10:**
> Implementa la vitrina completa en `index.html`, `style.css` y `javascript.js` (repo plano) con los componentes ya creados. Sigue los pasos 5 a 10 de la guía: datos con los 12 productos, conteos calculados, tabs ARIA con teclado, filtro con la transición descrita (solo opacity/transform, duraciones de tokens, reduced-motion), «Ver más productos» y el feedback de «Agregar». Entrega un resumen de qué valor vino de Figma y qué se decidió por NN/g.

---

## 4. Casos borde de la vitrina

- [ ] Nombre largo: corta a 2 líneas y todas las cards de la fila miden lo mismo.
- [ ] Producto sin descuento entre productos con descuento: botones alineados.
- [ ] Agotado en la grilla (Nivea UV Stick): atenuado, «Agotado», botón «Sin stock» deshabilitado y fuera del orden de foco.
- [ ] Imagen vertical y horizontal: sin deformar, centrada en el área fija.
- [ ] Imagen que falla al cargar: placeholder neutro que respeta el aspect-ratio (propuesta mía; no está en Figma, confírmala).
- [ ] Pestaña con 4 o menos productos: sin flechas, sin steps y sin «Ver más productos».
- [ ] Pestaña con 5 productos (Rostro): 2 steps; «Ver más» revela 1 card.
- [ ] Flecha «anterior» sin acción en el inicio y «siguiente» en el final; ningún foco en cards fuera de vista.
- [ ] Cambiar de tab con el panel abierto o con el carrusel avanzado: vuelve al inicio, cerrado.
- [ ] Categoría vacía: estado vacío (no está en Figma; decisión 3).
- [ ] Cambio rápido entre tabs: sin animaciones apiladas ni parpadeos.
- [ ] Precios CLP con separador de miles («$14.990») usando `es-CL`.
- [ ] Zoom 200 % y texto agrandado: sin texto cortado fuera de las reglas de la card.

---

## 5. Verificación antes de pasar a la siguiente fase

1. **Pixel:** superpone captura a 1440 px sobre el frame de Figma (opacidad 50 %) y revisa título, tabs, grilla, card y botón.
2. **Estados:** `_estados.html` vs. «Tabs y botones» y `_cards.html` vs. «Card de producto».
3. **Teclado:** recorrer tabs (flechas), cards y «Ver más» solo con teclado; el foco siempre visible.
4. **Movimiento:** activar «Reducir movimiento» del sistema y confirmar cambios instantáneos; ninguna animación pasa de 400 ms.
5. **Lectores de pantalla / axe:** sin errores; el aviso de filtro se anuncia.
6. **Layout:** sin saltos al filtrar (CLS ≈ 0) y sin scroll horizontal.
7. **Git:** un commit por paso, para poder volver atrás.

---

## 6. Orden de las siguientes fases

1. **Vitrina** (este documento).
2. **Header de campaña** (barra superior, CV/Header, efectos) y **Subnav/Menú**: reutilizan botones y tokens ya creados.
3. **Hero**: zona abierta «entrada del hero» (misma lógica de duraciones NN/g).
4. **Acordeón de preguntas frecuentes + Quiz** (panel, resultados, pasos): se revisan con su hoja de estados.

---

## 7. Decisiones abiertas (necesito tu criterio)

0. **«Componentes marcados en rojo»:** en el archivo vi las zonas abiertas en magenta, no en rojo. Interpreté que te refieres a la vitrina (fila de cards). Si hay otros componentes marcados (por ejemplo el hero o el carrusel de otra sección), dímelos y aplico el mismo comportamiento.

1. **¿Cuántos productos se revelan con «Ver más»?** **Resuelto:** despliega todos los restantes (Todos: 8 más) y solo si la pestaña tiene más de 4.
2. **Al terminar la lista:** tras desplegar, ¿el botón pasa a «Ver menos» o se oculta? Recomiendo «Ver menos» (no está en Figma): permite volver al carrusel y no deja el foco en un botón que desaparece.
3. **Categoría vacía y error de imagen:** no están en Figma. Sugiero un mensaje breve con acción «Ver todos» y un placeholder neutro.
4. **Feedback de «Agregar»:** confirma el estado «Agregado ✓» propuesto en el paso 10 o define otro.
5. **Stack:** asumí HTML/CSS/JS vanilla. Si la prueba pide un framework, cambiamos los pasos 4–10.

---

## Fuentes

- NN/g · Microinteractions in User Experience: https://www.nngroup.com/articles/microinteractions/
- NN/g · Executing UX Animations: Duration and Motion Characteristics: https://www.nngroup.com/articles/animation-duration/
- NN/g · Response Times: The 3 Important Limits: https://www.nngroup.com/articles/response-times-3-important-limits/
- Figma: archivo «Prueba técnica Joaquín Mendoza» (Instrucciones, Hoja de estados, Desktop).
