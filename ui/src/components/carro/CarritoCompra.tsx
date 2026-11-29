import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
  carrito?: ItemCarrito[];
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
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const tienePermiso = (perm: string) => permisos.includes(perm);

  const cargarDatosCarrito = async () => {
    setCargando(true);
    setError(null);

    try {
      const sesion = await apiRequest<RespuestaSesion>("/api/auth/sesion/");
      const estaLogueado = Boolean(sesion.authenticated ?? sesion.is_authenticated);
      setAutenticado(estaLogueado);
      setPermisos(sesion.user?.permissions ?? []);

      if (!estaLogueado) {
        setItems([]);
        setTotal(0);
        return;
      }

      const data = await apiRequest<RespuestaCarrito>("/api/carrito/");
      const lista = data.items ?? data.carrito ?? [];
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
      <style>{`
        .carrito-glass-page {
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

        .carrito-glass-page * {
          box-sizing: border-box;
        }

        .carrito-glass-page .main-container {
          display: flex;
          min-height: calc(100vh - 56px);
          width: 100%;
        }

        .carrito-glass-page .sidebar {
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

        .carrito-glass-page .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
          padding: 0 0.5rem 0.75rem 0.5rem;
          border-bottom: 1px solid var(--glass-border);
        }

        .carrito-glass-page .sidebar h2 {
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

        .carrito-glass-page .sidebar h2::before {
          content: "";
          width: 8px;
          height: 20px;
          border-radius: 999px;
          background: linear-gradient(180deg, var(--primary), #fb923c);
          display: inline-block;
        }

        .carrito-glass-page .sidebar a {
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

        .carrito-glass-page .sidebar a i {
          width: 24px;
          text-align: center;
          font-size: 1.05rem !important;
          margin-top: 0 !important;
          flex-shrink: 0;
        }

        .carrito-glass-page .sidebar a:hover {
          color: #ffffff;
          background: rgba(249, 115, 22, 0.14);
          border-color: rgba(249, 115, 22, 0.35);
          transform: translateX(3px);
        }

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
          border: 1px solid var(--glass-border);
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
          border-bottom: 1px solid var(--glass-border);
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
          color: var(--text-muted);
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
          border-color: var(--glass-border) !important;
        }

        .carrito-glass-page .carro thead th {
          background: rgba(30, 41, 59, 0.9) !important;
          color: #f8fafc !important;
          border-color: var(--glass-border) !important;
          font-weight: 700;
        }

        .carrito-glass-page .carro tbody td {
          background: rgba(15, 23, 42, 0.45) !important;
          color: var(--text-muted) !important;
          border-color: var(--glass-border) !important;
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
          color: var(--text-muted);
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
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: #ffffff;
          border-radius: 10px;
          padding: 0.45rem 0.75rem;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 1rem;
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
              <i className="fas fa-arrow-alt-circle-down" style={{ color: "#a855f7" }} /> Historial de arriendo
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

            {tienePermiso("productos.view_productos") && (
              <Link to="/correo" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-envelope" style={{ color: "#e83e8c" }} /> Informe por correo reparación
              </Link>
            )}

            {tienePermiso("productos.view_productos") && (
              <Link to="/seguimiento-crud" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-search-location" style={{ color: "#20c997" }} /> Seguimiento Crud
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/productos/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-ad" style={{ color: "#00ffb3" }} /> Agregar producto
              </Link>
            )}

            {tienePermiso("productos.add_Promociones") && (
              <Link to="/promociones/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-ad" style={{ color: "#26ff00" }} /> Agregar Promociones
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/ofertas/agregar" onClick={() => setMenuAbierto(false)}>
                <i className="fas fa-ad" style={{ color: "#ffffff" }} /> Agregar ofertas
              </Link>
            )}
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