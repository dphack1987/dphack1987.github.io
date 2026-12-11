(function(){
  const containerId = 'fincas-gallery';

  // Lista hardcodeada de fincas con sus IDs correspondientes a subpáginas
  const items = [
    { file: "/pautantes/casa-campestre-la-cosecha/foto_principal.webp", nombre: "Casa Campestre La Cosecha", id: "casa-campestre-la-cosecha" },
    { file: "/pautantes/finca-cafetera-el-ocaso/foto_principal.webp", nombre: "Finca Cafetera El Ocaso", id: "finca-cafetera-el-ocaso" },
    { file: "/pautantes/la-floresta-hotel-campestre/foto_principal.webp", nombre: "Finca La Floresta", id: "la-floresta-hotel-campestre" },
    { file: "/pautantes/finca-hotel-el-descanso/foto_principal.webp", nombre: "Hacienda Moraleja", id: "hacienda-moraleja" },
    { file: "/pautantes/alma-nativa-hotel-campestre/foto_principal.webp", nombre: "Hotel Alma Nativa", id: "alma-nativa-hotel-campestre" },
    { file: "/pautantes/hotel-cafe-cafe/foto_principal.webp", nombre: "Hotel Café Café Campestre", id: "hotel-cafe-cafe-campestre" },
    { file: "/pautantes/finca-hotel-el-descanso/foto_principal.webp", nombre: "Hotel Delirio Campestre", id: "hotel-delirio-campestre-quindio" },
    { file: "/pautantes/finca-hotel-el-descanso/foto_principal.webp", nombre: "Hotel Linaje Salvaje", id: "linaje-salvaje" }
  ];

  function load() {
    const gallery = document.getElementById(containerId);
    if (!gallery) return;
    gallery.innerHTML = '';
    items.forEach(it => {
      const card = document.createElement('article');
      card.className = 'biz-card';
      const imgUrl = it.file;
      const nombre = it.nombre;
      const subpageLink = it.id ? `./negocios/${it.id}.html` : '#';
      card.innerHTML = `
        <div class="biz-card-img-wrap"><a href="${subpageLink}"><img src="${imgUrl}" alt="${nombre}" class="biz-card-img" loading="lazy"></a></div>
        <div class="biz-card-body"><h3><a href="${subpageLink}" style="color:inherit;text-decoration:none">${nombre}</a></h3>
          <div style="display:flex;gap:8px;margin-top:12px"><a href="${subpageLink}" class="btn-cta">📋 Ver detalles</a><a href="${imgUrl}" target="_blank" class="btn-wa">🔎 Ver imagen</a></div>
        </div>`;
      gallery.appendChild(card);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load); else load();
})();
