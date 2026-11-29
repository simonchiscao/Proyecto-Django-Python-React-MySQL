import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ItemCarrito {
  producto_id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  subtotal?: number;
}

interface RespuestaCarrito {
  items?: ItemCarrito[];
  carrito?: ItemCarrito[] | Record<string, ItemCarrito>;
  total?: number;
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

export function CarritoCompra() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [autenticado, setAutenticado] = useState<boolean | null>(null);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [usuario, setUsuario] = useState<string>("Usuario");

  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

  const tienePermisosAdmin =
    tienePermiso("productos.view_productos") ||
    tienePermiso("productos.add_producto") ||
    tienePermiso("productos.add_Promociones") ||
    tienePermiso("ofertas.add_ofertas");

  const cargarDatosCarrito = async () => {
    setCargando(true);
    setError(null);

    try {
      const sesion = await apiRequest<RespuestaSesion>("/api/auth/sesion/");
      const estaLogueado = Boolean(sesion.authenticated ?? sesion.is_authenticated);
      setAutenticado(estaLogueado);
      setPermisos(sesion.user?.permissions ?? []);
      setEsSuperuser(Boolean(sesion.user?.is_superuser));
      if (sesion.user?.username) {
        setUsuario(sesion.user.username);
      }

      if (!estaLogueado) {
        setItems([]);
        setTotal(0);
        return;
      }

      const data = await apiRequest<RespuestaCarrito>("/api/carrito/");
      const rawLista = data.items ?? data.carrito ?? [];
      const lista: ItemCarrito[] = Array.isArray(rawLista)
        ? rawLista
        : rawLista && typeof rawLista === "object"
          ? Object.values(rawLista)
          : [];

      setItems(lista);

      const calculado =
        typeof data.total === "number"
          ? data.total
          : lista.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
      setTotal(calculado);
    } catch (err) {
      setError((err as Error).message || "No se pudo cargar el carrito");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarDatosCarrito();
  }, []);

