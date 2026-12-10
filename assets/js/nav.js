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
    { label: 'Explorar', url: 'mapa-del-quindio.html' },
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
        placeholder="🔍 Buscar hoteles, atractivos, municipios..."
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
      .site-search{position:relative;flex:1;max-width:420px;min-width:160px;margin:0 16px}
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
        .site-search{margin:0 8px;max-width:none}
        .site-search-input{padding:9px 14px;font-size:.85rem}
      }
      @media (max-width:600px){
        .header-top{flex-wrap:wrap}
        .site-search{order:3;flex-basis:100%;max-width:none;margin:0 0 10px}
      }
    </style>`;

  document.body.insertAdjacentHTML('afterbegin', html);
  document.body.style.paddingTop = 'var(--nav-h, 132px)';

  // Bottom bar sticky mobile: Buscar · WhatsApp · Mapa
  const salesWa = (window.MTQ_VENTAS_WHATSAPP || '').replace(/\D/g, '');
  const waHref = salesWa
    ? 'https://wa.me/' + salesWa + '?text=' + encodeURIComponent('Hola, quiero información sobre el Quindío y el Mapa Turístico.')
    : `${p}alojamientos.html`;
  const bottomBar = `
    <nav class="bottom-bar" aria-label="Acciones rápidas">
      <button type="button" id="bb-search" aria-label="Buscar">
        <span class="bb-ico" aria-hidden="true">🔍</span>
        <span>Buscar</span>
      </button>
      <a class="bb-wa" href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <span class="bb-ico" aria-hidden="true">💬</span>
        <span>WhatsApp</span>
      </a>
      <a href="${p}index.html#mapa" aria-label="Mapa">
        <span class="bb-ico" aria-hidden="true">🗺️</span>
        <span>Mapa</span>
      </a>
    </nav>`;
  document.body.insertAdjacentHTML('beforeend', bottomBar);

  document.getElementById('bb-search')?.addEventListener('click', () => {
    const input = document.getElementById('mtq-search-hero') || document.getElementById('mtq-search');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus({ preventScroll: true });
    }
  });

  // Cargar config de ventas para el WA del bottom bar (si está después)
  if (!window.MTQ_VENTAS_WHATSAPP) {
    const vac = document.createElement('script');
    vac.src = p + 'assets/js/ventas-config.js';
    vac.defer = true;
    vac.onload = () => {
      const n = (window.MTQ_VENTAS_WHATSAPP || '').replace(/\D/g, '');
      const link = document.querySelector('.bottom-bar .bb-wa');
      if (n && link) {
        link.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent('Hola, quiero información sobre el Quindío y el Mapa Turístico.');
      }
    };
    document.body.appendChild(vac);
  }

  // ── Botones subir / bajar (exploración por secciones) ──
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

      if (!current.length) {
        box.innerHTML = '<div class="ss-empty">Sin resultados para "' + q.replace(/</g, '&lt;') + '"</div>';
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
