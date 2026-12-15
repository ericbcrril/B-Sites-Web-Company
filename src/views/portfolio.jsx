import '../styles/views/portfolio.css';
import Exit from '../components/misc/backToTheMainWeb';
import { useState } from 'react';
import { TbZoomReset, TbZoom } from "react-icons/tb";

function Portfolio({ isMexico }) {

    const data = require('../data/portfolio.json');
    const [proyects, setProyects] = useState(data);

    function search(event) {

      event.preventDefault();
      let search = event.target.input.value;

      setProyects(Object.fromEntries(
        Object.entries(proyects).filter(
          ([key, proyect]) => proyect.name.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/[^\w\s]/g, "").includes(search)
        )
      )
    )

    //console.log(search);
    //console.log(proyects);

    return null;
      
    }

    function filter(filter){

      setProyects(Object.fromEntries(
        Object.entries(data).filter(
          ([key, proyect]) => proyect.type.includes(filter)
        )
      )
    )

    return null;

    }

    return(<>

        <Exit />

        <section class="container" id="projects">
    <header class="projects-header">
      <h2>Portafolio de Proyectos</h2>
      <p>Explora nuestros desarrollos recientes en web y apps</p>
    </header>

    <center>
    <section>
    <form onSubmit={search} id="search">
      <input type="text" id="input" placeholder="Buscar proyectos..."/>
      <button type='submit'><TbZoom /></button>
      <button type='reset' onClick={() => setProyects(data)}><TbZoomReset /></button>
    </form>
    <div id="filters">
      <button onClick={() => setProyects(data)}>Todos</button>
      <button onClick={() => filter('web-site')}>Sitio Web</button>
      <button onClick={() => filter('landing-page')}>Landing Page</button>
      <button onClick={() => filter('demo')}>Demos</button>
    </div>
  </section>
  </center>

    <div class="projects-grid">

      {Object.values(proyects).map((proyect, index) => (
        <div class="project-card">
        <img src={`images/proyects-previews/${proyect.image}`} alt={`Proyecto ${index}`} draggable={false}/>
        <div class="project-content">
          <h3>{proyect.name}</h3>
          <p>{proyect.description}</p>
          <button onClick={ () => window.open(proyect.url) } class="btn">Visitar</button>
        </div>
      </div>
      )
      )}

    </div>
  </section>

  <footer className='footer2'>
    <p>&copy; Copyright 2025 Web Developed by <strong>B-Sites</strong></p>
  </footer>

    </>);
}

export default Portfolio;