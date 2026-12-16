import { Helmet } from "react-helmet";
import {
  FaArrowRotateLeft,
  FaBolt,
  FaCartShopping,
  FaCheck,
  FaDesktop,
  FaFacebookF,
  FaGlobe,
  FaInstagram,
  FaHandshake,
  FaMobile,
  FaMoneyBill,
  FaStar,
  FaTiktok,
  FaWhatsapp,
  FaWrench,
  FaYoutube,
} from "react-icons/fa6";

import "../styles/views/home.css";
import Footer from "../components/misc/footer";
import Navbar from "../components/misc/navbar";

const externalLinks = require("../data/externalLinks.json");

const services = [
  {
    title: "Landing / sitio básico",
    price: "$99–199",
    description: "Una presencia clara y rápida para presentar tu negocio.",
    icon: FaGlobe,
  },
  {
    title: "Sitio web de negocio",
    price: "$249–449",
    description: "Información, contacto y contenido para hacer crecer tu marca.",
    icon: FaGlobe,
  },
  {
    title: "Tienda en línea",
    price: "$499–899",
    description: "Catálogo, carrito y pedidos para vender por internet.",
    icon: FaCartShopping,
  },
  {
    title: "Sistema web a medida",
    price: "$699–1,499",
    description: "Herramientas internas para ordenar operaciones y datos.",
    icon: FaBolt,
  },
  {
    title: "App móvil MVP",
    price: "$899–1,999",
    description: "Una primera versión móvil enfocada en resolver una necesidad.",
    icon: FaMobile,
  },
  {
    title: "Automatización / escritorio",
    price: "$399–899",
    description: "Automatiza tareas repetidas o trabaja con una app de escritorio.",
    icon: FaDesktop,
  },
  {
    title: "Mantenimiento",
    price: "$19–39",
    description: "Actualizaciones, revisión y soporte continuo.",
    suffix: "/mes",
    icon: FaWrench,
  },
];

const aboutCards = [
  {
    title: "¿Quiénes somos?",
    lead: "Tu socio tecnológico para impulsar tu crecimiento digital",
    text:
      "Somos una empresa de software para pequeños negocios y emprendimientos de Latinoamérica. Creamos sitios web, aplicaciones móviles y software de escritorio a medida.",
    icon: FaGlobe,
  },
  {
    title: "Costos accesibles",
    lead: "Inversión optimizada, resultados excepcionales",
    text:
      "En BuboLabs creemos que la innovación digital no debe ser un lujo. Diseñamos soluciones flexibles y escalables que se adaptan a tu presupuesto sin sacrificar robustez, seguridad ni soporte.",
    icon: FaMoneyBill,
  },
  {
    title: "Flexibilidad",
    lead: "Tu proyecto, tus reglas",
    text:
      "Cada negocio es único. Ajustamos funcionalidades, plazos y alcances para que el software refleje tus necesidades actuales y pueda evolucionar contigo.",
    icon: FaArrowRotateLeft,
  },
  {
    title: "Orientación al cliente",
    lead: "Comunicación clara y soporte personalizado",
    text:
      "Más que proveedores, somos tus socios tecnológicos. Te acompañamos desde el arranque hasta la entrega con atención directa, recomendaciones prácticas y seguimiento.",
    icon: FaHandshake,
  },
];

const processSteps = [
  {
    number: "01",
    title: "Cuéntanos qué necesita tu negocio",
    text: "Revisamos el proceso actual, tus objetivos y la prioridad del proyecto.",
  },
  {
    number: "02",
    title: "Definimos alcance y cotización",
    text: "Acordamos funcionalidades, tiempos y el costo final antes de empezar.",
  },
  {
    number: "03",
    title: "Construimos y revisamos",
    text: "Avanzamos por etapas con revisiones claras para evitar sorpresas.",
  },
  {
    number: "04",
    title: "Entregamos y acompañamos",
    text: "Incluye 30 días de soporte gratis tras la entrega.",
  },
];

const testimonials = [
  {
    name: "Turísticos Becerros",
    text: "Excelente servicio, su equipo entiende perfectamente las necesidades del cliente.",
    stars: 5,
    icon: FaFacebookF,
  },
  {
    name: "Arturo Mauricio",
    text: "Buen emprendimiento y trabajo que están haciendo!",
    stars: 4,
    icon: null,
  },
  {
    name: "Jose Rivas",
    text: "Lo recomiendo sin ningún lugar a dudas. A ciegas se puede trabajar con ellos...",
    stars: 5,
    icon: null,
  },
];

