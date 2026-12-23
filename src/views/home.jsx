import { Helmet } from "react-helmet";
import {
  FaArrowRotateLeft,
  FaBolt,
  FaCartShopping,
  FaCheck,
  FaDesktop,
  FaFacebookF,
  FaGoogle,
  FaGlobe,
  FaInstagram,
  FaMobile,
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
const portfolio = require("../data/portfolio.json");

const featuredProjects = [
  portfolio["turisticos-becerros"],
  portfolio["elite-special-solutions"],
  portfolio["mda-desarrollos"],
];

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

const painPoints = [
  {
    title: "La información está dispersa",
    text: "Datos repartidos entre hojas de cálculo, mensajes y herramientas que no comparten información.",
    icon: FaGlobe,
  },
  {
    title: "El trabajo manual se acumula",
    text: "Capturas repetidas y tareas rutinarias quitan tiempo que podrías dedicar a atender y hacer crecer tu negocio.",
    icon: FaArrowRotateLeft,
  },
  {
    title: "Tus herramientas no encajan",
    text: "Un sistema hecho para todos no siempre se adapta a tus procesos, tus clientes o la forma de trabajar de tu equipo.",
    icon: FaDesktop,
  },
  {
    title: "Tu negocio necesita avanzar",
    text: "Diseñamos la solución contigo, priorizando lo que hace falta hoy y dejando espacio para crecer después.",
    icon: FaBolt,
  },
];

const solutions = [
  {
    title: "Sistemas internos",
    text: "Organiza procesos, tareas, órdenes y reportes en una herramienta pensada para tu equipo.",
    icon: FaDesktop,
  },
  {
    title: "Portales para clientes",
    text: "Ofrece un espacio para consultar información, enviar solicitudes y dar seguimiento.",
    icon: FaGlobe,
  },
  {
    title: "Tiendas y plataformas web",
    text: "Presenta tus servicios o productos y facilita que tus clientes interactúen contigo.",
    icon: FaCartShopping,
  },
  {
    title: "Automatizaciones e integraciones",
    text: "Reduce pasos repetitivos y conecta herramientas cuando el proceso lo permita.",
    icon: FaBolt,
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
    icon: FaGoogle,
  },
  {
    name: "Jose Rivas",
    text: "Lo recomiendo sin ningún lugar a dudas. A ciegas se puede trabajar con ellos...",
    stars: 5,
    icon: FaGoogle,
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
          content="Creamos sitios web, sistemas y aplicaciones a la medida para ordenar procesos, conectar equipos y hacer crecer tu negocio."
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
          <img
            className="hero-background"
            src="/images/background/programming-background-with-html.webp"
            alt=""
            fetchpriority="high"
          />
          <div className="hero-copy">
            <span className="eyebrow">Software a la medida para tu negocio</span>
            <h1>Software a la medida para tu negocio.</h1>
            <p>
              Creamos sitios web, sistemas y aplicaciones que se adaptan a tus
              procesos. Ordena la información, conecta a tu equipo y dedica
              menos tiempo al trabajo manual.
            </p>
            <div className="hero-actions">
              <a
                className="button button-primary"
                href={externalLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                Cuéntanos tu proyecto
              </a>
              <a className="text-link" href="#projects">
                Ver proyectos
              </a>
            </div>
            <small>
              No necesitas tener todo definido. Primera consulta sin compromiso.
            </small>
          </div>
          <div
            className="hero-visual"
            aria-hidden="true"
          >
            <div className="dashboard-window">
              <div className="dashboard-topbar">
                <span />
                <span />
                <span />
                <small>Panel de operación</small>
              </div>
              <div className="dashboard-content">
                <div className="dashboard-sidebar">
                  <span className="sidebar-mark" />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className="dashboard-main">
                  <span className="dashboard-kicker">RESUMEN DEL NEGOCIO</span>
                  <strong>Todo en un solo lugar</strong>
                  <div className="dashboard-cards">
                    <span>
                      <i />
                      Procesos
                    </span>
                    <span>
                      <i />
                      Equipo
                    </span>
                    <span>
                      <i />
                      Reportes
                    </span>
                  </div>
                  <div className="dashboard-row"><i /><span /><b /></div>
                  <div className="dashboard-row"><i /><span /><b /></div>
                  <div className="dashboard-row"><i /><span /><b /></div>
                </div>
              </div>
            </div>
            <div className="hero-note">
              <span>Diseñado para tus procesos</span>
              <span>Web · Móvil · Escritorio</span>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Cómo trabajamos">
          <div>
            <FaCheck aria-hidden="true" />
            <span>Alcance y costo claros antes de empezar</span>
          </div>
          <div>
            <FaCheck aria-hidden="true" />
            <span>Comunicación directa durante el proyecto</span>
          </div>
          <div>
            <FaCheck aria-hidden="true" />
            <span>30 días de soporte después de la entrega</span>
          </div>
        </section>

        <section id="about" className="section section-arena">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">El reto de crecer</span>
            <h2>Cuando el negocio crece, los procesos también deben evolucionar.</h2>
            <p>
              Si tus herramientas actuales te hacen perder tiempo o información,
              podemos ayudarte a diseñar una solución que responda a tu forma
              de trabajar.
            </p>
          </div>
          <div className="pain-grid">
            {painPoints.map((point) => {
              const Icon = point.icon;
              return (
                <article className="pain-card" key={point.title}>
                  <Icon aria-hidden="true" />
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              );
            })}
          </div>
          <a className="text-link text-link-dark" href="#contact">
            Hablemos de lo que quieres mejorar
          </a>
        </section>

        <section id="projects" className="section section-sand">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Proyectos</span>
            <h2>Soluciones digitales para negocios reales.</h2>
            <p>
              Conoce algunos sitios y experiencias digitales que hemos creado
              para distintos negocios.
            </p>
          </div>
          <div className="project-showcase">
            {featuredProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <a
                  className="project-image-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visitar ${project.name}`}
                >
                  <img
                    src={`/images/proyects-previews/${project.image}`}
                    alt={`Vista previa del proyecto ${project.name}`}
                    loading="lazy"
                  />
                </a>
                <div className="project-card-copy">
                  <span className="project-type">Sitio web</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.images && (
                    <div className="project-thumbs" aria-label={`Capturas de ${project.name}`}>
                      {project.images.slice(1).map((image) => (
                        <img key={image} src={`/images/proyects-previews/${image}`} alt="" loading="lazy" />
                      ))}
                    </div>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visitar proyecto <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <a className="text-link text-link-dark" href="/portafolio">
            Explorar más proyectos
          </a>
        </section>

        <section id="solutions" className="section section-arena">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Qué podemos desarrollar</span>
            <h2>La tecnología adecuada para el trabajo que necesitas resolver.</h2>
            <p>
              Partimos de tus necesidades y definimos contigo qué conviene
              construir, integrar o mejorar.
            </p>
          </div>
          <div className="solutions-grid">
            {solutions.map((solution) => {
              const Icon = solution.icon;
              return (
                <article className="solution-card" key={solution.title}>
                  <Icon aria-hidden="true" />
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                </article>
              );
            })}
          </div>
          <a className="text-link text-link-dark" href="#contact">
            Cuéntanos qué necesitas
          </a>
        </section>

        <section id="services" className="section section-sand">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Servicios e inversión</span>
            <h2>Empieza con una idea clara de la inversión.</h2>
            <p>
              Estos son rangos iniciales en USD. El precio final se confirma
              contigo según las funciones, el alcance y las integraciones.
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
                    Rango: {service.price} USD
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
            <h2>Un proceso claro, de la primera idea a la entrega.</h2>
            <p>
              Primero entendemos el reto. Después definimos juntos el alcance,
              los tiempos y la inversión.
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
              Al cerrar el alcance, sabrás qué incluye el proyecto y cuánto
              cuesta antes de comenzar.
            </p>
          </div>
        </section>

        <section id="testimonials" className="section section-sand">
          <div className="section-heading">
            <span className="eyebrow eyebrow-dark">Testimonios</span>
            <h2>La experiencia de quienes ya trabajaron con nosotros.</h2>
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
                Los precios mostrados son rangos de entrada en USD. El costo
                final depende de las funciones, el alcance y las integraciones
                que definamos contigo.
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
              <summary>¿Qué incluye el soporte después de la entrega?</summary>
              <p>
                Incluimos 30 días de soporte gratis después de la entrega para
                atender dudas y resolver errores relacionados con el proyecto.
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
            <span className="eyebrow">Tu proyecto empieza aquí</span>
            <h2>¿Qué te gustaría mejorar en tu negocio?</h2>
            <p>
              Cuéntanos qué proceso quieres resolver. Revisaremos tu idea y te
              orientaremos sobre los siguientes pasos, sin compromiso.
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
