import { useEffect, useState, type SyntheticEvent } from "react";
import { Link, NavLink } from "react-router-dom";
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
  user?: {
    username?: string;
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

export function ListarProducto() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [usuario, setUsuario] = useState<string>("Usuario");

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
        setPermisos(sesion.user?.permissions ?? []);
        setEsSuperuser(Boolean(sesion.user?.is_superuser));
        if (sesion.user?.username) {
          setUsuario(sesion.user.username);
        }
      })
      .catch(() => {
        setAutenticado(false);
        setPermisos([]);
        setEsSuperuser(false);
      });
  }, []);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

  const tienePermisosAdmin =
    tienePermiso("productos.view_productos") ||
    tienePermiso("productos.add_producto") ||
    tienePermiso("productos.add_Promociones") ||
    tienePermiso("ofertas.add_ofertas");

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
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />

      <style>{`
        .listado-prod-glass-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0b1120;
          --bg-secondary: #1e293b;
          --sidebar-bg: #0f172a;
          --glass-bg: rgba(15, 23, 42, 0.78);
          --glass-border: rgba(255, 255, 255, 0.08);
          --input-bg: rgba(255, 255, 255, 0.08);
          --input-border: rgba(255, 255, 255, 0.2);
          --text-main: #f8fafc;
          --text-muted: #94a3b8;
          min-height: 100vh;
          background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.09), transparent 45%), var(--bg-main);
          color: var(--text-main);
          overflow-x: hidden;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .listado-prod-glass-page * {
          box-sizing: border-box;
        }

        .listado-prod-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 64px);
          width: 100%;
        }

        /* Sidebar SaaS Profesional */
        .listado-prod-glass-page .sidebar {
          width: 276px;
          min-width: 276px;
          background: linear-gradient(180deg, #0f172a 0%, #0b1120 100%);
          border-right: 1px solid var(--glass-border);
          color: var(--text-main);
          display: flex;
          flex-direction: column;
          padding: 1.25rem 0.9rem;
          transition: transform 0.25s ease;
        }

        .listado-prod-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.25rem 0.5rem 1rem 0.5rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .listado-prod-glass-page .sidebar-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .listado-prod-glass-page .sidebar-pill {
          width: 4px;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(180deg, #f97316, #fb923c);
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.6);
        }

        .listado-prod-glass-page .sidebar h2 {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #f1f5f9;
          margin: 0;
        }

        .listado-prod-glass-page .sidebar-badge-env {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          background: rgba(249, 115, 22, 0.14);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.25);
        }

        .listado-prod-glass-page .sidebar-scroll {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          overflow-y: auto;
          padding-right: 2px;
        }

        .listado-prod-glass-page .nav-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .listado-prod-glass-page .nav-group-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          padding: 0 0.65rem;
          margin-bottom: 0.25rem;
        }

        .listado-prod-glass-page .nav-item-link {
          position: relative;
          color: var(--text-muted);
          text-decoration: none;
          padding: 0.55rem 0.7rem;
          border-radius: 10px;
          font-size: 0.875rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 1px solid transparent;
          transition: all 0.18s ease;
        }

        .listado-prod-glass-page .nav-icon-box {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          flex-shrink: 0;
          transition: transform 0.18s ease, background 0.18s ease;
        }

        .listado-prod-glass-page .nav-item-link:hover {
          color: #f8fafc;
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.06);
          text-decoration: none;
        }

        .listado-prod-glass-page .nav-item-link:hover .nav-icon-box {
          transform: scale(1.06);
        }

        .listado-prod-glass-page .nav-item-link.active {
          color: #ffffff;
          font-weight: 600;
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.03) 100%);
          border-color: rgba(249, 115, 22, 0.28);
        }

        .listado-prod-glass-page .nav-item-link.active::before {
          content: "";
          position: absolute;
          left: -1px;
          top: 20%;
          bottom: 20%;
          width: 3px;
          border-radius: 0 4px 4px 0;
          background: #f97316;
        }

        /* Paleta armónica para cajas de íconos */
        .icon-orange { background: rgba(249, 115, 22, 0.14); color: #fb923c; }
        .icon-purple { background: rgba(192, 132, 252, 0.14); color: #c084fc; }
        .icon-amber  { background: rgba(245, 158, 11, 0.14); color: #fbbf24; }
        .icon-rose   { background: rgba(244, 63, 94, 0.14);  color: #fb7185; }
        .icon-emerald{ background: rgba(16, 185, 129, 0.14); color: #34d399; }
        .icon-sky    { background: rgba(56, 189, 248, 0.14); color: #38bdf8; }
        .icon-teal   { background: rgba(20, 184, 166, 0.14); color: #2dd4bf; }

        /* Pie del sidebar */
        .listado-prod-glass-page .sidebar-footer {
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--glass-border);
        }

        .listado-prod-glass-page .user-card {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.6rem 0.7rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .listado-prod-glass-page .user-avatar {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #ffffff;
          font-weight: 800;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        .listado-prod-glass-page .user-info {
          min-width: 0;
          flex: 1;
        }

        .listado-prod-glass-page .user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #f8fafc;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }

        .listado-prod-glass-page .user-role {
          font-size: 0.72rem;
          color: #94a3b8;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .listado-prod-glass-page .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }

        /* Área principal y Catálogo */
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
          border: 1px solid rgba(255, 255, 255, 0.14);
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
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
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
          color: #cbd5e1;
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
          border: 1px solid rgba(255, 255, 255, 0.14);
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
          border: 1px solid rgba(255, 255, 255, 0.14);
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
          color: #cbd5e1;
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
          background: var(--sidebar-bg);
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
              <div className="sidebar-title-wrap">
                <span className="sidebar-pill" />
                <h2>Servicios</h2>
              </div>
              <span className="sidebar-badge-env">Panel</span>
            </div>

            <div className="sidebar-scroll">
              {/* Grupo 1: Operación Principal */}
              <div className="nav-group">
                <span className="nav-group-label">Operación</span>

                <NavLink
                  to="/home"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-sky">
                    <i className="fas fa-home" />
                  </span>
                  <span>Home</span>
                </NavLink>

                <NavLink
                  to="/arrendar"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-orange">
                    <i className="fas fa-bicycle" />
                  </span>
                  <span>Arriendo de bicicletas</span>
                </NavLink>

                <NavLink
                  to="/reparacion"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-purple">
                    <i className="fas fa-tools" />
                  </span>
                  <span>Reparaciones</span>
                </NavLink>

                <NavLink
                  to="/seguimiento"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-teal">
                    <i className="fas fa-search-location" />
                  </span>
                  <span>Seguimiento</span>
                </NavLink>
              </div>

              {/* Grupo 2: Catálogo y Beneficios */}
              <div className="nav-group">
                <span className="nav-group-label">Tienda y Beneficios</span>

                <NavLink
                  to="/productos"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-emerald">
                    <i className="fas fa-shopping-bag" />
                  </span>
                  <span>Productos</span>
                </NavLink>

                <NavLink
                  to="/promociones"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-amber">
                    <i className="fas fa-fire" />
                  </span>
                  <span>Promociones</span>
                </NavLink>

                <NavLink
                  to="/ofertas"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-rose">
                    <i className="fas fa-percentage" />
                  </span>
                  <span>Ofertas</span>
                </NavLink>
              </div>

              {/* Grupo 3: Registros */}
              <div className="nav-group">
                <span className="nav-group-label">Registros</span>

                <NavLink
                  to="/historial-arriendo"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-purple">
                    <i className="fas fa-history" />
                  </span>
                  <span>Historial de arriendo</span>
                </NavLink>

                <NavLink
                  to="/historial-reparacion"
                  className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                  onClick={() => setMenuAbierto(false)}
                >
                  <span className="nav-icon-box icon-sky">
                    <i className="fas fa-history" />
                  </span>
                  <span>Historial de reparación</span>
                </NavLink>
              </div>

              {/* Grupo 4: Administración (solo visible según permisos) */}
              {tienePermisosAdmin && (
                <div className="nav-group">
                  <span className="nav-group-label">Administración</span>

                  {tienePermiso("productos.view_productos") && (
                    <NavLink
                      to="/correo"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-rose">
                        <i className="fas fa-at" />
                      </span>
                      <span>Confirmar reparación</span>
                    </NavLink>
                  )}

                  {tienePermiso("productos.view_productos") && (
                    <NavLink
                      to="/seguimiento-crud"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-teal">
                        <i className="fas fa-exchange-alt" />
                      </span>
                      <span>Seguimiento Crud</span>
                    </NavLink>
                  )}

                  {tienePermiso("productos.add_producto") && (
                    <NavLink
                      to="/productos/agregar"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-emerald">
                        <i className="far fa-plus-circle" />
                      </span>
                      <span>Agregar producto</span>
                    </NavLink>
                  )}

                  {tienePermiso("productos.add_Promociones") && (
                    <NavLink
                      to="/promociones/agregar"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-amber">
                        <i className="far fa-plus-circle" />
                      </span>
                      <span>Agregar Promociones</span>
                    </NavLink>
                  )}

                  {tienePermiso("ofertas.add_ofertas") && (
                    <NavLink
                      to="/ofertas/agregar"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-rose">
                        <i className="far fa-plus-circle" />
                      </span>
                      <span>Agregar ofertas</span>
                    </NavLink>
                  )}

                  {tienePermiso("ofertas.add_ofertas") && (
                    <NavLink
                      to="/inventario"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-sky">
                        <i className="fas fa-boxes" />
                      </span>
                      <span>Inventario</span>
                    </NavLink>
                  )}

                  {tienePermiso("productos.add_producto") && (
                    <NavLink
                      to="/inventario/agregar"
                      className={({ isActive }) => `nav-item-link ${isActive ? "active" : ""}`}
                      onClick={() => setMenuAbierto(false)}
                    >
                      <span className="nav-icon-box icon-emerald">
                        <i className="far fa-plus-circle" />
                      </span>
                      <span>Agregar Inventario</span>
                    </NavLink>
                  )}
                </div>
              )}
            </div>

            <div className="sidebar-footer">
              <div className="user-card">
                <div className="user-avatar">{usuario.slice(0, 2)}</div>
                <div className="user-info">
                  <p className="user-name">{usuario}</p>
                  <p className="user-role">
                    <span className="status-dot" />
                    {esSuperuser ? "Administrador" : "Cuenta activa"}
                  </p>
                </div>
              </div>
            </div>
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