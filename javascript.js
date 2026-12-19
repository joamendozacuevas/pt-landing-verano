/* ==========================================================================
   Landing «Verano protegido» · Cruz Verde · javascript.js
   Fase 2: vitrina (datos, card, tabs, carrusel, «Ver más», filtro)
   ========================================================================== */
'use strict';

/* --------------------------------------------------------------------------
   1. DATOS (docs/Valores_Figma.md)
   - 1 a 4: las cards del frame Desktop de Figma, en su orden.
   - 5 a 12: productos de cruzverde.cl (consultados el 18-12-2026) para
     completar los contadores de las tabs. Precios de la tienda, no de Figma.
   - Tabs: la asignación de las 4 cards de Figma es una propuesta del
     documento (Figma no la define).
   Descuento: Math.floor; coincide con todos los valores del documento.
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'nivea-protector-solar-facial-uv-stick-15g',
    brand: 'NIVEA',
    name: 'Protector Solar Facial UV Stick 15g',
    price: 9990,
    listPrice: 14990,
    inStock: false,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'deportistas'
    ],
    img: {
      src: 'assets/img/products/nivea-protector-solar-facial-uv-stick-15g.jpg',
      width: 1000,
      height: 1000,
      alt: 'Nivea Protector Solar Facial UV Stick 15g'
    }
  },
  {
    id: 'banana-boat-pack-aqua-sport-aqua-kids',
    brand: 'BANANA BOAT',
    name: 'Pack Protector Solar en Spray Aqua Sport + Aqua Kids',
    price: 15990,
    listPrice: null,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'ninos'
    ],
    img: {
      src: 'assets/img/products/banana-boat-pack-protector-solar-spray-aqua-sport-aqua-kids.jpg',
      width: 964,
      height: 1000,
      alt: 'Banana Boat Pack Protector Solar en Spray Aqua Sport y Aqua Kids'
    }
  },
  {
    id: 'isdin-post-solar-after-sun-spray',
    brand: 'ISDIN',
    name: 'Post Solar After Sun Spray',
    price: 10990,
    listPrice: 15890,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'cuerpo'
    ],
    img: {
      src: 'assets/img/products/isdin-post-solar-after-sun-spray.jpg',
      width: 1000,
      height: 1000,
      alt: 'ISDIN Post Solar After Sun Spray'
    }
  },
  {
    id: 'eucerin-protector-solar-pigment-control-fps-50-50ml',
    brand: 'EUCERIN',
    name: 'Protector Solar Pigment Control FPS 50+ 50ml',
    price: 17283,
    listPrice: 24690,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'rostro'
    ],
    img: {
      src: 'assets/img/products/eucerin-protector-solar-pigment-control-fps-50-50ml.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Protector Solar Pigment Control FPS 50+ 50ml'
    }
  },
  {
    id: 'eucerin-oil-control-facial',
    brand: 'EUCERIN',
    name: 'Protector Solar Facial Gel Crema Oil Control FPS 50+ 50ml',
    price: 14990,
    listPrice: 21990,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'rostro'
    ],
    img: {
      src: 'assets/img/products/eucerin-oil-control-facial.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Protector Solar Facial Gel Crema Oil Control FPS 50+ 50ml'
    }
  },
  {
    id: 'isdin-fusion-water-magic-repair',
    brand: 'ISDIN',
    name: 'Fotoprotector Fusion Water Magic Repair Spf50 50ml',
    price: 17493,
    listPrice: 24990,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'rostro'
    ],
    img: {
      src: 'assets/img/products/isdin-fusion-water-magic-repair.jpg',
      width: 1000,
      height: 1000,
      alt: 'ISDIN Fotoprotector Fusion Water Magic Repair SPF50 50ml'
    }
  },
  {
    id: 'lrp-uvmune-anti-manchas',
    brand: 'LA ROCHE POSAY',
    name: 'Anthelios Uv Mune 400 Fluido Anti-Manchas Spf 50+ 50 ml',
    price: 18790,
    listPrice: 25290,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'rostro'
    ],
    img: {
      src: 'assets/img/products/lrp-uvmune-anti-manchas.jpg',
      width: 1000,
      height: 1000,
      alt: 'La Roche-Posay Anthelios UVMune 400 Fluido Anti-Manchas SPF 50+ 50 ml'
    }
  },
  {
    id: 'eucerin-oil-control-tinted',
    brand: 'EUCERIN',
    name: 'Sun Oil Control Tinted Facial Tono Medio FPS50+ 50ml',
    price: 14990,
    listPrice: 23990,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'rostro'
    ],
    img: {
      src: 'assets/img/products/eucerin-oil-control-tinted.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Sun Oil Control Tinted Facial Tono Medio FPS50+ 50ml'
    }
  },
  {
    id: 'eucerin-oil-control-corporal',
    brand: 'EUCERIN',
    name: 'Protector Solar Corporal Oil Control FPS50 200ml',
    price: 16373,
    listPrice: 23390,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'cuerpo'
    ],
    img: {
      src: 'assets/img/products/eucerin-oil-control-corporal.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Protector Solar Corporal Oil Control FPS50 200ml'
    }
  },
  {
    id: 'isdin-gel-cream-250',
    brand: 'ISDIN',
    name: 'Fotoprotector Gel Cream SPF50 250ml',
    price: 16933,
    listPrice: 24190,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'cuerpo'
    ],
    img: {
      src: 'assets/img/products/isdin-gel-cream-250.jpg',
      width: 1000,
      height: 1000,
      alt: 'ISDIN Fotoprotector Gel Cream SPF50 250ml'
    }
  },
  {
    id: 'eucerin-sun-trigger-ninos',
    brand: 'EUCERIN',
    name: 'Protector Solar Para Niños Spray Sun Trigger 250Ml',
    price: 16093,
    listPrice: 22990,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'ninos'
    ],
    img: {
      src: 'assets/img/products/eucerin-sun-trigger-ninos.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Protector Solar para Niños Spray Sun Trigger 250 ml'
    }
  },
  {
    id: 'eucerin-hydro-protect-fluid',
    brand: 'EUCERIN',
    name: 'Protector Solar Sun Face Hydro Protect Ultra-Light Fluid SPF 50+',
    price: 16793,
    listPrice: 23990,
    inStock: true,
    isNew: false,
    delivery: {
      despacho: true,
      retiro: true
    },
    categories: [
      'deportistas'
    ],
    img: {
      src: 'assets/img/products/eucerin-hydro-protect-fluid.jpg',
      width: 1000,
      height: 1000,
      alt: 'Eucerin Protector Solar Sun Face Hydro Protect Ultra-Light Fluid SPF 50+'
    }
  }
];

let VISIBLE = 4; // cards que caben en una fila de 1200 (4 × 282 + 3 × 24)

/* Mobile (< 1024): el carrusel usa scroll nativo con scroll-snap; sin flechas.
   Debe coincidir con el @media (max-width: 1023px) de style.css. */
