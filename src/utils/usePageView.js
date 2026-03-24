import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { logPageView } from "./analytics";

/**
 * Hook que trackea vistas de página automáticamente en la SPA.
 * Debe usarse dentro de un componente que esté DENTRO del RouterProvider.
 * Escucha cambios de ruta de React Router y envía page_view a GTM/GA4.
 */
const PAGE_TITLES = {
  "/": "Inicio | Amano, Reformas y Decoración",
  "/blog": "Blog | Amano, Reformas y Decoración",
  "/contacto": "Contacto | Amano, Reformas y Decoración",
  "/cookies": "Política de Cookies | Amano, Reformas y Decoración",
  "/privacy": "Política de Privacidad | Amano, Reformas y Decoración",
  "/proyectos": "Proyectos | Amano, Reformas y Decoración",
};

export function usePageView() {
  const location = useLocation();

  useEffect(() => {
    const pageTitle =
      PAGE_TITLES[location.pathname] || `Amano | ${location.pathname}`;

    // Actualizar el título del documento
    document.title = pageTitle;

    logPageView(location.pathname, pageTitle);
  }, [location.pathname]);
}
