import '../styles/views/portfolio.css';
import Exit from '../components/misc/backToTheMainWeb';
import { useState } from 'react';
import { TbZoomReset, TbZoom } from "react-icons/tb";

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\w\s]/g, "");

function Portfolio({ isMexico }) {
  const data = require('../data/portfolio.json');
  const [proyects, setProyects] = useState(data);
  const [activeFilter, setActiveFilter] = useState('all');

  function search(event) {
    event.preventDefault();
    const term = normalize(event.currentTarget.elements.input.value.trim());
    setActiveFilter('all');
    setProyects(
      Object.fromEntries(
        Object.entries(data).filter(([, proyect]) =>
          normalize(proyect.name).includes(term)
        )
      )
    );
  }

  function filter(type) {
    setActiveFilter(type);
    setProyects(
      Object.fromEntries(
        Object.entries(data).filter(([, proyect]) => proyect.type.includes(type))
      )
    );
  }

  function resetAll() {
    setActiveFilter('all');
    setProyects(data);
  }

  const hasResults = Object.keys(proyects).length > 0;

  return (
    <>
      <Exit />

      <section className="container" id="projects">
        <header className="projects-header">
      <h2>Portafolio de Proyectos</h2>
      <p>Explora nuestros desarrollos recientes en web y apps</p>
    </header>

    <center>
    <section>
    <form onSubmit={search} id="search">
      <input
        type="text"
        id="input"
        placeholder="Buscar proyectos..."
        aria-label="Buscar proyectos"
      />
      <button type="submit" aria-label="Buscar">
        <TbZoom />
      </button>
      <button type="reset" aria-label="Limpiar búsqueda" onClick={resetAll}>
        <TbZoomReset />
      </button>
    </form>
    <div id="filters">
      <button
        type="button"
        aria-pressed={activeFilter === 'all'}
        onClick={resetAll}
      >
        Todos
      </button>
      <button
        type="button"
        aria-pressed={activeFilter === 'web-site'}
        onClick={() => filter('web-site')}
      >
        Sitio Web
      </button>
      <button
        type="button"
        aria-pressed={activeFilter === 'landing-page'}
        onClick={() => filter('landing-page')}
      >
        Landing Page
      </button>
      <button
        type="button"
        aria-pressed={activeFilter === 'demo'}
        onClick={() => filter('demo')}
      >
        Demos
      </button>
    </div>
  </section>
  </center>

    <div className="projects-grid">
          {hasResults ? (
            Object.values(proyects).map((proyect) => (
              <div className="project-card" key={proyect.name}>
                <img
                  src={`images/proyects-previews/${proyect.image}`}
                  alt={proyect.name}
                  draggable={false}
                />
                <div className="project-content">
                  <h3>{proyect.name}</h3>
                  <p>{proyect.description}</p>
                  <button
                    type="button"
                    onClick={() =>
                      window.open(proyect.url, '_blank', 'noopener,noreferrer')
                    }
                    className="btn"
                  >
                    Visitar
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-state" role="status">
              No encontramos proyectos con ese nombre. Prueba con otra búsqueda o
              usa el botón de limpiar.
            </p>
          )}
    </div>
  </section>

  <footer className='footer2'>
    <p>&copy; Copyright {new Date().getFullYear()} Web Developed by <strong>BuboLabs</strong></p>
  </footer>
    </>
  );
}

export default Portfolio;