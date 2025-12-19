import React, { lazy, Suspense } from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./src/Layout";

// Hojas de estilos globales
import "./src/index.css";
import "./src/Breakpoints.css";
import "./src/colorPalette.css";

// Lazy load route components for code splitting
const Main = lazy(() => import("./src/Main"));
const BlogPage = lazy(() => import("./src/Pages/BlogPage"));
const Contacto = lazy(() => import("./src/Pages/Contacto"));
const CookiesPolicy = lazy(() => import("./src/Pages/CookiesPolicy"));
const PrivacyPolicy = lazy(() => import("./src/Pages/PrivacyPolicy"));
const GaleriaPage = lazy(() => import("./src/Pages/GaleriaPage"));
const SistemaReservasConAuth = lazy(() => import("./src/components/SistemaReservasConAuth"));

// Loading fallback component
const LoadingFallback = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    fontSize: '1.2rem',
    color: '#666'
  }}>
    Cargando...
  </div>
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Main />
          </Suspense>
        ),
      },
      {
        path: "blog",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <BlogPage />
          </Suspense>
        ),
      },
      {
        path: "contacto",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <Contacto />
          </Suspense>
        )
      },
      {
        path: "cookies",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <CookiesPolicy />
          </Suspense>
        )
      },
      {
        path: "privacy",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <PrivacyPolicy />
          </Suspense>
        )
      },
      {
        path: "proyectos",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <GaleriaPage />
          </Suspense>
        )
      },
      {
        path: "reservas",
        element: (
          <Suspense fallback={<LoadingFallback />}>
            <SistemaReservasConAuth />
          </Suspense>
        )
      }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
