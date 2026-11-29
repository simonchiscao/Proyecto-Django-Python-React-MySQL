import { useEffect, useState, type SyntheticEvent } from "react";
import { NavLink } from "react-router-dom";
import Swal from "sweetalert2";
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

interface RespuestaSeguimientoForm {
  mensaje?: string;
  error?: string;
}

export function FormularioSeguimiento() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);
  const [usuarioActivo, setUsuarioActivo] = useState<string>("Usuario");

  const [productoId, setProductoId] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [usuario, setUsuario] = useState("");
  const [seguimiento, setSeguimiento] = useState("");
  const [fechaEstadoSeguimiento, setFechaEstadoSeguimiento] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    apiRequest<RespuestaSesion>("/api/auth/sesion/")
      .then((sesion) => {
        setPermisos(sesion.user?.permissions ?? []);
        setEsSuperuser(Boolean(sesion.user?.is_superuser));
        if (sesion.user?.username) {
          setUsuarioActivo(sesion.user.username);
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

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);

    try {
      const res = await apiRequest<RespuestaSeguimientoForm>("/api/seguimiento/agregar/", {
        method: "POST",
        body: JSON.stringify({
          producto_id: productoId,
          nombre,
          precio: Number(precio),
          cantidad: Number(cantidad),
          usuario,
          seguimiento,
          fechaEstadoSeguimiento,
        }),
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Seguimiento registrado exitosamente.",
        icon: "success",
      });

      setProductoId("");
      setNombre("");
      setPrecio("");
      setCantidad("");
      setUsuario("");
      setSeguimiento("");
      setFechaEstadoSeguimiento("");
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo guardar el seguimiento",
        icon: "error",
      });
    } finally {
      setGuardando(false);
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
        .form-seguimiento-glass-page {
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

        .form-seguimiento-glass-page * {
          box-sizing: border-box;
        }

        .form-seguimiento-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 64px);
          width: 100%;
        }

        /* Sidebar SaaS Profesional */
        .form-seguimiento-glass-page .sidebar {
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

        .form-seguimiento-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.25rem 0.5rem 1rem 0.5rem;
          margin-bottom: 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .form-seguimiento-glass-page .sidebar-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .form-seguimiento-glass-page .sidebar-pill {
          width: 4px;
          height: 18px;
          border-radius: 999px;
          background: linear-gradient(180deg, #f97316, #fb923c);
          box-shadow: 0 0 12px rgba(249, 115, 22, 0.6);
        }

        .form-seguimiento-glass-page .sidebar h2 {
          font-size: 0.95rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: #f1f5f9;
          margin: 0;
        }

        .form-seguimiento-glass-page .sidebar-badge-env {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          background: rgba(249, 115, 22, 0.14);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.25);
        }

        .form-seguimiento-glass-page .sidebar-scroll {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.15rem;
          overflow-y: auto;
          padding-right: 2px;
        }

        .form-seguimiento-glass-page .nav-group {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .form-seguimiento-glass-page .nav-group-label {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #64748b;
          padding: 0 0.65rem;
          margin-bottom: 0.25rem;
        }

        .form-seguimiento-glass-page .nav-item-link {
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

        .form-seguimiento-glass-page .nav-icon-box {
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

        .form-seguimiento-glass-page .nav-item-link:hover {
          color: #f8fafc;
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.06);
          text-decoration: none;
        }

        .form-seguimiento-glass-page .nav-item-link:hover .nav-icon-box {
          transform: scale(1.06);
        }

        .form-seguimiento-glass-page .nav-item-link.active {
          color: #ffffff;
          font-weight: 600;
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.16) 0%, rgba(249, 115, 22, 0.03) 100%);
          border-color: rgba(249, 115, 22, 0.28);
        }

        .form-seguimiento-glass-page .nav-item-link.active::before {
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
        .form-seguimiento-glass-page .sidebar-footer {
          margin-top: 1rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--glass-border);
        }

        .form-seguimiento-glass-page .user-card {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.6rem 0.7rem;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .form-seguimiento-glass-page .user-avatar {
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

        .form-seguimiento-glass-page .user-info {
          min-width: 0;
          flex: 1;
        }

        .form-seguimiento-glass-page .user-name {
          font-size: 0.82rem;
          font-weight: 700;
          color: #f8fafc;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin: 0;
        }

        .form-seguimiento-glass-page .user-role {
          font-size: 0.72rem;
          color: #94a3b8;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .form-seguimiento-glass-page .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #22c55e;
          display: inline-block;
        }

        /* Área principal y Formulario */
        .form-seguimiento-glass-page .page-main {
          flex: 1;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-width: 0;
        }

        .form-seguimiento-glass-page .formulario {
          width: 100%;
          max-width: 660px;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.14);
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

        .form-seguimiento-glass-page .form-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          margin-bottom: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }

        .form-seguimiento-glass-page .form-title-group {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .form-seguimiento-glass-page .form-badge-icon {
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

        .form-seguimiento-glass-page .form-title-group h1 {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin: 0;
        }

        .form-seguimiento-glass-page .form-title-group p {
          font-size: 0.88rem;
          color: #cbd5e1;
          margin: 0.15rem 0 0 0;
        }

        .form-seguimiento-glass-page .brand-pill {
          font-size: 0.8rem;
          font-weight: 700;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.14);
          border: 1px solid rgba(249, 115, 22, 0.35);
          padding: 0.35rem 0.8rem;
          border-radius: 999px;
        }

        .form-seguimiento-glass-page .fields-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem 1.15rem;
        }

        .form-seguimiento-glass-page .field-row {
          margin-bottom: 0;
        }

        .form-seguimiento-glass-page .field-row.full-width {
          grid-column: 1 / -1;
        }

        .form-seguimiento-glass-page .field-row label.field-label {
          display: block;
          font-size: 0.86rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.45rem;
        }

        .form-seguimiento-glass-page .formulario input[type="text"],
        .form-seguimiento-glass-page .formulario input[type="number"],
        .form-seguimiento-glass-page .formulario input[type="date"],
        .form-seguimiento-glass-page .formulario select,
        .form-seguimiento-glass-page .formulario textarea {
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

        .form-seguimiento-glass-page .formulario input[type="date"] {
          color-scheme: dark;
        }

        .form-seguimiento-glass-page .formulario input::placeholder,
        .form-seguimiento-glass-page .formulario textarea::placeholder {
          color: #94a3b8;
        }

        .form-seguimiento-glass-page .formulario input:focus,
        .form-seguimiento-glass-page .formulario select:focus,
        .form-seguimiento-glass-page .formulario textarea:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .form-seguimiento-glass-page .form-actions {
          margin-top: 1.65rem;
          display: flex;
          justify-content: flex-end;
        }

        .form-seguimiento-glass-page .btn-lindo {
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

        .form-seguimiento-glass-page .btn-lindo:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        .form-seguimiento-glass-page .btn-lindo:active:not(:disabled) {
          transform: translateY(0);
        }

        .form-seguimiento-glass-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-seguimiento-glass-page .mobile-toggle-btn {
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
          .form-seguimiento-glass-page .mobile-toggle-btn {
            display: inline-flex;
          }

          .form-seguimiento-glass-page .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 1050;
            transform: translateX(-100%);
          }

          .form-seguimiento-glass-page .sidebar.show {
            transform: translateX(0);
          }

          .form-seguimiento-glass-page .formulario {
            padding: 1.5rem;
          }
        }

        @media (max-width: 640px) {
          .form-seguimiento-glass-page .fields-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="form-seguimiento-glass-page">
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
                <div className="user-avatar">{usuarioActivo.slice(0, 2)}</div>
                <div className="user-info">
                  <p className="user-name">{usuarioActivo}</p>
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

            <form onSubmit={handleSubmit} className="formulario">
              <div className="form-top">
                <div className="form-title-group">
                  <div className="form-badge-icon">
                    <i className="fas fa-search-location" />
                  </div>
                  <div>
                    <h1>Registrar Seguimiento</h1>
                    <p>Asigna el estado y fecha de etapa de un pedido en MisterBikes</p>
                  </div>
                </div>
                <span className="brand-pill">Seguimiento</span>
              </div>

              <div className="fields-grid">
                <div className="field-row">
                  <label className="field-label" htmlFor="id_producto_seg">
                    ID del producto
                  </label>
                  <input
                    id="id_producto_seg"
                    type="text"
                    name="producto_id"
                    value={productoId}
                    onChange={(e) => setProductoId(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row">
                  <label className="field-label" htmlFor="id_nombre_seg">
                    Nombre del producto
                  </label>
                  <input
                    id="id_nombre_seg"
                    type="text"
                    name="nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row">
                  <label className="field-label" htmlFor="id_precio_seg">
                    Precio del producto
                  </label>
                  <input
                    id="id_precio_seg"
                    type="number"
                    name="precio"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row">
                  <label className="field-label" htmlFor="id_cantidad_seg">
                    Cantidad del producto
                  </label>
                  <input
                    id="id_cantidad_seg"
                    type="number"
                    name="cantidad"
                    value={cantidad}
                    onChange={(e) => setCantidad(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row">
                  <label className="field-label" htmlFor="id_usuario_seg">
                    Usuario
                  </label>
                  <input
                    id="id_usuario_seg"
                    type="text"
                    name="usuario"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row">
                  <label className="field-label" htmlFor="id_estado_seg">
                    Estado de pedido
                  </label>
                  <input
                    id="id_estado_seg"
                    type="text"
                    name="seguimiento"
                    value={seguimiento}
                    onChange={(e) => setSeguimiento(e.target.value)}
                    required
                  />
                </div>

                <div className="field-row full-width">
                  <label className="field-label" htmlFor="id_fecha_seg">
                    Fecha establecimiento de etapa
                  </label>
                  <input
                    id="id_fecha_seg"
                    type="date"
                    name="fechaEstadoSeguimiento"
                    value={fechaEstadoSeguimiento}
                    onChange={(e) => setFechaEstadoSeguimiento(e.target.value)}
                    required
                  />
                </div>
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