import { useEffect, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaSesion {
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

interface RespuestaEnvioCorreo {
  mensaje?: string;
  error?: string;
}

export function EnviarCorreo() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

  const [destinatario, setDestinatario] = useState("");
  const [asunto, setAsunto] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    apiRequest<RespuestaSesion>("/api/auth/sesion/")
      .then((sesion) => {
        setPermisos(sesion.user?.permissions ?? []);
        setEsSuperuser(Boolean(sesion.user?.is_superuser));
      })
      .catch(() => {
        setPermisos([]);
        setEsSuperuser(false);
      });
  }, []);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const res = await apiRequest<RespuestaEnvioCorreo>("/api/correo/enviar/", {
        method: "POST",
        body: JSON.stringify({
          destinatario,
          asunto,
          mensaje,
        }),
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Correo electrónico enviado correctamente.",
        icon: "success",
      });

      setDestinatario("");
      setAsunto("");
      setMensaje("");
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo enviar el correo electrónico",
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <style>{`
        .enviar-correo-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .enviar-correo-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .enviar-correo-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .enviar-correo-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .enviar-correo-page .fa-arrow-alt-circle-down {
          color: blueviolet;
          font-size: 30px;
        }

        .enviar-correo-page .sidebar {
          width: 250px;
          min-width: 250px;
          min-height: 772px;
          background-color: #2c3e50;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 15px;
          border: solid 3px black;
        }

        .enviar-correo-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .enviar-correo-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .enviar-correo-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .enviar-correo-page .navbar {
          background-color: #42576b;
        }

        .enviar-correo-page h1 {
          color: #00ffb3;
          margin-left: 225px;
          margin-top: 25px;
        }

        .enviar-correo-page .formulario {
          border: 3px solid rgb(53, 113, 201);
          width: 15cm;
          max-width: 100%;
          margin-left: 280px;
          margin-top: 40px;
          padding: 20px;
          background: linear-gradient(rgba(5, 7, 12, 0.75), rgba(5, 7, 12, 0.75));
          box-shadow: 0 0 10px rgb(67, 74, 86);
          border-radius: 8px;
        }

        .enviar-correo-page .formulario p {
          display: inline-block;
          width: 160px;
          color: rgb(255, 255, 255);
          font-size: 20px;
          font-weight: bold;
          vertical-align: top;
          margin-top: 8px;
        }

        .enviar-correo-page .formulario input[type="text"],
        .enviar-correo-page .formulario input[type="email"],
        .enviar-correo-page .formulario textarea,
        .enviar-correo-page .formulario select {
          width: 280px;
          max-width: 100%;
          padding: 10px;
          margin-bottom: 15px;
          border: none;
          border-radius: 4px;
          box-sizing: border-box;
          background-color: rgba(255, 255, 255, 0.8);
          color: #333;
          font-size: 16px;
        }

        .enviar-correo-page .formulario input::placeholder,
        .enviar-correo-page .formulario textarea::placeholder,
        .enviar-correo-page .formulario select::placeholder {
          color: #888;
        }

        .enviar-correo-page .input-wrap {
          margin-left: 500px;
          margin-top: 15px;
        }

        .enviar-correo-page .btn-lindo {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          color: white;
          background-color: #18bc9c;
          border: none;
          border-radius: 25px;
          padding: 10px 30px;
          text-align: center;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
          display: inline-block;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .enviar-correo-page .btn-lindo:hover:not(:disabled) {
          background-color: #4abea7;
          transform: scale(1.05);
        }

        .enviar-correo-page .btn-lindo:active:not(:disabled) {
          background-color: #4abea7;
          transform: scale(0.95);
        }

        .enviar-correo-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 992px) {
          .enviar-correo-page .main-container {
            flex-direction: column;
          }

          .enviar-correo-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }

          .enviar-correo-page h1 {
            margin-left: 0;
            font-size: 1.75rem;
          }

          .enviar-correo-page .formulario {
            margin-left: 0;
            margin-top: 20px;
          }

          .enviar-correo-page .input-wrap {
            margin-left: 0;
          }
        }
      `}</style>

      <div className="enviar-correo-page">
        <div className="main-container d-flex" style={{ border: "3px solid white" }}>
          <div className="sidebar">
            <h2>Servicios</h2>
            <Link to="/home" className="text-decoration-none d-block">
              <i className="fal fa-home fa-2x" style={{ color: "blue" }} /> Home
            </Link>

            {tienePermiso("productos.view_productos") && (
              <Link to="/correo" className="text-decoration-none d-block">
                <i className="fas fa-envelope fa-2x" style={{ color: "#e83e8c" }} /> Informe por correo reparación
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/productos/agregar" className="text-decoration-none d-block">
                <i className="fas fa-ad fa-2x" style={{ color: "#00ffb3" }} /> Agregar producto
              </Link>
            )}

            {tienePermiso("productos.add_Promociones") && (
              <Link to="/promociones/agregar" className="text-decoration-none d-block">
                <i className="fas fa-ad fa-2x" style={{ color: "#26ff00" }} /> Agregar Promociones
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/ofertas/agregar" className="text-decoration-none d-block">
                <i className="fas fa-ad fa-2x" style={{ color: "#ffffff" }} /> Agregar ofertas
              </Link>
            )}
          </div>

          <div>
            <nav className="navbar">
              <div className="container-fluid">
                <h1>Gestión de envio de correo electronico</h1>
              </div>
            </nav>

            <form onSubmit={handleSubmit}>
              <div className="formulario">
                <div>
                  <p>Destinatario:</p>
                  <input
                    type="email"
                    name="destinatario"
                    placeholder="cliente@ejemplo.com"
                    value={destinatario}
                    onChange={(e) => setDestinatario(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <p>Asunto:</p>
                  <input
                    type="text"
                    name="asunto"
                    placeholder="Estado de reparación"
                    value={asunto}
                    onChange={(e) => setAsunto(e.target.value)}
                    required
                  />
                </div>

                <div>
                  <p>Mensaje:</p>
                  <textarea
                    name="mensaje"
                    rows={4}
                    placeholder="Escribe el mensaje para el cliente..."
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="input-wrap">
                <button type="submit" className="btn-lindo" disabled={enviando}>
                  {enviando ? "Enviando..." : "Enviar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}