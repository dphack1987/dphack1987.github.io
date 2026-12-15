(function(){
  const containers = Array.from(document.querySelectorAll('.pautas-grid, [data-list-pauta]'));
  if(!containers.length) return;

  // Top negocios promocionados (orden del usuario) — acceso directo sin intermediarios
  const PRIORITY_IDS = [
    'hotel-lumina',
    'mirador-encanto',
    'parque_los_arrieros',
    'qinti-parque-en-la-montana',
    'restaurante_el_roble',
    'turismo_panaca',
    'complejo-soleden',
    'la-fogata-steak-house',
    'la-pequena-granja-mama-lulu',
    'recuca',
    'artesanias-turron-y-cafe',
    'joselu-transporte',
    'alma-nativa-hotel-campestre',
    'casa-campestre-la-cosecha',
    'finca-cafetera-el-ocaso',
    'hotel-cafe-cafe',
    'hotel-el-bosque',
    'la-floresta-hotel-campestre',
    'super-forcha-tebaida',
    'casa-yanuba',
    'hotel-cafe-cafe-avenida',
    'finca-hotel-el-descanso',
    'mirador-valdora',
    'enlaces-viajes-y-turismo',
    'confia-seguros',
    'ceramicas-el-alfarero',
    'ecoparque-penas-blancas',
    'quindio-travel',
    'clases-baile-extranjeros'
  ];
  const PRIORITY_SET = new Set(PRIORITY_IDS);

  async function loadPautantes(){
    try{
      const res = await fetch('/data/pautantes.json');
      const data = await res.json();
      // prepare lookup and modal once
      setupModal(data);
      // render for each container (filter by data-list-pauta if present)
      containers.forEach(c => renderPautasForContainer(c, data));
    }catch(e){
      console.error('No se pudo cargar pautantes', e);
    }
  }

  function byPriority(list){
    const rank = (id) => {
      const i = PRIORITY_IDS.indexOf(id);
      return i === -1 ? 999 : i;
    };
    return list.slice().sort((a, b) => rank(a.id) - rank(b.id));
  }

  function renderPautasForContainer(container, data){
    const CAT_ALIAS = { cafeteria: 'gastronomia', aventura: 'sitio-turistico', cafe: 'gastronomia' };
    const rawCat = container.getAttribute('data-list-pauta');
    const cat = CAT_ALIAS[rawCat] || rawCat;
    let list = data.slice();
    if(cat) list = list.filter(p => p.categoria === cat);
    const mun = container.getAttribute('data-list-municipio');
    if(mun) list = list.filter(p => String(p.municipio||'').toLowerCase() === String(mun).toLowerCase());
    // Home: solo top promocionados, en el orden del usuario
    if (container.id === 'pautas-container') {
      const byId = new Map(list.map(p => [p.id, p]));
      const featured = PRIORITY_IDS.map(id => byId.get(id)).filter(Boolean);
      // fallback si faltan ids
      if (featured.length < 12) {
        const rest = list.filter(p => !PRIORITY_SET.has(p.id));
        list = [...featured, ...rest].slice(0, Math.max(18, featured.length));
      } else {
        list = featured.slice(0, 8);
      }
    } else {
      list = byPriority(list);
    }
    container.innerHTML = '';
    list.forEach(p => {
      const isPriority = PRIORITY_SET.has(p.id);
      const div = document.createElement('div');
      div.className = isPriority ? 'pauta-grid-item pauta-grid-item--priority' : 'pauta-grid-item';
      const pageId = container.id === 'pautas-container' ? 'home_principales' : (rawCat ? 'listado_' + rawCat : (container.id || 'listado'));
      const waLink = (window.generateWhatsAppLink && typeof window.generateWhatsAppLink === 'function') ? window.generateWhatsAppLink(p, { origin: 'MapaQuindio', pageId, municipio: p.municipio }) : (`https://wa.me/${(p.whatsapp||'')}`);
      const webp = (p.imagen || '').replace(/\.(png|jpe?g)$/i, '.webp');
      const detailUrl = `/pauta.html?id=${encodeURIComponent(p.id)}`;
      const badge = isPriority
        ? '<span class="pauta-badge pauta-badge--priority">Principal</span>'
        : (p.nivel === 'premium'
          ? '<span class="pauta-badge pauta-badge--premium">Premium</span>'
          : '<span class="pauta-badge">Verificado</span>');
      const precioVal = String(p.precio || '').trim();
      const precio = precioVal && precioVal.toLowerCase() !== 'consultar'
        ? `<span class="pauta-price">${precioVal}</span>`
        : `<span class="pauta-price pauta-price--ask">Precio a consultar</span>`;
      const meta = [p.tipo || p.categoria || '', p.municipio || ''].filter(Boolean).join(' · ');
      const waOk = waLink && waLink !== '#' && waLink !== 'https://wa.me/';
      div.innerHTML = `
        <picture>
          <source type="image/webp" srcset="${webp}">
          <img src="${p.imagen || '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp'}" alt="${p.nombre}" loading="lazy" data-pauta-id="${p.id}" style="cursor:zoom-in">
        </picture>
        <div class="pauta-desc">
          <div class="pauta-top">${badge}${precio}</div>
          <strong>${p.nombre}</strong>
          ${meta ? `<span class="pauta-meta-line">${meta}</span>` : ''}
          <p>${p.desc||''}</p>
          <div class="pauta-actions">
            ${waOk ? `<a href="${waLink}" target="_blank" rel="noopener" class="btn-wa" data-cta="reservar_whatsapp" data-source="${pageId}" data-listing-id="${p.id}">Reservar por WhatsApp</a>` : ''}
            <a href="${detailUrl}" class="btn-maps">Ver ficha</a>
            <a href="#" class="btn-maps" data-pauta-map="${p.maps||'#'}">Llegar</a>
          </div>
        </div>`;
      container.appendChild(div);
    });

    container.querySelectorAll('img[data-pauta-id]').forEach(img => {
      img.addEventListener('click', (e)=>{
        const id = e.currentTarget.getAttribute('data-pauta-id');
        openModal(id);
      });
    });

      // handle pauta-map buttons inside grid
      container.querySelectorAll('.btn-maps[data-pauta-map]').forEach(btn=>{
        btn.addEventListener('click',(e)=>{
          e.preventDefault();
          const href = btn.getAttribute('data-pauta-map') || '#';
          if(href && href !== '#') window.open(href, '_blank');
        })
      })
  }

  function setupModal(data){
    if(document.getElementById('pautaModal')) return;
    const overlay = document.createElement('div');
    overlay.className = 'pauta-modal-overlay';
    overlay.id = 'pautaModalOverlay';
    overlay.innerHTML = `
      <div class="pauta-modal" id="pautaModal">
        <div class="pauta-media"><img src="/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp" alt=""></div>
        <div class="pauta-body">
          <h3 id="pautaTitle"></h3>
          <p id="pautaDesc"></p>
          <div class="pauta-meta" id="pautaMeta"></div>
          <div class="pauta-actions">
            <a id="pautaWA" class="btn-wa" href="#" target="_blank" rel="noopener">WhatsApp</a>
            <a id="pautaMAP" class="btn-maps" href="#" target="_blank" rel="noopener">Ver mapa</a>
            <button id="closePauta" class="btn-maps" style="background:transparent;border:none;padding:0;margin-left:auto;color:var(--text3)">Cerrar</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e)=>{
      if(e.target === overlay) closeModal();
    });
    overlay.querySelector('#closePauta').addEventListener('click', closeModal);

    // store data for lookup
    window.__pautantes = (data||[]).reduce((acc,x)=>{acc[x.id]=x;return acc;},{});
  }

  function openModal(id){
    const item = window.__pautantes && window.__pautantes[id];
    if(!item) return console.warn('Pautante no encontrado', id);
    const overlay = document.getElementById('pautaModalOverlay');
    overlay.classList.add('open');
    const modal = document.getElementById('pautaModal');
    const webp = (item.imagen||'').replace(/\.(png|jpe?g)$/i, '.webp');
    modal.querySelector('.pauta-media').innerHTML = `
      <picture>
        <source type="image/webp" srcset="${webp}">
        <img src="${item.imagen || '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp'}" alt="${item.nombre}" loading="lazy">
      </picture>`;
    document.getElementById('pautaTitle').textContent = item.nombre;
    document.getElementById('pautaDesc').textContent = item.desc || '';
    const meta = document.getElementById('pautaMeta');
    meta.innerHTML = `<div><strong>${item.tipo||''}</strong></div><div>${item.municipio||''}</div><div style="color:var(--a1);font-weight:800">${item.precio||''}</div>`;
    const wa = document.getElementById('pautaWA');
    wa.href = (window.generateWhatsAppLink && typeof window.generateWhatsAppLink === 'function') ? window.generateWhatsAppLink(item, { origin: 'MapaQuindio', pageId: 'modal_' + item.id }) : (`https://wa.me/${item.whatsapp}`);
    wa.dataset.cta = 'modal_whatsapp';
    wa.dataset.listingId = item.id || '';
    wa.dataset.source = 'modal';
    const mp = document.getElementById('pautaMAP');
    mp.href = item.maps || '#';
  }

  function closeModal(){
    const overlay = document.getElementById('pautaModalOverlay');
    if(overlay) overlay.classList.remove('open');
  }

  loadPautantes();
})();
