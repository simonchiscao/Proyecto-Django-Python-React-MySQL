import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface OfertaItem {
  id: number;
  nombreProducto?: string;
  descuento: number | string;
  descripciónOfertas: string;
  imagenOfertas?: string;
  imagenOfertas_url?: string;
}

interface RespuestaOfertas {
  ofertas?: OfertaItem[];
  preguntas?: OfertaItem[];
  items?: OfertaItem[];
}

export function Ofertas() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [ofertas, setOfertas] = useState<OfertaItem[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCargando(true);
    setError(null);

    apiRequest<RespuestaOfertas | OfertaItem[]>("/api/ofertas/")
      .then((data) => {
        if (Array.isArray(data)) {
          setOfertas(data);
        } else {
          setOfertas(data.ofertas ?? data.preguntas ?? data.items ?? []);
        }
      })
      .catch((err) => {
        setError((err as Error).message || "No se pudieron cargar las ofertas");
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  const handleSolicitarOferta = async (oferta: OfertaItem) => {
    await Swal.fire({
      title: "Oferta seleccionada",
      text: `Has solicitado la oferta de -${oferta.descuento}% en ${
        oferta.nombreProducto || oferta.descripciónOfertas
      }.`,
      icon: "success",
    });
  };

  return (
    <>
      <style>{`
        .ofertas-glass-page {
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

        .ofertas-glass-page * {
          box-sizing: border-box;
        }

        .ofertas-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .ofertas-glass-page .sidebar {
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

        .ofertas-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .ofertas-glass-page .sidebar h2 {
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

        .ofertas-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .ofertas-glass-page .sidebar a {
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

        .ofertas-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .ofertas-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .ofertas-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .ofertas-glass-page .offers-panel {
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

        .ofertas-glass-page .offers-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.75rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .ofertas-glass-page .offers-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .ofertas-glass-page .offers-badge-icon {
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

        .ofertas-glass-page .offers-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .ofertas-glass-page .offers-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .ofertas-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .ofertas-glass-page .offer-card {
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

        .ofertas-glass-page .offer-card:hover {
          transform: translateY(-4px);
          border-color: rgba(249, 115, 22, 0.45);
          box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.65);
        }

        .ofertas-glass-page .offer-img-wrap {
          position: relative;
          overflow: hidden;
        }

        .ofertas-glass-page .offer-card img {
          width: 100%;
          height: 215px;
          object-fit: cover;
          display: block;
        }

        .ofertas-glass-page .discount-tag {
          position: absolute;
          top: 12px;
          right: 12px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff;
          font-weight: 800;
          font-size: 1.05rem;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          box-shadow: 0 8px 18px -4px rgba(249, 115, 22, 0.6);
        }

        .ofertas-glass-page .offer-card .card-body {
          padding: 1.15rem 1.25rem;
          flex: 1;
        }

        .ofertas-glass-page .offer-card .title {
          font-size: 1.55rem;
          font-weight: 800;
          color: #fdba74;
          margin-bottom: 0.5rem;
        }

        .ofertas-glass-page .offer-card .card-text {
          color: var(--text-muted);
          font-size: 0.94rem;
          line-height: 1.45;
          margin: 0;
        }

        .ofertas-glass-page .offer-card .card-footer {
          background: rgba(15, 23, 42, 0.55);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.9rem 1.25rem;
          text-align: center;
        }

        .ofertas-glass-page .btn-solicitar {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.62rem 1.15rem;
          border-radius: 11px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff !important;
          font-size: 0.9rem;
          font-weight: 700;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 20px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .ofertas-glass-page .btn-solicitar:hover {
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -5px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
          text-decoration: none;
        }

        .ofertas-glass-page .empty-offers {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .ofertas-glass-page .mobile-toggle-btn {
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
          .ofertas-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .ofertas-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .ofertas-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .ofertas-glass-page .offers-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="ofertas-glass-page">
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

            <section className="offers-panel">
              <div className="offers-header">
                <div className="offers-title-group">
                  <div className="offers-badge-icon">
                    <i className="fas fa-percentage" />
                  </div>
                  <div>
                    <h1>Ofertas Especiales</h1>
                    <p>Descuentos destacados disponibles en MisterBikes</p>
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
                <div className="empty-offers">Cargando ofertas...</div>
              ) : ofertas.length > 0 ? (
                <div className="row g-4">
                  {ofertas.map((product) => {
                    const imgSrc =
                      product.imagenOfertas_url || product.imagenOfertas || "/imagenes/Fabrica2.jpg";

                    return (
                      <div key={product.id} className="col-12 col-md-6 col-lg-4">
                        <div className="offer-card">
                          <div className="offer-img-wrap">
                            <img
                              src={imgSrc}
                              alt={product.nombreProducto || product.descripciónOfertas}
                            />
                            <span className="discount-tag">-{product.descuento}%</span>
                          </div>
                          <div className="card-body">
                            <h2 className="title">-{product.descuento}%</h2>
                            <p className="card-text">{product.descripciónOfertas}</p>
                          </div>
                          <div className="card-footer">
                            <button
                              type="button"
                              className="btn-solicitar"
                              onClick={() => void handleSolicitarOferta(product)}
                            >
                              <i className="fas fa-tag" /> Solicitar Oferta
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-offers" role="alert">
                  <i className="fas fa-info-circle me-1" />
                  <strong>Sin productos</strong>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}