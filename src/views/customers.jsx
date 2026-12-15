import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/views/customers.css";

// Componentes
import Login from "./customers/login";
import Panel from "./customers/panel";

function Portfolio() {
  const api = require("../data/api.json");

  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    
    if (!token) {
      setIsLoggedIn(false);
      setIsLoading(false);
      return;
    }

    // Función para obtener datos del usuario con reintentos
    const fetchUserData = async (retries = 3) => {
      try {
        const response = await fetch(`${api.current}/api/bsites/customers-accounts/me`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            // Token inválido o expirado
            localStorage.removeItem("authToken");
            setIsLoggedIn(false);
            setIsLoading(false);
            return;
          }
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        if (data && data.user && data.user._id) {
          setUser(data.user);
          setIsLoggedIn(true);
        } else {
          throw new Error("Datos de usuario inválidos");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        
        // Reintentar si hay intentos disponibles
        if (retries > 0) {
          setTimeout(() => fetchUserData(retries - 1), 1000);
        } else {
          // Si agotamos reintentos, cerrar sesión
          localStorage.removeItem("authToken");
          setIsLoggedIn(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Mostrar loading mientras se obtienen los datos
  if (isLoading) {
    return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}>Cargando...</div>;
  }

  if (isLoggedIn && user) {
    return <Panel user={user} setUser={setUser} setIsLoggedIn={setIsLoggedIn} />;
  } else {
    return <Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />;
  }
}

export default Portfolio;
