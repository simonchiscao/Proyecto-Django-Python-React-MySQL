import { useEffect, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ProductoItem {
  id: number;
  nombreProducto: string;
  descripciónProducto: string;
  precioProducto: number | string;
  imagenProducto?: string;
  imagenProducto_url?: string;
}

interface RespuestaProductos {
  productos?: ProductoItem[];
  preguntas?: ProductoItem[];
  items?: ProductoItem[];
}

interface RespuestaSesion {
  authenticated?: boolean;
  is_authenticated?: boolean;
}

export function ListadoProducto() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [productos, setProductos] = useState<ProductoItem[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [terminoAplicado, setTerminoAplicado] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [agregandoId, setAgregandoId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<RespuestaSesion>("/api/auth/sesion/")
      .then((sesion) => {
        setAutenticado(Boolean(sesion.authenticated ?? sesion.is_authenticated));
      })
      .catch(() => {
        setAutenticado(false);
      });
  }, []);

  const cargarProductos = async (query = "") => {
    setCargando(true);
    setError(null);
    try {
      const endpoint = query.trim()
        ? `/api/productos/?buscar=${encodeURIComponent(query.trim())}`
        : "/api/productos/";
      const data = await apiRequest<RespuestaProductos | ProductoItem[]>(endpoint);

      if (Array.isArray(data)) {
        setProductos(data);
      } else {
        setProductos(data.productos ?? data.preguntas ?? data.items ?? []);
      }
    } catch (err) {
      setError((err as Error).message || "No se pudieron cargar los productos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarProductos("");
  }, []);

  const handleBuscar = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTerminoAplicado(busqueda);
    await cargarProductos(busqueda);
  };

  const handleAgregarCarrito = async (product: ProductoItem) => {
    setAgregandoId(product.id);
    try {
      await apiRequest(`/api/carrito/agregar/${product.id}/`, {
        method: "POST",
      });
      await Swal.fire({
        title: "Agregado al carrito",
        text: `${product.nombreProducto} se agregó al carrito.`,
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo agregar el producto al carrito",
        icon: "error",
      });
    } finally {
      setAgregandoId(null);
    }
  };

  return (
    <>
      <style>{`
        .listado-prod-glass-page {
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

        .listado-prod-glass-page * {
          box-sizing: border-box;
        }

        .listado-prod-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .listado-prod-glass-page .sidebar {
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

        .listado-prod-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .listado-prod-glass-page .sidebar h2 {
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

        .listado-prod-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .listado-prod-glass-page .sidebar a {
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

        .listado-prod-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .listado-prod-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

        .listado-prod-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .listado-prod-glass-page .catalog-panel {
          width: 100%;
          max-width: 1260px;
          margin: 0 auto;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 22px;
          padding: 2rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
        }

        .listado-prod-glass-page .catalog-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .listado-prod-glass-page .catalog-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .listado-prod-glass-page .catalog-badge-icon {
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

        .listado-prod-glass-page .catalog-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .listado-prod-glass-page .catalog-title-group p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0.15rem 0 0 0;
        }

        .listado-prod-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .listado-prod-glass-page .search-box {
          margin-bottom: 1.75rem;
        }

        .listado-prod-glass-page .search-input-group {
          display: flex;
          gap: 0.65rem;
          align-items: center;
          background: rgba(30, 41, 59, 0.65);
          border: 1px solid var(--glass-border);
          border-radius: 14px;
          padding: 0.45rem 0.55rem 0.45rem 1rem;
        }

        .listado-prod-glass-page .search-input-group i.fa-search {
          color: #94a3b8;
          font-size: 0.95rem;
        }

        .listado-prod-glass-page .search-input-group input[type="text"] {
          flex: 1;
          background: transparent;
          border: none;
          color: #ffffff;
          font-size: 0.94rem;
          outline: none;
          padding: 0.35rem 0.25rem;
        }

        .listado-prod-glass-page .search-input-group input[type="text"]::placeholder {
          color: #94a3b8;
        }

        .listado-prod-glass-page .btn-search {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.58rem 1.25rem;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff;
          font-size: 0.9rem;
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 18px -4px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .listado-prod-glass-page .btn-search:hover {
          transform: translateY(-1px);
          box-shadow: 0 12px 22px -4px rgba(249, 115, 22, 0.6);
        }

        .listado-prod-glass-page .product-card {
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

        .listado-prod-glass-page .product-card:hover {
          transform: translateY(-4px);
          border-color: rgba(249, 115, 22, 0.45);
          box-shadow: 0 20px 35px -10px rgba(0, 0, 0, 0.65);
        }

        .listado-prod-glass-page .product-card img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
        }

        .listado-prod-glass-page .product-card .card-body {
          padding: 1.1rem 1.2rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
        }

        .listado-prod-glass-page .product-card .card-title {
          color: #ffffff;
          font-size: 1.05rem;
          font-weight: 700;
          text-align: center;
          margin: 0;
        }

        .listado-prod-glass-page .product-card .card-text {
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.45;
          margin: 0;
        }

        .listado-prod-glass-page .product-price {
          margin-top: auto;
          padding-top: 0.35rem;
          color: #fdba74 !important;
          font-size: 1.12rem !important;
          font-weight: 800;
          text-align: center;
        }

        .listado-prod-glass-page .product-card .card-footer {
          background: rgba(15, 23, 42, 0.55);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.85rem 1.1rem;
          text-align: center;
        }

        .listado-prod-glass-page .btn-cart-add {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.58rem 0.9rem;
          border-radius: 11px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff !important;
          font-size: 0.86rem;
          font-weight: 700;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 20px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .listado-prod-glass-page .btn-cart-add:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -5px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
          text-decoration: none;
        }

        .listado-prod-glass-page .btn-cart-add:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .listado-prod-glass-page .empty-products {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .listado-prod-glass-page .mobile-toggle-btn {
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
          .listado-prod-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .listado-prod-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .listado-prod-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .listado-prod-glass-page .catalog-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="listado-prod-glass-page">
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

            <section className="catalog-panel">
              <div className="catalog-header">
                <div className="catalog-title-group">
                  <div className="catalog-badge-icon">
                    <i className="fas fa-store" />
                  </div>
                  <div>
                    <h1>Catálogo de Productos</h1>
                    <p>Explora bicicletas, repuestos y accesorios disponibles en MisterBikes</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes</span>
              </div>

              <div className="search-box">
                <form onSubmit={handleBuscar}>
                  <div className="search-input-group">
                    <i className="fas fa-search" />
                    <input
                      name="buscar"
                      type="text"
                      placeholder="Buscar producto..."
                      value={busqueda}
                      onChange={(e) => {
                        const valor = e.target.value;
                        setBusqueda(valor);
                        if (valor.trim() === "" && terminoAplicado !== "") {
                          setTerminoAplicado("");
                          void cargarProductos("");
                        }
                      }}
                    />
                    <button className="btn-search" type="submit">
                      <i className="fas fa-search" /> Buscador
                    </button>
                  </div>
                </form>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {cargando ? (
                <div className="empty-products">Cargando productos...</div>
              ) : productos.length > 0 ? (
                <div className="row g-4">
                  {productos.map((product) => {
                    const imgSrc =
                      product.imagenProducto_url ||
                      product.imagenProducto ||
                      "/imagenes/Fabrica.jpg";

                    return (
                      <div key={product.id} className="col-12 col-sm-6 col-lg-3">
                        <div className="product-card">
                          <img src={imgSrc} alt={product.nombreProducto} />
                          <div className="card-body">
                            <h5 className="card-title">{product.nombreProducto}</h5>
                            <p className="card-text">{product.descripciónProducto}</p>
                            <p className="card-text product-price">${product.precioProducto}</p>
                          </div>
                          <div className="card-footer">
                            {autenticado ? (
                              <button
                                type="button"
                                className="btn-cart-add"
                                disabled={agregandoId === product.id}
                                onClick={() => void handleAgregarCarrito(product)}
                              >
                                <i className="fas fa-cart-plus" />{" "}
                                {agregandoId === product.id
                                  ? "Agregando..."
                                  : "Agregar al carrito"}
                              </button>
                            ) : (
                              <Link to="/login" className="btn-cart-add">
                                <i className="fas fa-sign-in-alt" /> Iniciar sesión para agregar al
                                carrito
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="empty-products" role="alert">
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