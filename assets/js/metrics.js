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
    const track = root.querySelector('.wm-track');
    const more = root.querySelector('[data-metric="more"]');

    if (visitasMes) visitasMes.textContent = num(data.visitas_mes);
    if (visitasTotal) visitasTotal.textContent = num(data.visitas_total);
    if (paisesN) paisesN.textContent = num(totalPaises);
    if (lead) {
      lead.textContent = 'Turistas de ' + num(totalPaises) + ' países exploran el Quindío con nosotros';
    }

    if (track && paises.length) {
      const pills = paises.slice(0, 18).map(function(p) {
        const code = String(p.code || '').toLowerCase();
        const nombre = p.nombre || p.code || '';
        const flag = code
          ? '<img src="https://flagcdn.com/w40/' + code + '.png" alt="" width="22" height="16" loading="eager" decoding="async">'
          : '<span class="wm-flag-emoji" aria-hidden="true">🌍</span>';
        return (
          '<span class="wm-pill" title="' + nombre + '">' +
            flag +
            '<span class="wm-pill-name">' + nombre + '</span>' +
            (p.visitas ? '<span class="wm-pill-n">' + num(p.visitas) + '</span>' : '') +
          '</span>'
        );
      }).join('');
      track.innerHTML = '<div class="wm-track-group">' + pills + '</div><div class="wm-track-group" aria-hidden="true">' + pills + '</div>';
    }

    if (more && totalPaises > 18) {
      more.textContent = '+' + (totalPaises - 18);
      more.hidden = false;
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
