import { FaFacebookSquare, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaShop, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import "../../styles/components/footer.css";

const externalLinks = require("../../data/externalLinks.json");

const contactLinks = [
  {
    label: "WhatsApp",
    handle: "+52 33 3626 5402",
    href: externalLinks.whatsapp,
    icon: FaWhatsapp,
  },
  {
    label: "TikTok",
    handle: "@bubolabs",
    href: externalLinks.tiktok,
    icon: FaTiktok,
  },
  {
    label: "Facebook",
    handle: "BuboLabs",
    href: externalLinks.facebook,
    icon: FaFacebookSquare,
  },
  {
    label: "Instagram",
    handle: "@bubolabs.dev",
    href: externalLinks.instagram,
    icon: FaInstagram,
  },
  {
    label: "YouTube",
    handle: "@BuboLabs",
    href: externalLinks.youtube,
    icon: FaYoutube,
  },
  {
    label: "Google",
    handle: "Reseñas",
    href: externalLinks.googleBusiness,
    icon: FaShop,
  },
];

function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-brand">
          <img
            src="/images/logos/bubolabs-logo-dark.webp"
            alt="BuboLabs"
            draggable="false"
          />
          <p>
            Software web, móvil y de escritorio para pequeños negocios de
            Latinoamérica.
          </p>
        </div>
        <nav className="footer-nav" aria-label="Enlaces del pie">
          <strong>Secciones</strong>
          <a href="#services">Servicios</a>
          <a href="#process">Proceso</a>
          <a href="#testimonials">Testimonios</a>
          <a href="#faq">Preguntas frecuentes</a>
        </nav>
        <div className="footer-contact">
          <strong>Contacto</strong>
          {contactLinks.map((contact) => {
            const Icon = contact.icon;
            return (
              <a
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                key={contact.label}
              >
                <Icon aria-hidden="true" />
                <span>
                  {contact.label}
                  <small>{contact.handle}</small>
                </span>
              </a>
            );
          })}
        </div>
      </div>
      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} BuboLabs.</span>
        <span>Software simple para negocios reales.</span>
      </div>
    </footer>
  );
}

export default Footer;
