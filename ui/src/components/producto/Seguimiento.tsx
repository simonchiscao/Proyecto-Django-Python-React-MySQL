import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

interface SeguimientoItem {
  id: number;
  producto_id: string | number;
  nombre: string;
  precio: number | string;
  cantidad: number | string;
  seguimiento: string;
  fechaEstadoSeguimiento: string;
}

interface RespuestaSeguimiento {
  seguimientos?: SeguimientoItem[];
  preguntas?: SeguimientoItem[];
  items?: SeguimientoItem[];
}

function obtenerClaseSeguimiento(estado?: string): string {
  const normalizado = (estado ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (normalizado.includes("revision")) return "en-revision";
  if (normalizado.includes("empaquet")) return "empaquetando";
  if (normalizado.includes("ruta")) return "en-ruta";
  if (normalizado.includes("llegand")) return "llegando";
  if (normalizado.includes("entregad")) return "entregado";
  return "";
}

export function Seguimiento() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [seguimientos, setSeguimientos] = useState<SeguimientoItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCargando(true);
    setError(null);

    apiRequest<RespuestaSeguimiento | SeguimientoItem[]>("/api/seguimiento/")
      .then((data) => {
        if (Array.isArray(data)) {
          setSeguimientos(data);
        } else {
          setSeguimientos(data.seguimientos ?? data.preguntas ?? data.items ?? []);
        }
      })
      .catch((err) => {
        setError((err as Error).message || "No se pudo cargar el seguimiento");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return (
    <>
      <style>{`
        .seguimiento-glass-page {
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

        .seguimiento-glass-page * {
          box-sizing: border-box;
        }

        .seguimiento-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .seguimiento-glass-page .sidebar {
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

        .seguimiento-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .seguimiento-glass-page .sidebar h2 {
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

        .seguimiento-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .seguimiento-glass-page .sidebar a {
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

        .seguimiento-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .seguimiento-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .seguimiento-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .seguimiento-glass-page .tracking-panel {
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

        .seguimiento-glass-page .tracking-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .seguimiento-glass-page .tracking-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .seguimiento-glass-page .tracking-badge-icon {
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

        .seguimiento-glass-page .tracking-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .seguimiento-glass-page .tracking-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .seguimiento-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .seguimiento-glass-page .mb-tracking-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--text-main);
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          overflow: hidden;
        }

        .seguimiento-glass-page .mb-tracking-table thead th {
          background: rgba(30, 41, 59, 0.92);
          color: #f8fafc;
          font-weight: 700;
          font-size: 0.88rem;
          padding: 0.95rem 1rem;
          border-bottom: 1px solid var(--glass-border);
          white-space: nowrap;
        }

        .seguimiento-glass-page .mb-tracking-table tbody td {
          padding: 0.95rem 1rem;
          color: #f8fafc;
          font-size: 0.92rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
        }

        .seguimiento-glass-page .mb-tracking-table tbody tr:last-child td {
          border-bottom: none;
        }

        .seguimiento-glass-page .en-revision td {
          background: rgba(234, 179, 8, 0.16) !important;
          color: #fef08a !important;
        }

        .seguimiento-glass-page .empaquetando td {
          background: rgba(249, 115, 22, 0.18) !important;
          color: #fed7aa !important;
        }

        .seguimiento-glass-page .en-ruta td {
          background: rgba(56, 189, 248, 0.16) !important;
          color: #bae6fd !important;
        }

        .seguimiento-glass-page .llegando td {
          background: rgba(45, 212, 191, 0.16) !important;
          color: #99f6e4 !important;
        }

        .seguimiento-glass-page .entregado td {
          background: rgba(34, 197, 94, 0.18) !important;
          color: #bbf7d0 !important;
        }

        .seguimiento-glass-page .empty-tracking {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .seguimiento-glass-page .mobile-toggle-btn {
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
          .seguimiento-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .seguimiento-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .seguimiento-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .seguimiento-glass-page .tracking-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="seguimiento-glass-page">
        <div className="main-container">
          <aside className={`sidebar ${menuAbierto ? "show" : ""}`} id="sidebarMenu">
            <div className="sidebar-header">
              <h2>Servicios</h2>
            </div>

            <Link to="/home" onClick={() => setMenuAbierto(false)}>
              <i className="fal fa-home" style={{ color: "#60a5fa" }} /> Home
            </Link>
            <Link to="/arrendar" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-bicycle" style={{ color: "#f97316" }} /> Arriendo de bicicletas
            </Link>
            <Link to="/reparacion" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-tools" style={{ color: "#fa67eb" }} /> Reparaciones
            </Link>
            <Link to="/promociones" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-fire" style={{ color: "#eb6522" }} /> Promociones
            </Link>
            <Link to="/ofertas" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-percentage" style={{ color: "#ef4444" }} /> Ofertas
            </Link>
            <Link to="/productos" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-store" style={{ color: "#eab308" }} /> Productos
            </Link>
            <Link to="/historial-arriendo" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-arrow-alt-circle-down" style={{ color: "#e2c8c8" }} /> Historial de arriendo
            </Link>
            <Link to="/historial-reparacion" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-arrow-alt-circle-down" style={{ color: "#f87171" }} /> Historial de reparación
            </Link>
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
                    <i className="fas fa-search-location" />
                  </div>
                  <div>
                    <h1>Seguimiento de Pedidos</h1>
                    <p>Consulta el estado y las fechas de cada etapa de tu compra</p>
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
                <div className="empty-tracking">Cargando seguimiento de pedidos...</div>
              ) : seguimientos.length > 0 ? (
                <div className="table-responsive">
                  <table className="mb-tracking-table">
                    <thead>
                      <tr>
                        <th>Código de compra</th>
                        <th>Nombre del producto</th>
                        <th>Precio del producto</th>
                        <th>Cantidad de producto</th>
                        <th>Estado</th>
                        <th>Fecha de etapas</th>
                      </tr>
                    </thead>
                    <tbody>
                      {seguimientos.map((p) => (
                        <tr key={p.id} className={obtenerClaseSeguimiento(p.seguimiento)}>
                          <td>{p.producto_id}</td>
                          <td>{p.nombre}</td>
                          <td>${p.precio}</td>
                          <td>{p.cantidad}</td>
                          <td>
                            <strong>{p.seguimiento}</strong>
                          </td>
                          <td>{p.fechaEstadoSeguimiento}</td>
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