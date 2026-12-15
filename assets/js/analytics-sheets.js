/**
 * MAPA TURÍSTICO QUINDÍO - Analytics Tracker
 * Envía eventos a Google Apps Script → Google Sheets
 *
 * Configuración requerida:
 * 1. GOOGLE_SHEET_WEBHOOK_URL = URL del Google Apps Script Deploy
 * 2. Data attributes en HTML: data-negocio-slug, data-municipio
 */

// ============================================
// CONFIGURACIÓN (Actualizar con tu URL)
// ============================================
const GOOGLE_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzFVx2qVW4pMuX_pWh8g9UGVcthaZpMtgBRSvf6PtlioXlh44bvDR06hXRcBzAfYMYaGA/exec';

// ============================================
// SISTEMA DE USUARIOS ANÓNIMOS
// ============================================
function getOrCreateUserId() {
  const storageKey = 'mtq_analytics_user_id';
  let userId = localStorage.getItem(storageKey);

  if (!userId) {
    userId = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
    try {
      localStorage.setItem(storageKey, userId);
    } catch (e) {
      console.warn('LocalStorage no disponible:', e);
    }
  }

  return userId;
}

// ============================================
// PAÍS DEL VISITANTE (timezone + locale)
// ============================================
const TZ_TO_COUNTRY = {
  'America/Bogota': { code: 'CO', nombre: 'Colombia' },
  'America/Lima': { code: 'PE', nombre: 'Perú' },
  'America/Santiago': { code: 'CL', nombre: 'Chile' },
  'America/Argentina/Buenos_Aires': { code: 'AR', nombre: 'Argentina' },
  'America/Sao_Paulo': { code: 'BR', nombre: 'Brasil' },
  'America/Mexico_City': { code: 'MX', nombre: 'México' },
  'America/Caracas': { code: 'VE', nombre: 'Venezuela' },
  'America/Guayaquil': { code: 'EC', nombre: 'Ecuador' },
  'America/La_Paz': { code: 'BO', nombre: 'Bolivia' },
  'America/Asuncion': { code: 'PY', nombre: 'Paraguay' },
  'America/Montevideo': { code: 'UY', nombre: 'Uruguay' },
  'America/Panama': { code: 'PA', nombre: 'Panamá' },
  'America/Costa_Rica': { code: 'CR', nombre: 'Costa Rica' },
  'America/Santo_Domingo': { code: 'DO', nombre: 'Rep. Dominicana' },
  'America/Havana': { code: 'CU', nombre: 'Cuba' },
  'America/Jamaica': { code: 'JM', nombre: 'Jamaica' },
  'America/Port_of_Spain': { code: 'TT', nombre: 'Trinidad y Tobago' },
  'America/Guatemala': { code: 'GT', nombre: 'Guatemala' },
  'America/Tegucigalpa': { code: 'HN', nombre: 'Honduras' },
  'America/El_Salvador': { code: 'SV', nombre: 'El Salvador' },
  'America/Managua': { code: 'NI', nombre: 'Nicaragua' },
  'America/Puerto_Rico': { code: 'PR', nombre: 'Puerto Rico' },
  'America/Anchorage': { code: 'US', nombre: 'Estados Unidos' },
  'America/Chicago': { code: 'US', nombre: 'Estados Unidos' },
  'America/Denver': { code: 'US', nombre: 'Estados Unidos' },
  'America/Los_Angeles': { code: 'US', nombre: 'Estados Unidos' },
  'America/New_York': { code: 'US', nombre: 'Estados Unidos' },
  'America/Toronto': { code: 'CA', nombre: 'Canadá' },
  'America/Vancouver': { code: 'CA', nombre: 'Canadá' },
  'Europe/Madrid': { code: 'ES', nombre: 'España' },
  'Europe/Lisbon': { code: 'PT', nombre: 'Portugal' },
  'Europe/London': { code: 'GB', nombre: 'Reino Unido' },
  'Europe/Paris': { code: 'FR', nombre: 'Francia' },
  'Europe/Berlin': { code: 'DE', nombre: 'Alemania' },
  'Europe/Rome': { code: 'IT', nombre: 'Italia' },
  'Europe/Amsterdam': { code: 'NL', nombre: 'Países Bajos' },
  'Europe/Brussels': { code: 'BE', nombre: 'Bélgica' },
  'Europe/Zurich': { code: 'CH', nombre: 'Suiza' },
  'Europe/Vienna': { code: 'AT', nombre: 'Austria' },
  'Europe/Stockholm': { code: 'SE', nombre: 'Suecia' },
  'Europe/Oslo': { code: 'NO', nombre: 'Noruega' },
  'Europe/Copenhagen': { code: 'DK', nombre: 'Dinamarca' },
  'Europe/Helsinki': { code: 'FI', nombre: 'Finlandia' },
  'Europe/Warsaw': { code: 'PL', nombre: 'Polonia' },
  'Europe/Prague': { code: 'CZ', nombre: 'Rep. Checa' },
  'Europe/Budapest': { code: 'HU', nombre: 'Hungría' },
  'Europe/Bucharest': { code: 'RO', nombre: 'Rumania' },
  'Europe/Sofia': { code: 'BG', nombre: 'Bulgaria' },
  'Europe/Athens': { code: 'GR', nombre: 'Grecia' },
  'Europe/Istanbul': { code: 'TR', nombre: 'Turquía' },
  'Europe/Moscow': { code: 'RU', nombre: 'Rusia' },
  'Europe/Kiev': { code: 'UA', nombre: 'Ucrania' },
  'Asia/Tokyo': { code: 'JP', nombre: 'Japón' },
  'Asia/Seoul': { code: 'KR', nombre: 'Corea del Sur' },
  'Asia/Shanghai': { code: 'CN', nombre: 'China' },
  'Asia/Hong_Kong': { code: 'HK', nombre: 'Hong Kong' },
  'Asia/Taipei': { code: 'TW', nombre: 'Taiwán' },
  'Asia/Singapore': { code: 'SG', nombre: 'Singapur' },
  'Asia/Bangkok': { code: 'TH', nombre: 'Tailandia' },
  'Asia/Jakarta': { code: 'ID', nombre: 'Indonesia' },
  'Asia/Manila': { code: 'PH', nombre: 'Filipinas' },
  'Asia/Kolkata': { code: 'IN', nombre: 'India' },
  'Asia/Dubai': { code: 'AE', nombre: 'Emiratos Árabes' },
  'Asia/Tel_Aviv': { code: 'IL', nombre: 'Israel' },
  'Australia/Sydney': { code: 'AU', nombre: 'Australia' },
  'Australia/Melbourne': { code: 'AU', nombre: 'Australia' },
  'Pacific/Auckland': { code: 'NZ', nombre: 'Nueva Zelanda' },
  'Africa/Cairo': { code: 'EG', nombre: 'Egipto' },
  'Africa/Johannesburg': { code: 'ZA', nombre: 'Sudáfrica' },
  'Africa/Lagos': { code: 'NG', nombre: 'Nigeria' },
  'Africa/Casablanca': { code: 'MA', nombre: 'Marruecos' }
};

