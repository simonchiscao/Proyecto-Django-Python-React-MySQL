import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

interface SeguimientoCrudItem {
  id: number;
  nombre: string;
  precio: number | string;
  seguimiento: string;
  fechaEstadoSeguimiento: string;
}

interface RespuestaSeguimientoCrud {
  seguimientos?: SeguimientoCrudItem[];
  preguntas?: SeguimientoCrudItem[];
  items?: SeguimientoCrudItem[];
}

interface RespuestaSesion {
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

export function SeguimientoCrud() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [registros, setRegistros] = useState<SeguimientoCrudItem[]>([]);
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

    apiRequest<RespuestaSeguimientoCrud | SeguimientoCrudItem[]>("/api/seguimiento/")
      .then((data) => {
        if (Array.isArray(data)) {
          setRegistros(data);
        } else {
          setRegistros(data.seguimientos ?? data.preguntas ?? data.items ?? []);
        }
      })
      .catch((err) => {
        setError((err as Error).message || "No se pudieron cargar los registros de seguimiento");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

  return (
    <>
      <style>{`
        .seguimiento-crud-glass-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0f172a;
          --bg-secondary: #1e293b;
          --glass-bg: rgba(15, 23, 42, 0.78);
          --glass-border: rgba(255, 255, 255, 0.14);
          --text-main: #f8fafc;
          --text-muted: #cbd5e1;
          min-height: 100vh;
          background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.12), transparent 45%), var(--bg-main);
          color: var(--text-main);
          overflow-x: hidden;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .seguimiento-crud-glass-page * {
          box-sizing: border-box;
        }

        .seguimiento-crud-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .seguimiento-crud-glass-page .sidebar {
          width: 280px;
          min-width: 280px;
          background: var(--glass-bg);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-right: 1px solid var(--glass-border);
          color: var(--text-main);
          display: flex;
          flex-direction: column;
          padding: 1.5rem 1rem;
          gap: 0.35rem;
          transition: transform 0.25s ease;
        }

        .seguimiento-crud-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .seguimiento-crud-glass-page .sidebar h2 {
          font-size: 1.25rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
          padding: 0;
          border: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .seguimiento-crud-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .seguimiento-crud-glass-page .sidebar a {
          color: var(--text-muted);
          text-decoration: none;
          padding: 0.65rem 0.85rem;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .seguimiento-crud-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .seguimiento-crud-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .seguimiento-crud-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .seguimiento-crud-glass-page .tracking-panel {
          width: 100%;
          max-width: 1220px;
          margin: 0 auto;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 22px;
          padding: 2rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
        }

        .seguimiento-crud-glass-page .tracking-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .seguimiento-crud-glass-page .tracking-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .seguimiento-crud-glass-page .tracking-badge-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), #fb923c);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          box-shadow: 0 8px 20px -4px rgba(249, 115, 22, 0.45);
        }

        .seguimiento-crud-glass-page .tracking-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .seguimiento-crud-glass-page .tracking-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .seguimiento-crud-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .seguimiento-crud-glass-page .mb-tracking-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--text-main);
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          overflow: hidden;
        }

        .seguimiento-crud-glass-page .mb-tracking-table thead th {
          background: rgba(30, 41, 59, 0.92);
          color: #f8fafc;
          font-weight: 700;
          font-size: 0.88rem;
          padding: 0.95rem 1rem;
          border-bottom: 1px solid var(--glass-border);
          white-space: nowrap;
        }

        .seguimiento-crud-glass-page .mb-tracking-table tbody td {
          padding: 0.95rem 1rem;
          color: #e2e8f0;
          font-size: 0.92rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
        }

        .seguimiento-crud-glass-page .mb-tracking-table tbody tr:last-child td {
          border-bottom: none;
        }

        .seguimiento-crud-glass-page .mb-tracking-table tbody tr:hover td {
          background: rgba(255, 255, 255, 0.04);
        }

        .seguimiento-crud-glass-page .status-chip {
          display: inline-block;
          padding: 0.25rem 0.7rem;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 700;
          background: rgba(249, 115, 22, 0.16);
          border: 1px solid rgba(249, 115, 22, 0.38);
          color: #fdba74;
        }

        .seguimiento-crud-glass-page .action-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          background: rgba(249, 115, 22, 0.16);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fdba74;
          transition: all 0.15s ease;
        }

        .seguimiento-crud-glass-page .action-icon-btn:hover {
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff;
          text-decoration: none;
          transform: translateY(-1px);
          box-shadow: 0 8px 18px -4px rgba(249, 115, 22, 0.5);
        }

        .seguimiento-crud-glass-page .empty-tracking {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .seguimiento-crud-glass-page .mobile-toggle-btn {
          display: none;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: #ffffff;
          border-radius: 10px;
          padding: 0.45rem 0.75rem;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1rem;
          align-self: flex-start;
          gap: 0.5rem;
          align-items: center;
          cursor: pointer;
        }

        @media (max-width: 992px) {
          .seguimiento-crud-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .seguimiento-crud-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .seguimiento-crud-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .seguimiento-crud-glass-page .tracking-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="seguimiento-crud-glass-page">
        <div className="main-container">
          <aside className={`sidebar ${menuAbierto ? "show" : ""}`} id="sidebarMenu">
            <div className="sidebar-header">
              <h2>Servicios</h2>
            </div>

            <Link to="/home" onClick={() => setMenuAbierto(false)}>
              <i className="fal fa-home-lg" style={{ color: "#e5ff00" }} /> Home
            </Link>

            {tienePermiso("productos.view_productos") && (
              <Link to="/correo" onClick={() => setMenuAbierto(false)}>
                <i className="fad fa-at" style={{ color: "#e83e8c" }} /> Confirmar reparación
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/productos/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="far fa-plus-circle" style={{ color: "#00ffb3" }} /> Agregar producto
              </Link>
            )}

            {tienePermiso("productos.add_Promociones") && (
              <Link to="/promociones/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="far fa-plus-circle" style={{ color: "#26ff00" }} /> Agregar Promociones
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/ofertas/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="far fa-plus-circle" style={{ color: "#ffffff" }} /> Agregar ofertas
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/inventario" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-boxes" style={{ color: "#2688ea" }} /> Inventario
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/inventario/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="far fa-plus-circle" style={{ color: "#00ffb3" }} /> Agregar Inventario
              </Link>
            )}
          </aside>

          <main className="page-main">
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMenuAbierto((prev) => !prev)}
            >
              <i className="fas fa-bars" /> Menú de servicios
            </button>

            <section className="tracking-panel">
              <div className="tracking-header">
                <div className="tracking-title-group">
                  <div className="tracking-badge-icon">
                    <i className="fas fa-exchange-alt" />
                  </div>
                  <div>
                    <h1>Seguimiento CRUD</h1>
                    <p>Administra y actualiza las etapas de seguimiento de productos</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes</span>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {cargando ? (
                <div className="empty-tracking">Cargando registros de seguimiento...</div>
              ) : registros.length > 0 ? (
                <div className="table-responsive">
                  <table className="mb-tracking-table">
                    <thead>
                      <tr>
                        <th>Nombre del producto</th>
                        <th>Precio del producto</th>
                        <th>Estado de seguimiento</th>
                        <th>Fecha de etapas</th>
                        <th className="text-center">Actualizar Estado de seguimiento</th>
                      </tr>
                    </thead>
                    <tbody>
                      {registros.map((p) => (
                        <tr key={p.id}>
                          <td>{p.nombre}</td>
                          <td>${p.precio}</td>
                          <td>
                            <span className="status-chip">{p.seguimiento}</span>
                          </td>
                          <td>{p.fechaEstadoSeguimiento}</td>
                          <td className="text-center">
                            <Link
                              to={`/actualizar-reparacion/${p.id}`}
                              className="action-icon-btn"
                              title="Actualizar estado de seguimiento"
                            >
                              <i className="far fa-edit" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-tracking" role="alert">
                  <i className="fas fa-info-circle me-1" />
                  <strong>Sin registros de seguimiento</strong>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}