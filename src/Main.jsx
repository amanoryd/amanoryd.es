// eslint-disable-next-line no-unused-vars
import React, { lazy, Suspense } from "react";

// Componentes del sitio - Eager loading (above the fold)
import Nav from "./components/nav/Nav";
import Hero from "./components/hero/Hero";
import Section1 from "./components/section1/Section1";
import Servicios from "./components/servicios/Servicios";
import Profesionales from "./components/profesionales/Profesionales";
import Footer from "./components/footer/Footer";

// Lazy loading para componentes below the fold
const Proyectos = lazy(() => import("./components/proyectos/Proyectos"));
const Stats = lazy(() => import("./components/stats/Stats"));
const Proveedores = lazy(() => import("./components/proveedores/Proveedores"));
const Testimonios = lazy(() => import("./components/testimonios/Testimonios"));

import CookieConsent from "react-cookie-consent";

import { Link, useNavigate } from "react-router-dom";

// Hojas de estilos
import "./index.css";
import "./Breakpoints.css";
import "./colorPalette.css";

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
      <Hero />
      <Section1 />
      <Servicios />
      <Profesionales />
      <Suspense fallback={<div style={{ minHeight: '300px' }}></div>}>
        <Proyectos />
      </Suspense>
      <Suspense fallback={<div style={{ minHeight: '300px' }}></div>}>
        <Stats />
      </Suspense>
      <Suspense fallback={<div style={{ minHeight: '300px' }}></div>}>
        <Testimonios />
      </Suspense>
      <Suspense fallback={<div style={{ minHeight: '300px' }}></div>}>
        <Proveedores />
      </Suspense>
      <Footer />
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
