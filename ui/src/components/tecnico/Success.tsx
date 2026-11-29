import { Link } from "react-router-dom";

export function CorreoEnviado() {
  return (
    <>
      <style>{`
        .correo-enviado-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0f172a;
          --glass-bg: rgba(15, 23, 42, 0.78);
          --glass-border: rgba(255, 255, 255, 0.14);
          --text-main: #f8fafc;
          --text-muted: #cbd5e1;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.12), transparent 45%), var(--bg-main);
          color: var(--text-main);
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .correo-enviado-page .enviado-card {
          width: 100%;
          max-width: 520px;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 22px;
          padding: 2.25rem;
          text-align: center;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
        }

        .correo-enviado-page .enviado-icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1.15rem auto;
          border-radius: 16px;
          background: linear-gradient(135deg, var(--primary), #fb923c);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          box-shadow: 0 8px 20px -4px rgba(249, 115, 22, 0.45);
        }

        .correo-enviado-page h1 {
          font-size: 1.5rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .correo-enviado-page p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 1.5rem;
        }

        .correo-enviado-page .acciones {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .correo-enviado-page .btn-principal {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.65rem 1.25rem;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
        }

        .correo-enviado-page .btn-secundario {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.65rem 1.25rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--glass-border);
          color: #f8fafc;
          font-weight: 600;
          text-decoration: none;
        }
      `}</style>

      <div className="correo-enviado-page">
        <main className="enviado-card">
          <div className="enviado-icon">
            <i className="fas fa-check" />
          </div>
          <h1>Correo Enviado con Éxito</h1>
          <p>Tu correo ha sido enviado correctamente.</p>
          <div className="acciones">
            <Link to="/correo" className="btn-principal">
              Enviar otro correo
            </Link>
            <Link to="/home" className="btn-secundario">
              Ir a Home
            </Link>
          </div>
        </main>
      </div>
    </>
  );
}