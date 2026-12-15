// Sistema de Multiidioma - i18n
const TRANSLATIONS = {
  es: {
    lang_es: 'Español',
    lang_en: 'English',
    lang_fr: 'Français',
    lang_pt: 'Português',
    hero_badge: '🌿 Guía oficial 2026 · Eje Cafetero',
    hero_title: 'Todo el Quindío',
    hero_title_em: 'a tu alcance',
    hero_desc: 'Mapas interactivos, 70+ negocios con reserva directa por WhatsApp y cero comisiones. Alojamientos, atractivos, gastronomía y transporte en un solo lugar.',
    btn_explore: '🗺️ Explorar el mapa',
    btn_reserve: '📲 Reservar hospedaje',
    btn_transport: '🚍 Solicitar transporte',
    stat_advertisers: 'Anunciantes directos',
    stat_commissions: 'Comisiones',
    stat_whatsapp: 'WhatsApp directo',
    stat_safe: 'Reserve seguro',
    explore_title: 'Mapa Interactivo del Quindío',
    explore_desc: 'Navega por el departamento, descubre municipios, atractivos y servicios turísticos',
    scroll_text: 'Descubre más'
  },
  en: {
    lang_es: 'Spanish',
    lang_en: 'English',
    lang_fr: 'French',
    lang_pt: 'Portuguese',
    hero_badge: '🌿 Official Guide 2026 · Coffee Axis',
    hero_title: 'All of Quindío',
    hero_title_em: 'within your reach',
    hero_desc: 'Interactive maps, 70+ businesses with direct booking via WhatsApp and zero commissions. Accommodation, attractions, gastronomy and transport in one place.',
    btn_explore: '🗺️ Explore the map',
    btn_reserve: '📲 Book accommodation',
    btn_transport: '🚍 Request transport',
    stat_advertisers: 'Direct advertisers',
    stat_commissions: 'Commissions',
    stat_whatsapp: 'WhatsApp 24/7',
    stat_safe: 'Safe booking',
    explore_title: 'Interactive Map of Quindío',
    explore_desc: 'Navigate the department, discover municipalities, attractions and tourist services',
    scroll_text: 'Discover more'
  },
  fr: {
    lang_es: 'Espagnol',
    lang_en: 'Anglais',
    lang_fr: 'Français',
    lang_pt: 'Portugais',
    hero_badge: '🌿 Guide officiel 2026 · Axe du Café',
    hero_title: 'Tout le Quindío',
    hero_title_em: 'à votre portée',
    hero_desc: 'Cartes interactives, plus de 70 établissements avec réservation directe par WhatsApp et zéro commission. Hébergements, attractions, gastronomie et transports au même endroit.',
    btn_explore: '🗺️ Explorer la carte',
    btn_reserve: '📲 Réserver un hébergement',
    btn_transport: '🚍 Demander un transport',
    stat_advertisers: 'Annonceurs directs',
    stat_commissions: 'Commissions',
    stat_whatsapp: 'WhatsApp 24/7',
    stat_safe: 'Réservation sécurisée',
    explore_title: 'Carte Interactive du Quindío',
    explore_desc: 'Naviguez dans le département, découvrez les municipalités, attractions et services touristiques',
    scroll_text: 'Découvrez plus'
  },
  pt: {
    lang_es: 'Espanhol',
    lang_en: 'Inglês',
    lang_fr: 'Francês',
    lang_pt: 'Português',
    hero_badge: '🌿 Guia oficial 2026 · Eixo do Café',
    hero_title: 'Todo o Quindío',
    hero_title_em: 'ao seu alcance',
    hero_desc: 'Mapas interativos, mais de 70 negócios com reserva direta pelo WhatsApp e zero comissões. Hospedagens, atrações, gastronomia e transporte em um só lugar.',
    btn_explore: '🗺️ Explorar o mapa',
    btn_reserve: '📲 Reservar hospedagem',
    btn_transport: '🚍 Solicitar transporte',
    stat_advertisers: 'Anunciantes diretos',
    stat_commissions: 'Comissões',
    stat_whatsapp: 'WhatsApp 24/7',
    stat_safe: 'Reserva segura',
    explore_title: 'Mapa Interativo do Quindío',
    explore_desc: 'Navegue pelo departamento, descubra municípios, atrações e serviços turísticos',
    scroll_text: 'Descubra mais'
  }
};

