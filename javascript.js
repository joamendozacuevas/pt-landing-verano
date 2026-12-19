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

const VISIBLE = 4; // cards que caben en una fila de 1200 (4 × 282 + 3 × 24)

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
  const prev = root.querySelector('.carousel__arrow--prev');
  const next = root.querySelector('.carousel__arrow--next');
  const steps = root.querySelector('.carousel__steps');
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

  /* ---- Carrusel ---- */
  const stepSize = () => {
    const first = track.firstElementChild;
    if (!first) return 0;
    return first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
  };

  const viewport = track.parentElement;

  function setSteps(count, active) {
    if (steps.children.length !== count) {
      steps.replaceChildren(...Array.from({ length: count }, () => {
        const dot = document.createElement('span');
        dot.className = 'carousel__step';
        return dot;
      }));
    }
    [...steps.children].forEach((dot, i) => dot.toggleAttribute('data-active', i === active));
  }

  /* Mobile: una posición por card; la activa sale del scroll */
  function updateMobileCarousel() {
    const items = [...track.children];
    const active = items.length > 1;
    prev.hidden = true;
    next.hidden = true;
    steps.hidden = !active;
    track.style.transform = '';
    items.forEach((item) => { item.inert = false; });
    const size = stepSize();
    const index = size ? Math.min(items.length - 1, Math.round(viewport.scrollLeft / size)) : 0;
    if (active) setSteps(items.length, index);
    else steps.replaceChildren();
  }

  function updateCarousel() {
    if (MOBILE.matches) {
      updateMobileCarousel();
      return;
    }
    const items = [...track.children];
    const active = items.length > VISIBLE;
    const maxIndex = Math.max(0, items.length - VISIBLE);
    state.index = Math.min(state.index, maxIndex);

    prev.hidden = !active;
    next.hidden = !active;
    steps.hidden = !active;

    track.style.transform = state.index ? `translateX(${-state.index * stepSize()}px)` : '';
    prev.setAttribute('aria-disabled', String(state.index === 0));
    next.setAttribute('aria-disabled', String(state.index === maxIndex));

    /* Lo que no se ve no recibe foco */
    items.forEach((item, i) => {
      item.inert = i < state.index || i >= state.index + VISIBLE;
    });

    /* Steps: una posición por cada índice posible (N − 3) */
    if (active) setSteps(maxIndex + 1, state.index);
    else steps.replaceChildren();
  }

  /* Mobile: los steps siguen el arrastre */
  let scrollFrame = 0;
  viewport.addEventListener('scroll', () => {
    if (!MOBILE.matches || scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      updateMobileCarousel();
    });
  }, { passive: true });

  MOBILE.addEventListener('change', () => {
    state.index = 0;
    viewport.scrollLeft = 0;
    updateCarousel();
  });

  function move(delta) {
    const maxIndex = Math.max(0, track.children.length - VISIBLE);
    const target = Math.min(maxIndex, Math.max(0, state.index + delta));
    if (target === state.index) return;
    state.index = target;
    updateCarousel();
    const total = track.children.length;
    status.textContent = `Productos ${state.index + 1} a ${state.index + VISIBLE} de ${total}`;
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));

  /* ---- Render de la tab activa ---- */
  function render() {
    const list = current();
    const expanded = state.expanded && hasMore();
    const inTrack = expanded ? list.slice(0, VISIBLE) : list;
    const inMore = expanded ? list.slice(VISIBLE) : [];

    track.replaceChildren(...inTrack.map(renderCard));
    viewport.scrollLeft = 0;
    moreGrid.replaceChildren(...inMore.map(renderCard));
    setMore(expanded);
    updateCarousel();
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
    state.index = 0;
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

  /* Si cambia el ancho, recalcula el desplazamiento del carrusel */
  new ResizeObserver(() => updateCarousel()).observe(track.parentElement);

  render();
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


document.addEventListener('DOMContentLoaded', () => {
  initAnnouncement();
  initHeader();
  initShowcase();
});
