// Función para trackear eventos personalizados usando gtag existente
export const logEvent = (category, action, label, value) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value
    });
    console.log('📊 Evento trackeado:', { category, action, label, value });
  }
};

// Evento específico para envío de formulario exitoso
export const logFormSubmit = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_submit', {
      event_category: 'Formulario',
      event_label: 'Formulario de contacto',
      value: 1
    });
    console.log('📊 Formulario enviado - Evento trackeado');
  }
};

// Evento para errores de formulario
export const logFormError = (errorMessage) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_error', {
      event_category: 'Formulario',
      event_label: errorMessage,
      value: 0
    });
    console.log('❌ Error formulario - Evento trackeado:', errorMessage);
  }
};

// Trackear inicio de interacción con el formulario
export const logFormStart = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'form_start', {
      event_category: 'Formulario',
      event_label: 'Usuario empezó a llenar formulario'
    });
    console.log('📊 Usuario comenzó formulario');
  }
};

// Trackear clics en botones de contacto
export const logContactClick = (type) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'contact_click', {
      event_category: 'Interacción',
      event_label: type, // 'Teléfono' o 'Mapa'
      value: 1
    });
    console.log('📊 Clic en contacto:', type);
  }
};