class i18n {
  constructor() {
    this.currentLang = localStorage.getItem('language') || 'es';
    this.init();
  }

  init() {
    // Detectar idioma del navegador si no hay preferencia guardada
    if (!localStorage.getItem('language')) {
      const browserLang = navigator.language.split('-')[0];
      if (Object.keys(TRANSLATIONS).includes(browserLang)) {
        this.currentLang = browserLang;
      }
    }
    
    this.currentLang = this.currentLang || 'es';
    document.documentElement.lang = this.currentLang;
    this.applyTranslations();
    this.createLanguageSwitcher();
  }

  t(key) {
    return TRANSLATIONS[this.currentLang]?.[key] || TRANSLATIONS['es'][key] || key;
  }

  setLanguage(lang) {
    if (TRANSLATIONS[lang]) {
      this.currentLang = lang;
      localStorage.setItem('language', lang);
      document.documentElement.lang = lang;
      this.applyTranslations();
    }
  }

  createLanguageSwitcher() {
    // Evitar crear duplicados
    if (document.getElementById('lang-switcher')) return;

    const switcher = document.createElement('div');
    switcher.id = 'lang-switcher';
    switcher.className = 'lang-switcher';
    
    switcher.innerHTML = `
      <div class="lang-buttons">
        <button class="lang-btn ${this.currentLang === 'es' ? 'active' : ''}" data-lang="es">ES</button>
        <button class="lang-btn ${this.currentLang === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        <button class="lang-btn ${this.currentLang === 'fr' ? 'active' : ''}" data-lang="fr">FR</button>
        <button class="lang-btn ${this.currentLang === 'pt' ? 'active' : ''}" data-lang="pt">PT</button>
      </div>
    `;

    // Insertar dentro de la barra superior del header (junto al logo)
    const headerTop = document.querySelector('.header-top');
    const header = document.querySelector('.site-header');
    if (headerTop) {
      headerTop.appendChild(switcher);
    } else if (header) {
      header.parentNode.insertBefore(switcher, header);
    }

    // Event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.target.dataset.lang;
        this.setLanguage(lang);
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
      });
    });
  }

  remember(el) {
    if (!el) return '';
    if (el.dataset.i18nOriginal === undefined) {
      el.dataset.i18nOriginal = el.innerHTML;
    }
    return el.dataset.i18nOriginal;
  }

  applyTranslations() {
    // El HTML está redactado en español: para 'es' se conserva el texto original.
    const isEs = this.currentLang === 'es';
    const setHTML = (el, html) => {
      if (!el) return;
      const original = this.remember(el);
      el.innerHTML = isEs ? original : html;
    };

    // Hero section
    const heroBadge = document.querySelector('.hero-badge');
    if (heroBadge) setHTML(heroBadge, this.t('hero_badge'));

    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const em = heroTitle.querySelector('em');
      if (em) setHTML(em, this.t('hero_title_em'));
    }

    const heroDesc = document.querySelector('.hero-desc');
    if (heroDesc) setHTML(heroDesc, this.t('hero_desc'));

    // Buttons
    const btnHero = document.querySelector('.btn-hero');
    if (btnHero) setHTML(btnHero, this.t('btn_explore'));

    const btnHeroOutline = document.querySelector('.btn-hero-outline');
    if (btnHeroOutline) setHTML(btnHeroOutline, this.t('btn_reserve'));

    // Stats
    const stats = document.querySelectorAll('.hero-stat-label');
    if (stats.length >= 4) {
      const keys = ['stat_advertisers', 'stat_commissions', 'stat_whatsapp', 'stat_safe'];
      stats.forEach((el, i) => { if (keys[i]) setHTML(el, this.t(keys[i])); });
    }

    // Scroll text
    const scrollText = document.querySelector('.hero-scroll');
    if (scrollText) {
      const original = this.remember(scrollText);
      scrollText.innerHTML = isEs ? original : '<div class="hero-scroll-arrow"></div>' + this.t('scroll_text');
    }

    // Section headers (solo los marcados con data-i18n; no pisar otras secciones)
    const exploreTitle = document.querySelector('[data-i18n="explore_title"]');
    if (exploreTitle) setHTML(exploreTitle, this.t('explore_title'));

    const exploreDesc = document.querySelector('[data-i18n="explore_desc"]');
    if (exploreDesc) setHTML(exploreDesc, this.t('explore_desc'));
  }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new i18n();
  });
} else {
  window.i18n = new i18n();
}
