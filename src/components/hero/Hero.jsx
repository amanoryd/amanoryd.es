// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef } from "react";
import "./Hero.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import { isMobile } from "react-device-detect";

// ==================== CONSTANTS ====================
const TOTAL_SLIDES = 5;
const SLIDE_INTERVAL = 7000; // 7 segundos
const ORIENTATION_VERTICAL = 0;

const SLIDE_CONTENT = [
  {
    title: "Profesionales",
    subtitle: "de la Transformación.",
    description: "Calidad, confianza y resultados excepcionales.",
  },
  {
    title: "Hogar",
    subtitle: "Renovado",
    description:
      "Creamos espacios que inspiran y mejoran la vida de nuestros clientes.",
  },
  {
    title: "Reformas",
    subtitle: "Personalizadas",
    description:
      "Somos un equipo de expertos en reformas, con años de experiencia y una pasión por el diseño y la funcionalidad.",
  },
  {
    title: "Hogar Mejorado.",
    subtitle: "Vida Mejorada.",
    description: "Déjanos hacer realidad tus ideas y crear el hogar de tus sueños.",
  },
  {
    title: "Somos",
    subtitle: "Amano, reformas y decoración.",
    description: "",
  },
];

const SOCIAL_MEDIA_LINKS = [
  {
    href: "https://www.facebook.com/amanoreformasydecoracion/?locale=es_ES",
    icon: faFacebookF,
    label: "Ir a Facebook de Amano Reformas y Decoración",
  },
  {
    href: "https://www.instagram.com/amano_reformas/",
    icon: faInstagram,
    label: "Ir a Instagram de Amano Reformas y Decoración",
  },
  {
    href: "https://www.tiktok.com/@amano.reformas",
    icon: faTiktok,
    label: "Ir a TikTok de Amano Reformas y Decoración",
  },
];

// ==================== CUSTOM HOOKS ====================
/**
 * Hook personalizado para manejar intervalos
 */
function useInterval(callback, delay) {
  const savedCallback = useRef();

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;

    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// ==================== COMPONENT ====================
function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [orientation, setOrientation] = useState(window.orientation);
  const videoRefs = useRef([]);

  // Manejar cambios de orientación de pantalla
  useEffect(() => {
    const handleOrientationChange = () => {
      setOrientation(window.orientation);
    };

    window.addEventListener("orientationchange", handleOrientationChange);
    return () => window.removeEventListener("orientationchange", handleOrientationChange);
  }, []);

  // Precargar videos (actual y siguiente) y manejar reproducción
  useEffect(() => {
    const nextSlide = (activeSlide + 1) % TOTAL_SLIDES;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      // Precargar video actual y siguiente
      if (index === activeSlide || index === nextSlide) {
        video.load();
      }

      // Reproducir solo el video activo
      if (index === activeSlide) {
        video.play().catch((err) => console.log("Error playing video:", err));
      } else {
        video.pause();
      }
    });
  }, [activeSlide]);

  // Cambiar al siguiente slide automáticamente
  useInterval(() => {
    setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  }, SLIDE_INTERVAL);

  // Obtener la ruta del video según dispositivo y orientación
  const getVideoSrc = (index) => {
    if (!isMobile) {
      return `/${index}.mp4`;
    }

    const orientationType = orientation === ORIENTATION_VERTICAL ? "vertical" : "horizontal";
    return `/video-movil-${orientationType}-${index}.mp4`;
  };

  return (
    <section className="mainHero">
      <div className="home">
        {/* Videos */}
        {Array.from({ length: TOTAL_SLIDES }, (_, index) => (
          <video
            key={`video-${index}`}
            ref={(el) => (videoRefs.current[index] = el)}
            className={`video-slide ${index === activeSlide ? "active" : ""}`}
            src={getVideoSrc(index)}
            preload="auto"
            muted
            playsInline
          />
        ))}

        {/* Contenido de cada slide */}
        {SLIDE_CONTENT.map((slide, index) => (
          <div
            key={`content-${index}`}
            className={`content ${index === activeSlide ? "active" : ""}`}
          >
            <h1>
              {slide.title}
              <br />
              <span>{slide.subtitle}</span>
            </h1>
            {slide.description && (
              <div className="container-text">
                <p>{slide.description}</p>
              </div>
            )}
          </div>
        ))}

        {/* Iconos de redes sociales */}
        <div className="media-icons">
          {SOCIAL_MEDIA_LINKS.map((link, index) => (
            <a
              key={`social-${index}`}
              href={link.href}
              aria-label={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon icon={link.icon} />
            </a>
          ))}
        </div>

        {/* Navegación del slider */}
        <div className="slider-navigation">
          {Array.from({ length: TOTAL_SLIDES }, (_, index) => (
            <div
              key={`nav-${index}`}
              className={`nav-btn ${index === activeSlide ? "active" : ""}`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
