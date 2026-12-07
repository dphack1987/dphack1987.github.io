const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'negocios');
const marker = 'data-mtq-cta';
const block = `  <aside class="cta-anunciate" ${marker}>
    <h2>¿Tienes un negocio turístico en el Quindío?</h2>
    <p>Aparece en el mapa interactivo, en las guías de municipios y en la búsqueda del sitio. Planes desde $49.000/mes, sin comisiones.</p>
    <a href="../anunciate.html" class="btn-cta">📣 Anunciar mi negocio</a>
  </aside>
`;

let ok = 0, skip = 0, fail = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.html'))) {
  const p = path.join(dir, f);
  let h = fs.readFileSync(p, 'utf8');
  if (h.includes(marker)) { skip++; continue; }
  const i = h.search(/<footer[\s>]/i);
  if (i < 0) { fail.push(f + ' (sin footer)'); continue; }
  h = h.slice(0, i) + block + h.slice(i);
  fs.writeFileSync(p, h, 'utf8');
  ok++;
}
console.log(`inyectados: ${ok} | ya tenían: ${skip} | fallos: ${fail.length}`);
if (fail.length) console.log(fail.join('\n'));
