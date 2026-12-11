(function () {
  const PLACEHOLDER = '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp';

  const PATH_FIXES = {
    './pautas/p1.png': './assets/images/decoraciones/2149015443.webp',
    './pautas/p2.png': './assets/images/decoraciones/8940221_4042181.webp',
    './pautas/p3.png': './assets/images/decoraciones/9081966_4092826.webp',
    './pautas/p4.png': './assets/images/decoraciones/2151973988.webp',
    './pautas/p5.png': '/pautantes/casa-campestre-la-cosecha/foto_principal.webp',
    './pautas/p6.png': '/pautantes/finca-cafetera-el-ocaso/foto_principal.webp',
    './pautas/p7.png': '/pautantes/la-floresta-hotel-campestre/foto_principal.webp',
    './pautas/p8.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p9.png': '/pautantes/alma-nativa-hotel-campestre/foto_principal.webp',
    './pautas/p10.png': '/pautantes/hotel-cafe-cafe/foto_principal.webp',
    './pautas/p11.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p12.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p13.png': '/pautantes/casa-campestre-la-cosecha/foto_principal.webp',
    './pautas/p14.png': '/pautantes/finca-cafetera-el-ocaso/foto_principal.webp',
    './pautas/p15.png': '/pautantes/la-floresta-hotel-campestre/foto_principal.webp',
    './pautas/p16.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p17.png': '/pautantes/alma-nativa-hotel-campestre/foto_principal.webp',
    './pautas/p18.png': '/pautantes/hotel-cafe-cafe/foto_principal.webp',
    './pautas/p19.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p21.png': '/pautantes/finca-hotel-el-descanso/foto_principal.webp',
    './pautas/p22.png': '/pautantes/joselu-transporte/foto_principal.webp',
    './pautas/p23.png': '/pautantes/joselu-transporte/foto_principal.webp',
    './pautas/p24.png': '/pautantes/joselu-transporte/foto_principal.webp',
    './pautas/p25.png': '/pautantes/joselu-transporte/foto_principal.webp',
    './pautas/p26.png': '/pautantes/joselu-transporte/foto_principal.webp',
    './pautas/p27.png': '/pautantes/enlaces-viajes-y-turismo/foto_principal.webp',
    './pautas/P27.png': '/pautantes/enlaces-viajes-y-turismo/foto_principal.webp',
    './pautas_circasia/pauta1.jpg': './assets/images/decoraciones/9081966_4092826.webp',
    './pautas_circasia/pauta2.png': './assets/images/decoraciones/2149015443.webp',
    './pautas_circasia/pauta3.png': './assets/images/decoraciones/8940221_4042181.webp',
    './pautas_circasia/pauta4.png': './assets/images/decoraciones/2151973988.webp',
    './pautas_circasia/pauta5.png': './assets/images/paisajes/48159.webp',
    './pautas_circasia/pauta6.png': './assets/images/paisajes/56855.webp',
    './pautas_circasia/pauta7.png': './assets/images/paisajes/10834.webp',
    './pautas_circasia/pauta8.png': './assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp',
    '/pautantes/hotel-lumina/foto_principal.webp': '/pautantes/casa-campestre-la-cosecha/foto_principal.webp',
    '/pautantes/hotel-lumina/foto_principal.webp': '/pautantes/finca-cafetera-el-ocaso/foto_principal.webp',
    '/pautantes/hotel-lumina/foto_principal.webp': '/pautantes/hotel-cafe-cafe/foto_principal.webp',
    '/pautantes/hotel-lumina/foto_principal.webp': PLACEHOLDER,
    '/pautantes/hotel-el-bosque/foto_principal.webp': '/pautantes/hotel-el-bosque/foto_principal.webp',
    '/pautantes/hotel-lumina/foto_principal.webp': '/pautantes/hotel-el-bosque/foto_principal.webp',
    '/pautantes/super-forcha-tebaida/foto_principal.webp': '/pautantes/super-forcha-tebaida/foto_principal.webp',
    '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp': '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp',
    '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp': '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp',
    '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp': '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp',
    '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp': '/pautantes/la-pequena-granja-mama-lulu/foto_principal.webp',
    '/pautantes/complejo-soleden/foto_principal.webp': '/pautantes/complejo-soleden/foto_principal.webp',
    '/pautantes/complejo-soleden/foto_principal.webp': '/pautantes/complejo-soleden/foto_principal.webp',
    '/pautantes/qinti-parque-en-la-montana/foto_principal.webp': '/pautantes/qinti-parque-en-la-montana/foto_principal.webp',
    '/pautantes/parque_los_arrieros/foto_principal.webp': '/pautantes/parque_los_arrieros/foto_principal.webp',
    './assets/images/alojamientos/armont.jpg': PLACEHOLDER,
    './assets/images/seguro de viajes/diana_seguros.jpg': PLACEHOLDER,
    './assets/images/logo mapaquindio-com.png': './assets/images/logo_mapa/logo.webp'
  };

  const normalizePath = (src) => {
    if (!src || typeof src !== 'string') return src;
    const trimmed = src.trim();
    if (!trimmed || trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:') || trimmed.startsWith('mailto:') || trimmed.startsWith('#')) {
      return trimmed;
    }

    const clean = trimmed.split('?')[0].split('#')[0];
    const direct = PATH_FIXES[clean] || PATH_FIXES['./' + clean.replace(/^\.\//, '')] || PATH_FIXES[clean.replace(/^\.\//, '')];
    if (direct) {
      return direct.replace(/^\.?\//, '/');
    }

    const absoluteRoot = clean.replace(/^(?:\.\.\/|\.\/)+/, '/');
    if (/^(?:\/)?(pautas_publicitarias|pautas|assets)\//.test(clean)) {
      return absoluteRoot.startsWith('/') ? absoluteRoot : `/${absoluteRoot}`;
    }

    if (clean.includes('/Alquiler_de_fincas/')) return clean.replace('/Alquiler_de_fincas/', '/Alquiler_de_fincas_quindio/');
    if (clean.includes('/Centros_Comerciales/')) return clean.replace('/Centros_Comerciales/', '/Centros Comerciales/');
    if (clean.includes('/Comidas_Rapidas/')) return clean.replace('/Comidas_Rapidas/', '/Comidas_Rapidas/');
    if (clean.includes('/Deportes_y_entretenimiento/')) return clean.replace('/Deportes_y_entretenimiento/', '/Deportes y entretenimiento/');
    if (clean.includes('/hoteles_armenia/')) return clean.replace('/hoteles_armenia/', '/hoteles_armenia/');
    return clean;
  };

  const patchElement = (element) => {
    if (!element || !(element instanceof HTMLImageElement)) return;
    const src = element.getAttribute('src');
    if (src) {
      const fixed = normalizePath(src);
      if (fixed && fixed !== src) element.setAttribute('src', fixed);
    }
    const srcset = element.getAttribute('srcset');
    if (srcset) {
      const parts = srcset.split(',').map(part => part.trim()).filter(Boolean).map(part => {
        const [url, ...rest] = part.split(/\s+/);
        const fixed = normalizePath(url);
        return fixed ? [fixed, ...rest].join(' ') : part;
      });
      if (parts.join(', ') !== srcset) element.setAttribute('srcset', parts.join(', '));
    }
  };

  const patchAllImages = () => {
    document.querySelectorAll('img').forEach(patchElement);
  };

  const init = () => {
    patchAllImages();
    if (window.MutationObserver) {
      const observer = new MutationObserver(() => patchAllImages());
      observer.observe(document.documentElement || document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['src', 'srcset']
      });
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
