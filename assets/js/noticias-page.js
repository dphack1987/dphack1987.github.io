(function() {
  const grid = document.getElementById('news-full-grid');
  const empty = document.getElementById('news-empty');
  const filters = document.getElementById('news-filters');
  if (!grid) return;

  const PH = '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp';
  let all = [];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso + 'T12:00:00');
      return d.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch (e) {
      return iso;
    }
  }

  function card(n) {
    const img = n.imagen || PH;
    const href = n.url || '#';
    return (
      '<article class="news-card">' +
        '<div class="news-media">' +
          '<img src="' + esc(img) + '" alt="' + esc(n.titulo) + '" loading="lazy">' +
          '<span class="news-cat">' + esc(n.categoria || 'Noticias') + '</span>' +
        '</div>' +
        '<div class="news-body">' +
          '<div class="news-date">' + esc(n.fechaTexto || fmtDate(n.fecha)) + (n.municipio ? ' · ' + esc(n.municipio) : '') + '</div>' +
          '<h2 class="news-title">' + esc(n.titulo) + '</h2>' +
          '<p class="news-excerpt">' + esc(n.excerpt || '') + '</p>' +
          '<a class="news-more" href="' + esc(href) + '">Leer más →</a>' +
        '</div>' +
      '</article>'
    );
  }

  function render(cat) {
    const list = cat && cat !== 'all'
      ? all.filter(function(n) { return n.categoria === cat; })
      : all;
    if (empty) empty.hidden = list.length > 0;
    grid.innerHTML = list.map(card).join('');
    grid.querySelectorAll('img').forEach(function(img) {
      img.addEventListener('error', function() {
        if (this.src.indexOf('D5VTOP7') === -1) this.src = PH;
      });
    });
  }

  fetch('/data/noticias.json', { cache: 'force-cache' })
    .then(function(r) {
      if (!r.ok) throw new Error('noticias ' + r.status);
      return r.json();
    })
    .then(function(data) {
      all = (Array.isArray(data) ? data : []).slice().sort(function(a, b) {
        return String(b.datePublished || b.fecha || '').localeCompare(String(a.datePublished || a.fecha || ''));
      });
      render('all');

      // JSON-LD con todos los artículos
      try {
        const ld = all.map(function(n) {
          return {
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: n.titulo,
            description: n.excerpt || '',
            datePublished: n.datePublished || n.fecha,
            dateModified: n.dateModified || n.datePublished || n.fecha,
            image: n.imagen ? 'https://www.mapaturisticodelquindio.com' + n.imagen : undefined,
            articleSection: n.categoria || 'Noticias',
            publisher: {
              '@type': 'Organization',
              name: 'Mapa Turístico del Quindío',
              url: 'https://www.mapaturisticodelquindio.com'
            },
            mainEntityOfPage: 'https://www.mapaturisticodelquindio.com/noticias.html'
          };
        });
        const el = document.getElementById('noticias-jsonld');
        if (el) el.textContent = JSON.stringify(ld);
      } catch (e) {}
    })
    .catch(function(e) {
      console.error('noticias-page', e);
      if (empty) {
        empty.hidden = false;
        empty.textContent = 'No se pudieron cargar las noticias. Intenta de nuevo más tarde.';
      }
    });

  if (filters) {
    filters.addEventListener('click', function(e) {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      filters.querySelectorAll('.chip').forEach(function(c) { c.classList.remove('active'); });
      btn.classList.add('active');
      render(btn.getAttribute('data-cat'));
    });
  }
})();
