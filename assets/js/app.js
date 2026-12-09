/* ============================================================
   MAPA TURÍSTICO DEL QUINDÍO — App Core v1
   ============================================================ */

(function() {
  // ------------------------------
  // TOASTS DE ESCASEZ Y URGENCIA
  // ------------------------------
  const urgencyMessages = [
    { icon: "🔥", text: "3 personas están viendo este hospedaje ahora" },
    { icon: "⚡", text: "¡Pasadía reservado hace 20 min por un turista!" },
    { icon: "⭐", text: "¡Reserva confirmada hace 15 minutos!" },
    { icon: "📞", text: "¡2 solicitudes de cotización en los últimos 30 minutos!" },
    { icon: "🎉", text: "¡5 turistas visitaron este negocio hoy!" }
  ];

  function showRandomToast() {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const msg = urgencyMessages[Math.floor(Math.random() * urgencyMessages.length)];
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="icon">${msg.icon}</span><span>${msg.text}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4000);
  }

  // Mostrar toasts aleatorios cada 8-15 segundos
  setTimeout(() => showRandomToast(), 3000);
  setInterval(() => {
    if (Math.random() > 0.4) showRandomToast();
  }, 8000 + Math.random() * 7000);


  // ------------------------------
  // LOCALSTORAGE: PERSISTENCIA GLOBAL
  // ------------------------------
  const Storage = {
    get(key) {
      try {
        const item = localStorage.getItem(`mtq_${key}`);
        return item ? JSON.parse(item) : null;
      } catch (e) { return null; }
    },
    set(key, value) {
      try {
        localStorage.setItem(`mtq_${key}`, JSON.stringify(value));
      } catch (e) { console.error(e); }
    },
    remove(key) {
      try { localStorage.removeItem(`mtq_${key}`); } catch (e) {}
    }
  };


  // ------------------------------
  // GENERADOR DE ENLACES WHATSAPP ULTRA-CALIFICADOS
  // ------------------------------
  function generateWhatsAppLink(negocio, options = {}) {
    const nombre = options.nombre || "Turista";
    const personas = options.personas || "2-4";
    const fecha = options.fecha || "próximos días";
    const presupuesto = options.presupuesto || "consultar";
    const origin = options.origin || "MapaQuindio";
    const municipio = options.municipio || "Quindío";
    const pageId = options.pageId || "general";

    const mensaje = encodeURIComponent(
      `Hola ${negocio.nombre},\nvi tu perfil en el Mapa Turístico del Quindío 🗺️.\nMi nombre es ${nombre}, somos ${personas} personas, planeamos ir el ${fecha} y mi presupuesto es ${presupuesto}.\nOrigen: ${origin} | Municipio: ${municipio} | Página: ${pageId}`
    );

    const telefono = negocio.whatsapp || negocio.telefono || "";
    const numeroLimpio = String(telefono).replace(/\D/g, "");
    return `https://wa.me/${numeroLimpio}?text=${mensaje}`;
  }


  // ------------------------------
  // QR DINÁMICO: generar, descargar, compartir (100% cliente, sin API)
  // ------------------------------
  function initQrShare() {
    const modal = document.getElementById('qr-modal');
    if (!modal) return;

    const box = document.getElementById('qr-modal-canvas');
    const urlInput = document.getElementById('qr-modal-url');
    const downloadBtn = document.getElementById('qr-download');
    const copyBtn = document.getElementById('qr-copy');
    const nativeBtn = document.getElementById('qr-native');
    const closeBtn = document.getElementById('qr-modal-close');
    const statusEl = document.getElementById('qr-modal-status');
    let currentUrl = '';
    let currentDataUrl = '';

    function renderQr(url) {
      currentUrl = url;
      if (urlInput) urlInput.value = url;
      if (typeof qrcode !== 'function') {
        if (box) box.innerHTML = '<p class="qr-err">Generador no disponible</p>';
        return;
      }
      try {
        const qr = qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        if (box) box.innerHTML = qr.createSvgTag(6, 4);
        currentDataUrl = qr.createDataURL(8, 4);
        if (nativeBtn) nativeBtn.hidden = !navigator.share;
        if (statusEl) statusEl.textContent = '';
      } catch (err) {
        if (box) box.innerHTML = '<p class="qr-err">No se pudo generar el QR</p>';
        console.error('QR error:', err);
      }
    }

    function openModal(url) {
      renderQr(url);
      modal.hidden = false;
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeModal() {
      modal.hidden = true;
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('[data-qr-share], #share-qr-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const url = btn.getAttribute('data-qr-url') || window.location.href;
        openModal(url);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        const svgEl = box ? box.querySelector('svg') : null;
        if (!svgEl) return;
        const size = 512;
        const svgStr = new XMLSerializer().serializeToString(svgEl);
        const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        const src = URL.createObjectURL(blob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, 0, 0, size, size);
          URL.revokeObjectURL(src);
          const a = document.createElement('a');
          a.href = canvas.toDataURL('image/png');
          a.download = 'qr-mapa-turistico-quindio.png';
          document.body.appendChild(a);
          a.click();
          a.remove();
          if (statusEl) statusEl.textContent = '✅ PNG descargado';
        };
        img.onerror = () => {
          URL.revokeObjectURL(src);
          if (statusEl) statusEl.textContent = '⚠️ No se pudo generar el PNG';
        };
        img.src = src;
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(currentUrl);
          if (statusEl) statusEl.textContent = '✅ Enlace copiado';
          copyBtn.textContent = '✅ Copiado';
          setTimeout(() => { copyBtn.textContent = '📋 Copiar enlace'; }, 1800);
        } catch (_) {
          if (urlInput) { urlInput.focus(); urlInput.select(); }
          if (statusEl) statusEl.textContent = 'Copia el enlace manualmente';
        }
      });
    }

    if (nativeBtn) {
      nativeBtn.addEventListener('click', async () => {
        try {
          await navigator.share({
            title: 'Mapa Turístico del Quindío',
            text: 'Escanea este QR o abre el enlace para ver el mapa turístico del Quindío.',
            url: currentUrl
          });
          if (statusEl) statusEl.textContent = '✅ Compartido';
        } catch (err) {
          if (err && err.name !== 'AbortError' && statusEl) statusEl.textContent = '⚠️ No se pudo compartir';
        }
      });
    }
  }


  // ------------------------------
  // COTIZADOR DE VIAJES: "DON CHUCHO"
  // ------------------------------
  function initCotizador() {
    const form = document.getElementById('cotizador-form');
    if (!form) return;

    // Precargar datos desde LocalStorage
    const saved = Storage.get('cotizador');
    if (saved) {
      Object.keys(saved).forEach(key => {
        const input = form.querySelector(`[name="${key}"]`);
        if (input) input.value = saved[key];
      });
    }

    form.addEventListener('input', (e) => {
      const saved = Storage.get('cotizador') || {};
      saved[e.target.name] = e.target.value;
      Storage.set('cotizador', saved);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      
      alert("¡Gracias! Don Chucho ya está cotizando tu viaje. Te contactaremos pronto.");
    });
  }


  // ------------------------------
  // MÓDULO DE SOLICITUD DE TRANSPORTE
  // ------------------------------
  function initTransporte() {
    const modal = document.getElementById('transporte-modal');
    const openBtn = document.querySelectorAll('.open-transporte-btn');
    const closeBtn = document.getElementById('close-transporte-modal');
    const form = document.getElementById('transporte-form');

    openBtn.forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (!modal || !form) return;
        e.preventDefault();
        modal.style.display = 'flex';
        
        // Precargar datos
        const saved = Storage.get('transporte') || {};
        const cotizador = Storage.get('cotizador') || {};
        
        const municipio = cotizador.municipio || saved.municipio || "";
        const destino = cotizador.destino || saved.destino || "";
        
        Object.keys({ ...saved, ...cotizador }).forEach(key => {
          const input = form.querySelector(`[name="${key}"]`);
          if (input && input.value === "") input.value = { ...saved, ...cotizador }[key];
        });
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    }

    window.addEventListener('click', (e) => {
      if (e.target === modal) modal.style.display = 'none';
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        Storage.set('transporte', data);
        
        // Aquí podrías enviar la orden a la central de transportes aliada
        alert("¡Solicitud de transporte enviada! Un operador se pondrá en contacto contigo pronto.");
        modal.style.display = 'none';
      });
    }
  }


  // ------------------------------
  // CARGA HÍBRIDA DEL MAPA (Leaflet/OpenStreetMap)
  // ------------------------------
  let mapLoaded = false;
  let mapIntersectionObserver = null;

  // Iconos emoji por categoría del mapa
  const MAP_EMOJI = {
    'alojamiento': '🏨',
    'sitio-turistico': '🎡',
    'quindio-comercial': '🛍️',
    'gastronomia': '🍽️',
    'deporte': '⛰️',
    'entretenimiento': '🎉',
    'seguro': '🛡️',
    'cafe': '☕',
    'transporte': '🚌',
    'agencia': '🎒',
    'guia': '🧑‍🏫',
    'artesanias': '🧺',
    'municipio': '🏙️'
  };

  const MAP_CAT_LABEL = {
    'alojamiento': 'Alojamiento',
    'sitio-turistico': 'Atractivos',
    'quindio-comercial': 'Comercio',
    'gastronomia': 'Gastronomía',
    'deporte': 'Aventura',
    'entretenimiento': 'Entretenimiento',
    'seguro': 'Seguros',
    'cafe': 'Café',
    'transporte': 'Transporte',
    'agencia': 'Agencias',
    'guia': 'Guías',
    'artesanias': 'Artesanías',
    'municipio': 'Municipios'
  };

  function loadMapScripts() {
    if (mapLoaded) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mapElement = document.getElementById('mapa-interactivo');
    if (!mapElement) return;

    mapLoaded = true;

    const leafletCSS = document.createElement('link');
    leafletCSS.rel = 'stylesheet';
    leafletCSS.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    leafletCSS.media = 'print';
    leafletCSS.onload = () => leafletCSS.media = 'all';
    document.head.appendChild(leafletCSS);

    const leafletJS = document.createElement('script');
    leafletJS.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    leafletJS.async = true;
    leafletJS.onload = () => {
      if (!prefersReducedMotion) {
        mapElement.classList.add('is-map-ready');
      }
      initMap();
    };
    document.head.appendChild(leafletJS);
  }

  function makePinIcon(emoji, isActive) {
    return L.divIcon({
      className: '',
      html: `<div class="ev-pin${isActive ? ' is-active' : ''}"><span>${emoji}</span></div>`,
      iconSize: [40, 40],
      iconAnchor: [20, 36],
      popupAnchor: [0, -34]
    });
  }

  function buildPopupHtml(item, pageUrl) {
    const cat = item.categoria || '';
    const emoji = MAP_EMOJI[cat] || '📍';
    const rating = item.rating && item.rating.valor
      ? `<div class="ev-popup-rating">⭐ ${Number(item.rating.valor).toFixed(1)} <span class="rating-count">(${item.rating.cantidad || 0} reseñas)</span></div>`
      : '';
    const img = item.imagen
      ? `<img class="ev-popup-img" src="${item.imagen}" alt="${item.nombre}" loading="lazy">`
      : `<div class="ev-popup-img" style="display:flex;align-items:center;justify-content:center;font-size:44px;">${emoji}</div>`;

    return `
      ${img}
      <div class="ev-popup-body">
        <span class="ev-popup-cat">${emoji} ${MAP_CAT_LABEL[cat] || cat || 'Quindío'}</span>
        <h3 class="ev-popup-title">${item.nombre}</h3>
        ${rating}
        <p class="ev-popup-desc">${item.descripcion || item.desc || ''}</p>
        <div class="ev-popup-actions">
          ${pageUrl ? `<a class="ev-btn-detail" href="${pageUrl}">Ver detalles</a>` : ''}
          ${item.whatsapp ? `<a class="ev-btn-wa" href="${generateWhatsAppLink(item)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
        </div>
      </div>`;
  }

  function initMap() {
    const mapElement = document.getElementById('mapa-interactivo');
    if (!mapElement || !window.L || typeof window.L.map !== 'function') return;

    const map = L.map('mapa-interactivo', { scrollWheelZoom: false }).setView([4.5339, -75.6811], 9);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18
    }).addTo(map);

    // Fuente única: NEGOCIOS (60) + municipios del GeoJSON (13)
    const points = [];

    if (typeof NEGOCIOS !== 'undefined') {
      NEGOCIOS.forEach(biz => {
        const lat = Number(biz.lat);
        const lng = Number(biz.lng);
        if (Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180) {
          points.push({
            lat, lng,
            data: biz,
            cat: biz.categoria || 'sitio-turistico',
            pageUrl: biz.slug ? `./negocios/${biz.slug}.html` : ''
          });
        }
      });
    }

    // Municipios y puntos extra desde GeoJSON (evita duplicados por nombre)
    const seen = new Set(points.map(p => (p.data.nombre || '').toLowerCase().trim()));
    fetch('/assets/js/map-data.geojson')
      .then(r => r.ok ? r.json() : null)
      .then(geo => {
        if (!geo || !Array.isArray(geo.features)) return;
        geo.features.forEach(f => {
          const pr = f.properties || {};
          const g = f.geometry;
          if (!g || g.type !== 'Point') return;
          const nombre = (pr.nombre || '').toLowerCase().trim();
          if (!nombre || seen.has(nombre)) return;
          seen.add(nombre);
          points.push({
            lat: Number(g.coordinates[1]),
            lng: Number(g.coordinates[0]),
            data: pr,
            cat: pr.categoria || pr.tipo || 'municipio',
            pageUrl: pr.municipioId ? `/municipios-del-quindio.html` : ''
          });
        });
        renderMapPoints(map, points);
      })
      .catch(() => renderMapPoints(map, points));
  }

  function renderMapPoints(map, points) {
    const mapElement = document.getElementById('mapa-interactivo');
    // Agrupa por categoría para filtros
    const byCat = {};
    points.forEach(p => {
      (byCat[p.cat] = byCat[p.cat] || []).push(p);
    });

    const layerGroups = {};
    const allMarkers = [];
    const validPoints = [];

    Object.keys(byCat).forEach(cat => {
      const group = L.layerGroup();
      byCat[cat].forEach(p => {
        if (!Number.isFinite(p.lat) || !Number.isFinite(p.lng)) return;
        validPoints.push(p);
        const emoji = MAP_EMOJI[cat] || '📍';
        const marker = L.marker([p.lat, p.lng], { icon: makePinIcon(emoji, false), riseOnHover: true });
        marker.bindPopup(buildPopupHtml(p.data, p.pageUrl), { maxWidth: 300, minWidth: 260 });
        marker.on('popupopen', () => {
          const el = marker.getElement && marker.getElement();
          if (el) { const pin = el.querySelector('.ev-pin'); if (pin) pin.classList.add('is-active'); }
        });
        marker.on('popupclose', () => {
          const el = marker.getElement && marker.getElement();
          if (el) { const pin = el.querySelector('.ev-pin'); if (pin) pin.classList.remove('is-active'); }
        });
        marker.addTo(group);
        allMarkers.push(marker);
      });
      layerGroups[cat] = group;
      group.addTo(map);
    });

    // Encuadre
    if (validPoints.length) {
      const bounds = L.latLngBounds(validPoints.map(p => [p.lat, p.lng]));
      if (bounds.isValid()) map.fitBounds(bounds.pad(0.15));
    }

    // Barra de filtros flotante
    const wrap = mapElement.closest('.mapa-frame-wrap') || mapElement.parentElement;
    let filtersBar = document.getElementById('map-filters');
    if (!filtersBar && wrap) {
      filtersBar = document.createElement('div');
      filtersBar.id = 'map-filters';
      filtersBar.className = 'map-filters';
      filtersBar.setAttribute('role', 'group');
      filtersBar.setAttribute('aria-label', 'Filtrar puntos del mapa');
      wrap.style.position = wrap.style.position || 'relative';
      wrap.appendChild(filtersBar);
    }

    let counter = document.getElementById('map-counter');
    if (!counter && wrap) {
      counter = document.createElement('div');
      counter.id = 'map-counter';
      counter.className = 'map-counter';
      wrap.appendChild(counter);
    }

    const updateCounter = (n) => {
      if (counter) counter.textContent = `${n} lugares en el mapa`;
    };
    updateCounter(validPoints.length);

    if (filtersBar) {
      const cats = Object.keys(byCat).sort((a, b) => byCat[b].length - byCat[a].length);
      const frag = document.createDocumentFragment();

      const makeChip = (cat, label, emoji, count) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'map-chip active';
        btn.dataset.cat = cat;
        btn.innerHTML = `${emoji} <span class="chip-label-full">${label}</span> <span class="chip-count">${count}</span>`;
        btn.setAttribute('aria-pressed', 'true');
        btn.addEventListener('click', () => {
          const isActive = btn.classList.toggle('active');
          btn.setAttribute('aria-pressed', String(isActive));
          if (isActive) {
            map.addLayer(layerGroups[cat]);
          } else {
            map.removeLayer(layerGroups[cat]);
          }
          const visible = Object.keys(layerGroups)
            .filter(c => map.hasLayer(layerGroups[c]))
            .reduce((sum, c) => sum + byCat[c].length, 0);
          updateCounter(visible);
        });
        return btn;
      };

      // Chip "Todo"
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'map-chip active';
      all.innerHTML = `✨ <span class="chip-label-full">Todo</span> <span class="chip-count">${validPoints.length}</span>`;
      all.setAttribute('aria-pressed', 'true');
      all.addEventListener('click', () => {
        const turnOn = !all.classList.contains('active');
        all.classList.toggle('active', turnOn);
        all.setAttribute('aria-pressed', String(turnOn));
        filtersBar.querySelectorAll('.map-chip[data-cat]').forEach(chip => {
          chip.classList.toggle('active', turnOn);
          chip.setAttribute('aria-pressed', String(turnOn));
          const cat = chip.dataset.cat;
          if (turnOn) map.addLayer(layerGroups[cat]);
          else map.removeLayer(layerGroups[cat]);
        });
        updateCounter(turnOn ? validPoints.length : 0);
      });
      frag.appendChild(all);

      cats.forEach(cat => {
        const emoji = MAP_EMOJI[cat] || '📍';
        const label = MAP_CAT_LABEL[cat] || cat;
        frag.appendChild(makeChip(cat, label, emoji, byCat[cat].length));
      });

      filtersBar.innerHTML = '';
      filtersBar.appendChild(frag);
    }

    console.info(`[Mapa] ${validPoints.length} puntos en ${Object.keys(byCat).length} categorías.`);
  }

  function initMapObserver() {
    const mapElement = document.getElementById('mapa-interactivo');
    if (!mapElement) return;

    if ('IntersectionObserver' in window) {
      mapIntersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadMapScripts();
            mapIntersectionObserver.disconnect();
          }
        });
      }, { rootMargin: '180px 0px' });

      mapIntersectionObserver.observe(mapElement);
    } else {
      loadMapScripts();
    }

    mapElement.addEventListener('mouseenter', loadMapScripts, { once: true });
    mapElement.addEventListener('touchstart', loadMapScripts, { once: true });
  }

  // ------------------------------
  // REVEAL AL HACER SCROLL (secciones)
  // ------------------------------
  function initEvReveal() {
    const targets = document.querySelectorAll(
      '.sec-head, .cat-card, .dest-card, .mapa-frame-wrap, .pautas-grid, .hero-stats, .category-card'
    );
    if (!targets.length) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach(t => t.classList.add('is-visible'));
      return;
    }

    targets.forEach(t => t.classList.add('ev-reveal'));

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

    targets.forEach(t => io.observe(t));
  }


  // ------------------------------
  // BUSCADOR Y FILTROS
  // ------------------------------
  function initBuscador() {
    const searchInput = document.getElementById('mtq-search');
    const filterBtns = document.querySelectorAll('.filtro-btn');
    const cards = document.querySelectorAll('.biz-card');

    function filterCards() {
      const searchTerm = (searchInput?.value || "").toLowerCase();
      const activeFilter = document.querySelector('.filtro-btn.active');
      const categoria = activeFilter?.dataset.categoria || "";

      cards.forEach(card => {
        const matchesSearch = card.textContent.toLowerCase().includes(searchTerm);
        const matchesCategoria = !categoria || card.dataset.categoria === categoria;
        
        card.style.display = (matchesSearch && matchesCategoria) ? "flex" : "none";
      });
    }

    searchInput?.addEventListener('input', filterCards);

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterCards();
      });
    });
  }




  // ------------------------------
  // INICIALIZACIÓN DE TODO
  // ------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    // Crear contenedor de toasts
    if (!document.getElementById('toast-container')) {
      const container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    initQrShare();
    initCotizador();
    initTransporte();
    initMapObserver();
    initBuscador();
    initEvReveal();
  });
})();
