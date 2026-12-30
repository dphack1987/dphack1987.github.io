(function(){
  function getQueryParam(name){const params=new URLSearchParams(window.location.search);return params.get(name)}
  function loadPautantes(){return fetch('/data/pautantes.json').then(res=>res.json())}
  function renderPauta(pauta){
    if(!pauta){document.getElementById('pauta-root').innerHTML='<p style="color:#dc2626;font-weight:700">Pauta no encontrada.</p>';return}
    document.title = pauta.nombre + ' | ' + (pauta.tipo || 'Servicio') + ' Quindío';
    document.getElementById('pauta-title').textContent = pauta.nombre;
    const logoEl = document.getElementById('pauta-logo');
    if (logoEl && pauta.logo) { logoEl.src = pauta.logo; logoEl.alt = pauta.nombre; logoEl.style.display = 'block'; }
    document.getElementById('pauta-subtitle').textContent = pauta.desc || pauta.descripcion || '';
    document.getElementById('pauta-meta').innerHTML = `<div><strong>${pauta.tipo||''}</strong></div><div>${pauta.municipio||''}</div><div>${pauta.precio ? 'Precio: '+pauta.precio : 'Precio a consultar'}</div>`;
    const waEl = document.getElementById('pauta-whatsapp');
    const waLink = (window.generateWhatsAppLink && typeof window.generateWhatsAppLink === 'function') ? window.generateWhatsAppLink(pauta, { origin: 'ficha_pauta', pageId: 'pauta_' + pauta.id }) : `https://wa.me/${pauta.whatsapp}`;
    waEl.href = waLink;
    waEl.dataset.cta = 'ficha_reservar_whatsapp';
    waEl.dataset.source = 'ficha';
    waEl.dataset.listingId = pauta.id || '';
    const descEl = document.getElementById('pauta-description');
    if (descEl) descEl.textContent = pauta.descripcionLong || pauta.descripcion || pauta.desc || '';
    const servEl = document.getElementById('pauta-services');
    if (servEl) {
      const servicios = Array.isArray(pauta.servicios) ? pauta.servicios : [];
      servEl.innerHTML = servicios.length
        ? servicios.map(x => `<span style="padding:10px 12px;background:#f0fdf4;border-radius:12px;font-weight:600;">${x}</span>`).join('')
        : '<span>Servicios y disponibilidad por confirmar por WhatsApp.</span>';
    }
    document.getElementById('pauta-map-link').href = pauta.maps || '#';
    document.getElementById('pauta-video-frame').src = pauta.video || '';
    if(pauta.video){document.getElementById('pauta-video').style.display='block'}
    const gallery = document.getElementById('pauta-gallery');
    const fotos = (pauta.galeria && pauta.galeria.length)
      ? pauta.galeria
      : ((pauta.multimedia && pauta.multimedia.fotos) || []);
    fotos.filter(src => !/logo/i.test(src)).forEach(src => {
      const img = document.createElement('img'); img.src = src; img.alt = pauta.nombre; img.loading = 'lazy';
      img.addEventListener('click', ()=>{document.getElementById('pauta-main-img').src = src});
      gallery.appendChild(img);
    });
    const mainImg = pauta.mainImagen || pauta.imagen || pauta.image || pauta.foto || (fotos[0] || '');
    if(mainImg){document.getElementById('pauta-main-img').src = mainImg}
    if(pauta.tour360){
      const btn = document.getElementById('pauta-360-button');
      btn.style.display='inline-flex';
      btn.addEventListener('click', ()=>{
        const overlay = document.getElementById('pauta-360-overlay');
        overlay.classList.add('open');
        const iframe = document.getElementById('pauta-360-frame');
        iframe.src = pauta.tour360;
      });
    }
  }
  function init(){
    const id = getQueryParam('id');
    if(!id){document.getElementById('pauta-root').innerHTML='<p style="color:#dc2626;font-weight:700">ID de pauta faltante.</p>';return}
    loadPautantes().then(data=>{
      const pauta = data.find(item=>item.id===id);
      renderPauta(pauta);
    }).catch(()=>{
      document.getElementById('pauta-root').innerHTML='<p style="color:#dc2626;font-weight:700">Error cargando datos.</p>';
    });
    document.getElementById('pauta-360-close').addEventListener('click', ()=>{
      const overlay = document.getElementById('pauta-360-overlay');
      overlay.classList.remove('open');
      document.getElementById('pauta-360-frame').src = '';
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();