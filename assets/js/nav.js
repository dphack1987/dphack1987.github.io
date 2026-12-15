/**
 * Header universal — logo + nav corto por intención + search
 * Se inyecta en todas las páginas
 */
(function () {
  const isRoot = window.location.pathname === '/' || window.location.pathname.endsWith('index.html');

  // Profundidad real: nº de carpetas contando desde la raíz del sitio.
  // / -> ./ | /index.html -> ./ | /negocios/foo.html -> ../ | /a/b/c.html -> ../../
  const parts = window.location.pathname.split('/').filter(Boolean);
  const hasFile = parts.length > 0 && /\.[a-z0-9]+$/i.test(parts[parts.length - 1]);
  const dirDepth = Math.max(0, parts.length - (hasFile ? 1 : 0));
  const p = dirDepth > 0 ? '../'.repeat(dirDepth) : './';
  const cur = window.location.pathname;
  const active = (href) => cur.includes(href.replace('./', '')) ? ' class="active"' : '';

  // Barra principal: 6 items por intención del viajero
  const PRIMARY_ITEMS = [
    { label: 'Planes', url: 'planes-turisticos.html' },
    { label: 'Alojamientos', url: 'alojamientos.html' },
    { label: 'Qué hacer', url: 'sitios-turisticos.html' },
    { label: 'Transporte', url: 'empresas-de-transporte.html' },
    { label: 'Municipios', url: 'municipios-del-quindio.html' },
    { label: 'Anúnciate', url: 'anunciate.html', cta: true }
  ];

  // Drawer completo (todas las páginas)
  const MENU_ITEMS = [
    { label: 'Home', url: 'index.html' },
    { label: 'Mapa de Circasia 2025', url: 'mapa-de-circasia-2025.html' },
    { label: 'Alquiler Finca hoteles', url: 'alquiler-finca-hoteles.html' },
    { label: 'Mapa del Quindío', url: 'mapa-del-quindio.html' },
    { label: 'Quindío Comercial', url: 'quindio-comercial.html' },
    { label: 'Planes Turísticos', url: 'planes-turisticos.html' },
    { label: 'Noticias y eventos', url: 'noticias.html' },
    { label: 'Municipios del Quindío', url: 'municipios-del-quindio.html' },
    { label: 'Agencias Operadoras Turísticas', url: 'agencias-operadoras-turisticas.html' },
    { label: 'Atractivos Turísticos', url: 'sitios-turisticos.html' },
    { label: 'Alojamientos', url: 'alojamientos.html' },
    { label: 'Reservar hotel Quindío', url: 'reservar-hotel-quindio.html' },
    { label: 'Hospedaje Armenia', url: 'hospedaje-armenia.html' },
    { label: 'Finca Quindío', url: 'finca-para-alquilar-quindio.html' },
    { label: 'Transporte aeropuerto Armenia', url: 'transporte-aeropuerto-armenia.html' },
    { label: 'Mapa Calarcá 2026', url: 'mapa-de-calarca-2026.html' },
    { label: 'salentoalamano.com', url: 'https://www.salentoalamano.com', external: true },
    { label: 'Mapa Armenia 2026', url: 'https://mapa-armenia-2026.vercel.app/', external: true },
    { label: 'Anúnciate', url: 'anunciate.html' }
  ];

  const renderPrimaryMenu = () => PRIMARY_ITEMS.map(item => {
    const href = item.external ? item.url : `${p}${item.url}`;
    const target = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    const cls = [item.cta ? 'menu-cta' : '', !item.external && active(item.url).includes('active') ? 'active' : '']
      .filter(Boolean).join(' ');
    const classAttr = cls ? ` class="${cls}"` : '';
    return `<a href="${href}"${classAttr}${target}>${item.label}</a>`;
  }).join('');

  const renderDrawerMenu = () => MENU_ITEMS.map(item => {
    const href = item.external ? item.url : `${p}${item.url}`;
    const target = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${href}"${target}>${item.label}</a>`;
  }).join('');

  // En home el search vive en el hero; en el resto va en el header
  const searchHTML = (idSuffix) => `
    <div class="site-search site-search--${idSuffix}" role="search">
      <input type="search" id="mtq-search${idSuffix}" class="site-search-input"
        placeholder="Buscar planes, hoteles, atractivos, municipios..."
        autocomplete="off" spellcheck="false"
        aria-label="Buscar en el Mapa Turístico del Quindío"
        aria-expanded="false" aria-controls="mtq-search-results${idSuffix}">
      <div class="site-search-results" id="mtq-search-results${idSuffix}" role="listbox" hidden></div>
    </div>`;

  const headerSearch = isRoot ? '' : searchHTML('');
  if (isRoot) document.documentElement.classList.add('is-home');

  const html = `
    <div class="site-header">
      <div class="header-top">
        <a href="${p}index.html" class="nav-logo">
          <img src="${p}assets/images/logo_mapa/logo.webp" srcset="${p}assets/images/logo_mapa/logo@2x.webp 2x" alt="Mapa Turístico del Quindío">
        </a>
        ${headerSearch}
        <button class="nav-toggle" id="navToggle" aria-label="Menú">
          <span></span><span></span><span></span>
        </button>
      </div>
      <nav class="menu-bar" role="navigation" aria-label="Menú principal">
        <div class="menu-bar-inner">
          ${renderPrimaryMenu()}
        </div>
      </nav>
    </div>
    <div class="nav-drawer" id="navDrawer">
      ${renderDrawerMenu()}
    </div>
    <style>
      .site-search{position:relative;flex:1 1 260px;max-width:460px;min-width:160px;margin:0 8px}
      .site-search--hero{flex:none;max-width:560px;width:100%;min-width:0;margin:0 0 16px}
      .site-search-input{width:100%;padding:11px 18px;border-radius:999px;border:1.5px solid rgba(5,150,105,.25);
        background:rgba(240,253,244,.9);font-size:.92rem;font-family:'Inter',sans-serif;color:#064e3b;outline:none;
        transition:border-color .25s,box-shadow .25s,background .25s}
      .site-search-input::placeholder{color:#6b7280}
      .site-search-input:focus{border-color:#059669;background:#fff;box-shadow:0 0 0 4px rgba(5,150,105,.15)}
      .site-search-results{position:absolute;top:calc(100% + 8px);left:0;right:0;background:#fff;border-radius:16px;
        box-shadow:0 24px 60px rgba(6,78,59,.22);border:1px solid rgba(6,78,59,.08);max-height:65vh;overflow:auto;z-index:1200;padding:8px}
      .site-search-results[hidden]{display:none}
      .ss-item{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;cursor:pointer;text-decoration:none;color:inherit}
      .ss-item:hover,.ss-item.is-active{background:linear-gradient(135deg,#f0fdf4,#ecfdf5)}
      .ss-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;
        background:#ecfdf5;font-size:1.1rem;flex-shrink:0}
      .ss-body{min-width:0;flex:1}
      .ss-name{font-weight:700;font-size:.92rem;color:#064e3b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ss-meta{font-size:.75rem;color:#6b7280;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      .ss-price{font-size:.78rem;font-weight:800;color:#b45309;white-space:nowrap}
      .ss-empty{padding:16px;text-align:center;color:#6b7280;font-size:.88rem}
      .ss-tag{display:inline-block;font-size:.65rem;font-weight:800;text-transform:uppercase;letter-spacing:.6px;
        color:#047857;background:#d1fae5;border-radius:999px;padding:2px 8px;margin-right:6px}
      @media (max-width:900px){
        .site-search{margin:0 4px;max-width:360px}
        .site-search-input{padding:9px 14px;font-size:.85rem}
      }
      @media (max-width:768px){
        .header-top{flex-wrap:wrap;row-gap:8px}
        .site-search{order:4;flex:1 1 100%;max-width:none;margin:0}
      }
    </style>`;

  document.body.insertAdjacentHTML('afterbegin', html);

  // Mantener --nav-h sincronizado con la altura real del header (responsive, fuentes, etc.)
  const headerEl = document.querySelector('.site-header');
  function syncHeaderHeight() {
    if (!headerEl) return;
    const h = Math.ceil(headerEl.getBoundingClientRect().height);
    if (h > 0) document.documentElement.style.setProperty('--nav-h', h + 'px');
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  window.addEventListener('load', syncHeaderHeight);
  document.addEventListener('DOMContentLoaded', syncHeaderHeight);
  if (window.ResizeObserver) {
    try { new ResizeObserver(syncHeaderHeight).observe(headerEl); } catch (e) {}
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncHeaderHeight).catch(() => {});
  }

  // ============================================
  // BARRA INFERIOR MÓVIL CONTEXTUAL (máx. 2 acciones)
  // ============================================
  const SALES_WA_FALLBACK = '573174426044';
  const currentPath = window.location.pathname || '/';
  const isPlanesPage = /planes-turisticos(?:\.html)?\/?$/i.test(currentPath);
  const isPlanDetail = /\/planes\/[^/]+\.html$/i.test(currentPath);
  const isDetailPage = /\/negocios\/[^/]+\.html$/i.test(currentPath) || /\/pauta\.html$/i.test(currentPath) || isPlanDetail;

  function salesWaHref(message) {
    const number = String(window.MTQ_VENTAS_WHATSAPP || SALES_WA_FALLBACK).replace(/\D/g, '');
    return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
  }

  function buildBottomBarCfg() {
    if (isRoot) {
      return {
        primary: {
          href: '#planear-viaje', label: 'Planear viaje', icon: '\uD83E\uDDED', cls: '',
          attrs: 'data-track="cta_click" data-cta="planear_viaje" data-source="bottom_bar"'
        },
        secondary: {
          href: salesWaHref('Hola, quiero planear mi viaje al Quindío y recibir orientación.'),
          label: 'WhatsApp', icon: '\uD83D\uDCAC', cls: 'bb-wa',
          attrs: 'target="_blank" rel="noopener noreferrer" data-cta="bottom_bar_whatsapp" data-source="bottom_bar" data-bb-sales="1"'
        }
      };
    }
    if (isPlanesPage) {
      return {
        primary: {
          href: '#pt-panel', label: 'Cotizar plan', icon: '\uD83E\uDDED', cls: '',
          attrs: 'data-track="cta_click" data-cta="cotizar_plan" data-source="bottom_bar"'
        },
        secondary: {
          href: salesWaHref('Hola, quiero cotizar un plan turístico por el Quindío.'),
          label: 'WhatsApp', icon: '\uD83D\uDCAC', cls: 'bb-wa',
          attrs: 'target="_blank" rel="noopener noreferrer" data-cta="bottom_bar_whatsapp" data-source="bottom_bar" data-bb-sales="1"'
        }
      };
    }
    if (isDetailPage) {
      const pageName = (document.title.split('|')[0] || 'este servicio').replace(/\s+/g, ' ').trim().slice(0, 70);
      return {
        primary: {
          href: salesWaHref('Hola, quiero información sobre ' + pageName + ' en el Quindío. Página: ' + currentPath),
          label: isPlanDetail ? 'Cotizar plan' : 'Consultar disponibilidad', icon: '\uD83D\uDCAC', cls: 'bb-wa',
          attrs: 'target="_blank" rel="noopener noreferrer" data-cta="detalle_consultar_whatsapp" data-source="bottom_bar" data-bb-detail="1"'
        },
        secondary: {
          href: p + 'planes-turisticos.html', label: 'Ver planes', icon: '\uD83E\uDDED', cls: '',
          attrs: 'data-track="cta_click" data-cta="ver_planes_desde_ficha" data-source="bottom_bar"'
        }
      };
    }
    return {
      primary: {
        href: salesWaHref('Hola, quiero cotizar un viaje al Quindío. Página: ' + currentPath),
        label: 'Cotizar viaje', icon: '\uD83D\uDCAC', cls: 'bb-wa',
        attrs: 'target="_blank" rel="noopener noreferrer" data-cta="bottom_bar_cotizar" data-source="bottom_bar" data-bb-sales="1"'
      },
      secondary: {
        href: p + 'index.html#planear-viaje', label: 'Planear viaje', icon: '\uD83E\uDDED', cls: '',
        attrs: 'data-track="cta_click" data-cta="planear_viaje" data-source="bottom_bar"'
      }
    };
  }

  const bbCfg = buildBottomBarCfg();
  const bottomBar = `
    <nav class="bottom-bar" aria-label="Acciones rápidas">
      <a class="bb-primary ${bbCfg.primary.cls}" id="bb-primary" href="${bbCfg.primary.href}" ${bbCfg.primary.attrs}>
        <span class="bb-ico" aria-hidden="true">${bbCfg.primary.icon}</span>
        <span class="bb-label">${bbCfg.primary.label}</span>
      </a>
      <a class="bb-secondary ${bbCfg.secondary.cls}" id="bb-secondary" href="${bbCfg.secondary.href}" ${bbCfg.secondary.attrs}>
        <span class="bb-ico" aria-hidden="true">${bbCfg.secondary.icon}</span>
        <span class="bb-label">${bbCfg.secondary.label}</span>
      </a>
    </nav>`;
  document.body.insertAdjacentHTML('beforeend', bottomBar);

  function refreshSalesWa() {
    const number = String(window.MTQ_VENTAS_WHATSAPP || SALES_WA_FALLBACK).replace(/\D/g, '');
    document.querySelectorAll('[data-bb-sales="1"]').forEach(link => {
      try {
        const url = new URL(link.href, window.location.href);
        if (url.hostname.includes('wa.me')) {
          url.pathname = '/' + number;
          link.href = url.toString();
        }
      } catch (e) {}
    });
  }

  // Cargar config de ventas si no está disponible; luego refrescar enlaces de ventas
  if (!window.MTQ_VENTAS_WHATSAPP) {
    const vac = document.createElement('script');
    vac.src = p + 'assets/js/ventas-config.js';
    vac.defer = true;
    vac.onload = refreshSalesWa;
    document.body.appendChild(vac);
  } else {
    refreshSalesWa();
  }

  // Fichas y páginas de negocio: añadir mensaje contextual a los WhatsApp existentes
  function enhanceListingWhatsApp() {
    const hasSlug = !!(document.body && document.body.dataset.negocioSlug);
    const isPauta = /\/pauta\.html$/i.test(currentPath);
    if (!hasSlug && !isPauta && !isPlanDetail) return;

    const h1 = document.querySelector('h1');
    const listingName = String((h1 && h1.textContent) || document.title.split('|')[0] || 'este servicio')
      .replace(/\s+/g, ' ').trim().slice(0, 80) || 'este servicio';
    const listingId = (document.body && document.body.dataset.negocioSlug) || new URLSearchParams(window.location.search).get('id') || '';
    const pageLinks = Array.from(document.querySelectorAll('a[href*="wa.me/"]')).filter(a => !a.closest('.bottom-bar'));

    pageLinks.forEach(link => {
      try {
        const url = new URL(link.href, window.location.href);
        if (!url.searchParams.get('text')) {
          url.searchParams.set('text', 'Hola, vi ' + listingName + ' en el Mapa Turístico del Quindío y quiero información para mi viaje. Página: ' + currentPath);
          link.href = url.toString();
        }
      } catch (e) {}
      if (!link.dataset.cta) {
        link.dataset.cta = 'ficha_whatsapp';
        link.dataset.source = 'ficha';
        link.dataset.listingId = listingId;
      }
    });

    const primary = document.getElementById('bb-primary');
    if (primary && pageLinks.length) {
      const target = pageLinks[0];
      primary.href = target.href;
      primary.target = '_blank';
      primary.rel = 'noopener noreferrer';
      primary.dataset.cta = 'detalle_consultar_whatsapp';
      primary.dataset.source = 'bottom_bar';
      primary.dataset.listingId = listingId;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceListingWhatsApp);
  } else {
    enhanceListingWhatsApp();
  }
  window.addEventListener('load', enhanceListingWhatsApp);
  [350, 1000, 2200].forEach(ms => setTimeout(enhanceListingWhatsApp, ms));

  // Botones subir / bajar (exploración por secciones)
  const scrollNav = document.createElement('div');
  scrollNav.className = 'scroll-nav';
  scrollNav.setAttribute('aria-label', 'Navegar por la página');
  scrollNav.innerHTML =
    '<button type="button" id="mtq-scroll-up" aria-label="Subir a la sección anterior" title="Subir">↑</button>' +
    '<button type="button" id="mtq-scroll-down" aria-label="Bajar a la siguiente sección" title="Bajar">↓</button>';
  document.body.appendChild(scrollNav);

  const btnUp = document.getElementById('mtq-scroll-up');
  const btnDown = document.getElementById('mtq-scroll-down');

  function getSections() {
    const sel = [
      '#inicio', '.hero', '.top-pautas', '.trust-bar', '.mun-section',
      '#mapa', '#world-metrics', '#noticias', '#faq', '.anun-compact',
      '.ds-section', '.cat-section', '.dest-section', '#reserva-directa',
      '.direct-section', '.faq-section', '.news-section', '.footer',
      'main > section', 'body > section'
    ];
    const seen = new Set();
    const out = [];
    sel.forEach(s => {
      document.querySelectorAll(s).forEach(el => {
        if (seen.has(el) || !el.offsetHeight) return;
        seen.add(el);
        out.push(el);
      });
    });
    out.sort((a, b) => (a.getBoundingClientRect().top + window.scrollY) - (b.getBoundingClientRect().top + window.scrollY));
    return out;
  }

  function currentSectionIndex(sections) {
    const y = window.scrollY + 120;
    let idx = 0;
    for (let i = 0; i < sections.length; i++) {
      const top = sections[i].getBoundingClientRect().top + window.scrollY;
      if (top <= y) idx = i;
    }
    return idx;
  }

  function updateScrollNav() {
    if (!btnUp || !btnDown) return;
    scrollNav.classList.toggle('is-visible', window.scrollY > 320);
    const sections = getSections();
    if (sections.length < 2) {
      btnUp.hidden = false;
      btnDown.hidden = false;
      return;
    }
    const i = currentSectionIndex(sections);
    const atTop = window.scrollY < 40;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
    btnUp.disabled = atTop && i <= 0;
    btnDown.disabled = atBottom;
    btnUp.style.opacity = btnUp.disabled ? '0.35' : '1';
    btnDown.style.opacity = btnDown.disabled ? '0.35' : '1';
  }

  function scrollToSection(dir) {
    const sections = getSections();
    if (!sections.length) {
      window.scrollTo({ top: dir < 0 ? 0 : document.body.scrollHeight, behavior: 'smooth' });
      return;
    }
    const i = currentSectionIndex(sections);
    let target;
    if (dir < 0) {
      if (window.scrollY < 40) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      // previous section whose top is clearly above current scroll
      const y = window.scrollY;
      target = null;
      for (let j = i - 1; j >= 0; j--) {
        const top = sections[j].getBoundingClientRect().top + window.scrollY;
        if (top < y - 80) { target = sections[j]; break; }
      }
      if (!target) window.scrollTo({ top: 0, behavior: 'smooth' });
      else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const y = window.scrollY;
      target = null;
      for (let j = i + 1; j < sections.length; j++) {
        const top = sections[j].getBoundingClientRect().top + window.scrollY;
        if (top > y + 80) { target = sections[j]; break; }
      }
      if (!target) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  btnUp?.addEventListener('click', () => scrollToSection(-1));
  btnDown?.addEventListener('click', () => scrollToSection(1));
  window.addEventListener('scroll', updateScrollNav, { passive: true });
  window.addEventListener('resize', updateScrollNav);
  document.addEventListener('DOMContentLoaded', updateScrollNav);
  setTimeout(updateScrollNav, 400);
  updateScrollNav();

  // Floating transporte button (visible en todas las páginas)
  const transporteHref = p + 'empresas-de-transporte.html';
  const transporteHTML = `<div class="floating-transporte"><a class="open-transporte-btn transporte" href="${transporteHref}" aria-label="Solicitar transporte">🚍</a></div>`;
  document.body.insertAdjacentHTML('beforeend', transporteHTML);

  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  toggle.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    toggle.classList.toggle('open', open);
  });
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    drawer.classList.remove('open');
    toggle.classList.remove('open');
  }));

  document.addEventListener('click', (event) => {
    if (!drawer.contains(event.target) && !toggle.contains(event.target) && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      toggle.classList.remove('open');
    }
  });

