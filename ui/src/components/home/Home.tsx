import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

interface RespuestaSesion {
  authenticated?: boolean;
  is_authenticated?: boolean;
  user?: {
    username?: string;
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

export function Home() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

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

  return (
    <>
      <style>{`
        .home-glass-page {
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

        .home-glass-page * {
          box-sizing: border-box;
        }

        .home-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .home-glass-page .sidebar {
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
          transition: transform 0.25s ease, margin 0.25s ease;
        }

        .home-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .home-glass-page .sidebar h2 {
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

        .home-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .home-glass-page .sidebar a {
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

        .home-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .home-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .home-glass-page .dashboard-main {
          flex: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-width: 0;
        }

        .home-glass-page .carrusel {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
          background: var(--bg-secondary);
        }

        .home-glass-page .carousel-item {
          position: relative;
        }

        .home-glass-page .carousel-item::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(0deg, rgba(9, 13, 22, 0.88) 0%, rgba(9, 13, 22, 0.25) 48%, transparent 100%);
          pointer-events: none;
        }

        .home-glass-page .carousel-item img {
          height: 600px;
          object-fit: cover;
          border-radius: 0 !important;
        }

        .home-glass-page .carousel-caption {
          z-index: 2;
          bottom: 1.75rem;
          left: 2rem;
          right: 2rem;
          text-align: left;
          background: rgba(15, 23, 42, 0.68);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid var(--glass-border);
          border-radius: 16px;
          padding: 1.15rem 1.5rem;
        }

        .home-glass-page .Imagen-carrusel-1 {
          color: #ffffff;
          text-shadow: none;
          margin: 0;
        }

        .home-glass-page h5.Imagen-carrusel-1 {
          font-size: 1.45rem;
          font-weight: 800;
          margin-bottom: 0.3rem;
        }

        .home-glass-page h5.Imagen-carrusel-1::before {
          content: "MisterBikes · ";
          color: var(--primary);
        }

        .home-glass-page p.Imagen-carrusel-1 {
          font-size: 0.98rem;
          color: var(--text-muted);
          font-weight: 400;
        }

        .home-glass-page .carousel-control-prev,
        .home-glass-page .carousel-control-next {
          z-index: 3;
          width: 52px;
        }

        .home-glass-page .mobile-toggle-btn {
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
          .home-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .home-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .home-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .home-glass-page .carousel-item img {
            height: 400px;
          }

          .home-glass-page h5.Imagen-carrusel-1 {
            font-size: 1.15rem;
          }

          .home-glass-page p.Imagen-carrusel-1 {
            font-size: 0.85rem;
          }
        }
      `}</style>

      <div className="home-glass-page">
        <div className="main-container">
          <aside className={`sidebar ${menuAbierto ? "show" : ""}`} id="sidebarMenu">
            <div className="sidebar-header">
              <h2>Servicios</h2>
            </div>

            {tienePermiso("productos.view_productos") && (
              <Link to="/correo" onClick={() => setMenuAbierto(false)}>
                <i className="fad fa-at" style={{ color: "#e83e8c" }} /> Confirmar reparación
              </Link>
            )}

            {tienePermiso("productos.view_productos") && (
              <Link to="/seguimiento-crud" onClick={() => setMenuAbierto(false)}>
                <i className="fad fa-exchange-alt" style={{ color: "#20c997" }} /> Seguimiento Crud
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
              <i className="fad fa-percentage" style={{ color: "#ef4444" }} /> Ofertas
            </Link>
            <Link to="/historial-arriendo" onClick={() => setMenuAbierto(false)}>
              <i className="fad fa-history" style={{ color: "#ff00ea" }} /> Historial de arriendo
            </Link>
            <Link to="/productos" onClick={() => setMenuAbierto(false)}>
              <i className="fad fa-bags-shopping" style={{ color: "#81d96b" }} /> Productos
            </Link>
            <Link to="/historial-reparacion" onClick={() => setMenuAbierto(false)}>
              <i className="fad fa-history" style={{ color: "#00f2ff" }} /> Historial de reparación
            </Link>
            <Link to="/seguimiento" onClick={() => setMenuAbierto(false)}>
              <i className="fad fa-search-location" style={{ color: "#20c997" }} /> Seguimiento
            </Link>
          </aside>

          <main className="dashboard-main">
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMenuAbierto((prev) => !prev)}
            >
              <i className="fas fa-bars" /> Menú de servicios
            </button>

            <div className="carrusel">
              <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-indicators">
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="0"
                    className="active"
                    aria-current="true"
                    aria-label="Slide 1"
                  />
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="1"
                    aria-label="Slide 2"
                  />
                  <button
                    type="button"
                    data-bs-target="#carouselExampleCaptions"
                    data-bs-slide-to="2"
                    aria-label="Slide 3"
                  />
                </div>

                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img
                      src="/imagenes/Fabrica.jpg"
                      className="d-block w-100"
                      alt="Fabrica San Diego"
                    />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className="Imagen-carrusel-1">La Fábrica San Diego</h5>
                      <p className="Imagen-carrusel-1">
                        Dedicada a la fabricación de bicicletas desde hace más de 30 años
                      </p>
                    </div>
                  </div>

                  <div className="carousel-item">
                    <img
                      src="/imagenes/Fabrica2.jpg"
                      className="d-block w-100"
                      alt="Oferta de Bicicletas"
                    />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className="Imagen-carrusel-1">Amplia Variedad de Bicicletas</h5>
                      <p className="Imagen-carrusel-1">
                        Bicicletas para adultos, niños, paseo, montaña y ciclismo
                      </p>
                    </div>
                  </div>

                  <div className="carousel-item">
                    <img
                      src="/imagenes/Fabrica3.jpg"
                      className="d-block w-100"
                      alt="Servicio de Reparación"
                    />
                    <div className="carousel-caption d-none d-md-block">
                      <h5 className="Imagen-carrusel-1">Servicio de Reparación</h5>
                      <p className="Imagen-carrusel-1">
                        Reparación de todo tipo de bicicletas
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  className="carousel-control-prev"
                  type="button"
                  data-bs-target="#carouselExampleCaptions"
                  data-bs-slide="prev"
                >
                  <span className="carousel-control-prev-icon" aria-hidden="true" />
                  <span className="visually-hidden">Previous</span>
                </button>
                <button
                  className="carousel-control-next"
                  type="button"
                  data-bs-target="#carouselExampleCaptions"
                  data-bs-slide="next"
                >
                  <span className="carousel-control-next-icon" aria-hidden="true" />
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}