// eslint-disable-next-line no-unused-vars
import React, { useState, useEffect, useRef, memo } from "react";
import "./Hero.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import { isMobile } from "react-device-detect";
import { logSocialClick } from "../../utils/analytics";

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
    network: "Facebook",
  },
  {
    href: "https://www.instagram.com/amano_reformas/",
    icon: faInstagram,
    label: "Ir a Instagram de Amano Reformas y Decoración",
    network: "Instagram",
  },
  {
    href: "https://www.tiktok.com/@amano.reformas",
    icon: faTiktok,
    label: "Ir a TikTok de Amano Reformas y Decoración",
    network: "TikTok",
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

/**
 * Hook personalizado para manejar la carga optimizada de videos
 */
function useVideoLoader(videoRefs, activeSlide, orientation) {
  const loadedVideosRef = useRef(new Set());
  const videoSources = useRef(new Map());

  // Generar rutas de videos y memorizarlas
  useEffect(() => {
    videoSources.current.clear();

    for (let i = 0; i < TOTAL_SLIDES; i++) {
      let src;
      if (!isMobile) {
        src = `/${i}.mp4`;
      } else {
        const orientationType = orientation === ORIENTATION_VERTICAL ? "vertical" : "horizontal";
        src = `/video-movil-${orientationType}-${i}.mp4`;
      }
      videoSources.current.set(i, src);
    }

    // Limpiar videos cargados cuando cambia la orientación
    loadedVideosRef.current.clear();

    // Forzar recarga de videos con nuevas rutas
    videoRefs.current.forEach((video, index) => {
      if (video) {
        video.src = videoSources.current.get(index);
      }
    });
  }, [orientation, videoRefs]);

  // Cargar y reproducir videos según el slide activo
  useEffect(() => {
    const nextSlide = (activeSlide + 1) % TOTAL_SLIDES;

    videoRefs.current.forEach((video, index) => {
      if (!video) return;

      const shouldLoad = (index === activeSlide || index === nextSlide);
      const isLoaded = loadedVideosRef.current.has(index);

      // Cargar video SOLO si es necesario y NO ha sido cargado
      if (shouldLoad && !isLoaded) {
        console.log(`[Hero] Cargando video ${index} por primera vez`);
        video.load();
        loadedVideosRef.current.add(index);
      }

      // Manejar reproducción
      if (index === activeSlide) {
        video.play().catch((err) => console.log("Error playing video:", err));
      } else {
        video.pause();
      }
    });
  }, [activeSlide, videoRefs]);

  return videoSources;
}

// ==================== SUB-COMPONENTS ====================
/**
 * Componente para renderizar el contenido de un slide
 */
const SlideContent = ({ slide, isActive }) => (
  <div className={`content ${isActive ? "active" : ""}`}>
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
);

/**
 * Componente para renderizar los iconos de redes sociales
 */
const SocialMediaIcons = () => (
  <div className="media-icons">
    {SOCIAL_MEDIA_LINKS.map((link, index) => (
      <a
        key={`social-${index}`}
        href={link.href}
        aria-label={link.label}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => logSocialClick(link.network, "hero")}
      >
        <FontAwesomeIcon icon={link.icon} />
      </a>
    ))}
  </div>
);

/**
 * Componente para renderizar la navegación del slider
 */
const SliderNavigation = ({ activeSlide, onSlideChange }) => (
  <div className="slider-navigation">
    {Array.from({ length: TOTAL_SLIDES }, (_, index) => (
      <div
        key={`nav-${index}`}
        className={`nav-btn ${index === activeSlide ? "active" : ""}`}
        onClick={() => onSlideChange(index)}
      />
    ))}
  </div>
);

// ==================== MAIN COMPONENT ====================
function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [orientation, setOrientation] = useState(window.orientation);
  const videoRefs = useRef([]);

  // Hook personalizado para manejar la carga de videos
  const videoSources = useVideoLoader(videoRefs, activeSlide, orientation);

  // Manejar cambios de orientación de pantalla
  useEffect(() => {
    const handleOrientationChange = () => {
      setOrientation(window.orientation);
    };

    window.addEventListener("orientationchange", handleOrientationChange);
    return () => window.removeEventListener("orientationchange", handleOrientationChange);
  }, []);

  // Cambiar al siguiente slide automáticamente
  useInterval(() => {
    setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  }, SLIDE_INTERVAL);

  // Limpiar videos al desmontar el componente
  useEffect(() => {
    const videos = videoRefs.current;
    return () => {
      videos.forEach((video) => {
        if (video) {
          video.pause();
        }
      });
    };
  }, []);

  return (
    <section className="mainHero">
      <div className="home">
        {/* Videos de fondo */}
        {Array.from({ length: TOTAL_SLIDES }, (_, index) => (
          <video
            key={`video-${index}`}
            ref={(el) => (videoRefs.current[index] = el)}
            className={`video-slide ${index === activeSlide ? "active" : ""}`}
            src={videoSources.current.get(index)}
            preload="none"
            muted
            playsInline
          />
        ))}

        {/* Contenido de cada slide */}
        {SLIDE_CONTENT.map((slide, index) => (
          <SlideContent
            key={`content-${index}`}
            slide={slide}
            isActive={index === activeSlide}
          />
        ))}

        {/* Iconos de redes sociales */}
        <SocialMediaIcons />

        {/* Navegación del slider */}
        <SliderNavigation
          activeSlide={activeSlide}
          onSlideChange={setActiveSlide}
        />
      </div>
    </section>
  );
}

export default Hero;