// load optional Don Chucho config (so you can set window.DON_CHUCHO_API_URL)
const configScript = document.createElement('script'); configScript.src = p + 'assets/js/don-chucho-config.js'; configScript.defer = true; document.body.appendChild(configScript);
// load Don Chucho widget script if exists
const script = document.createElement('script'); script.src = p + 'assets/js/don-chucho.js'; script.defer = true; document.body.appendChild(script);

// ------------------------------
// BUSCADOR GLOBAL (todo a la mano)
// ------------------------------
(function initSearch() {
  const idxScript = document.createElement('script');
  idxScript.src = p + 'assets/js/search-index.js';
  idxScript.onload = mountSearch;
  idxScript.onerror = mountSearch; // sin índice: buscador inofensivo
  document.head.appendChild(idxScript);

  const ICONS = { pag: '📄', mun: '🏙️', neg: '🏪' };
  const TAGS = { pag: 'Guía', mun: 'Municipio', neg: 'Negocio' };

  function normalize(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function mountSearch() {
    const input = document.getElementById('mtq-search') || document.getElementById('mtq-search-hero');
    const box = document.getElementById('mtq-search-results') || document.getElementById('mtq-search-results-hero');
    const index = window.MTQ_SEARCH_INDEX;
    if (!input || !box || !Array.isArray(index) || !index.length) return;

    let active = -1;
    let current = [];
    let searchTrackTimer = null;
    let lastTrackedQuery = '';

    function trackSearch(q, results) {
      if (!q || q.length < 2) return;
      clearTimeout(searchTrackTimer);
      searchTrackTimer = setTimeout(function() {
        if (q === lastTrackedQuery) return;
        lastTrackedQuery = q;
        if (window.Analytics && typeof window.Analytics.track === 'function') {
          window.Analytics.track('search_performed', {
            query: q,
            results_count: results.length,
            has_results: results.length > 0,
            page_path: window.location.pathname
          });
        }
      }, 600);
    }

    function score(item, q) {
      const n = normalize(item.n);
      const c = normalize(item.c);
      if (n === q) return 0;
      if (n.startsWith(q)) return 1;
      if (n.includes(q)) return 2;
      if (c.includes(q)) return 3;
      if (normalize(item.d).includes(q)) return 4;
      return -1;
    }

    function render(q) {
      if (q.length < 2) { close(); return; }
      current = index
        .map((it) => ({ it, s: score(it, q) }))
        .filter((r) => r.s >= 0)
        .sort((a, b) => a.s - b.s)
        .slice(0, 8)
        .map((r) => r.it);

      trackSearch(q, current);
      if (!current.length) {
        const helpUrl = salesWaHref('Hola, busco "' + q + '" en el Quind\u00edo y no lo encontr\u00e9 en el buscador. \u00bfMe ayudan?');
        box.innerHTML = '<div class="ss-empty">No encontramos "' + q.replace(/</g, '&lt;') + '". <a href="' + helpUrl + '" target="_blank" rel="noopener" data-track="cta_click" data-cta="search_no_results_whatsapp" data-source="buscador" style="color:#047857;font-weight:700">P\u00eddelo por WhatsApp</a></div>';
      } else {
        box.innerHTML = current.map((it, i) => {
          const meta = [TAGS[it.t] || '', it.c && it.c !== it.n ? it.c : '', it.m || ''].filter(Boolean).join(' · ');
          const price = it.p ? '<span class="ss-price">' + it.p + '</span>' : '';
          return '<a class="ss-item' + (i === active ? ' is-active' : '') + '" role="option" data-i="' + i + '" href="' + it.u + '">' +
            '<span class="ss-ico">' + (ICONS[it.t] || '📍') + '</span>' +
            '<span class="ss-body"><span class="ss-name">' + it.n + '</span>' +
            '<span class="ss-meta">' + meta + '</span></span>' + price + '</a>';
        }).join('');
      }
      box.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    function close() {
      box.hidden = true;
      box.innerHTML = '';
      active = -1;
      current = [];
      input.setAttribute('aria-expanded', 'false');
    }

    function move(step) {
      if (!current.length) return;
      active = (active + step + current.length) % current.length;
      box.querySelectorAll('.ss-item').forEach((el, i) => el.classList.toggle('is-active', i === active));
      const el = box.querySelector('.ss-item.is-active');
      if (el) el.scrollIntoView({ block: 'nearest' });
    }

    box.addEventListener('click', (e) => {
      const el = e.target.closest ? e.target.closest('.ss-item') : null;
      if (!el) return;
      const it = current[Number(el.dataset.i)];
      if (it && window.Analytics && typeof window.Analytics.track === 'function') {
        window.Analytics.track('search_result_click', {
          query: normalize(input.value.trim()),
          target: it.n,
          url: it.u,
          type: it.t
        });
      }
    });

    input.addEventListener('input', () => { active = -1; render(normalize(input.value.trim())); });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') {
        const el = active >= 0 ? box.querySelectorAll('.ss-item')[active] : box.querySelector('.ss-item');
        if (el) { e.preventDefault(); window.location.href = el.getAttribute('href'); }
      }
      else if (e.key === 'Escape') { close(); input.blur(); }
    });

    input.addEventListener('focus', () => {
      const q = normalize(input.value.trim());
      if (q.length >= 2) render(q);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.site-search')) close();
    });

    // Atajo: "/" enfoca el buscador
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }
})();
})();
