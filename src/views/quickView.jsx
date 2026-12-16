import { useNavigate } from "react-router-dom";
//Icons
import { GrFormNextLink } from "react-icons/gr";
import { FaFacebookSquare, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa6';
//Styles
import '../styles/views/quickView.css';

const externalLinks = require("../data/externalLinks.json");

function QuickView() {
    const navigate = useNavigate();

    return(
        <>
        
        <main className='main-quickView'>
            <section className="menu-container-quickView">
                <div className="menu-header-quickView">
                                <img src="/images/logos/bubolabs-logo-light.webp" alt="BuboLabs" />
                                <h1>BuboLabs</h1>
                            </div>

                            <div className="menu-body-quickView">
                                <div className="opt-menu-quickView" onClick={() => navigate('/')}>
                                    <p>Ir al sitio</p>
                                    <GrFormNextLink />
                                </div>
                                <div className="opt-menu-quickView" onClick={() => window.open(externalLinks.whatsapp)}>
                                    <p>Contacto</p>
                                    <GrFormNextLink />
                                </div>
                            </div>

                            <div className="menu-footer-quickView">
                                <a href={externalLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                                <FaWhatsapp size={28} className='whatsapp-icon'/>
                                </a>
                                <a href={externalLinks.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                                <FaTiktok size={28} className='tiktok-icon'/>
                                </a>
                                <a href={externalLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <FaFacebookSquare size={28} className='facebook-icon'/>
                                </a>
                                <a href={externalLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <FaInstagram size={28} className='instagram-icon'/>
                                </a>
                                <a href={externalLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                                <FaYoutube size={30} className='youtube-icon'/>
                                </a>
                                <p>Visítenos</p>
                            </div>
            </section>
            
        </main>

        </>
    );
}

export default QuickView;