const MOBILE = window.matchMedia('(max-width: 1023px)');


/* --------------------------------------------------------------------------
   2. UTILIDADES
   -------------------------------------------------------------------------- */
const clp = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

/* Descuento con enteros (sin errores de flotante); redondeo hacia abajo */
const discount = (listPrice, price) => Math.floor(((listPrice - price) * 100) / listPrice);

const hasDiscount = (p) => typeof p.listPrice === 'number' && p.listPrice > p.price;

const byCategory = (category) =>
  category === 'todos' ? PRODUCTS : PRODUCTS.filter((p) => p.categories.includes(category));

/* Duraciones y curvas salen de los tokens de :root (0 ms con reduced motion) */
const rootStyle = () => getComputedStyle(document.documentElement);
const motion = (name) => parseFloat(rootStyle().getPropertyValue(name)) || 0;
const easing = (name) => rootStyle().getPropertyValue(name).trim();


/* --------------------------------------------------------------------------
   3. CARD (una sola markup: <template id="card-template">)
   -------------------------------------------------------------------------- */
function renderCard(product) {
  const template = document.getElementById('card-template');
  const item = template.content.firstElementChild.cloneNode(true);
  const card = item.querySelector('.card');
  const onSale = hasDiscount(product);

  card.dataset.id = product.id;
  card.classList.toggle('card--soldout', !product.inStock);

  /* «Oferta»: la franja existe siempre; solo lleva texto si hay descuento */
  const ribbon = card.querySelector('.card__ribbon');
  if (onSale) {
    const label = document.createElement('p');
    label.className = 'card__ribbon card__ribbon--offer';
    label.textContent = 'Oferta';
    ribbon.replaceWith(label);
  }

  const img = card.querySelector('.card__media img');
  img.src = product.img.src;
  img.width = product.img.width;
  img.height = product.img.height;
  img.alt = product.img.alt;

  const media = card.querySelector('.card__media');
  if (!product.inStock) media.append(makeBadge('badge--soldout', 'Agotado'));
  else if (product.isNew) media.append(makeBadge('badge--new', 'Nuevo'));

  card.querySelector('.card__brand').textContent = product.brand;
  card.querySelector('.card__link').textContent = product.name;

  card.querySelectorAll('[data-delivery]').forEach((li) => {
    li.hidden = !product.delivery[li.dataset.delivery];
  });

  /* Regla 2: la fila del precio de lista existe siempre */
  const oldPrice = card.querySelector('.card__old-price');
  if (onSale) {
    const s = document.createElement('s');
    s.append(srOnly('Precio normal: '), clp.format(product.listPrice));
    oldPrice.append(s);
  }

  const price = card.querySelector('.card__price');
  const value = document.createElement('span');
  value.append(srOnly(onSale ? 'Precio oferta: ' : 'Precio: '), clp.format(product.price));
  price.append(value);
  if (onSale) {
    const pct = discount(product.listPrice, product.price);
    const badge = makeBadge('badge--discount', `−${pct}%`);
    badge.setAttribute('aria-label', `${pct}% de descuento`);
    price.append(badge);
  }

  /* Regla 3: agotado → botón deshabilitado «Sin stock» */
  const cta = card.querySelector('.card__cta');
  if (!product.inStock) {
    cta.disabled = true;
    cta.querySelector('.card__cta-label').textContent = 'Sin stock';
    /* TODO figma: no consta si «Sin stock» lleva ícono; icon-carro es blanco
       y no se ve sobre el fondo deshabilitado, así que se oculta. */
    cta.querySelector('.btn__icon').hidden = true;
  }

  return item;
}

