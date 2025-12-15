// Función para trackear eventos personalizados usando gtag existente
export const logEvent = (eventName, eventParams = {}) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, eventParams);
    console.log('📊 GA Event:', eventName, eventParams);
  } else {
    console.warn('⚠️ gtag no disponible');
  }
};

// Evento específico para envío de formulario exitoso
export const logFormSubmit = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    // Enviar el evento con el formato correcto de GA4
    window.gtag('event', 'form_submit', {
      event_category: 'engagement',
      event_label: 'contact_form',
      form_name: 'Formulario de contacto',
      value: 1
    });
    
    // También enviar como conversión personalizada
    window.gtag('event', 'contact_form_submission', {
      event_category: 'Formulario',
      event_label: 'Formulario de contacto completado',
      value: 1
    });
    
    console.log('✅ Eventos de formulario enviados a GA');
  } else {
    console.warn('⚠️ gtag no disponible para form_submit');
  }
};

// Evento para errores de formulario
export const logFormError = (errorMessage) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_error', {
      event_category: 'Formulario',
      event_label: errorMessage,
      error_type: 'form_submission_error',
      value: 0
    });
    console.log('❌ Error formulario trackeado:', errorMessage);
  }
};

// Trackear inicio de interacción con el formulario
export const logFormStart = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_start', {
      event_category: 'engagement',
      event_label: 'contact_form',
      form_name: 'Formulario de contacto'
    });
    console.log('📝 Usuario comenzó a llenar formulario');
  }
};

// Trackear clics en botones de contacto
export const logContactClick = (type) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'contact_interaction', {
      event_category: 'Interacción',
      event_label: type,
      interaction_type: type.toLowerCase(),
      value: 1
    });
    console.log('📞 Clic en contacto:', type);
  }
};

// Función de debug para verificar que gtag está disponible
export const checkGtagAvailable = () => {
  if (typeof window !== 'undefined') {
    console.log('🔍 gtag disponible:', !!window.gtag);
    console.log('🔍 dataLayer disponible:', !!window.dataLayer);
    console.log('🔍 dataLayer contenido:', window.dataLayer);
    return !!window.gtag;
  }
  return false;
};