  const actualizarCantidad = async (
    productoId: number,
    accion: "sumar" | "restar" | "eliminar"
  ) => {
    const endpointMap = {
      sumar: `/api/carrito/sumar/${productoId}/`,
      restar: `/api/carrito/restar/${productoId}/`,
      eliminar: `/api/carrito/eliminar/${productoId}/`,
    };

    try {
      await apiRequest(endpointMap[accion], { method: "POST" });
      await cargarDatosCarrito();
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo actualizar el carrito",
        icon: "error",
      });
    }
  };

  const limpiarCarrito = async () => {
    try {
      await apiRequest("/api/carrito/limpiar/", { method: "POST" });
      await cargarDatosCarrito();
      await Swal.fire({
        title: "Carrito vacío",
        text: "Se eliminaron todos los productos del carrito.",
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo limpiar el carrito",
        icon: "error",
      });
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
        .carrito-glass-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0b1120;
          --bg-secondary: #1e293b;
          --sidebar-bg: #0f172a;
          --glass-bg: rgba(15, 23, 42, 0.78);
          --glass-border: rgba(255, 255, 255, 0.08);
          --text-main: #f8fafc;
          --text-muted: #94a3b8;
          min-height: 100vh;
          background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.09), transparent 45%), var(--bg-main);
          color: var(--text-main);
          overflow-x: hidden;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .carrito-glass-page * {
          box-sizing: border-box;
        }

        .carrito-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 64px);
          width: 100%;
        }

        /* Sidebar SaaS Profesional */
        .carrito-glass-page .sidebar {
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

        .carrito-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.25rem 0.5rem 1rem 0.5rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .carrito-glass-page .sidebar-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .carrito-glass-page .sidebar-pill {
          width: 4px;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(180deg, #f97316, #fb923c);
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.6);
        }

        .carrito-glass-page .sidebar h2 {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #f1f5f9;
          margin: 0;
        }

        .carrito-glass-page .sidebar-badge-env {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          background: rgba(249, 115, 22, 0.14);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.25);
        }

        .carrito-glass-page .sidebar-scroll {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          overflow-y: auto;
          padding-right: 2px;
        }

        .carrito-glass-page .nav-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .carrito-glass-page .nav-group-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          padding: 0 0.65rem;
          margin-bottom: 0.25rem;
        }

        .carrito-glass-page .nav-item-link {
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

        .carrito-glass-page .nav-icon-box {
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

        .carrito-glass-page .nav-item-link:hover {
          color: #f8fafc;
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.06);
          text-decoration: none;
        }

        .carrito-glass-page .nav-item-link:hover .nav-icon-box {
          transform: scale(1.06);
        }

        .carrito-glass-page .nav-item-link.active {
          color: #ffffff;
          font-weight: 600;
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.03) 100%);
          border-color: rgba(249, 115, 22, 0.28);
        }

        .carrito-glass-page .nav-item-link.active::before {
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
        .carrito-glass-page .sidebar-footer {
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--glass-border);
        }

        .carrito-glass-page .user-card {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.6rem 0.7rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .carrito-glass-page .user-avatar {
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

        .carrito-glass-page .user-info {
          min-width: 0;
          flex: 1;
        }

        .carrito-glass-page .user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #f8fafc;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }

        .carrito-glass-page .user-role {
          font-size: 0.72rem;
          color: #94a3b8;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .carrito-glass-page .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }

        /* Área principal y Carrito */
        .carrito-glass-page .cart-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .carrito-glass-page .carro {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 22px;
          padding: 2rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
        }

        .carrito-glass-page .cart-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }

        .carrito-glass-page .cart-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .carrito-glass-page .cart-badge-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), #fb923c);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.15rem;
          box-shadow: 0 8px 20px -4px rgba(249, 115, 22, 0.45);
        }

        .carrito-glass-page .cart-title-group h1 {
          font-size: 1.55rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .carrito-glass-page .cart-title-group p {
          font-size: 0.88rem;
          color: #cbd5e1;
          margin: 0.15rem 0 0 0;
        }

        .carrito-glass-page .brand-pill {
          font-size: 0.82rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.4rem 0.85rem;
          border-radius: 999px;
        }

        .carrito-glass-page .carro table {
          color: var(--text-main) !important;
          border-color: rgba(255, 255, 255, 0.14) !important;
        }

        .carrito-glass-page .carro thead th {
          background: rgba(30, 41, 59, 0.9) !important;
          color: #f8fafc !important;
          border-color: rgba(255, 255, 255, 0.14) !important;
          font-weight: 700;
        }

        .carrito-glass-page .carro tbody td {
          background: rgba(15, 23, 42, 0.45) !important;
          color: #cbd5e1 !important;
          border-color: rgba(255, 255, 255, 0.14) !important;
          vertical-align: middle;
        }

        .carrito-glass-page .guest-box {
          text-align: center;
          padding: 2.5rem 1.5rem;
          background: rgba(30, 41, 59, 0.55);
          border: 1px dashed rgba(255, 255, 255, 0.22);
          border-radius: 16px;
        }

        .carrito-glass-page .guest-box i {
          font-size: 2.25rem;
          color: var(--primary);
          margin-bottom: 0.85rem;
        }

        .carrito-glass-page .guest-box h3 {
          font-size: 1.25rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.4rem;
        }

        .carrito-glass-page .guest-box p {
          color: #cbd5e1;
          font-size: 0.92rem;
          margin-bottom: 1.25rem;
        }

        .carrito-glass-page .btn-mister {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.72rem 1.4rem;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff !important;
          font-weight: 700;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .carrito-glass-page .btn-mister:hover {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
        }

        .carrito-glass-page .mobile-toggle-btn {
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
          .carrito-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .carrito-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .carrito-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .carrito-glass-page .carro {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="carrito-glass-page">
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

          <main className="cart-main">
            <button
              type="button"
              className="mobile-toggle-btn"
              onClick={() => setMenuAbierto((prev) => !prev)}
            >
              <i className="fas fa-bars" /> Menú de servicios
            </button>

            <section className="carro">
              <div className="cart-top">
                <div className="cart-title-group">
                  <div className="cart-badge-icon">
                    <i className="fas fa-shopping-cart" />
                  </div>
                  <div>
                    <h1>Tu Carrito</h1>
                    <p>Revisa tus productos, cantidades y resumen antes de continuar</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes Store</span>
              </div>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {cargando ? (
                <div className="guest-box">
                  <p className="mb-0">Cargando sesión y carrito...</p>
                </div>
              ) : autenticado ? (
                items.length > 0 ? (
                  <div>
                    <div className="table-responsive">
                      <table className="table table-bordered">
                        <thead>
                          <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th className="text-center">Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((item) => (
                            <tr key={item.producto_id}>
                              <td>{item.nombre}</td>
                              <td>${item.precio}</td>
                              <td>{item.cantidad}</td>
                              <td>${item.subtotal ?? item.precio * item.cantidad}</td>
                              <td className="text-center">
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-light me-1"
                                  onClick={() => void actualizarCantidad(item.producto_id, "restar")}
                                >
                                  -
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-light me-1"
                                  onClick={() => void actualizarCantidad(item.producto_id, "sumar")}
                                >
                                  +
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-outline-danger"
                                  onClick={() => void actualizarCantidad(item.producto_id, "eliminar")}
                                >
                                  <i className="far fa-trash-alt" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mt-3">
                      <h4 className="mb-0 text-white">Total: ${total}</h4>
                      <button
                        type="button"
                        className="btn btn-outline-warning"
                        onClick={() => void limpiarCarrito()}
                      >
                        Vaciar carrito
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="guest-box">
                    <i className="fas fa-shopping-basket" />
                    <h3>Tu carrito está vacío</h3>
                    <p>Explora el catálogo y agrega productos para verlos aquí.</p>
                    <Link to="/productos" className="btn-mister">
                      <i className="fas fa-store" /> Ir a productos
                    </Link>
                  </div>
                )
              ) : (
                <div className="guest-box">
                  <i className="fas fa-user-lock" />
                  <h3>Inicia sesión para gestionar tu compra</h3>
                  <p>
                    Accede con tu cuenta de MisterBikes para ver y confirmar los artículos de tu
                    carrito.
                  </p>
                  <Link to="/login" className="btn-mister">
                    <i className="fas fa-sign-in-alt" /> Iniciar sesión para comprar
                  </Link>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}