function detectCountry() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_TO_COUNTRY[tz]) {
      return { pais_code: TZ_TO_COUNTRY[tz].code, pais: TZ_TO_COUNTRY[tz].nombre, tz: tz };
    }
    // fallback: locale primario
    const loc = (navigator.language || '').split('-');
    if (loc.length === 2 && /^[A-Za-z]{2}$/.test(loc[1])) {
      return { pais_code: loc[1].toUpperCase(), pais: '', tz: tz || '' };
    }
    return { pais_code: 'OTRO', pais: '', tz: tz || '' };
  } catch (e) {
    return { pais_code: 'OTRO', pais: '', tz: '' };
  }
}

// ============================================
// FUNCIÓN PRINCIPAL: Enviar evento a Google Sheet
// ============================================
async function trackEventToSheet(evento, metadata = {}) {
  // Aceptar script.google.com/macros/... (deploy clásico) y script.googleapis.com
  const url = (typeof window !== 'undefined' && window.GOOGLE_SHEET_WEBHOOK_URL) || GOOGLE_SHEET_WEBHOOK_URL;
  if (!url || !/script\.(googleapis\.com|google\.com)/.test(url)) {
    console.warn('⚠️ Google Apps Script URL no configurada. Events no se guardan.');
    return;
  }

  try {
    const geo = detectCountry();
    const payload = {
      timestamp: new Date().toISOString(),
      evento: evento,
      negocio_slug: metadata.negocio_slug || document.body.dataset.negocioSlug || null,
      municipio: metadata.municipio || document.body.dataset.municipio || null,
      usuario_id: getOrCreateUserId(),
      url: window.location.pathname,
      referrer: document.referrer || 'direct',
      user_agent: navigator.userAgent,
      pais_code: geo.pais_code,
      pais: geo.pais,
      timezone: geo.tz,
      metadata: metadata
    };

    // Enviar sin bloquear (async)
    fetch(url, {
      method: 'POST',
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(err => {
      console.debug('Analytics sent:', evento);
    });

  } catch (error) {
    console.error('Analytics error:', error);
  }
}

// ============================================
// EVENTO: Page View (Rastrear visita)
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  trackEventToSheet('page_view', {
    page_title: document.title,
    page_path: window.location.pathname
  });
});