function makeBadge(modifier, text) {
  const span = document.createElement('span');
  span.className = `badge ${modifier}`;
  span.textContent = text;
  return span;
}

function srOnly(text) {
  const span = document.createElement('span');
  span.className = 'sr-only';
  span.textContent = text;
  return span;
}


/* --------------------------------------------------------------------------
   4. VITRINA
   -------------------------------------------------------------------------- */
function initShowcase() {
  const root = document.querySelector('.showcase');
  if (!root) return;

  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panel = root.querySelector('#showcase-panel');
  const track = root.querySelector('#showcase-track');
  const more = root.querySelector('#showcase-more');
  const moreGrid = more.querySelector('.showcase__grid');
  const moreBtn = root.querySelector('.showcase__more-btn');
  const status = root.querySelector('#showcase-status');

  const state = { category: 'todos', index: 0, expanded: false, run: 0 };

  /* Conteos calculados desde los datos (Todos 12 · Rostro 5 · Cuerpo 3 · Niños 2 · Deportistas 2) */
  tabs.forEach((tab) => {
    tab.querySelector('.tab__count').textContent = byCategory(tab.dataset.category).length;
  });

  const current = () => byCategory(state.category);
  const hasMore = () => current().length > VISIBLE;

  const viewport = track.parentElement; /* sin slider: solo 4 cards; el resto con «Ver más productos» */

  /* ---- Render de la tab activa ---- */
  function render() {
    const list = current();
    const expanded = state.expanded && hasMore();
    const inTrack = list.slice(0, VISIBLE); /* sin slider: siempre las primeras 4 */
    const inMore = expanded ? list.slice(VISIBLE) : [];

    track.replaceChildren(...inTrack.map(renderCard));
    moreGrid.replaceChildren(...inMore.map(renderCard));
    setMore(expanded);
    root.querySelector('.showcase__actions').hidden = !hasMore(); /* sin más productos, no hay botón */
  }

  /* ---- «Ver más productos» ----
     Solo expande si la tab tiene más de 4 cards. Sin contenido extra el botón
     se mantiene como en Figma y no hace nada (decisión pendiente). */
  function setMore(open) {
    more.dataset.open = String(open);
    more.inert = !open;
    moreBtn.setAttribute('aria-expanded', String(open));
  }

  moreBtn.addEventListener('click', () => {
    if (!hasMore()) return;
    state.expanded = !state.expanded;
    render();
    const extra = current().length - VISIBLE;
    status.textContent = state.expanded
      ? `Se muestran ${extra} ${extra === 1 ? 'producto' : 'productos'} más`
      : 'Se ocultaron los productos adicionales';
  });

  /* ---- Tabs (WAI-ARIA) ---- */
  function selectTab(tab, { focus = false } = {}) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.tabIndex = selected ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
    if (tab.dataset.category !== state.category) filter(tab);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      const i = tabs.indexOf(tab);
      const keys = {
        ArrowRight: tabs[(i + 1) % tabs.length],
        ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length],
        Home: tabs[0],
        End: tabs[tabs.length - 1],
      };
      const target = keys[event.key];
      if (!target) return;
      event.preventDefault();
      selectTab(target, { focus: true });
    });
  });

  /* ---- Zona abierta: transición al filtrar ----
     Tab activa al instante; las cards salen (150 ms, ease-in) y entran
     (250 ms, ease-out, --carousel-filter-shift). Sin stagger. Un clic rápido cancela la anterior. */
  async function filter(tab) {
    const run = ++state.run;
    const exitMs = motion('--motion-exit');
    const enterMs = motion('--motion-enter');
    const cards = () => [...track.children, ...moreGrid.children];

    cards().forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
    panel.style.minHeight = `${panel.offsetHeight}px`; // sin salto de layout

    if (exitMs > 0 && cards().length) {
      const exits = cards().map((c) => c.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: exitMs, easing: easing('--ease-in'), fill: 'forwards' },
      ).finished.catch(() => {}));
      /* Espera la salida o su duración, lo que ocurra antes: si el navegador
         pausa las animaciones (pestaña en segundo plano), el filtro no se cuelga. */
      await Promise.race([Promise.all(exits), new Promise((r) => setTimeout(r, exitMs))]);
      if (run !== state.run) return;
    }

    state.category = tab.dataset.category;
    state.index = 0;
    state.expanded = false;
    render();
    panel.style.minHeight = '';

    if (enterMs > 0) {
      const shift = rootStyle().getPropertyValue('--carousel-filter-shift').trim();
      cards().forEach((c) => c.animate(
        [{ opacity: 0, transform: `translateY(${shift})` }, { opacity: 1, transform: 'none' }],
        { duration: enterMs, easing: easing('--ease-out'), fill: 'both' },
      ));
    }

    const n = current().length;
    status.textContent = `Mostrando ${n} ${n === 1 ? 'producto' : 'productos'} de ${tab.dataset.label}`;
  }

  render(); MOBILE.addEventListener('change', render);
}

