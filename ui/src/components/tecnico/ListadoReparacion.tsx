import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

interface ReparacionCorreoItem {
  id: number;
  dia_reparación: string;
  hora_reparación: string;
  problema_reparación: string;
  email_usuario: string;
}

interface RespuestaReparacionesCorreo {
  reparaciones?: ReparacionCorreoItem[];
  preguntas?: ReparacionCorreoItem[];
  items?: ReparacionCorreoItem[];
}

interface RespuestaSesion {
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

export function ListadoProductoCorreo() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [registros, setRegistros] = useState<ReparacionCorreoItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    setCargando(true);
    setError(null);

    apiRequest<RespuestaReparacionesCorreo | ReparacionCorreoItem[]>("/api/correo/reparaciones/")
      .then((data) => {
        if (Array.isArray(data)) {
          setRegistros(data);
        } else {
          setRegistros(data.reparaciones ?? data.preguntas ?? data.items ?? []);
        }
      })
      .catch((err) => {
        setError((err as Error).message || "No se pudieron cargar los registros de reparaciones");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

  return (
    <>
      <style>{`
        .listado-correo-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .listado-correo-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .listado-correo-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .listado-correo-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .listado-correo-page .sidebar {
          width: 250px;
          min-width: 250px;
          min-height: 772px;
          background-color: #2c3e50;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 15px;
          border: solid 1px black;
        }

        .listado-correo-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .listado-correo-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .listado-correo-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .listado-correo-page .tabla-correo-wrap {
          margin-left: 200px;
          margin-top: 40px;
          flex: 1;
          max-width: 960px;
          padding-right: 1.5rem;
        }

        @media (max-width: 992px) {
          .listado-correo-page .main-container {
            flex-direction: column;
          }

          .listado-correo-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }

          .listado-correo-page .tabla-correo-wrap {
            margin-left: 0;
            margin-top: 24px;
            padding: 0 1rem;
          }
        }
      `}</style>

      <div className="listado-correo-page">
        <div className="main-container d-flex" style={{ border: "1px solid rgb(0, 0, 0)" }}>
          <div className="sidebar">
            <h2>Servicios</h2>
            <Link to="/home" className="text-decoration-none d-block">
              <i className="fad fa-home-lg fa-2x" style={{ color: "rgb(229, 255, 0)" }} /> Home
            </Link>

            {tienePermiso("productos.view_productos") && (
              <Link to="/seguimiento-crud" className="text-decoration-none d-block">
                <i className="fad fa-exchange-alt fa-2x" style={{ color: "#20c997" }} /> Seguimiento Crud
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/productos/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#00ffb3" }} /> Agregar producto
              </Link>
            )}

            {tienePermiso("productos.add_Promociones") && (
              <Link to="/promociones/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#26ff00" }} /> Agregar Promociones
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/ofertas/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#ffffff" }} /> Agregar ofertas
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/inventario" className="text-decoration-none d-block">
                <i className="fas fa-boxes fa-2x" style={{ color: "#2688ea" }} /> Inventario
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/inventario/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#00ffb3" }} /> Agregar Inventario
              </Link>
            )}
          </div>

          <div className="tabla-correo-wrap">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {cargando ? (
              <div className="alert alert-warning text-center" role="alert">
                <strong>Cargando registros de reparaciones...</strong>
              </div>
            ) : registros.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped table-dark table-hover">
                  <thead>
                    <tr>
                      <th>Dia de reparación</th>
                      <th>Hora de reparación</th>
                      <th>Problema de reparación</th>
                      <th>Correo Electronico</th>
                      <th className="text-center">Enviar correo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {registros.map((p) => (
                      <tr key={p.id}>
                        <td>{p.dia_reparación}</td>
                        <td>{p.hora_reparación}</td>
                        <td>{p.problema_reparación}</td>
                        <td>{p.email_usuario}</td>
                        <td className="text-center">
                          <Link
                            to="/correo"
                            state={{ destinatario: p.email_usuario }}
                            className="text-decoration-none d-block"
                            title="Enviar correo de reparación"
                          >
                            <i className="fab fa-telegram fa-3x" style={{ color: "#159fc1" }} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="alert alert-warning text-center" role="alert">
                <strong>Sin registros de reparaciones :(</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}