// ============================================
// EVENTOS: WhatsApp contextual + CTAs (delegación global)
// Funciona con tarjetas dinámicas, fichas, planes y barra inferior.
// ============================================
(function initClickTracking() {
  function cleanLabel(el) {
    return String(el.getAttribute('aria-label') || el.textContent || '')
      .replace(/\s+/g, ' ').trim().slice(0, 90);
  }

  document.addEventListener('click', function (e) {
    const raw = e.target && e.target.nodeType === 1 ? e.target : (e.target && e.target.parentElement);
    if (!raw || typeof raw.closest !== 'function') return;

    const waLink = raw.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (waLink) {
      const href = waLink.getAttribute('href') || '';
      const numberMatch = href.match(/wa\.me\/(\d+)/) || href.match(/phone=(\d+)/);
      const whatsappNumber = numberMatch ? numberMatch[1] : '';
      const body = document.body;
      const slug = waLink.dataset.listingId || (body && body.dataset.negocioSlug) || 'general';
      const municipio = waLink.dataset.municipio || (body && body.dataset.municipio) || 'unknown';
      trackEventToSheet('whatsapp_click', {
        negocio_slug: slug,
        listing_id: slug,
        municipio: municipio,
        whatsapp_number: whatsappNumber,
        cta: waLink.dataset.cta || 'whatsapp_link',
        source: waLink.dataset.source || 'page',
        cta_label: cleanLabel(waLink),
        timestamp_click: new Date().toISOString()
      });
      return;
    }

    const tracked = raw.closest('[data-track]');
    if (tracked) {
      const eventName = tracked.dataset.track || 'cta_click';
      trackEventToSheet(eventName, {
        cta: tracked.dataset.cta || '',
        source: tracked.dataset.source || 'page',
        intent: tracked.dataset.intent || '',
        cta_label: cleanLabel(tracked),
        target_href: tracked.getAttribute('href') || ''
      });
    }
  }, true);
})();

// ============================================
// EVENTO: Cambio de filtro (En listados)
// ============================================
function trackFilterChange(filterName, filterValue) {
  trackEventToSheet('filter_changed', {
    filter_name: filterName,
    filter_value: filterValue
  });
}

// ============================================
// EVENTO: Error (Para debugging)
// ============================================
window.addEventListener('error', (event) => {
  trackEventToSheet('js_error', {
    error_message: event.message,
    error_file: event.filename,
    error_line: event.lineno
  });
});

// ============================================
// EXPORTAR FUNCIONES (Para uso manual)
// ============================================
window.Analytics = {
  track: trackEventToSheet,
  trackFilter: trackFilterChange,
  getUserId: getOrCreateUserId,
  detectCountry: detectCountry,
  configure: function(webhookUrl) {
    if (webhookUrl) {
      window.GOOGLE_SHEET_WEBHOOK_URL = webhookUrl;
      console.log('✅ Analytics configurado');
    }
  }
};
