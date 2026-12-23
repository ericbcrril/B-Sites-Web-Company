import { Link } from "react-router-dom";
import { FaFacebookSquare, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaArrowRight, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import "../styles/views/quickView.css";

const externalLinks = require("../data/externalLinks.json");

const socialLinks = [
  { label: "WhatsApp", href: externalLinks.whatsapp, icon: FaWhatsapp },
  { label: "TikTok", href: externalLinks.tiktok, icon: FaTiktok },
  { label: "Facebook", href: externalLinks.facebook, icon: FaFacebookSquare },
  { label: "Instagram", href: externalLinks.instagram, icon: FaInstagram },
  { label: "YouTube", href: externalLinks.youtube, icon: FaYoutube },
];

function QuickView() {
  return (
    <main className="inicio-page">
      <section className="inicio-card" aria-labelledby="inicio-title">
        <header className="inicio-header">
          <img
            className="inicio-logo"
            src="/images/logos/bubolabs-logo-light.webp"
            alt="BuboLabs"
          />
          <span className="inicio-eyebrow">Software para negocios reales</span>
          <h1 id="inicio-title">Tecnología que impulsa tu negocio.</h1>
          <p>
            Creamos sitios web, sistemas y aplicaciones para que tu negocio
            trabaje mejor y siga creciendo.
          </p>
        </header>

        <nav className="inicio-actions" aria-label="Accesos principales">
          <Link className="inicio-action inicio-action-primary" to="/">
            Conoce lo que hacemos
            <FaArrowRight aria-hidden="true" />
          </Link>
          <a
            className="inicio-action inicio-action-secondary"
            href={externalLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos por WhatsApp
            <FaArrowRight aria-hidden="true" />
          </a>
        </nav>

        <footer className="inicio-social">
          <p>Síguenos y conoce nuestro trabajo</p>
          <ul aria-label="Redes sociales">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </section>
    </main>
  );
}

export default QuickView;
