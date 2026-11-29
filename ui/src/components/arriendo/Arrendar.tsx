import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

type ErroresCampo = Record<string, string[]>;

interface RespuestaArriendo {
  mensaje?: string;
  errores?: ErroresCampo;
  error?: string;
}

export function Arrendar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [tipoBicicleta, setTipoBicicleta] = useState("");
  const [periodoArriendo, setPeriodoArriendo] = useState("");
  const [depositoGarantia, setDepositoGarantia] = useState("");
  const [formaPago, setFormaPago] = useState("");
  const [erroresCampo, setErroresCampo] = useState<ErroresCampo>({});
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [guardando, setGuardando] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErroresCampo({});
    setErrorGeneral(null);
    setGuardando(true);

    try {
      const res = await apiRequest<RespuestaArriendo>("/api/arriendo/agregar/", {
        method: "POST",
        body: JSON.stringify({
          tipo_bicicleta: tipoBicicleta,
          periodo_arriendo: periodoArriendo,
          deposito_garantia: depositoGarantia,
          forma_pago: formaPago,
        }),
      });

      if (res.errores) {
        setErroresCampo(res.errores);
        await Swal.fire({
          title: "Revisa el formulario",
          text: "Hay campos con errores de validación.",
          icon: "warning",
        });
        return;
      }

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Ingresado exitosamente",
        icon: "success",
      });

      setTipoBicicleta("");
      setPeriodoArriendo("");
      setDepositoGarantia("");
      setFormaPago("");
    } catch (err) {
      const mensajeError = (err as Error).message || "No se pudo registrar el arriendo";
      setErrorGeneral(mensajeError);
      await Swal.fire({
        title: "Error",
        text: mensajeError,
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .arrendar-glass-page {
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

        .arrendar-glass-page * {
          box-sizing: border-box;
        }

        .arrendar-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .arrendar-glass-page .sidebar {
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

        .arrendar-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .arrendar-glass-page .sidebar h2 {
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

        .arrendar-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .arrendar-glass-page .sidebar a {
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

        .arrendar-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .arrendar-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .arrendar-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-width: 0;
        }

        .arrendar-glass-page .formulario {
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

        .arrendar-glass-page .form-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .arrendar-glass-page .form-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .arrendar-glass-page .form-badge-icon {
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

        .arrendar-glass-page .form-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .arrendar-glass-page .form-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .arrendar-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .arrendar-glass-page .field-row {
          margin-bottom: 1.15rem;
        }

        .arrendar-glass-page .field-row label.field-label {
          display: block;
          font-size: 0.86rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.45rem;
        }

        .arrendar-glass-page .formulario input[type="text"],
        .arrendar-glass-page .formulario input[type="number"],
        .arrendar-glass-page .formulario input[type="date"],
        .arrendar-glass-page .formulario select,
        .arrendar-glass-page .formulario textarea {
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

        .arrendar-glass-page .formulario select option {
          background: var(--bg-secondary);
          color: #ffffff;
        }

        .arrendar-glass-page .formulario input::placeholder,
        .arrendar-glass-page .formulario textarea::placeholder {
          color: #94a3b8;
        }

        .arrendar-glass-page .formulario input:focus,
        .arrendar-glass-page .formulario select:focus,
        .arrendar-glass-page .formulario textarea:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .arrendar-glass-page .field-errors {
          list-style: none;
          padding: 0;
          margin: 0.35rem 0 0 0;
          font-size: 0.8rem;
          color: #fca5a5;
        }

        .arrendar-glass-page .form-actions {
          margin-top: 1.65rem;
          display: flex;
          justify-content: flex-end;
        }

        .arrendar-glass-page .btn-lindo {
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

        .arrendar-glass-page .btn-lindo:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        .arrendar-glass-page .btn-lindo:active:not(:disabled) {
          transform: translateY(0);
        }

        .arrendar-glass-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .arrendar-glass-page .mobile-toggle-btn {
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
          .arrendar-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .arrendar-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .arrendar-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .arrendar-glass-page .formulario {
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="arrendar-glass-page">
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
                    <i className="fas fa-bicycle" />
                  </div>
                  <div>
                    <h1>Arriendo de Bicicletas</h1>
                    <p>Completa los campos para registrar el arriendo en MisterBikes</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes</span>
              </div>

              {errorGeneral && (
                <div className="alert alert-danger" role="alert">
                  {errorGeneral}
                </div>
              )}

              <div className="field-row">
                <label className="field-label" htmlFor="id_tipo_bicicleta">
                  Tipo de bicicleta
                </label>
                <input
                  id="id_tipo_bicicleta"
                  name="tipo_bicicleta"
                  type="text"
                  value={tipoBicicleta}
                  onChange={(e) => setTipoBicicleta(e.target.value)}
                  required
                />
                {erroresCampo.tipo_bicicleta?.length ? (
                  <ul className="field-errors">
                    {erroresCampo.tipo_bicicleta.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="field-row">
                <label className="field-label" htmlFor="id_periodo_arriendo">
                  Periodo arriendo
                </label>
                <input
                  id="id_periodo_arriendo"
                  name="periodo_arriendo"
                  type="text"
                  value={periodoArriendo}
                  onChange={(e) => setPeriodoArriendo(e.target.value)}
                  required
                />
                {erroresCampo.periodo_arriendo?.length ? (
                  <ul className="field-errors">
                    {erroresCampo.periodo_arriendo.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="field-row">
                <label className="field-label" htmlFor="id_deposito_garantia">
                  Depósito garantía
                </label>
                <input
                  id="id_deposito_garantia"
                  name="deposito_garantia"
                  type="text"
                  value={depositoGarantia}
                  onChange={(e) => setDepositoGarantia(e.target.value)}
                  required
                />
                {erroresCampo.deposito_garantia?.length ? (
                  <ul className="field-errors">
                    {erroresCampo.deposito_garantia.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="field-row">
                <label className="field-label" htmlFor="id_forma_pago">
                  Forma de pago
                </label>
                <input
                  id="id_forma_pago"
                  name="forma_pago"
                  type="text"
                  value={formaPago}
                  onChange={(e) => setFormaPago(e.target.value)}
                  required
                />
                {erroresCampo.forma_pago?.length ? (
                  <ul className="field-errors">
                    {erroresCampo.forma_pago.map((err, idx) => (
                      <li key={idx}>{err}</li>
                    ))}
                  </ul>
                ) : null}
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