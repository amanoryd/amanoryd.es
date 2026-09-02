import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
import { BiColor } from "react-icons/bi";
import { logContactClick, logSocialClick } from "../../utils/analytics";

function Footer() {
  const history = useNavigate();

  const handleLinkClick = () => {
    // Desplazar al top de la página
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkToServices = () => {
    // Desplazar a la sección de "Servicios"
    let servicesId = document.getElementById("services");
    servicesId.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="info1-1">
        <div className="bloque">
          <Link to="/" onClick={handleLinkClick}>
            <img
              src="./logov2.svg"
              alt="Amano, Reformas y Decoración"
              width={"75%"}
            />
          </Link>
          <p>
            Comprometidos con la calidad a través de la innovación de productos
            y soluciones.
          </p>

          <span className="media-icons">
            <a
              href="https://www.facebook.com/amanoreformasydecoracion/?locale=es_ES"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logSocialClick("Facebook", "footer")}
            >
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a
              href="https://www.instagram.com/amano_reformas/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logSocialClick("Instagram", "footer")}
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a
              href="https://www.tiktok.com/@amano.reformas"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => logSocialClick("TikTok", "footer")}
            >
              <FontAwesomeIcon icon={faTiktok} />
            </a>
          </span>
        </div>

        <div className="bloque">
          <h2>Estamos en</h2>
          <p>Calle Historias de la Radio 3, Portal 4 (Local), 28018 Madrid</p>
          <h2>
            <a
              href="tel:+34917857716"
              style={{ textDecoration: "none", color: "white" }}
              onClick={() => logContactClick("Teléfono", "footer")}
            >
              +34 917 85 77 16
            </a>
            <br />
            <a
              href="tel:+34603030316"
              style={{ textDecoration: "none", color: "white" }}
              onClick={() => logContactClick("Teléfono", "footer")}
            >
              +34 603 03 03 16
            </a>
          </h2>
        </div>

        <div className="bloque">
          <h2>Enlaces</h2>
          <ul>
            <li>
              <Link to="/" onClick={handleLinkClick}>
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/" onClick={handleLinkToServices}>
                Servicios
              </Link>
            </li>
            <li>
              <Link to="/proyectos" onClick={handleLinkClick}>
                Proyectos
              </Link>
            </li>
            <li>
              <Link to="/blog" onClick={handleLinkClick}>
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contacto" onClick={handleLinkClick}>
                Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div className="bloque">
          <h2>Horario</h2>
          <span>
            Lunes a Viernes
            <br />
            9:00h - 14:00h
            <br />
            16:00h - 19:00h
          </span>
        </div>
      </div>

      <div className="copyright">
        <p>Copyright © 2025 Amano, Reformas y Decoración</p>
        <Link to="/cookies" onClick={handleLinkClick}>
          Política de cookies
        </Link>
        <Link to="/privacy" onClick={handleLinkClick}>
          Política de Privacidad
        </Link>
        <Link to="/terms" onClick={handleLinkClick}>
          Términos y condiciones
        </Link>
        <p style={{ fontSize: "0.85em", opacity: 0.7, marginTop: "0.5rem" }}>
          Diseñado y desarrollado por{" "}
          <a
            href="https://danidev.eu"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "inherit", textDecoration: "underline" }}
          >
            Daniel Eduardo Oliveros
          </a>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
