import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaCarritoNavbar {
  items?: Array<{ cantidad?: number }>;
  carrito?: Record<string, { cantidad?: number }> | Array<{ cantidad?: number }>;
  total_items?: number;
}

interface NavbarProps {
  cantidadCarrito?: number;
}

export function Navbar({ cantidadCarrito: cantidadProp }: NavbarProps) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cantidad, setCantidad] = useState<number>(cantidadProp ?? 0);
  const navigate = useNavigate();

  const obtenerCantidadCarrito = async () => {
    try {
      const data = await apiRequest<RespuestaCarritoNavbar>("/api/carrito/");
      if (typeof data.total_items === "number") {
        setCantidad(data.total_items);
        return;
      }

      if (Array.isArray(data.items)) {
        const suma = data.items.reduce((acc, item) => acc + (item.cantidad ?? 1), 0);
        setCantidad(suma);
        return;
      }

      if (Array.isArray(data.carrito)) {
        const suma = data.carrito.reduce((acc, item) => acc + (item.cantidad ?? 1), 0);
        setCantidad(suma);
        return;
      }

      if (data.carrito && typeof data.carrito === "object") {
        const valores = Object.values(data.carrito);
        const suma = valores.reduce((acc, item) => acc + (item.cantidad ?? 1), 0);
        setCantidad(suma);
        return;
      }

      setCantidad(0);
    } catch {
      setCantidad(0);
    }
  };

  useEffect(() => {
    if (cantidadProp !== undefined) {
      setCantidad(cantidadProp);
      return;
    }
    void obtenerCantidadCarrito();
  }, [cantidadProp]);

  const handleLogout = async () => {
    setMenuAbierto(false);
    try {
      await apiRequest("/api/auth/logout/", { method: "POST" });
      await Swal.fire({
        title: "Sesión cerrada",
        text: "Has cerrado sesión correctamente.",
        icon: "success",
      });
      navigate("/login");
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo cerrar la sesión",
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
        .mb-navbar {
          position: sticky;
          top: 0;
          z-index: 1040;
          width: 100%;
          padding: 0.7rem 1.75rem;
          background: rgba(15, 23, 42, 0.84);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.6);
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .mb-navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          width: 100%;
        }

        .mb-nav-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: #ffffff;
          transition: opacity 0.2s ease;
        }

        .mb-nav-brand:hover {
          opacity: 0.95;
          color: #ffffff;
          text-decoration: none;
        }

        .mb-nav-logo-box {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, #f97316, #fb923c);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #0f172a;
          font-size: 1.15rem;
          box-shadow: 0 8px 18px -4px rgba(249, 115, 22, 0.5);
        }

        .mb-nav-brand-text {
          font-size: 1.32rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .mb-nav-brand-text span {
          color: #f97316;
        }

        .mb-nav-toggler {
          display: none;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #ffffff;
          border-radius: 10px;
          padding: 0.42rem 0.7rem;
          font-size: 1rem;
          cursor: pointer;
        }

        .mb-nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-left: auto;
        }

        .mb-nav-btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.95rem;
          border-radius: 11px;
          color: #cbd5e1;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.12);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .mb-nav-btn-ghost:hover {
          color: #ffffff;
          background: rgba(239, 68, 68, 0.16);
          border-color: rgba(239, 68, 68, 0.42);
          text-decoration: none;
        }

        .mb-nav-btn-cart {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.52rem 1.15rem;
          border-radius: 999px;
          color: #ffffff;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 700;
          background: linear-gradient(135deg, #f97316, #ea580c);
          box-shadow: 0 8px 20px -5px rgba(249, 115, 22, 0.5);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .mb-nav-btn-cart:hover {
          color: #ffffff;
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -5px rgba(249, 115, 22, 0.65);
          text-decoration: none;
        }

        .mb-cart-badge {
          position: absolute;
          top: -6px;
          right: -4px;
          min-width: 21px;
          height: 21px;
          padding: 0 5px;
          border-radius: 999px;
          background: #9a3412;
          border: 2px solid #fdba74;
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }

        @media (max-width: 768px) {
          .mb-navbar {
            padding: 0.65rem 1rem;
          }

          .mb-nav-toggler {
            display: inline-flex;
            align-items: center;
            justify-content: center;
          }

          .mb-nav-actions {
            display: none;
            width: 100%;
            justify-content: flex-end;
            padding-top: 0.65rem;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }

          .mb-nav-actions.open {
            display: flex;
          }
        }
      `}</style>

      <nav className="mb-navbar">
        <div className="mb-navbar-inner">
          <Link className="mb-nav-brand" to="/home" onClick={() => setMenuAbierto(false)}>
            <span className="mb-nav-logo-box">
              <i className="fas fa-bicycle" />
            </span>
            <span className="mb-nav-brand-text">
              Mister<span>Bikes</span>
            </span>
          </Link>

          <button
            className="mb-nav-toggler"
            type="button"
            onClick={() => setMenuAbierto((prev) => !prev)}
            aria-label="Abrir menú"
          >
            <i className="fas fa-bars" />
          </button>

          <div className={`mb-nav-actions ${menuAbierto ? "open" : ""}`} id="mbNavActions">
            <button
              type="button"
              className="mb-nav-btn-ghost"
              onClick={() => void handleLogout()}
            >
              <i className="fas fa-sign-out-alt" />
              <span>Salir</span>
            </button>

            <Link
              className="mb-nav-btn-cart"
              to="/carrito"
              onClick={() => setMenuAbierto(false)}
            >
              <i className="fad fa-cart-plus fa-lg" />
              <span>Carrito</span>
              {cantidad > 0 && <span className="mb-cart-badge">{cantidad}</span>}
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}