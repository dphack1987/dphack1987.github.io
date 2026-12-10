(function() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;

  const PH = '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp';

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

  fetch('/data/noticias.json', { cache: 'force-cache' })
    .then(function(r) {
      if (!r.ok) throw new Error('noticias ' + r.status);
      return r.json();
    })
    .then(function(data) {
      const list = (Array.isArray(data) ? data : [])
        .slice()
        .sort(function(a, b) {
          return String(b.datePublished || b.fecha || '').localeCompare(String(a.datePublished || a.fecha || ''));
        })
        .slice(0, 6);

      if (!list.length) {
        grid.innerHTML = '<p class="sec-sub">Pronto publicaremos novedades del Quindío.</p>';
        return;
      }

      grid.innerHTML = list.map(function(n) {
        const img = n.imagen || PH;
        const href = n.url || '/noticias.html';
        return (
          '<article class="news-card">' +
            '<div class="news-media">' +
              '<img src="' + esc(img) + '" alt="' + esc(n.titulo) + '" loading="lazy">' +
              '<span class="news-cat">' + esc(n.categoria || 'Noticias') + '</span>' +
            '</div>' +
            '<div class="news-body">' +
              '<div class="news-date">' + esc(n.fechaTexto || fmtDate(n.fecha)) + (n.municipio ? ' · ' + esc(n.municipio) : '') + '</div>' +
              '<h3 class="news-title">' + esc(n.titulo) + '</h3>' +
              '<p class="news-excerpt">' + esc(n.excerpt || '') + '</p>' +
              '<a class="news-more" href="' + esc(href) + '">Leer más →</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      grid.querySelectorAll('img').forEach(function(img) {
        img.addEventListener('error', function() {
          if (this.src.indexOf('D5VTOP7') === -1) this.src = PH;
        });
      });

      // JSON-LD CollectionPage + NewsArticle list en el home
      try {
        const scripts = list.map(function(n) {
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
        const el = document.createElement('script');
        el.type = 'application/ld+json';
        el.textContent = JSON.stringify(scripts);
        document.head.appendChild(el);
      } catch (e) {}
    })
    .catch(function(e) {
      console.error('noticias', e);
      grid.innerHTML = '';
    });
})();
