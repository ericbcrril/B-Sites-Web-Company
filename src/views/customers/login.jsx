import Exit from "../../components/misc/backToTheMainWeb";

import "../../styles/views/customers.css";

//Animation

import { motion } from "framer-motion";
import { toast } from "sonner";

const pageVariants = require("../../animation/pages").pageVariants;

const externalLinks = require("../../data/externalLinks.json");

const api = require("../../data/api.json");

function Login({ setIsLoggedIn, setUser }) {
  function login(userName, password) {
    //console.log(navigator);
    fetch(`${api.current}/api/bsites/customers-accounts/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_name: userName,
        password_hash: password, 
        client: "web",
        device: navigator.userAgentData.mobile ? "mobile" : "desktop",
      }), // <- aquí va exactamente como el backend espera
    })
      .then((response) => {
          switch (response.status) {
            case 401:
              toast.error("Usuario o contraseña incorrectos.");
              break;

            case 404:
              toast.error("Usuario no encontrado.");
              break;

            case 200:
              toast.message("Bienvenido! 😊");
              break;

            default:
              toast.error("Error!, Inténtalo de nuevo.");
          }
        if (!response.ok)
        throw new Error(`${response.status}`);
        return response.json();
      })
      .then((data) => {
        console.log("Login response data:", data);
        if (data && data.token) {
          localStorage.setItem("authToken", data.token);
          setIsLoggedIn(true);
          setUser(data.user);
          //console.log("Login successful:", data);
        } else {
          toast.error("Error: respuesta de servidor inválida");
        }
      })
      .catch((error) => {
        //console.error("Error during login:", error);
      });
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="login"
    >
      <Exit className="exit-btn" />
      <div className="login-section">
        <img src="/bubolabs-icon.webp" alt="BuboLabs" draggable={false} />
        <h2>Accede a tu cuenta</h2>
        <form
          onScroll={(e) => e.preventDefault()}
          onSubmit={(e) => {
            e.preventDefault();
            const userName = e.target[0].value;
            const password = e.target[1].value;
            login(userName, password);
          }}
        >
          <input type="text" placeholder="Usuario" maxLength={20} />
          <input
            type="password"
            name=""
            id=""
            placeholder="Contraseña"
            maxLength={20}
          />
          <a href={externalLinks.generalQ}>
            Aun no tengo cuenta || Olvide mi contraseña
          </a>
          <button type="submit">Acceder</button>
        </form>
      </div>
    </motion.div>
  );
}

export default Login;