const contactLinks = [
  {
    label: "WhatsApp",
    handle: "+52 33 3626 5402",
    href: externalLinks.whatsapp,
    icon: FaWhatsapp,
    primary: true,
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
    icon: FaFacebookF,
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
];

function Home() {
  return (
    <>
      <Helmet>
        <title>BuboLabs | Software web, móvil y de escritorio</title>
        <meta
          name="description"
          content="BuboLabs convierte procesos en Excel o papel en software simple de usar para pequeños negocios de Latinoamérica."
        />
        <meta
          name="keywords"
          content="software web, aplicaciones móviles, software de escritorio, automatización, Latinoamérica"
        />
        <link rel="canonical" href={externalLinks.webPage} />
      </Helmet>

      <Navbar />

      <main>
        <section id="hero" className="home-hero">
          <div className="hero-copy">
            <span className="eyebrow">Software simple para negocios reales</span>
            <h1>Convierte Excel o papel en un sistema que sí se usa.</h1>
            <p>
              Creamos software web, móvil y de escritorio para pequeños negocios
              y emprendimientos de Latinoamérica hispanohablante.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={externalLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                Cotizar por WhatsApp
              </a>
              <a className="text-link" href="#services">
                Ver servicios
              </a>
            </div>
            <small>Respuesta directa. Cotización sin compromiso.</small>
          </div>
<div className="hero-brand">            <img
              src="/images/logos/bubolabs-logo-dark.webp"
              alt="BuboLabs"
              draggable="false"
              fetchpriority="high"
            />
            <div className="hero-note">
              <span>Web</span>
              <span>Móvil</span>
              <span>Escritorio</span>
            </div>
          </div>
        </section>

        <section id="about" className="section section-arena">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Quiénes somos</span>
            <h2>Software con una visión clara del negocio</h2>
            <p>
              Acompañamos cada proyecto con atención directa, claridad y una
              solución diseñada para el trabajo real del negocio.
            </p>
          </div>
          <div className="about-grid">
            {aboutCards.map((about) => {
              const Icon = about.icon;
              return (
                <article className="about-card" key={about.title}>
                  <Icon aria-hidden="true" />
                  <h3>{about.title}</h3>
                  <strong>{about.lead}</strong>
                  <p>{about.text}</p>
                </article>
              );
            })}
          </div>
          <a className="text-link text-link-dark" href="#testimonials">
            Conocer testimonios
          </a>
        </section>

        <section id="services" className="section section-sand">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Servicios</span>
            <h2>Una solución para cada etapa del negocio</h2>
            <p>
              Precios de entrada en USD. El costo final depende del alcance,
              las funciones y el nivel de integración.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <Icon aria-hidden="true" />
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <strong>
                    Desde {service.price} USD
                    {service.suffix || ""}
                  </strong>
                </article>
              );
            })}
          </div>
          <p className="price-note">
            Todos los precios son rangos de entrada. Confirmamos el costo final
            después de definir el alcance.
          </p>
        </section>

        <section id="process" className="section section-petroleum">
          <div className="section-heading section-heading-light">
            <span className="eyebrow">Proceso de trabajo</span>
            <h2>Claro desde la primera conversación</h2>
            <p>
              Definimos qué se necesita, cuánto cuesta y cuándo estará listo.
            </p>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => (
              <article className="process-card" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
          <div className="conditions">
            <div>
              <FaCheck aria-hidden="true" />
              <p><strong>30% de anticipo</strong> y resto a la entrega.</p>
            </div>
            <div>
              <FaCheck aria-hidden="true" />
              <p>PayPal, Binance y transferencia bancaria.</p>
            </div>
            <div>
              <FaCheck aria-hidden="true" />
              <p>30 días de soporte gratis post-proyecto.</p>
            </div>
            <div>
              <FaCheck aria-hidden="true" />
              <p>Sitio estándar 1–2 semanas; avanzado 4–6.</p>
            </div>
          </div>
          <div className="offer-strip">
            <p>
              También ofrecemos hosting desde <strong>$2 USD/mes</strong> y
              gestión de dominios.
            </p>
          </div>
        </section>

        <section id="testimonials" className="section section-sand">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Testimonios</span>
            <h2>Clientes que ya trabajaron con nosotros</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => {
              const SocialIcon = testimonial.icon;
              return (
                <article className="testimonial-card" key={testimonial.name}>
                  {SocialIcon && (
                    <SocialIcon className="testimonial-social" aria-hidden="true" />
                  )}
                  <div className="stars" aria-label={`${testimonial.stars} estrellas`}>
                    {Array.from({ length: testimonial.stars }).map((_, index) => (
                      <FaStar key={index} aria-hidden="true" />
                    ))}
                  </div>
                  <p>“{testimonial.text}”</p>
                  <strong>— {testimonial.name}</strong>
                </article>
              );
            })}
          </div>
          <a
            className="text-link text-link-dark"
            href={externalLinks.googleBusiness}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver reseñas en Google
          </a>
        </section>

        <section id="faq" className="section section-arena">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">FAQ</span>
            <h2>Preguntas frecuentes</h2>
          </div>
          <div className="faq-list">
            <details>
              <summary>¿Cuánto cuesta un proyecto?</summary>
              <p>
                Los precios mostrados son rangos de entrada en USD. Confirmamos
                el costo final después de definir funciones, alcance e
                integraciones.
              </p>
            </details>
            <details>
              <summary>¿Cuánto tardan en entregar?</summary>
              <p>
                Un sitio estándar suele tardar 1–2 semanas. Un proyecto avanzado
                puede tardar 4–6 semanas.
              </p>
            </details>
            <details>
              <summary>¿Qué incluye el soporte?</summary>
              <p>
                Incluimos 30 días de soporte gratuito después de la entrega para
                ajustes menores y resolución de errores.
              </p>
            </details>
            <details>
              <summary>¿Puedo solicitar modificaciones al diseño?</summary>
              <p>
                Sí. Trabajamos en ciclos iterativos: tras cada entrega parcial,
                podrás revisar y solicitar cambios sin costo adicional para
                asegurar que el resultado refleje exactamente tus necesidades.
              </p>
            </details>
            <details>
              <summary>
                ¿Qué información debo proporcionar para iniciar el proyecto?
              </summary>
              <p>
                Para arrancar necesitamos una descripción de tus objetivos,
                contenido como textos e imágenes, tu logotipo y paleta de colores
                (opcional), y referencias de soluciones que te gusten. Con estos
                datos definimos el alcance y una ruta de trabajo clara.
              </p>
            </details>
            <details>
              <summary>¿Cómo se paga?</summary>
              <p>
                Se paga 30% al inicio y el resto a la entrega. Aceptamos PayPal,
                Binance y transferencia bancaria.
              </p>
            </details>
            <details>
              <summary>¿Cuáles son los costos de hosting?</summary>
              <p>
                Ofrecemos hosting desde $2 USD al mes. También puedes contratar
                una opción anual desde $20 USD. El servicio incluye monitoreo,
                soporte técnico, certificado SSL, backups diarios y subdominio
                gratis.
              </p>
            </details>
            <details>
              <summary>¿Cuánto cuesta registrar un dominio?</summary>
              <p>
                Los precios aproximados por año son .com $10–15 USD, .net
                $12–18 USD, .org $10–15 USD y .io $30–50 USD. El costo final
                depende de la extensión y el registrador. Te ayudamos con la
                compra y renovación.
              </p>
            </details>
          </div>
          <a
            className="text-link text-link-dark faq-contact"
            href={externalLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            ¿Tienes otra duda? Escríbenos por WhatsApp
          </a>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-copy">
            <span className="eyebrow">Hablemos de tu proyecto</span>
            <h2>Cuéntanos qué proceso quieres convertir en sistema.</h2>
            <p>
              Escríbenos por WhatsApp para revisar tu idea y recibir una
              cotización sin compromiso.
            </p>
            <a
              className="button button-primary"
              href={externalLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp aria-hidden="true" />
              Abrir WhatsApp
            </a>
          </div>
          <div className="contact-links">
            {contactLinks.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  className={contact.primary ? "contact-link contact-primary" : "contact-link"}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={contact.label}
                >
                  <Icon aria-hidden="true" />
                  <span>
                    <strong>{contact.label}</strong>
                    <small>{contact.handle}</small>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Home;