/* --------------------------------------------------------------------------
   5. BARRA DE ANUNCIO
   La X la cierra: fade de salida (150 ms, ease-in) y se quita del flujo.
   El cierre no se guarda entre visitas. El foco pasa al primer enlace del menú.
   -------------------------------------------------------------------------- */
function initAnnouncement() {
  const bar = document.getElementById('announcement');
  if (!bar) return;
  const close = bar.querySelector('.announcement__close');

  close.addEventListener('click', async () => {
    const exitMs = motion('--motion-exit');
    if (exitMs > 0) {
      const fade = bar.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: exitMs, easing: easing('--ease-in'), fill: 'forwards',
      });
      await Promise.race([fade.finished.catch(() => {}), new Promise((r) => setTimeout(r, exitMs))]);
    }
    bar.hidden = true;
    document.querySelector('.site-nav__link')?.focus();
  });
}


/* --------------------------------------------------------------------------
   6. HEADER: COMPACTO AL HACER SCROLL + SCROLL-SPY
   - Centinela (IntersectionObserver): cuando sale por arriba, el header se
     fija y se compacta (.is-compact). El contenedor reserva los 91 px.
   - Scroll-spy (IntersectionObserver): marca con aria-current="true" el
     enlace de la sección visible, solo con el header compacto.
     Una sección «está visible» si cruza la franja entre el borde inferior
     del header compacto y la mitad de la pantalla.
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('site-header');
  const sentinel = document.getElementById('header-sentinel');
  if (!header || !sentinel) return;

  const links = [...header.querySelectorAll('.site-nav__link')];
  const targets = links
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  const visible = new Set();
  let compact = false;

  function markActive() {
    const current = compact
      ? targets.find(({ section }) => visible.has(section))  // la primera en el orden de la página
      : null;
    links.forEach((link) => {
      if (current && link === current.link) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    /* Mobile: el menú se desplaza en horizontal; se lleva el enlace activo a la vista */
    if (current && MOBILE.matches) {
      const nav = header.querySelector('.site-nav');
      const padding = parseFloat(getComputedStyle(nav).scrollPaddingInlineStart) || 0;
      nav.scrollTo({ left: current.link.parentElement.offsetLeft - padding });
    }
  }

  new IntersectionObserver(([entry]) => {
    compact = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    header.classList.toggle('is-compact', compact);
    markActive();
  }).observe(sentinel);

  const stickyHeight = parseFloat(rootStyle().getPropertyValue('--header-sticky-height')) || 0;
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    markActive();
  }, { rootMargin: `-${stickyHeight}px 0px -50% 0px` });

  targets.forEach(({ section }) => spy.observe(section));
}


