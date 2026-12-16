import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa6";
import "../../styles/components/navbar.css";

const externalLinks = require("../../data/externalLinks.json");

function Navbar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      setHidden(window.scrollY > lastScrollY && window.scrollY > 120);
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="navbar"
        initial={{ y: 0 }}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
      >
        <div className="navbar-content">
          <a className="navbar-brand" href="#hero" aria-label="Ir al inicio">
            <img
              src="/images/logos/bubolabs-logo-dark.webp"
              alt="BuboLabs"
              draggable="false"
            />
          </a>
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#services">Servicios</a>
            <a href="#process">Proceso</a>
            <a href="#testimonials">Testimonios</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a
            className="navbar-contact"
            href={externalLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </motion.header>
      <a
        className="mobile-whatsapp"
        href={externalLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </a>
    </>
  );
}

export default Navbar;
