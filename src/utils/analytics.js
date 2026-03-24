/**
 * Analytics utilities — GTM/GA4 event tracking
 * Todos los eventos pasan por window.dataLayer (GTM) o window.gtag (GA4 directo).
 * GTM actúa como intermediario, por eso usamos dataLayer.push como fuente de verdad.
 */

/** Helper interno: empuja un evento al dataLayer de GTM */
const pushEvent = (eventName, params = {}) => {
  if (typeof window === "undefined") return;

  // GTM dataLayer (fuente principal)
  if (window.dataLayer) {
    window.dataLayer.push({ event: eventName, ...params });
  }
  // Fallback directo a gtag si GTM no está listo
  if (window.gtag) {
    window.gtag("event", eventName, params);
  }

  if (process.env.NODE_ENV !== "production") {
    console.log(`📊 [Analytics] ${eventName}`, params);
  }
};

// ─────────────────────────────────────────────
// PAGE VIEW
// ─────────────────────────────────────────────

/**
 * Trackea una vista de página en una SPA (Single Page Application).
 * Llamar cada vez que cambia la ruta.
 * @param {string} pagePath - Ruta de la página (e.g. "/contacto")
 * @param {string} pageTitle - Título de la página
 */
export const logPageView = (pagePath, pageTitle) => {
  pushEvent("page_view", {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: window.location.href,
  });
};

// ─────────────────────────────────────────────
// CTA — PEDIR PRESUPUESTO
// ─────────────────────────────────────────────

/**
 * Trackea un clic en el CTA "Pedir presupuesto".
 * @param {string} location - Dónde estaba el botón (e.g. "hero", "nav", "footer")
 */
export const logCtaClick = (location = "desconocido") => {
  pushEvent("cta_click", {
    event_category: "Conversión",
    event_label: "Pedir presupuesto",
    cta_location: location,
    value: 1,
  });
};

// ─────────────────────────────────────────────
// FORMULARIO DE CONTACTO
// ─────────────────────────────────────────────

/** Trackea el primer foco en cualquier campo del formulario de contacto */
export const logFormStart = () => {
  pushEvent("form_start", {
    event_category: "Formulario",
    event_label: "Formulario de contacto",
    form_name: "contact_form",
  });
};

/** Trackea el envío exitoso del formulario de contacto */
export const logFormSubmit = () => {
  pushEvent("form_submit", {
    event_category: "Conversión",
    event_label: "Formulario de contacto",
    form_name: "contact_form",
    value: 1,
  });
};

/** Trackea un error en el envío del formulario */
export const logFormError = (errorMessage = "Error desconocido") => {
  pushEvent("form_error", {
    event_category: "Formulario",
    event_label: errorMessage,
    form_name: "contact_form",
    error_type: "form_submission_error",
    value: 0,
  });
};

// ─────────────────────────────────────────────
// CONTACTO DIRECTO
// ─────────────────────────────────────────────

/**
 * Trackea clics en métodos de contacto directo (teléfono, email, WhatsApp, mapa).
 * @param {string} type - Tipo de contacto: "Teléfono", "Email", "WhatsApp", "Mapa"
 * @param {string} location - Dónde se hizo el clic: "contacto", "footer", "nav"
 */
export const logContactClick = (type, location = "contacto") => {
  pushEvent("contact_click", {
    event_category: "Contacto directo",
    event_label: type,
    contact_type: type.toLowerCase(),
    contact_location: location,
    value: 1,
  });
};

// ─────────────────────────────────────────────
// REDES SOCIALES
// ─────────────────────────────────────────────

/**
 * Trackea clics en iconos de redes sociales.
 * @param {string} network - Red social: "Facebook", "Instagram", "TikTok"
 * @param {string} location - Dónde estaba el icono: "hero", "footer"
 */
export const logSocialClick = (network, location = "desconocido") => {
  pushEvent("social_click", {
    event_category: "Redes Sociales",
    event_label: network,
    social_network: network.toLowerCase(),
    social_location: location,
  });
};

// ─────────────────────────────────────────────
// DEBUG
// ─────────────────────────────────────────────

/** Verifica que gtag y dataLayer están disponibles. Útil para debugging. */
export const checkGtagAvailable = () => {
  if (typeof window === "undefined") return false;
  const gtagOk = typeof window.gtag === "function";
  const dlOk = Array.isArray(window.dataLayer);
  console.log("🔍 gtag:", gtagOk, "| dataLayer:", dlOk, window.dataLayer);
  return gtagOk || dlOk;
};

/** Función genérica de tracking para casos no contemplados arriba */
export const logEvent = (eventName, params = {}) => pushEvent(eventName, params);