/* --------------------------------------------------------------------------
   7. QUIZ
   Pasos 1 a 3 (Figma). Progreso, transición y resultado: propuestas
   (docs/Guia_landing_completa, Fase 6); no están definidas en Figma.
   -------------------------------------------------------------------------- */
const QUIZ_LABELS = {
  skin: { seca: 'Piel seca', mixta: 'Piel mixta', grasa: 'Piel grasa', sensible: 'Piel sensible' },
  activity: { ciudad: 'Ciudad', playa: 'Playa o piscina', deporte: 'Deporte', montana: 'Montaña' },
  zone: { rostro: 'Rostro', cuerpo: 'Cuerpo', 'rostro-cuerpo': 'Rostro y cuerpo' },
};

/* TODO contenido: reglas de ejemplo para la prueba (no es asesoría médica).
   Se elige entre los productos de la vitrina con stock: primero por zona
   (la tab de la vitrina), luego por preferencia de piel / actividad. */
const QUIZ_RULES = {
  zoneCategory: { rostro: 'rostro', cuerpo: 'cuerpo', 'rostro-cuerpo': 'rostro' },
  skinPrefers: { grasa: 'oil-control', mixta: 'oil-control', seca: 'hydro', sensible: null },
  activityCategory: { deporte: 'deportistas' },
};

function quizRecommend(answers) {
  const stock = PRODUCTS.filter((p) => p.inStock);
  const inZone = stock.filter((p) => p.categories.includes(QUIZ_RULES.zoneCategory[answers.zone]));
  const pool = inZone.length ? inZone : stock;
  const score = (p) => {
    let n = 0;
    const key = QUIZ_RULES.skinPrefers[answers.skin];
    if (key && p.id.includes(key)) n += 2;
    const cat = QUIZ_RULES.activityCategory[answers.activity];
    if (cat && p.categories.includes(cat)) n += 1;
    return n;
  };
  return pool.reduce((best, p) => (score(p) > score(best) ? p : best), pool[0]);
}

