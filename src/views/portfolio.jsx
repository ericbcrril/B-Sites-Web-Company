import { useState } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  FaArrowDown,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaCode,
  FaGlobe,
  FaLayerGroup,
  FaMagnifyingGlass,
  FaXmark,
} from "react-icons/fa6";

import "../styles/views/portfolio.css";

const externalLinks = require("../data/externalLinks.json");
const portfolioData = require("../data/portfolio.json");

const projects = Object.entries(portfolioData).map(([id, project]) => ({
  ...project,
  id,
}));

const categories = [
  { id: "all", label: "Todos los proyectos" },
  { id: "web-site", label: "Sitios web" },
  { id: "landing-page", label: "Landing pages" },
  { id: "demo", label: "Demos" },
];

const categoryNames = {
  "web-site": "Sitio web",
  "landing-page": "Landing page",
  demo: "Demo",
};

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\w\s]/g, " ");

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const normalizedSearch = normalize(searchTerm.trim());
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeFilter === "all" || project.type.includes(activeFilter);
    const searchableText = normalize(
      [project.name, project.description, ...project.type].join(" ")
    );

    return matchesCategory && searchableText.includes(normalizedSearch);
  });

  const siteCount = projects.filter((project) =>
    project.type.includes("web-site")
  ).length;
  const landingPageCount = projects.filter((project) =>
    project.type.includes("landing-page")
  ).length;

  function resetFilters() {
    setActiveFilter("all");
    setSearchTerm("");
  }

  return (
    <div className="portfolio-page">
      <Helmet>
        <title>Portafolio de proyectos | BuboLabs</title>
        <meta
          name="description"
          content="Explora los sitios web, landing pages y demos del portafolio de BuboLabs."
        />
      </Helmet>

      <header className="portfolio-nav">
        <div className="portfolio-nav-inner">
          <Link className="portfolio-brand" to="/" aria-label="BuboLabs, inicio">
            <img src="/images/logos/bubolabs-logo-dark.webp" alt="BuboLabs" />
            <span>PORTAFOLIO</span>
          </Link>

          <nav className="portfolio-nav-links" aria-label="Navegación del portafolio">
            <a href="#casos">Proyectos</a>
            <a href="#tipos">Qué hacemos</a>
            <a href="#contacto">Contacto</a>
          </nav>

          <a
            className="portfolio-nav-cta"
            href={externalLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
        </div>
      </header>

      <section className="portfolio-hero grid-pattern">
        <div className="portfolio-container">
          <div className="portfolio-hero-copy">
            <span className="portfolio-eyebrow">
              <span className="portfolio-status-dot" />
              Proyectos web de BuboLabs
            </span>
            <h1>
              Soluciones digitales para{" "}
              <span>negocios reales.</span>
            </h1>
            <p>
              Explora sitios web, landing pages y demos de nuestro portafolio.
              Cada proyecto muestra el tipo de experiencia que podemos construir
              para tu negocio.
            </p>
            <div className="portfolio-hero-actions">
              <a className="portfolio-button portfolio-button-primary" href="#casos">
                Explorar proyectos <FaArrowDown aria-hidden="true" />
              </a>
              <a className="portfolio-button portfolio-button-secondary" href={externalLinks.whatsapp} target="_blank" rel="noopener noreferrer">
                Iniciar un proyecto <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="portfolio-stats" aria-label="Resumen del portafolio">
            <div className="portfolio-stat">
              <strong>{projects.length}</strong>
              <span>Proyectos publicados</span>
            </div>
            <div className="portfolio-stat">
              <strong>{siteCount}</strong>
              <span>Sitios web</span>
            </div>
            <div className="portfolio-stat">
              <strong>{landingPageCount}</strong>
              <span>Landing pages</span>
            </div>
          </div>
        </div>
      </section>

      <main className="portfolio-main">
        <section id="casos" className="portfolio-container portfolio-cases">
          <div className="portfolio-section-heading">
            <div>
              <span className="portfolio-section-kicker">PORTAFOLIO</span>
              <h2>Proyectos seleccionados</h2>
              <p>Busca por nombre o descripción, o filtra por tipo de proyecto.</p>
            </div>
            <span className="portfolio-result-count" role="status" aria-live="polite">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "proyecto" : "proyectos"}
            </span>
          </div>

          <div className="portfolio-toolbar">
            <div className="portfolio-filters" aria-label="Filtrar proyectos">
              {categories.map((category) => (
                <button
                  className={
                    activeFilter === category.id
                      ? "portfolio-filter is-active"
                      : "portfolio-filter"
                  }
                  type="button"
                  key={category.id}
                  aria-pressed={activeFilter === category.id}
                  onClick={() => setActiveFilter(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>

            <label className="portfolio-search">
              <FaMagnifyingGlass aria-hidden="true" />
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Buscar proyecto..."
                aria-label="Buscar proyectos por nombre o descripción"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="portfolio-search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Limpiar búsqueda"
                >
                  <FaXmark aria-hidden="true" />
                </button>
              )}
            </label>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="portfolio-grid">
              {filteredProjects.map((project) => {
                const isDemo = project.type.includes("demo");
                const displayType = project.type.find((type) => type !== "demo");

                return (
                  <article className="portfolio-card" key={project.id}>
                    <a
                      className="portfolio-card-image"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visitar ${project.name}`}
                    >
                      <img
                        src={`/images/proyects-previews/${project.image}`}
                        alt={`Vista previa de ${project.name}`}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="portfolio-card-image-link">
                        <FaArrowUpRightFromSquare aria-hidden="true" />
                      </span>
                    </a>

                    <div className="portfolio-card-body">
                      <div className="portfolio-card-tags">
                        <span className="portfolio-project-type">
                          {categoryNames[displayType] || "Proyecto web"}
                        </span>
                        {isDemo && <span className="portfolio-demo-tag">Demo</span>}
                      </div>
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      {project.images && (
                        <div className="portfolio-card-thumbs" aria-label={`Capturas de ${project.name}`}>
                          {project.images.slice(1).map((image) => (
                            <img key={image} src={`/images/proyects-previews/${image}`} alt="" loading="lazy" decoding="async" />
                          ))}
                        </div>
                      )}
                      <a
                        className="portfolio-card-link"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visitar proyecto <FaArrowUpRightFromSquare aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="portfolio-empty-state" role="status">
              <FaLayerGroup aria-hidden="true" />
              <h3>No encontramos proyectos con esos filtros.</h3>
              <p>Prueba con otro término o restablece la búsqueda.</p>
              <button
                className="portfolio-filter portfolio-filter-reset"
                type="button"
                onClick={resetFilters}
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </section>

        <section id="tipos" className="portfolio-capabilities">
          <div className="portfolio-container">
            <div className="portfolio-section-heading">
              <div>
                <span className="portfolio-section-kicker">QUÉ HACEMOS</span>
                <h2>Encuentra el tipo de proyecto que necesitas.</h2>
              </div>
            </div>
            <div className="portfolio-capability-grid">
              <a
                href="#casos"
                className="portfolio-capability-card"
                onClick={() => setActiveFilter("web-site")}
              >
                <FaGlobe aria-hidden="true" />
                <span>Sitios web</span>
                <small>Presencia digital para empresas y servicios.</small>
                <FaArrowRight className="portfolio-capability-arrow" aria-hidden="true" />
              </a>
              <a
                href="#casos"
                className="portfolio-capability-card"
                onClick={() => setActiveFilter("landing-page")}
              >
                <FaCode aria-hidden="true" />
                <span>Landing pages</span>
                <small>Páginas enfocadas en presentar una oferta o servicio.</small>
                <FaArrowRight className="portfolio-capability-arrow" aria-hidden="true" />
              </a>
              <a
                href="#casos"
                className="portfolio-capability-card"
                onClick={() => setActiveFilter("demo")}
              >
                <FaLayerGroup aria-hidden="true" />
                <span>Demos</span>
                <small>Explora conceptos y ejemplos interactivos.</small>
                <FaArrowRight className="portfolio-capability-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <section id="contacto" className="portfolio-contact">
        <div className="portfolio-container portfolio-contact-inner">
          <div>
            <span className="portfolio-section-kicker">¿TIENES UNA IDEA?</span>
            <h2>Construyamos algo para tu negocio.</h2>
            <p>Cuéntanos qué necesitas y conversemos sobre el siguiente paso.</p>
          </div>
          <a
            className="portfolio-button portfolio-button-primary"
            href={externalLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por WhatsApp <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <footer className="portfolio-footer">
        <div className="portfolio-container">
          <Link to="/" className="portfolio-footer-brand">
            <img src="/images/logos/bubolabs-logo-dark.webp" alt="" />
            <span>BuboLabs</span>
          </Link>
          <p>© {new Date().getFullYear()} BuboLabs. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default Portfolio;
