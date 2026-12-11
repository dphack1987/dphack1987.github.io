(function() {
  const root = document.getElementById('world-metrics');
  const footerPaises = document.querySelector('[data-footer-paises]');
  if (!root && !footerPaises) return;

  const FALLBACK = '/data/metrics.json';
  // Opcional: URL pública doGet() del Apps Script (dejar vacío para usar JSON local)
  const PUBLIC_API = window.MTQ_METRICS_API || '';

  const num = (n) => {
    const v = Number(n) || 0;
    return v.toLocaleString('es-CO');
  };

  function render(data) {
    if (!data || typeof data !== 'object') return;
    // No mostrar métricas de demostración como si fueran reales
    if (data.fuente === 'seed') {
      if (root) root.style.display = 'none';
      return;
    }
    const paises = Array.isArray(data.paises) ? data.paises : [];
    const totalPaises = data.total_paises || paises.length;

    if (footerPaises && totalPaises) {
      footerPaises.textContent = num(totalPaises);
    }

    if (!root) return;

    const visitasMes = root.querySelector('[data-metric="visitas_mes"]');
    const visitasTotal = root.querySelector('[data-metric="visitas_total"]');
    const paisesN = root.querySelector('[data-metric="paises"]');
    const lead = root.querySelector('[data-metric="lead"]');
    const countries = root.querySelector('[data-metric="countries"]');

    if (visitasMes) visitasMes.textContent = num(data.visitas_mes);
    if (visitasTotal) visitasTotal.textContent = num(data.visitas_total);
    if (paisesN) paisesN.textContent = num(totalPaises);
    if (lead) {
      lead.textContent = 'Turistas de ' + num(totalPaises) + ' países exploran el Quindío con nosotros';
    }

    if (countries && paises.length) {
      const isStrip = !!root.classList.contains('metrics-strip');
      const top = paises.slice(0, isStrip ? 8 : 6);
      const rest = Math.max(0, totalPaises - top.length);

      if (isStrip) {
        const flags = top.map(function(p) {
          const code = String(p.code || '').toLowerCase();
          const nombre = p.nombre || p.code || '';
          if (!code) return '';
          return '<img src="https://flagcdn.com/w40/' + code + '.png" alt="' + nombre + '" title="' + nombre + '" width="22" height="16" loading="eager" decoding="async">';
        }).join('');
        const more = rest > 0 ? '<span class="ms-more">+' + rest + '</span>' : '';
        countries.innerHTML = flags + more;
      } else {
        const cards = top.map(function(p) {
          const code = String(p.code || '').toLowerCase();
          const nombre = p.nombre || p.code || '';
          const flag = code
            ? '<img src="https://flagcdn.com/w40/' + code + '.png" alt="" width="24" height="18" loading="eager" decoding="async">'
            : '<span class="wm-flag-emoji" aria-hidden="true">🌍</span>';
          return (
            '<div class="wm-country">' +
              flag +
              '<div class="wm-country-txt">' +
                '<strong>' + nombre + '</strong>' +
                (p.visitas ? '<span>' + num(p.visitas) + ' visitas</span>' : '') +
              '</div>' +
            '</div>'
          );
        }).join('');
        const more = rest > 0
          ? '<div class="wm-country wm-country--more"><span aria-hidden="true">+ ' + rest + '</span><div class="wm-country-txt"><strong>países más</strong></div></div>'
          : '';
        countries.innerHTML = cards + more;
      }
    }

    const updated = root.querySelector('[data-metric="updated"]');
    if (updated && data.actualizado) {
      updated.textContent = 'Actualizado: ' + data.actualizado;
    }
  }

  function load() {
    const urls = [];
    if (PUBLIC_API) urls.push(PUBLIC_API);
    urls.push(FALLBACK);

    let i = 0;
    function tryNext() {
      if (i >= urls.length) return;
      const u = urls[i++];
      fetch(u, { cache: 'no-cache' })
        .then(function(r) {
          if (!r.ok) throw new Error(r.status);
          return r.json();
        })
        .then(render)
        .catch(tryNext);
    }
    tryNext();
  }

  load();
})();
