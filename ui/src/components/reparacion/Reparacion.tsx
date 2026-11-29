import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ErroresReparacion {
  dia_reparación?: string[];
  hora_reparación?: string[];
  problema_reparación?: string[];
  non_field_errors?: string[];
}

interface RespuestaReparacion {
  mensaje?: string;
  error?: string;
  errors?: ErroresReparacion;
}

export function ReparacionBicicleta() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const [diaReparacion, setDiaReparacion] = useState("");
  const [horaReparacion, setHoraReparacion] = useState("");
  const [problemaReparacion, setProblemaReparacion] = useState("");

  const [erroresCampo, setErroresCampo] = useState<ErroresReparacion>({});
  const [guardando, setGuardando] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErroresCampo({});
    setGuardando(true);

    try {
      const res = await apiRequest<RespuestaReparacion>("/api/reparaciones/agregar/", {
        method: "POST",
        body: JSON.stringify({
          dia_reparación: diaReparacion,
          hora_reparación: horaReparacion,
          problema_reparación: problemaReparacion,
        }),
      });

      if (res.errors) {
        setErroresCampo(res.errors);
      }

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Reparación agendada exitosamente.",
        icon: "success",
      });

      setDiaReparacion("");
      setHoraReparacion("");
      setProblemaReparacion("");
    } catch (err) {
      const errorObj = err as Error & { data?: RespuestaReparacion };
      if (errorObj.data?.errors) {
        setErroresCampo(errorObj.data.errors);
      }

      await Swal.fire({
        title: "Error",
        text: errorObj.message || "No se pudo registrar la reparación",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .reparacion-glass-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0f172a;
          --bg-secondary: #1e293b;
          --glass-bg: rgba(15, 23, 42, 0.78);
          --glass-border: rgba(255, 255, 255, 0.14);
          --input-bg: rgba(255, 255, 255, 0.08);
          --input-border: rgba(255, 255, 255, 0.2);
          --text-main: #f8fafc;
          --text-muted: #cbd5e1;
          min-height: 100vh;
          background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.12), transparent 45%), var(--bg-main);
          color: var(--text-main);
          overflow-x: hidden;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .reparacion-glass-page * {
          box-sizing: border-box;
        }

        .reparacion-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .reparacion-glass-page .sidebar {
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

        .reparacion-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .reparacion-glass-page .sidebar h2 {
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

        .reparacion-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .reparacion-glass-page .sidebar a {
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

        .reparacion-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .reparacion-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .reparacion-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-width: 0;
        }

        .reparacion-glass-page .formulario {
          width: 100%;
          max-width: 620px;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 22px;
          padding: 2.25rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
          animation: fadeUp 0.45s ease-out;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .reparacion-glass-page .form-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .reparacion-glass-page .form-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .reparacion-glass-page .form-badge-icon {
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

        .reparacion-glass-page .form-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .reparacion-glass-page .form-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .reparacion-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .reparacion-glass-page .field-row {
          margin-bottom: 1.15rem;
        }

        .reparacion-glass-page .field-row label.field-label {
          display: block;
          font-size: 0.86rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.45rem;
        }

        .reparacion-glass-page .formulario input[type="text"],
        .reparacion-glass-page .formulario input[type="number"],
        .reparacion-glass-page .formulario input[type="date"],
        .reparacion-glass-page .formulario input[type="time"],
        .reparacion-glass-page .formulario select,
        .reparacion-glass-page .formulario textarea {
          width: 100%;
          padding: 0.78rem 1rem;
          background: var(--input-bg);
          border: 1px solid var(--input-border);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.94rem;
          outline: none;
          transition: all 0.2s ease;
        }

        .reparacion-glass-page .formulario select option {
          background: var(--bg-secondary);
          color: #ffffff;
        }

        .reparacion-glass-page .formulario input::placeholder,
        .reparacion-glass-page .formulario textarea::placeholder {
          color: #94a3b8;
        }

        .reparacion-glass-page .formulario input:focus,
        .reparacion-glass-page .formulario select:focus,
        .reparacion-glass-page .formulario textarea:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .reparacion-glass-page .field-errors {
          list-style: none;
          padding: 0;
          margin: 0.35rem 0 0 0;
          font-size: 0.8rem;
          color: #fca5a5;
        }

        .reparacion-glass-page .form-actions {
          margin-top: 1.65rem;
          display: flex;
          justify-content: flex-end;
        }

        .reparacion-glass-page .btn-lindo {
          width: 100%;
          height: 46px;
          font-size: 0.98rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          border: none;
          border-radius: 12px;
          padding: 0 1.75rem;
          cursor: pointer;
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .reparacion-glass-page .btn-lindo:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        .reparacion-glass-page .btn-lindo:active:not(:disabled) {
          transform: translateY(0);
        }

        .reparacion-glass-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .reparacion-glass-page .mobile-toggle-btn {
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
          .reparacion-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .reparacion-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .reparacion-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .reparacion-glass-page .formulario {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="reparacion-glass-page">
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

            <form onSubmit={handleSubmit} className="formulario">
              <div className="form-top">
                <div className="form-title-group">
                  <div className="form-badge-icon">
                    <i className="fas fa-tools" />
                  </div>
                  <div>
                    <h1>Servicio de Reparación</h1>
                    <p>Agenda el día, hora y detalle del problema de tu bicicleta</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes</span>
              </div>

              {erroresCampo.non_field_errors && erroresCampo.non_field_errors.length > 0 && (
                <div className="alert alert-danger">
                  {erroresCampo.non_field_errors.map((errMsg, idx) => (
                    <div key={idx}>{errMsg}</div>
                  ))}
                </div>
              )}

              <div className="field-row">
                <label className="field-label" htmlFor="id_dia_reparacion">
                  Día de reparación
                </label>
                <input
                  id="id_dia_reparacion"
                  name="dia_reparación"
                  type="date"
                  value={diaReparacion}
                  onChange={(e) => setDiaReparacion(e.target.value)}
                  required
                />
                {erroresCampo.dia_reparación && erroresCampo.dia_reparación.length > 0 && (
                  <ul className="field-errors">
                    {erroresCampo.dia_reparación.map((errMsg, idx) => (
                      <li key={idx}>{errMsg}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="field-row">
                <label className="field-label" htmlFor="id_hora_reparacion">
                  Hora de reparación
                </label>
                <input
                  id="id_hora_reparacion"
                  name="hora_reparación"
                  type="time"
                  value={horaReparacion}
                  onChange={(e) => setHoraReparacion(e.target.value)}
                  required
                />
                {erroresCampo.hora_reparación && erroresCampo.hora_reparación.length > 0 && (
                  <ul className="field-errors">
                    {erroresCampo.hora_reparación.map((errMsg, idx) => (
                      <li key={idx}>{errMsg}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="field-row">
                <label className="field-label" htmlFor="id_problema_reparacion">
                  Problema de reparación
                </label>
                <input
                  id="id_problema_reparacion"
                  name="problema_reparación"
                  type="text"
                  placeholder="Describe el problema de tu bicicleta..."
                  value={problemaReparacion}
                  onChange={(e) => setProblemaReparacion(e.target.value)}
                  required
                />
                {erroresCampo.problema_reparación && erroresCampo.problema_reparación.length > 0 && (
                  <ul className="field-errors">
                    {erroresCampo.problema_reparación.map((errMsg, idx) => (
                      <li key={idx}>{errMsg}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-lindo" disabled={guardando}>
                  <i className="fas fa-check-circle me-1" />{" "}
                  {guardando ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </form>
          </main>
        </div>
      </div>
    </>
  );
}