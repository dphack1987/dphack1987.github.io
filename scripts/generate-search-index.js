const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const md = JSON.parse(fs.readFileSync(path.join(root, 'data', 'master-data.json'), 'utf8'));

const items = [];

// Páginas principales del sitio (alta prioridad)
const paginas = [
  ['Home', '/', 'página principal'],
  ['Mapa interactivo del Quindío', '/#mapa', 'mapa'],
  ['Municipios del Quindío', '/municipios-del-quindio.html', 'municipio'],
  ['Alojamientos y hoteles', '/alojamientos.html', 'alojamiento'],
  ['Alquiler de fincas hoteles', '/alquiler-finca-hoteles.html', 'alojamiento'],
  ['Sitios turísticos', '/sitios-turisticos.html', 'atractivo'],
  ['Gastronomía y comercio', '/quindio-comercial.html', 'gastronomía'],
  ['Planes turísticos', '/planes-turisticos.html', 'plan'],
  ['Transporte', '/empresas-de-transporte.html', 'transporte'],
  ['Agencias turísticas', '/agencias-operadoras-turisticas.html', 'agencia'],
  ['Cultura cafetera', '/cultura-cafetera-quindio.html', 'cultura'],
  ['Parques y aventura', '/parques-aventura-quindio.html', 'aventura'],
  ['Guía de turismo', '/guia-turismo-quindio.html', 'guía'],
  ['Reservar hotel', '/reservar-hotel-quindio.html', 'alojamiento'],
  ['Anúnciate', '/anunciate.html', 'anunciate'],
  ['Top pueblos', '/top-pueblos.html', 'atractivo']
];

paginas.forEach(([nombre, url, cat]) => {
  items.push({ t: 'pag', n: nombre, c: cat, u: url });
});

// Municipios
(md.municipios || []).forEach((m) => {
  items.push({
    t: 'mun',
    n: m.nombre,
    c: m.nombre,
    u: `/municipios/${m.slug || m.id}.html`,
    d: (m.descripcion || '').slice(0, 90)
  });
});

// Negocios
(md.negocios || []).forEach((n) => {
  items.push({
    t: 'neg',
    n: n.nombre,
    c: n.categoria || n.tipo || 'negocio',
    u: `/negocios/${n.slug || n.id}.html`,
    m: n.municipioId || '',
    d: (n.descripcion || '').slice(0, 90),
    p: n.precioRango && n.precioRango !== 'Consultar' ? n.precioRango : ''
  });
});

const out = 'window.MTQ_SEARCH_INDEX = ' + JSON.stringify(items) + ';\n';
fs.writeFileSync(path.join(root, 'assets', 'js', 'search-index.js'), out, 'utf8');
console.log(`search-index.js: ${items.length} entradas (${(out.length / 1024).toFixed(1)} KB)`);
