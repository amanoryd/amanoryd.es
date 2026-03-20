// eslint-disable-next-line no-unused-vars
import React, { Suspense, lazy } from "react";

// Componentes críticos (above the fold) - importados directamente
import Nav from "./components/nav/Nav";
import Hero from "./components/hero/Hero";
import Section1 from "./components/section1/Section1";
import Servicios from "./components/servicios/Servicios";

// Componentes no críticos - lazy loading para mejor rendimiento
const Profesionales = lazy(() => import("./components/profesionales/Profesionales"));
const Proyectos = lazy(() => import("./components/proyectos/Proyectos"));
const Stats = lazy(() => import("./components/stats/Stats"));
const Proveedores = lazy(() => import("./components/proveedores/Proveedores"));
const Testimonios = lazy(() => import("./components/testimonios/Testimonios"));
const Footer = lazy(() => import("./components/footer/Footer"));

import CookieConsent from "react-cookie-consent";

import { Link, useNavigate } from "react-router-dom";

// Hojas de estilos
import "./index.css";
import "./Breakpoints.css";
import "./colorPalette.css";

// Componente de fallback para secciones lazy
const SectionFallback = () => (
  <div style={{
    minHeight: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <div style={{
      width: '30px',
      height: '30px',
      border: '3px solid var(--main, #791010)',
      borderTopColor: 'transparent',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    }} />
  </div>
);

const Main = () => {
  // eslint-disable-next-line no-unused-vars
  const history = useNavigate();

  const handleLinkClick = () => {
    // Desplazar al top de la página
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Nav />
      {/* Componentes críticos - cargados inmediatamente */}
      <Hero />
      <Section1 />
      <Servicios />
      {/* Componentes no críticos - lazy loading */}
      <Suspense fallback={<SectionFallback />}>
        <Profesionales />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Proyectos />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Stats />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Testimonios />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Proveedores />
      </Suspense>
      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
      <CookieConsent
        location="bottom"
        buttonText="Aceptar"
        enableDeclineButton
        declineButtonText="Rechazar"
        cookieName="CookieNotice"
        style={{ background: "var(--low-tone)" }}
        buttonStyle={{
          color: "var(--color-uno)",
          background: "var(--complement2)",
          fontSize: "13px",
        }}
        expires={30}
        onAccept={() => {
          console.log("Cookie consent accepted!");
          window.gtag("consent", "update", {
            ad_storage: "granted",
            ad_user_data: "granted",
            ad_personalization: "granted",
            analytics_storage: "granted",
          });
          window.location.reload();
        }}
      >
        Usamos cookies para mejorar la experiencia de usuario, mostrar contenido
        personalizado y analizar el tráfico de nuestra web. Al hacer click en
        &quot;Aceptar&quot;, apruebas el consentimiento de nuestro uso de
        cookies.{" "}
        <Link to="/cookies" onClick={handleLinkClick}>
          Leer más
        </Link>
      </CookieConsent>
    </>
  );
};

export default Main;