function initQuiz() {
  const card = document.getElementById('quiz-card');
  if (!card) return;

  const steps = [...card.querySelectorAll('.quiz-step')];
  const names = ['skin', 'activity', 'zone'];
  const result = document.getElementById('quiz-result');
  const nav = document.getElementById('quiz-nav');
  const back = document.getElementById('quiz-back');
  const next = document.getElementById('quiz-next');
  const nextLabel = document.getElementById('quiz-next-label');
  const progress = card.querySelector('.quiz__progress');
  const segs = [...card.querySelectorAll('.quiz__progress-seg')];
  const status = document.getElementById('quiz-status');
  const answers = { skin: null, activity: null, zone: null };
  let step = 1;
  let busy = false;

  const selected = (name) => card.querySelector(`input[name="${name}"]:checked`)?.value ?? null;

  function sync() {
    next.disabled = answers[names[step - 1]] === null;     /* «Siguiente» deshabilitado hasta elegir */
    back.disabled = step === 1;
    nextLabel.textContent = step === 3 ? 'Ver mi resultado' : 'Siguiente';
    segs.forEach((s, i) => s.classList.toggle('is-done', i < step));
    progress.setAttribute('aria-valuenow', String(step));
    progress.setAttribute('aria-valuetext', `Pregunta ${step} de 3`);
  }

  async function swap(from, to, dir, focusEl) {
    const out = motion('--motion-exit');
    const inn = motion('--motion-enter');
    busy = true;
    if (out > 0 && from) {
      const a = from.animate(
        [{ opacity: 1, transform: 'translateX(0)' }, { opacity: 0, transform: `translateX(${-16 * dir}px)` }],
        { duration: out, easing: easing('--ease-in'), fill: 'forwards' },
      );
      await Promise.race([a.finished.catch(() => {}), new Promise((r) => setTimeout(r, out))]);
    }
    if (from) { from.hidden = true; from.getAnimations().forEach((x) => x.cancel()); }
    to.hidden = false;
    if (inn > 0) {
      to.animate(
        [{ opacity: 0, transform: `translateX(${16 * dir}px)` }, { opacity: 1, transform: 'translateX(0)' }],
        { duration: inn, easing: easing('--ease-out') },
      );
    }
    focusEl?.focus({ preventScroll: true });
    busy = false;
  }

  function go(to, dir) {
    if (busy) return;
    const from = steps[step - 1];
    step = to;
    sync();
    const target = steps[step - 1];
    status.textContent = `Pregunta ${step} de 3`;
    swap(from, target, dir, target.querySelector('.quiz-step__title'));
  }

  function showResult() {
    const p = quizRecommend(answers);
    document.getElementById('quiz-chips').replaceChildren(
      ...names.map((n) => {
        const li = document.createElement('li');
        li.textContent = QUIZ_LABELS[n][answers[n]];
        return li;
      }),
    );
    document.getElementById('quiz-product').replaceChildren(renderCard(p));
    nav.hidden = true;
    progress.hidden = true;
    status.textContent = 'Resultado listo';
    swap(steps[2], result, 1, document.getElementById('quiz-result-title'));
  }

  function restart() {
    if (busy) return;
    card.querySelectorAll('input[type="radio"]').forEach((r) => { r.checked = false; });
    names.forEach((n) => { answers[n] = null; });
    step = 1;
    nav.hidden = false;
    progress.hidden = false;
    sync();
    status.textContent = 'Pregunta 1 de 3';
    swap(result, steps[0], -1, steps[0].querySelector('.quiz-step__title'));
  }

  card.addEventListener('change', (e) => {
    if (!e.target.matches('input[type="radio"]')) return;
    answers[e.target.name] = selected(e.target.name);
    sync();
  });
  next.addEventListener('click', () => (step === 3 ? showResult() : go(step + 1, 1)));
  back.addEventListener('click', () => go(step - 1, -1));
  document.getElementById('quiz-restart').addEventListener('click', restart);
  sync();
}


