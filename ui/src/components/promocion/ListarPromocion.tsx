import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

interface PromocionItem {
  id: number;
  nombreProducto?: string;
  descripciónPromoción: string;
  imagenPromoción?: string;
  imagenPromoción_url?: string;
}

interface RespuestaPromociones {
  promociones?: PromocionItem[];
  preguntas?: PromocionItem[];
  items?: PromocionItem[];
}

export function Promociones() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [promociones, setPromociones] = useState<PromocionItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCargando(true);
    setError(null);

    apiRequest<RespuestaPromociones | PromocionItem[]>("/api/promociones/")
      .then((data) => {
        if (Array.isArray(data)) {
          setPromociones(data);
        } else {
          setPromociones(data.promociones ?? data.preguntas ?? data.items ?? []);
        }
      })
      .catch((err) => {
        setError((err as Error).message || "No se pudieron cargar las promociones");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  return (
    <>
      <style>{`
        .promociones-glass-page {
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

        .promociones-glass-page * {
          box-sizing: border-box;
        }

        .promociones-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .promociones-glass-page .sidebar {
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

        .promociones-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .promociones-glass-page .sidebar h2 {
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

        .promociones-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .promociones-glass-page .sidebar a {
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

        .promociones-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .promociones-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .promociones-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .promociones-glass-page .promo-panel {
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

        .promociones-glass-page .promo-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.75rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .promociones-glass-page .promo-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .promociones-glass-page .promo-badge-icon {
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

        .promociones-glass-page .promo-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .promociones-glass-page .promo-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .promociones-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .promociones-glass-page .promo-card {
          height: 100%;
          background: rgba(30, 41, 59, 0.68);
          border: 1px solid var(--glass-border);
          border-radius: 18px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: 0 14px 30px -10px rgba(0, 0, 0, 0.5);
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .promociones-glass-page .promo-card:hover {
          transform: translateY(-4px);
          border-color: rgba(249, 115, 22, 0.45);
          box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.65);
        }

        .promociones-glass-page .promo-card img {
          width: 100%;
          height: 215px;
          object-fit: cover;
          display: block;
        }

        .promociones-glass-page .promo-card .card-body {
          padding: 1.15rem 1.25rem;
          flex: 1;
          display: flex;
          align-items: flex-start;
        }

        .promociones-glass-page .promo-card .card-body h5 {
          color: var(--text-main);
          font-size: 1rem;
          font-weight: 600;
          line-height: 1.45;
          margin: 0;
        }

        .promociones-glass-page .promo-card .card-footer {
          background: rgba(15, 23, 42, 0.55);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.9rem 1.25rem;
          text-align: center;
        }

        .promociones-glass-page .btn-tienda {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.6rem 1.15rem;
          border-radius: 11px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff !important;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 8px 20px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .promociones-glass-page .btn-tienda:hover {
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -5px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
          text-decoration: none;
        }

        .promociones-glass-page .empty-promos {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .promociones-glass-page .mobile-toggle-btn {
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
          .promociones-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .promociones-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .promociones-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .promociones-glass-page .promo-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="promociones-glass-page">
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

            <section className="promo-panel">
              <div className="promo-header">
                <div className="promo-title-group">
                  <div className="promo-badge-icon">
                    <i className="fas fa-fire" />
                  </div>
                  <div>
                    <h1>Promociones</h1>
                    <p>Aprovecha las promociones activas disponibles en MisterBikes</p>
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
                <div className="empty-promos">Cargando promociones...</div>
              ) : promociones.length > 0 ? (
                <div className="row g-4">
                  {promociones.map((product) => {
                    const imgSrc =
                      product.imagenPromoción_url ||
                      product.imagenPromoción ||
                      "/imagenes/Fabrica2.jpg";

                    return (
                      <div key={product.id} className="col-12 col-md-6 col-lg-4">
                        <div className="promo-card">
                          <img
                            src={imgSrc}
                            alt={product.nombreProducto || product.descripciónPromoción}
                          />
                          <div className="card-body">
                            <h5>{product.descripciónPromoción}</h5>
                          </div>
                          <div className="card-footer">
                            <Link to="/productos" className="btn-tienda">
                              <i className="fas fa-store" /> Ir a tienda
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-promos" role="alert">
                  <i className="fas fa-info-circle me-1" />
                  <strong>Sin promociones disponibles</strong>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}