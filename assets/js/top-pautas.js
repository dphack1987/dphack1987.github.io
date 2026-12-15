(function() {
  const rail = document.getElementById('top-pautas-rail');
  if (!rail) return;

  const PH = '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function waLink(p) {
    if (window.generateWhatsAppLink && typeof window.generateWhatsAppLink === 'function') {
      try {
        return window.generateWhatsAppLink(p, { origin: 'home_destacados', pageId: 'top_pautas_home' });
      } catch (e) {}
    }
    const num = String(p.whatsapp || '').replace(/\D/g, '');
    if (!num) return '#';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent('Hola ' + (p.nombre || '') + ', vi tu anuncio en Mapa Turístico del Quindío y quiero información.');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function card(p) {
    const img = (typeof p.imagen === 'string' && p.imagen) ? p.imagen : PH;
    const rawPrecio = p.precio ? String(p.precio).trim() : '';
    const precio = rawPrecio && rawPrecio.toLowerCase() !== 'consultar'
      ? '<span class="tp-price">' + esc(rawPrecio) + '</span>'
      : '<span class="tp-price tp-price--ask">Precio a consultar</span>';
    const badge = p.nivel === 'premium'
      ? '<span class="tp-badge tp-badge--premium">Premium</span>'
      : '<span class="tp-badge">Verificado</span>';
    const wa = waLink(p);
    const detail = p.id ? '/pauta.html?id=' + encodeURIComponent(p.id) : '#';
    return (
      '<article class="tp-card">' +
        '<div class="tp-media">' +
          '<img src="' + esc(img) + '" alt="' + esc(p.nombre) + '" loading="lazy">' +
          badge +
          precio +
        '</div>' +
        '<div class="tp-body">' +
          '<div class="tp-meta">' + esc(p.tipo || p.categoria || '') + (p.municipio ? ' · ' + esc(p.municipio) : '') + '</div>' +
          '<h3 class="tp-name">' + esc(p.nombre) + '</h3>' +
          '<p class="tp-desc">' + esc((p.desc || '').slice(0, 90)) + ((p.desc || '').length > 90 ? '.' : '') + '</p>' +
          '<div class="tp-actions">' +
            (wa && wa !== '#' ? '<a class="tp-wa" href="' + esc(wa) + '" target="_blank" rel="noopener" data-cta="reservar_whatsapp" data-source="top_pautas_home" data-listing-id="' + esc(p.id || '') + '" aria-label="Reservar ' + esc(p.nombre || 'servicio') + ' por WhatsApp">Reservar por WhatsApp</a>' : '') +
            '<a class="tp-more" href="' + esc(detail) + '">Ver ficha</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function rotateCards(cards, start) {
    if (!cards.length) return;
    const n = cards.length;
    const visible = Math.min(4, n);
    const out = [];
    for (let i = 0; i < visible; i++) {
      out.push(card(cards[(start + i) % n]));
    }
    rail.innerHTML = out.join('');
    const imgs = rail.querySelectorAll('img');
    imgs.forEach(img => {
      img.addEventListener('error', function() {
        if (this.src.indexOf('D5VTOP7') === -1) this.src = PH;
      });
    });
  }

  let list = [];
  let idx = 0;
  let timer = null;

  function tick() {
    if (!list.length) return;
    idx = (idx + 1) % list.length;
    rotateCards(list, idx);
  }

  function start() {
    stop();
    timer = setInterval(tick, 6000);
  }

  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  fetch('/data/pautantes.json', { cache: 'force-cache' })
    .then(function(r) { return r.json(); })
    .then(function(data) {
      const arr = Array.isArray(data) ? data : [];
      const withImg = arr.filter(function(p) { return p && p.imagen; });
      list = shuffle(withImg.length ? withImg : arr);
      if (!list.length) return;
      rotateCards(list, 0);
      start();
      const prev = document.getElementById('top-pautas-prev');
      const next = document.getElementById('top-pautas-next');
      if (prev) prev.addEventListener('click', function() {
        idx = (idx - 1 + list.length) % list.length;
        rotateCards(list, idx);
        start();
      });
      if (next) next.addEventListener('click', function() {
        idx = (idx + 1) % list.length;
        rotateCards(list, idx);
        start();
      });
      rail.addEventListener('mouseenter', stop);
      rail.addEventListener('mouseleave', start);
    })
    .catch(function(e) { console.error('top-pautas', e); });
})();
