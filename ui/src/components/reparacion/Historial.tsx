import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ReparacionItem {
  id: number;
  dia_reparación: string;
  hora_reparación: string;
  problema_reparación: string;
  email_usuario: string;
}

interface RespuestaHistorialReparacion {
  reparaciones?: ReparacionItem[];
  preguntas?: ReparacionItem[];
  items?: ReparacionItem[];
}

export function HistorialReparacion() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [reparaciones, setReparaciones] = useState<ReparacionItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarHistorial = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await apiRequest<RespuestaHistorialReparacion | ReparacionItem[]>(
        "/api/reparaciones/historial/"
      );
      if (Array.isArray(data)) {
        setReparaciones(data);
      } else {
        setReparaciones(data.reparaciones ?? data.preguntas ?? data.items ?? []);
      }
    } catch (err) {
      setError((err as Error).message || "No se pudo cargar el historial de reparaciones");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarHistorial();
  }, []);

  const handleEliminar = async (id: number) => {
    const result = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "question",
      showCancelButton: true,
      cancelButtonText: "No, cancelar",
      confirmButtonText: "Sí, eliminar",
      reverseButtons: true,
    });

    if (!result.isConfirmed) return;

    try {
      await apiRequest(`/api/reparaciones/${id}/eliminar/`, {
        method: "POST",
      });

      setReparaciones((prev) => prev.filter((item) => item.id !== id));

      await Swal.fire({
        title: "Se ha realizado la siguiente acción",
        text: "El registro de reparación fue eliminado correctamente.",
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo eliminar el registro de reparación",
        icon: "error",
      });
    }
  };

  return (
    <>
      <style>{`
        .historial-rep-glass-page {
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

        .historial-rep-glass-page * {
          box-sizing: border-box;
        }

        .historial-rep-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .historial-rep-glass-page .sidebar {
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

        .historial-rep-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .historial-rep-glass-page .sidebar h2 {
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

        .historial-rep-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .historial-rep-glass-page .sidebar a {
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

        .historial-rep-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .historial-rep-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .historial-rep-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .historial-rep-glass-page .history-panel {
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

        .historial-rep-glass-page .history-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .historial-rep-glass-page .history-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .historial-rep-glass-page .history-badge-icon {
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

        .historial-rep-glass-page .history-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .historial-rep-glass-page .history-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .historial-rep-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .historial-rep-glass-page .mb-history-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--text-main);
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          overflow: hidden;
        }

        .historial-rep-glass-page .mb-history-table thead th {
          background: rgba(30, 41, 59, 0.92);
          color: #f8fafc;
          font-weight: 700;
          font-size: 0.88rem;
          padding: 0.95rem 1rem;
          border-bottom: 1px solid var(--glass-border);
          white-space: nowrap;
        }

        .historial-rep-glass-page .mb-history-table tbody td {
          padding: 0.95rem 1rem;
          color: #e2e8f0;
          font-size: 0.92rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
        }

        .historial-rep-glass-page .mb-history-table tbody tr:last-child td {
          border-bottom: none;
        }

        .historial-rep-glass-page .mb-history-table tbody tr:hover td {
          background: rgba(255, 255, 255, 0.04);
        }

        .historial-rep-glass-page .action-icon-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.14);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .historial-rep-glass-page .action-edit {
          background: rgba(249, 115, 22, 0.16);
          color: #fdba74;
        }

        .historial-rep-glass-page .action-edit:hover {
          background: var(--primary);
          color: #ffffff;
          text-decoration: none;
          transform: translateY(-1px);
        }

        .historial-rep-glass-page .action-delete {
          background: rgba(239, 68, 68, 0.16);
          color: #fca5a5;
        }

        .historial-rep-glass-page .action-delete:hover {
          background: #ef4444;
          color: #ffffff;
          text-decoration: none;
          transform: translateY(-1px);
        }

        .historial-rep-glass-page .empty-history {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .historial-rep-glass-page .mobile-toggle-btn {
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
          .historial-rep-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .historial-rep-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .historial-rep-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .historial-rep-glass-page .history-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="historial-rep-glass-page">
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
            <Link to="/historial-arriendo" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-arrow-alt-circle-down" style={{ color: "#e2c8c8" }} /> Historial de arriendo
            </Link>
            <Link to="/productos" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-store" style={{ color: "#eab308" }} /> Productos
            </Link>
            <Link to="/historial-reparacion" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-arrow-alt-circle-down" style={{ color: "#f87171" }} /> Historial de reparación
            </Link>
            <Link to="/seguimiento" onClick={() => setMenuAbierto(false)}>
              <i className="fas fa-search-location" style={{ color: "#20c997" }} /> Seguimiento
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

            <section className="history-panel">
              <div className="history-header">
                <div className="history-title-group">
                  <div className="history-badge-icon">
                    <i className="fas fa-tools" />
                  </div>
                  <div>
                    <h1>Historial de Reparaciones</h1>
                    <p>Revisa, actualiza o elimina los registros de reparación agendados</p>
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
                <div className="empty-history">Cargando historial de reparaciones...</div>
              ) : reparaciones.length > 0 ? (
                <div className="table-responsive">
                  <table className="mb-history-table">
                    <thead>
                      <tr>
                        <th>Día de reparación</th>
                        <th>Hora de reparación</th>
                        <th>Problema de reparación</th>
                        <th>Email</th>
                        <th className="text-center">Actualizar</th>
                        <th className="text-center">Eliminar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reparaciones.map((p) => (
                        <tr key={p.id}>
                          <td>{p.dia_reparación}</td>
                          <td>{p.hora_reparación}</td>
                          <td>{p.problema_reparación}</td>
                          <td>{p.email_usuario}</td>
                          <td className="text-center">
                            <Link
                              to={`/actualizar-reparacion/${p.id}`}
                              className="action-icon-btn action-edit"
                              title="Actualizar reparación"
                            >
                              <i className="far fa-edit" />
                            </Link>
                          </td>
                          <td className="text-center">
                            <button
                              type="button"
                              onClick={() => void handleEliminar(p.id)}
                              className="action-icon-btn action-delete"
                              title="Eliminar reparación"
                            >
                              <i className="far fa-trash-alt" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-history" role="alert">
                  <i className="fas fa-info-circle me-1" />
                  <strong>Sin reparaciones registradas</strong>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}
