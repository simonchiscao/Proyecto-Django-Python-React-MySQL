import { useEffect, useState, type SyntheticEvent } from "react";
import { Link, NavLink } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ProductoInventario {
  id: number;
  nombreProductoReparación: string;
  descripciónProductoReparación: string;
  precioProductoReparación: number | string;
  cantidadEnStock: number | string;
  fechaCreación: string;
}

interface RespuestaInventario {
  inventario?: ProductoInventario[];
  preguntas?: ProductoInventario[];
  items?: ProductoInventario[];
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

export function InventarioStock() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [usuario, setUsuario] = useState<string>("Usuario");

  const [productos, setProductos] = useState<ProductoInventario[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [terminoAplicado, setTerminoAplicado] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<RespuestaSesion>("/api/auth/sesion/")
      .then((sesion) => {
        setPermisos(sesion.user?.permissions ?? []);
        setEsSuperuser(Boolean(sesion.user?.is_superuser));
        if (sesion.user?.username) {
          setUsuario(sesion.user.username);
        }
      })
      .catch(() => {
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

  const cargarInventario = async (query = "") => {
    setCargando(true);
    setError(null);
    try {
      const endpoint = query.trim()
        ? `/api/inventario/?buscar=${encodeURIComponent(query.trim())}`
        : "/api/inventario/";
      const data = await apiRequest<RespuestaInventario | ProductoInventario[]>(endpoint);

      if (Array.isArray(data)) {
        setProductos(data);
      } else {
        setProductos(data.inventario ?? data.preguntas ?? data.items ?? []);
      }
    } catch (err) {
      setError((err as Error).message || "No se pudo cargar el inventario");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarInventario("");
  }, []);

  const handleBuscar = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTerminoAplicado(busqueda);
    await cargarInventario(busqueda);
  };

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
      await apiRequest(`/api/inventario/${id}/eliminar/`, {
        method: "POST",
      });

      setProductos((prev) => prev.filter((item) => item.id !== id));

      await Swal.fire({
        title: "Se ha realizado la siguiente acción",
        text: "Producto de inventario eliminado correctamente.",
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo eliminar el producto del inventario",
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
        .inventario-glass-page {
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

        .inventario-glass-page * {
          box-sizing: border-box;
        }

        .inventario-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 64px);
          width: 100%;
        }

        /* Sidebar SaaS Profesional */
        .inventario-glass-page .sidebar {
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

        .inventario-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.25rem 0.5rem 1rem 0.5rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .inventario-glass-page .sidebar-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .inventario-glass-page .sidebar-pill {
          width: 4px;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(180deg, #f97316, #fb923c);
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.6);
        }

        .inventario-glass-page .sidebar h2 {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #f1f5f9;
          margin: 0;
        }

        .inventario-glass-page .sidebar-badge-env {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          background: rgba(249, 115, 22, 0.14);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.25);
        }

        .inventario-glass-page .sidebar-scroll {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          overflow-y: auto;
          padding-right: 2px;
        }

        .inventario-glass-page .nav-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .inventario-glass-page .nav-group-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          padding: 0 0.65rem;
          margin-bottom: 0.25rem;
        }

        .inventario-glass-page .nav-item-link {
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

        .inventario-glass-page .nav-icon-box {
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

        .inventario-glass-page .nav-item-link:hover {
          color: #f8fafc;
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.06);
          text-decoration: none;
        }

        .inventario-glass-page .nav-item-link:hover .nav-icon-box {
          transform: scale(1.06);
        }

        .inventario-glass-page .nav-item-link.active {
          color: #ffffff;
          font-weight: 600;
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.03) 100%);
          border-color: rgba(249, 115, 22, 0.28);
        }

        .inventario-glass-page .nav-item-link.active::before {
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
        .inventario-glass-page .sidebar-footer {
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--glass-border);
        }

        .inventario-glass-page .user-card {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.6rem 0.7rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .inventario-glass-page .user-avatar {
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

        .inventario-glass-page .user-info {
          min-width: 0;
          flex: 1;
        }

        .inventario-glass-page .user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #f8fafc;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }

        .inventario-glass-page .user-role {
          font-size: 0.72rem;
          color: #94a3b8;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .inventario-glass-page .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }

        /* Área principal y Panel de Inventario */
        .inventario-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          min-width: 0;
        }

        .inventario-glass-page .inv-panel {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 22px;
          padding: 2rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
        }

        .inventario-glass-page .inv-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }

        .inventario-glass-page .inv-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .inventario-glass-page .inv-badge-icon {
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

        .inventario-glass-page .inv-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .inventario-glass-page .inv-title-group p {
          font-size: 0.88rem;
          color: #cbd5e1;
          margin: 0.15rem 0 0 0;
        }

        .inventario-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        /* Buscador */
        .inventario-glass-page .search-bar-form {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .inventario-glass-page .search-input-wrap {
          position: relative;
          flex: 1;
          min-width: 240px;
        }

        .inventario-glass-page .search-input-wrap i {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .inventario-glass-page .search-input {
          width: 100%;
          padding: 0.78rem 1rem 0.78rem 2.65rem;
          background: var(--input-bg);
          border: 1px solid var(--input-border);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.94rem;
          outline: none;
          transition: all 0.2s ease;
        }

        .inventario-glass-page .search-input::placeholder {
          color: #94a3b8;
        }

        .inventario-glass-page .search-input:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .inventario-glass-page .btn-search {
          padding: 0.78rem 1.4rem;
          font-size: 0.94rem;
          font-weight: 700;
          color: #ffffff;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          border: none;
          border-radius: 12px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .inventario-glass-page .btn-search:hover {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        /* Tabla Glassmorphism */
        .inventario-glass-page .mb-inv-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--text-main);
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 16px;
          overflow: hidden;
        }

        .inventario-glass-page .mb-inv-table thead th {
          background: rgba(30, 41, 59, 0.92);
          color: #f8fafc;
          font-weight: 700;
          font-size: 0.88rem;
          padding: 0.95rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          white-space: nowrap;
        }

        .inventario-glass-page .mb-inv-table tbody td {
          padding: 0.95rem 1rem;
          color: #e2e8f0;
          font-size: 0.92rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
        }

        .inventario-glass-page .mb-inv-table tbody tr:last-child td {
          border-bottom: none;
        }

        .inventario-glass-page .mb-inv-table tbody tr:hover td {
          background: rgba(255, 255, 255, 0.04);
        }

        .inventario-glass-page .stock-pill {
          display: inline-block;
          padding: 0.25rem 0.65rem;
          border-radius: 999px;
          font-size: 0.82rem;
          font-weight: 700;
          background: rgba(56, 189, 248, 0.14);
          color: #38bdf8;
          border: 1px solid rgba(56, 189, 248, 0.3);
        }

        .inventario-glass-page .action-icon-btn {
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

        .inventario-glass-page .action-edit {
          background: rgba(249, 115, 22, 0.16);
          color: #fdba74;
        }

        .inventario-glass-page .action-edit:hover {
          background: var(--primary);
          color: #ffffff;
          text-decoration: none;
          transform: translateY(-1px);
        }

        .inventario-glass-page .action-delete {
          background: rgba(239, 68, 68, 0.16);
          color: #fca5a5;
        }

        .inventario-glass-page .action-delete:hover {
          background: #ef4444;
          color: #ffffff;
          text-decoration: none;
          transform: translateY(-1px);
        }

        .inventario-glass-page .empty-inv {
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.35);
          color: #fed7aa;
          border-radius: 14px;
          padding: 1.25rem;
          text-align: center;
          font-weight: 600;
        }

        .inventario-glass-page .mobile-toggle-btn {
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
          .inventario-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .inventario-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .inventario-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .inventario-glass-page .inv-panel {
            padding: 1.35rem;
          }
        }
      `}</style>

      <div className="inventario-glass-page">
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

            <section className="inv-panel">
              <div className="inv-header">
                <div className="inv-title-group">
                  <div className="inv-badge-icon">
                    <i className="fas fa-boxes" />
                  </div>
                  <div>
                    <h1>Inventario de Repuestos</h1>
                    <p>Consulta, busca, actualiza o elimina el stock de insumos de reparación</p>
                  </div>
                </div>
                <span className="brand-pill">MisterBikes</span>
              </div>

              <form onSubmit={handleBuscar} className="search-bar-form">
                <div className="search-input-wrap">
                  <i className="fas fa-search" />
                  <input
                    className="search-input"
                    name="buscar"
                    type="text"
                    placeholder="Buscar producto por nombre o descripción..."
                    value={busqueda}
                    onChange={(e) => {
                      const valor = e.target.value;
                      setBusqueda(valor);
                      if (valor.trim() === "" && terminoAplicado !== "") {
                        setTerminoAplicado("");
                        void cargarInventario("");
                      }
                    }}
                  />
                </div>
                <button className="btn-search" type="submit">
                  <i className="fas fa-search" /> Buscar
                </button>
              </form>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {cargando ? (
                <div className="empty-inv">Cargando inventario...</div>
              ) : productos.length > 0 ? (
                <div className="table-responsive">
                  <table className="mb-inv-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Fecha de creación</th>
                        <th className="text-center">Modificar</th>
                        <th className="text-center">Eliminar</th>
                      </tr>
                    </thead>
                    <tbody>
                      {productos.map((p) => (
                        <tr key={p.id}>
                          <td className="fw-semibold">{p.nombreProductoReparación}</td>
                          <td>{p.descripciónProductoReparación}</td>
                          <td>${p.precioProductoReparación}</td>
                          <td>
                            <span className="stock-pill">{p.cantidadEnStock} unid.</span>
                          </td>
                          <td>{p.fechaCreación}</td>
                          <td className="text-center">
                            <Link
                              to={`/inventario/actualizar/${p.id}`}
                              className="action-icon-btn action-edit"
                              title="Modificar producto de inventario"
                            >
                              <i className="far fa-edit" />
                            </Link>
                          </td>
                          <td className="text-center">
                            <button
                              type="button"
                              className="action-icon-btn action-delete"
                              onClick={() => void handleEliminar(p.id)}
                              title="Eliminar producto de inventario"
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
                <div className="empty-inv" role="alert">
                  <i className="fas fa-info-circle me-1" />
                  <strong>Sin stock disponible</strong>
                </div>
              )}
            </section>
          </main>
        </div>
      </div>
    </>
  );
}