/* --------------------------------------------------------------------------
   8. FAQ (acordeón: una pregunta abierta a la vez; la primera, al cargar)
   -------------------------------------------------------------------------- */
function initFaq() {
  const items = [...document.querySelectorAll('.faq-item')];
  if (!items.length) return;

  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('.faq-item__button').setAttribute('aria-expanded', String(open));
    item.querySelector('.faq-item__panel').inert = !open;
  };

  items.forEach((item) => {
    item.querySelector('.faq-item__button').addEventListener('click', () => {
      const open = !item.classList.contains('is-open');
      items.forEach((other) => { if (other !== item) setOpen(other, false); });
      setOpen(item, open);
    });
  });
}


/* --------------------------------------------------------------------------
   9. ENTRADA DE LA VITRINA AL LLEGAR A PANTALLA (una vez)
   La clase .reveal la pone JS: sin JS, o con reduced motion, todo se ve.
   -------------------------------------------------------------------------- */
function initReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const targets = document.querySelectorAll(
    '.showcase__header, .showcase__tabs, .showcase__panel, .showcase__actions',
  );
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  targets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}

document.addEventListener('DOMContentLoaded', () => {
  initAnnouncement();
  initHeader();
  initShowcase();
  initQuiz();
  initFaq();
  initReveal();
});


/* ==========================================================================
   Mobile: carrusel con puntos indicadores
      En mobile el carrusel lleva todas las cards de la tab (sin «Ver más»);
         en desktop vuelve a 4 cards + «Ver más productos».
            ========================================================================== */
const syncVisible = () => { VISIBLE = MOBILE.matches ? Infinity : 4; };
syncVisible();
MOBILE.addEventListener('change', syncVisible);

function initCarouselDots() {
   const viewport = document.querySelector('.carousel__viewport');
   const track = document.getElementById('showcase-track');
   if (!viewport || !track) return;

   const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
   const dots = document.createElement('div');
   dots.className = 'carousel__dots';
   dots.setAttribute('role', 'group');
   dots.setAttribute('aria-label', 'Elegir producto');
   viewport.after(dots);

   let items = [];

   const setActive = (index) => {
      dots.querySelectorAll('.carousel__dot').forEach((dot, k) => {
         dot.setAttribute('aria-current', k === index ? 'true' : 'false');
      });
   };

   /* Punto activo: la card más cercana al borde izquierdo; al llegar al final, el último */
   const update = () => {
      if (!items.length) return;
      const max = viewport.scrollWidth - viewport.clientWidth;
      if (max > 2 && viewport.scrollLeft >= max - 2) return setActive(items.length - 1);
      const padLeft = parseFloat(getComputedStyle(viewport).paddingLeft) || 0;
      const base = viewport.getBoundingClientRect().left + padLeft;
      let best = 0;
      let dist = Infinity;
      items.forEach((el, k) => {
         const d = Math.abs(el.getBoundingClientRect().left - base);
         if (d < dist) { dist = d; best = k; }
      });
      setActive(best);
   };

   const build = () => {
      items = Array.from(track.children);
      dots.replaceChildren(...items.map((el, k) => {
         const dot = document.createElement('button');
         dot.type = 'button';
         dot.className = 'carousel__dot';
         dot.setAttribute('aria-label', `Ir al producto ${k + 1} de ${items.length}`);
         dot.addEventListener('click', () => {
            el.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
         });
         return dot;
      }));
      viewport.scrollLeft = 0;
      update();
   };

   let ticking = false;
   viewport.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
   }, { passive: true });

   new MutationObserver(build).observe(track, { childList: true });
   build();
}

document.addEventListener('DOMContentLoaded', initCarouselDots);
