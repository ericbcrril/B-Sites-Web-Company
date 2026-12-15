import { FaFacebookSquare, FaInstagram, FaYoutube, FaPaypal  } from "react-icons/fa";
import { FaShop } from "react-icons/fa6";
import "../../styles/views/quickView.css";


const externalLinks = require("../../data/externalLinks.json");

function HOST01() {

  return (
    <>
      <main className="main-quickView">
        <section className="menu-container-quickView">
          <div className="menu-header-quickView">
            <img src="images/logos/BSitesLogo00.webp" alt="Logo" />
            <h1>Hosting Web Básico</h1>
          </div>

          <div className="menu-body-quickView">
          
              <button onClick={() => window.open(`${externalLinks.paypal}/20usd`)} 
              style={{display: "flex", alignItems: "center", gap: "1em", backgroundColor: "#003087"}}><FaPaypal size={20} /> Pagar Anualidad ($20 USD)</button>
              <p>Pago seguro vía PayPal.</p>

          </div>

          <div className="menu-footer-quickView">
            <a href="#facebook" onClick={() => window.open(externalLinks.facebbook)}>
              <FaFacebookSquare size={28} className="facebook-icon" />
            </a>
            <a href="#GoogleBusiness" onClick={() => window.open(externalLinks.googleBusiness)}>
              <FaShop size={28} className="google-icon" />
            </a>
            <a href="#Youtube" onClick={() => window.open(externalLinks.youtube)}>
              <FaYoutube size={30} className="youtube-icon" />
            </a>
            <a href="#instagram" onClick={() => window.open(externalLinks.instagram)}>
              <FaInstagram size={28} className="instagram-icon" />
            </a>
            <p>Visítenos</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default HOST01;