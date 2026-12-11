import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { usePageView } from "./src/utils/usePageView";

// Lazy loading de páginas para mejorar el rendimiento inicial
import Main from "./src/Main";
const BlogPage = React.lazy(() => import("./src/Pages/BlogPage"));
const Contacto = React.lazy(() => import("./src/Pages/Contacto"));
const CookiesPolicy = React.lazy(() => import("./src/Pages/CookiesPolicy"));
const PrivacyPolicy = React.lazy(() => import("./src/Pages/PrivacyPolicy"));
const Terms = React.lazy(() => import("./src/Pages/Terms"));
const GaleriaPage = React.lazy(() => import("./src/Pages/GaleriaPage"));

// Componente de carga Suspense
// eslint-disable-next-line react-refresh/only-export-components
const PageLoader = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'var(--color-uno, white)'
  }}>
    <div style={{
      width: '40px',
      height: '40px',
      border: '3px solid var(--main, #791010)',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// Layout raíz: trackea page_view en cada cambio de ruta
// Nota: debe estar dentro del RouterProvider para usar useLocation
// eslint-disable-next-line react-refresh/only-export-components
const PageTracker = () => {
  usePageView();
  return <Outlet />;
};

const router = createBrowserRouter([
  {
    element: <PageTracker />,
    children: [
      {
        path: "/",
        element: <Main />,
      },
      {
        path: "blog",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <BlogPage />
          </React.Suspense>
        ),
      },
      {
        path: "contacto",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <Contacto />
          </React.Suspense>
        ),
      },
      {
        path: "cookies",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <CookiesPolicy />
          </React.Suspense>
        ),
      },
      {
        path: "privacy",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <PrivacyPolicy />
          </React.Suspense>
        ),
      },
      {
        path: "terms",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <Terms />
          </React.Suspense>
        ),
      },
      {
        path: "proyectos",
        element: (
          <React.Suspense fallback={<PageLoader />}>
            <GaleriaPage />
          </React.Suspense>
        ),
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
