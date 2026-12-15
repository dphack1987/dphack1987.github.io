(function() {
  function normalizePhone(value) {
    return String(value || '').replace(/\D/g, '');
  }

  function buildMessage(negocio, options = {}) {
    if (options.message || negocio.message) {
      return encodeURIComponent(String(options.message || negocio.message));
    }
    const nombre = negocio.nombre || 'este negocio';
    const tipo = negocio.tipo || negocio.categoria || '';
    const municipio = negocio.municipio || options.municipio || 'Quindío';
    const precio = negocio.precio && String(negocio.precio).toLowerCase() !== 'consultar'
      ? `\nPrecio publicado: ${negocio.precio}`
      : '';
    const origin = options.origin || 'MapaQuindio';
    const pageId = options.pageId || (typeof location !== 'undefined' ? location.pathname : 'general');
    const intro = options.plan
      ? `Hola ${nombre}, vi el plan ${nombre} en el Mapa Turístico del Quindío y quiero cotizarlo para mi viaje.`
      : `Hola ${nombre}, vi ${nombre}${tipo ? ' (' + tipo + ')' : ''} en el Mapa Turístico del Quindío y quiero información para mi viaje.`;
    const lines = [intro];
    if (municipio) lines.push(`Municipio: ${municipio}`);
    if (precio) lines.push(precio.trim());
    if (options.fecha) lines.push(`Fecha aproximada: ${options.fecha}`);
    if (options.personas) lines.push(`Viajeros: ${options.personas}`);
    lines.push(`Origen: ${origin} | Página: ${pageId}`);
    return encodeURIComponent(lines.join('\n'));
  }

  window.generateWhatsAppLink = function(negocio, options = {}) {
    const numero = normalizePhone(negocio.whatsapp || negocio.whatsApp || negocio.telefono);
    if (!numero) return '#';
    return `https://wa.me/${numero}?text=${buildMessage(negocio, options)}`;
  };
})();
