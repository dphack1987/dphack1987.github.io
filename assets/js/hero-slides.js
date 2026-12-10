(function() {
  const PAUTAS_URL = '/data/pautantes.json';
  const FALLBACK_URL = '/assets/js/hero-slides-data.json';
  const AUTOPLAY_INTERVAL = 5000;
  const PH = '/assets/images/paisajes/D5VTOP7OQ5EYDJZUEMFDPXZ22E.webp';

  let slidesData = [];
  let currentSlideIndex = 0;
  let slideInterval = null;
  let sliderContainerRef = null;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveAssetPath(src) {
    if (!src || typeof src !== 'string') return PH;
    const trimmed = src.trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('/')) return trimmed;
    return '/' + trimmed.replace(/^\.?\//, '');
  }

  function waLink(p) {
    if (window.generateWhatsAppLink && typeof window.generateWhatsAppLink === 'function') {
      try { return window.generateWhatsAppLink(p); } catch (e) {}
    }
    const num = String(p.whatsapp || p.telefono || '').replace(/\D/g, '');
    if (!num) return '#';
    const msg = encodeURIComponent('Hola ' + (p.nombre || '') + ', vi tu anuncio en Mapa Turístico del Quindío. ¿Me pueden ayudar?');
    return 'https://wa.me/' + num + '?text=' + msg;
  }

  function detailUrl(p) {
    if (!p || !p.id) return '/pautantes.html';
    return '/pauta.html?id=' + encodeURIComponent(p.id);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function fromPautantes(list) {
    return list.map(function(p) {
      const img = resolveAssetPath(p.imagen || p.image || p.foto || p.logo || PH);
      return {
        src: img,
        alt: (p.nombre || 'Negocio') + ' — ' + (p.municipio || 'Quindío'),
        caption: p.nombre || '',
        nombre: p.nombre || '',
        tipo: p.tipo || p.categoria || '',
        municipio: p.municipio || 'Quindío',
        precio: p.precio && p.precio !== 'Consultar' ? p.precio : '',
        desc: p.desc || '',
        whatsapp: p.whatsapp || '',
        maps: p.maps || '',
        nivel: p.nivel || 'estandar',
        id: p.id || '',
        _p: p
      };
    });
  }

  function fromFallback(list) {
    return (list || []).map(function(s, i) {
      return {
        src: s.src,
        alt: s.alt || ('Publicidad del Quindío ' + (i + 1)),
        caption: s.caption || 'Publicidad destacada',
        nombre: '',
        tipo: '',
        municipio: '',
        precio: '',
        desc: '',
        whatsapp: '',
        maps: '',
        nivel: '',
        id: '',
        _p: null
      };
    });
  }

  function createSlideElement(slideData, index) {
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (index === 0 ? ' active' : '');
    slide.setAttribute('role', 'presentation');
    slide.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');

    const src = resolveAssetPath(slideData.src);
    let overlay = '';
    if (slideData.nombre) {
      const wa = waLink(slideData._p || slideData);
      const badge = slideData.nivel === 'premium'
        ? '<span class="hs-badge hs-badge--premium">★ Premium</span>'
        : '<span class="hs-badge">✓ Verificado</span>';
      const precio = slideData.precio
        ? '<span class="hs-price">' + esc(slideData.precio) + '</span>'
        : '';
      const meta = [];
      if (slideData.tipo) meta.push(esc(slideData.tipo));
      if (slideData.municipio) meta.push(esc(slideData.municipio));
      overlay =
        '<div class="hs-card">' +
          '<div class="hs-card-top">' + badge + precio + '</div>' +
          '<h3 class="hs-name">' + esc(slideData.nombre) + '</h3>' +
          (meta.length ? '<p class="hs-meta">' + meta.join(' · ') + '</p>' : '') +
          (slideData.desc ? '<p class="hs-desc">' + esc(slideData.desc.slice(0, 110)) + (slideData.desc.length > 110 ? '…' : '') + '</p>' : '') +
          '<div class="hs-actions">' +
            (wa && wa !== '#' ? '<a class="hs-wa" href="' + esc(wa) + '" target="_blank" rel="noopener">💬 WhatsApp</a>' : '') +
            '<a class="hs-more" href="' + esc(detailUrl(slideData)) + '">Ver ficha →</a>' +
          '</div>' +
        '</div>';
    } else {
      overlay = '<div class="hero-slide-meta"><span>' + esc(slideData.caption) + '</span></div>';
    }

    slide.innerHTML =
      '<img src="' + esc(src) + '" alt="' + esc(slideData.alt) + '" loading="' + (index === 0 ? 'eager' : 'lazy') + '" aria-hidden="true">' +
      overlay;
    return slide;
  }

  function renderAll() {
    if (!sliderContainerRef) return;
    sliderContainerRef.innerHTML = '';
    slidesData.forEach(function(s, i) {
      sliderContainerRef.appendChild(createSlideElement(s, i));
    });
    const counterTotal = document.getElementById('hero-slide-total');
    const counterCurrent = document.getElementById('hero-slide-current');
    if (counterTotal) counterTotal.textContent = String(slidesData.length);
    if (counterCurrent) counterCurrent.textContent = '1';
  }

  function loadData() {
    return fetch(PAUTAS_URL, { cache: 'no-cache' })
      .then(function(r) {
        if (!r.ok) throw new Error('pautantes ' + r.status);
        return r.json();
      })
      .then(function(data) {
        const list = Array.isArray(data) ? data : [];
        const withImg = list.filter(function(p) {
          return p && (p.imagen || p.image || p.foto);
        });
        const base = withImg.length ? withImg : list;
        slidesData = fromPautantes(shuffle(base));
        if (!slidesData.length) throw new Error('empty');
      })
      .catch(function() {
        return fetch(FALLBACK_URL, { cache: 'force-cache' })
          .then(function(r) { return r.ok ? r.json() : []; })
          .catch(function() { return []; })
          .then(function(data) {
            slidesData = fromFallback(data);
          });
      });
  }

  function goToSlide(index) {
    const slides = sliderContainerRef ? sliderContainerRef.querySelectorAll('.hero-slide') : [];
    const counterCurrent = document.getElementById('hero-slide-current');
    if (!slides.length) return;

    if (slides[currentSlideIndex]) {
      slides[currentSlideIndex].classList.remove('active');
      slides[currentSlideIndex].setAttribute('aria-hidden', 'true');
    }

    if (index >= slides.length) index = 0;
    if (index < 0) index = slides.length - 1;
    currentSlideIndex = index;

    if (slides[currentSlideIndex]) {
      slides[currentSlideIndex].classList.add('active');
      slides[currentSlideIndex].setAttribute('aria-hidden', 'false');
    }
    if (counterCurrent) counterCurrent.textContent = String(currentSlideIndex + 1);
  }

  function startAutoplay() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(function() {
      goToSlide(currentSlideIndex + 1);
    }, AUTOPLAY_INTERVAL);
  }

  function stopAutoplay() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  async function initHeroSlider() {
    sliderContainerRef = document.getElementById('hero-slider');
    if (!sliderContainerRef) return;

    await loadData();
    if (!slidesData.length) return;

    currentSlideIndex = 0;
    renderAll();

    const prevBtn = document.getElementById('hero-slide-prev');
    const nextBtn = document.getElementById('hero-slide-next');
    if (prevBtn) prevBtn.addEventListener('click', function() { goToSlide(currentSlideIndex - 1); resetAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', function() { goToSlide(currentSlideIndex + 1); resetAutoplay(); });

    sliderContainerRef.addEventListener('mouseenter', stopAutoplay);
    sliderContainerRef.addEventListener('mouseleave', startAutoplay);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') { goToSlide(currentSlideIndex - 1); resetAutoplay(); }
      else if (e.key === 'ArrowRight') { goToSlide(currentSlideIndex + 1); resetAutoplay(); }
    });

    startAutoplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroSlider);
  } else {
    initHeroSlider();
  }
})();
