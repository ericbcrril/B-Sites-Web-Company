import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

//Icons
import { FaFolder, FaPlus, FaLock, FaDownload, FaTrash } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import {
  MdOutlineCardMembership,
  MdAccountCircle,
  MdSupportAgent,
  MdBugReport,
  MdWeb,
} from "react-icons/md";
import { SiGoogleanalytics } from "react-icons/si";
import { IoMdClose } from "react-icons/io";

//Animation
import { motion } from "framer-motion";

// Components
import LoadingSpinner from "../../components/misc/LoadingSpinner";

// Validation utilities
import {
  validateEmail,
  validatePhone,
  validateName,
  sanitizeInput,
  sanitizeEmail,
  hasProfileChanged,
} from "../../utils/validation";

// Datos externos
const data = require("../../data/data.json");

const externalLinks = require("../../data/externalLinks.json");

const pageVariants = require("../../animation/pages").pageVariants;

const api = require("../../data/api.json");

function Panel({ user, setUser, setIsLoggedIn }) {
  const [projects, setProjects] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const hasProjects = Array.isArray(projects) && projects.length > 0;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isUpdateState, setIsUpdateState] = useState(true);
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [isLoadingMemberships, setIsLoadingMemberships] = useState(false);

  //Visibilidad de subsections
  const [projectAnalytics, setProjectAnalytics] = useState(false);
  const [currentAnalytic, setCurrentAnalytic] = useState("");
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [analyticsFailed, setAnalyticsFailed] = useState(false);

  const getUserProjects = useCallback(() => {
    if (!user || !user._id) {
      console.warn("Usuario no disponible para obtener proyectos");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    const fetchProjects = async (retries = 3) => {
      setIsLoadingProjects(true);
      try {
        const response = await fetch(
          `${api.current}/api/bsites/customers-projects/getByField/user_id/${user._id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("authToken");
            setIsLoggedIn(false);
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (Array.isArray(data)) {
          setProjects(data);
        } else {
          console.error("Respuesta inválida de proyectos:", data);
          setProjects([]);
        }
      } catch (error) {
        console.error("Error during get user projects:", error);
        
        if (retries > 0) {
          setTimeout(() => fetchProjects(retries - 1), 1000);
        } else {
          toast.error("Error al obtener los proyectos. Intenta recargar.");
          setProjects([]);
        }
      } finally {
        setIsLoadingProjects(false);
      }
    };

    fetchProjects();
  }, [user, setIsLoggedIn]);

  const getUserMemberships = useCallback(() => {
    if (!user || !user._id) {
      console.warn("Usuario no disponible para obtener membresías");
      return;
    }

    const token = localStorage.getItem("authToken");
    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    const fetchMemberships = async (retries = 3) => {
      setIsLoadingMemberships(true);
      try {
        const response = await fetch(
          `${api.current}/api/bsites/customers-memberships/getByField/user_id/${user._id}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("authToken");
            setIsLoggedIn(false);
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (Array.isArray(data)) {
          setMemberships(data);
        } else {
          console.error("Respuesta inválida de membresías:", data);
          setMemberships([]);
        }
      } catch (error) {
        console.error("Error during get user memberships:", error);
        
        if (retries > 0) {
          setTimeout(() => fetchMemberships(retries - 1), 1000);
        } else {
          toast.error("Error al obtener las membresías. Intenta recargar.");
          setMemberships([]);
        }
      } finally {
        setIsLoadingMemberships(false);
      }
    };

    fetchMemberships();
  }, [user, setIsLoggedIn]);

  useEffect(() => {
    if (user && user._id) {
      getUserProjects();
      getUserMemberships();
    }
  }, [user, getUserProjects, getUserMemberships]);

  //Handlers

  function handleUpdateUserInfo(e) {
    e.preventDefault();

    const firstName = sanitizeInput(e.target[0].value);
    const lastName = sanitizeInput(e.target[1].value);
    const email = sanitizeEmail(e.target[2].value);
    const phone = sanitizeInput(e.target[3].value);

    // Validate all fields
    const validations = [
      { value: firstName, validator: validateName, args: ["nombre"] },
      { value: lastName, validator: validateName, args: ["apellido"] },
      { value: email, validator: validateEmail, args: [] },
      { value: phone, validator: validatePhone, args: [] },
    ];

    for (const { value, validator, args } of validations) {
      if (value.length === 0) continue; // Skip empty fields (keep original)
      const result = validator(value, ...args);
      if (!result.isValid) {
        toast.error(result.error);
        return;
      }
    }

    // Check if anything actually changed
    const updatedData = {
      first_name: firstName || user.full_name.first_name,
      last_name: lastName || user.full_name.last_name,
      email: email || user.contact.email,
      phone: phone || user.contact.phone,
    };

    const hasChanged = hasProfileChanged(user, updatedData);
    if (!hasChanged) {
      toast.info("No hay cambios para guardar");
      return;
    }

    const userData = {
      user_name: user.user_name,
      full_name: {
        first_name: updatedData.first_name,
        last_name: updatedData.last_name,
      },
      contact: {
        email: updatedData.email,
        phone: updatedData.phone,
      },
    };

    setIsUpdatingProfile(true);

    const token = localStorage.getItem("authToken");

    fetch(`${api.current}/api/bsites/customers-accounts/${user._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    })
      .then((response) => {
        if (response.status === 401) {
          localStorage.removeItem("authToken");
          setIsLoggedIn(false);
          throw new Error("Sesión expirada. Por favor inicia sesión de nuevo.");
        }
        if (response.status === 403) {
          throw new Error("No tienes permisos para actualizar tu perfil.");
        }
        if (!response.ok) {
          throw new Error(`Error del servidor: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        if (data && data.user_name) {
          setIsUpdateState(true);
          setUser(data);
          toast.success("Información actualizada correctamente");
        } else {
          console.error("Respuesta inválida del servidor:", data);
          toast.error("Error: respuesta inválida del servidor");
        }
      })
      .catch((error) => {
        console.error("Error during update user info:", error);
        toast.error(error.message || "Error al actualizar la información. Intenta de nuevo.");
      })
      .finally(() => {
        setIsUpdatingProfile(false);
      });
  }

  function handleLogout() {
    localStorage.removeItem("authToken");
    setIsLoggedIn(false);
  }

  // Render components

  function ButtonAnalytics({ link }) {
    return (
      <button
        title="Ver analítica del proyecto"
        aria-label="Ver analítica del proyecto"
        onClick={() => {
          if (!link) {
            toast.error("No hay enlace de analítica disponible");
            return;
          }
          setCurrentAnalytic(link);
          setProjectAnalytics(true);
        }}
      >
        <SiGoogleanalytics />
      </button>
    );
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <div className="customers-panel">
        <button 
          className="mobile-menu-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          title="Abrir menú de navegación"
          aria-label="Abrir menú de navegación"
        >
          {isMobileMenuOpen ? <IoMdClose size={24} /> : <GiHamburgerMenu size={24} />}
        </button>
        <nav className={isMobileMenuOpen ? "mobile-open" : ""} role="navigation" aria-label="Menú principal">
          <div className="user-icon">
            <MdAccountCircle size={40} />
            <span>{user.full_name.first_name}</span>
          </div>

          <p
            className="nav-link"
            role="button"
            title="Ir a la sección de proyectos"
            onClick={() => {
              const el = document.getElementById("projects-section");
              el && el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {" "}
            <MdWeb /> Proyectos
          </p>
          <p
            className="nav-link"
            role="button"
            title="Ir a la sección de membresías"
            onClick={() => {
              const el = document.getElementById("memberships-section");
              el && el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {" "}
            <MdOutlineCardMembership /> Membresías
          </p>
          <p
            className="nav-link"
            role="button"
            title="Ir a la sección de mi cuenta"
            onClick={() => {
              const el = document.getElementById("account-section");
              el && el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {" "}
            <MdAccountCircle /> Mi cuenta
          </p>
          <p
            className="nav-link"
            role="button"
            title="Ir a la sección de soporte"
            onClick={() => {
              const el = document.getElementById("support-section");
              el && el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            {" "}
            <MdSupportAgent /> Soporte
          </p>
        </nav>

        <section className="main-section">
          <div className="section-header">
            <div>
              <h2>Panel de control</h2>
              <p>Bienvenido, {user.full_name.first_name}!</p>
            </div>

            <div>
              <button
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
                onClick={() =>
                  toast("¿Deseas cerrar sesión?", {
                    action: {
                      label: "Continuar",
                      onClick: () => handleLogout(),
                    },
                  })
                }
              >
                Cerrar sesión
              </button>
            </div>

            <hr />
          </div>

          <div
            className="last-project"
            onClick={() =>
              window.open(
                projects[0]?.details?.access_link || "#",
                "_blank",
              )
            }
          >
            <img
              src={
                projects[0]?.details?.image_preview ||
                `${externalLinks.webPage}/logo512.png`
              }
              alt="project-preview"
            />

            {hasProjects ? (
              <div>
                <h3
                  onClick={() =>
                    window.open(
                      projects[0]?.details?.access_link || "#",
                      "_blank",
                    )
                  }
                >
                  {projects[0]?.name || "No hay proyectos"}
                </h3>
                <p>
                  {projects[0]?.details?.description ||
                    "No hay descripción disponible."}
                </p>
                <div>
                  Estado:{" "}
                  <span
                    style={
                      projects[0]?.details?.status === "Finalizado"
                        ? { color: "green" }
                        : { color: "red" }
                    }
                  >
                    {projects[0]?.details?.status}
                  </span>
                </div>
                <div>

                  { 
                  
                  projects[0]?.details?.manage_link && (

                    <button
                      title="Administrar proyecto"
                      aria-label="Administrar proyecto"
                      onClick={() =>
                        window.open(
                          projects[0]?.details?.manage_link || "#",
                          "_blank",
                        )
                      }
                    >
                      Admin
                    </button>

                  )

                  }

                  <button
                    title="Descargar proyecto"
                    aria-label="Descargar proyecto"
                    onClick={() =>
                      window.open(
                        projects[0]?.details?.download_link || "#",
                        "_blank",
                      )
                    }
                  >
                    <FaFolder />
                  </button>
                  <ButtonAnalytics link={projects[0]?.details?.analytics_link} />
                  <button
                    title="Reportar un bug"
                    aria-label="Reportar un bug"
                    className="bug-btn"
                    onClick={() => window.open(externalLinks.bugReport || "#", "_blank")}
                  >
                    <MdBugReport />
                  </button>
                </div>
              </div>
            ) : (
              <p>No hay proyectos disponibles.</p>
            )}
          </div>

          <h2 className="section-title" id="projects-section">
            {" "}
            <MdWeb /> Proyectos
          </h2>

          {isLoadingProjects && (
            <div style={{ padding: "2rem", textAlign: "center" }}>
              <LoadingSpinner size="medium" message="Cargando proyectos..." />
            </div>
          )}

          {!isLoadingProjects && (
          <div className="projects-grid section-gs">
            {/* aqui mapeamos los proyectos */}

            {hasProjects &&
              projects.map((project) => (
                <article
                  key={project.id}
                  title="Abrir proyecto"
                  role="button"
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    window.open(
                      project.details?.access_link || "#",
                      "_blank",
                    )
                  }
                >
                  <img
                    src={
                      project.details?.image_preview ||
                      `${externalLinks.webPage}/logo512.png`
                    }
                    alt="project-preview"
                    loading="lazy"
                  />
                  <h3>{project.name}</h3>
                  <p>{project.details?.description}</p>
                  <div>
                    Estado:{" "}
                    <span
                      style={
                        project.details?.status === "Finalizado"
                          ? { color: "green" }
                          : { color: "red" }
                      }
                    >
                      {project.details?.status}
                    </span>
                  </div>
                  <div>
                     { 
                  
                  project.details?.manage_link && (

                    <button
                      title="Administrar proyecto"
                      aria-label="Administrar proyecto"
                      onClick={() =>
                        window.open(
                          project.details?.manage_link || "#",
                          "_blank",
                        )
                      }
                    >
                      Admin
                    </button>

                  )

                  }
                    <button
                      title="Descargar proyecto"
                      aria-label="Descargar proyecto"
                      onClick={() =>
                        window.open(
                          project.details?.download_link || "#",
                          "_blank",
                        )
                      }
                    >
                      <FaFolder />
                    </button>
                    <ButtonAnalytics link={project.details?.analytics_link} />
                    <button
                      className="bug-btn"
                      title="Reportar un bug"
                      aria-label="Reportar un bug"
                      onClick={() =>
                        window.open(externalLinks.bugReport || "#", "_blank")
                      }
                    >
                      <MdBugReport />
                    </button>
                  </div>
                </article>
              ))}

            <article
              className="add-project"
              title="Solicitar un nuevo proyecto"
              role="button"
              style={{ cursor: "pointer" }}
              onClick={() => window.open(externalLinks.projectRequest || "#", "_blank")}
            >
              <FaPlus />
            </article>
          </div>
          )}

          <h2 className="section-title" id="memberships-section">
            {" "}
            <MdOutlineCardMembership /> Membresías
          </h2>

          {isLoadingMemberships && (
            <div style={{ padding: "2rem", textAlign: "center" }}>
              <LoadingSpinner size="medium" message="Cargando membresías..." />
            </div>
          )}

          {!isLoadingMemberships && (
          <div className="membership-grid section-gs">
            {/* aqui mapeamos las membresias */}

            {memberships.map((membership) => (
              <article key={membership.id}>
                <h3>{membership.name}</h3>
                <p>{membership.details?.description}</p>
                <div>
                  Monto: <span>{membership.details?.amount} </span> 
                  Estado:{" "}
                  <span
                    style={
                      membership.details?.status === "active"
                        ? { color: "green" }
                        : { color: "red" }
                    }
                  >
                    {membership.details?.status}
                  </span>
                  Vencimiento: {membership.details?.renewal_date}
                </div>

                {
                
                membership.details?.status === "expired" ? 
                <>
                 <div><br /></div>
                <div>
                  <button
                    title="Renovar membresía"
                    aria-label="Renovar membresía"
                    onClick={() =>
                      window.open(membership.details?.payment_link, "_blank")
                    }
                  >
                    Renovar
                  </button>
                  {/* Mas info en paypal */}
                  <button
                    className="bug-btn"
                    title="Cancelar membresía"
                    aria-label="Cancelar membresía"
                    style={{ fontSize: "1em" }}
                    onClick={() =>
                      window.open(`${externalLinks.whatsapp}`, "_blank")
                    }
                  >
                    Cancelar
                  </button>
                </div>
                </>
                :
                <></>

                

                }
               

              </article>
            ))}
          </div>
          )}

          <h2 className="section-title" id="account-section">
            {" "}
            <MdAccountCircle /> Cuenta
          </h2>

          <form className="account-info section-gs" onSubmit={handleUpdateUserInfo}>
            <p>
              <strong>Nombre de usuario:</strong> {user.user_name}
            </p>
            <p>
              <strong>Nombre completo:</strong>
              <input
                type="text"
                style={{ border: isUpdateState ? "none" : "1px solid #ccc" }}
                placeholder={user.full_name.first_name}
                readOnly={isUpdateState}
                aria-label="Primer nombre"
              />
              <input
                type="text"
                placeholder={user.full_name.last_name}
                readOnly={isUpdateState}
                style={{ border: isUpdateState ? "none" : "1px solid #ccc" }}
                aria-label="Apellido"
              />
            </p>
            <p>
              <strong>Correo electrónico:</strong>
              <input
                type="email"
                placeholder={user.contact?.email || "No proporcionado"}
                readOnly={isUpdateState}
                style={{ border: isUpdateState ? "none" : "1px solid #ccc" }}
                aria-label="Correo electrónico"
              />
            </p>
            <p>
              <strong>Teléfono:</strong>
              <input
                type="tel"
                placeholder={user.contact?.phone || "No proporcionado"}
                readOnly={isUpdateState}
                style={{ border: isUpdateState ? "none" : "1px solid #ccc" }}
                aria-label="Teléfono"
              />
            </p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button
                title="Editar información de la cuenta"
                aria-label="Editar información de la cuenta"
                disabled={!isUpdateState || isUpdatingProfile}
                onClick={() => setIsUpdateState(false)}
              >
                Editar información
              </button>
              <button 
                title="Guardar cambios de la cuenta"
                aria-label="Guardar cambios de la cuenta"
                disabled={isUpdateState || isUpdatingProfile} 
                type="submit"
              >
                {isUpdatingProfile ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </form>

          <h2 className="section-title" id="support-section">
            {" "}
            <MdSupportAgent /> Soporte
          </h2>

          <div className="support-info section-gs">
            <p>¿Necesitas ayuda? Contáctanos:</p>
            <p>
              <strong>Email:</strong>
              <a href={`mailto:${data.ContactEmail}`}> {data.ContactEmail}</a>
            </p>
            <p>
              <strong>Teléfono:</strong>
              <a href={`tel:${data.ContactNumber}`}> {data.PhoneNumber}</a>
            </p>
            <p>
              <strong>Horario de atención:</strong> Lunes a Viernes, 9am - 6pm
            </p>
            <button 
              title="Enviar sugerencias o comentarios"
              aria-label="Enviar sugerencias o comentarios"
              onClick={() => window.open(externalLinks.feedback || "#", "_blank")}
            >
              Sugerencias y comentarios
            </button>
          </div>

          {/* Sección Cambiar Contraseña */}
          {showPasswordSection && (
            <motion.div
              className="section-gs"
              style={{
                marginTop: "2rem",
                padding: "1.5rem",
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
                border: "1px solid #ddd",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 style={{ marginTop: 0 }}>Cambiar Contraseña</h3>
              <p style={{ color: "#666", fontSize: "0.9rem" }}>
                La contraseña debe contener al menos 8 caracteres, mayúscula, minúscula, número y carácter especial.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.info("La funcionalidad de cambio de contraseña será implementada pronto.");
                }}
              >
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="current-password" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Contraseña actual:
                  </label>
                  <input
                    id="current-password"
                    type="password"
                    placeholder="Ingresa tu contraseña actual"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      fontSize: "1rem",
                    }}
                    required
                  />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="new-password" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Nueva contraseña:
                  </label>
                  <input
                    id="new-password"
                    type="password"
                    placeholder="Ingresa tu nueva contraseña"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      fontSize: "1rem",
                    }}
                    required
                  />
                </div>
                <div style={{ marginBottom: "1rem" }}>
                  <label htmlFor="confirm-password" style={{ display: "block", marginBottom: "0.5rem" }}>
                    Confirmar contraseña:
                  </label>
                  <input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirma tu nueva contraseña"
                    style={{
                      width: "100%",
                      padding: "0.75rem",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      fontSize: "1rem",
                    }}
                    required
                  />
                </div>
                <div style={{ display: "flex", gap: "1rem" }}>
                  <button
                    type="submit"
                    style={{
                      padding: "0.75rem 1.5rem",
                      backgroundColor: "#4CAF50",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Cambiar contraseña
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPasswordSection(false)}
                    style={{
                      padding: "0.75rem 1.5rem",
                      backgroundColor: "#ccc",
                      color: "#333",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </section>

        { projectAnalytics && 
        
        <div
          className="analytics-section"
        >
          <section className="analytics-header">
            <h2>Analítica del Proyecto</h2>
            <button
              title="Abrir analítica en Google Data Studio"
              aria-label="Abrir analítica en Google Data Studio"
              onClick={() =>
                window.open(
                  currentAnalytic || projects[0]?.details?.analytics_link || "#",
                  "_blank",
                )
              }
            >
              Abrir en Google Data Studio
            </button>
            <button 
              title="Cerrar analítica"
              aria-label="Cerrar analítica"
              onClick={() => {
                setProjectAnalytics(false);
                setAnalyticsFailed(false);
              }}
            >
              <IoMdClose />
            </button>
          </section>
          
          {analyticsFailed ? (
            <div
              style={{
                padding: "2rem",
                textAlign: "center",
                backgroundColor: "#f8d7da",
                borderRadius: "4px",
                margin: "1rem",
                border: "1px solid #f5c6cb",
              }}
            >
              <p style={{ color: "#721c24", marginBottom: "1rem" }}>
                No pudimos cargar la analítica. Esto puede ocurrir si el enlace no es válido o no es accesible.
              </p>
              <button
                onClick={() =>
                  window.open(
                    currentAnalytic || projects[0]?.details?.analytics_link || "#",
                    "_blank",
                  )
                }
                style={{
                  padding: "0.75rem 1.5rem",
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Abrir en nueva pestaña
              </button>
            </div>
          ) : (
            <iframe
              title="analytics-dashboard"
              src={currentAnalytic || "about:blank"}
              frameBorder="0"
              style={{ border: 0, width: "100%", height: "80vh" }}
              allowFullScreen
              sandbox="allow-storage-access-by-user-activation allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              onError={() => setAnalyticsFailed(true)}
              onLoad={() => setAnalyticsFailed(false)}
            />
          )}
        </div>

        }
        
      </div>
    </motion.div>
  );
}

export default Panel;
