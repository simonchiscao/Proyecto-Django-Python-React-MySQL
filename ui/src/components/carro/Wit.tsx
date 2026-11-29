import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

export interface ItemCarritoWit {
  producto_id: number;
  nombre: string;
  cantidad: number;
  precio: number | string;
}

interface RespuestaCarritoWit {
  items?: ItemCarritoWit[];
  carrito?: Record<string, ItemCarritoWit> | ItemCarritoWit[];
  importe_total_carro?: number | string;
  total?: number | string;
}

interface WitProps {
  items?: ItemCarritoWit[];
  total?: number | string;
  onActualizado?: () => Promise<void> | void;
}

export function Wit({ items: itemsProp, total: totalProp, onActualizado }: WitProps) {
  const [items, setItems] = useState<ItemCarritoWit[]>(itemsProp ?? []);
  const [total, setTotal] = useState<number | string>(totalProp ?? 0);
  const [cargando, setCargando] = useState(itemsProp === undefined);
  const [procesando, setProcesando] = useState(false);

  const cargarCarrito = async () => {
    setCargando(true);
    try {
      const data = await apiRequest<RespuestaCarritoWit>("/api/carrito/");
      if (Array.isArray(data.items)) {
        setItems(data.items);
      } else if (Array.isArray(data.carrito)) {
        setItems(data.carrito);
      } else if (data.carrito && typeof data.carrito === "object") {
        setItems(Object.values(data.carrito));
      } else {
        setItems([]);
      }

      setTotal(data.importe_total_carro ?? data.total ?? 0);
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo cargar el resumen del carrito",
        icon: "error",
      });
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    if (itemsProp !== undefined) {
      setItems(itemsProp);
      setCargando(false);
      if (totalProp !== undefined) {
        setTotal(totalProp);
      }
      return;
    }
    void cargarCarrito();
  }, [itemsProp, totalProp]);

  const refrescar = async () => {
    if (onActualizado) {
      await onActualizado();
    } else {
      await cargarCarrito();
    }
  };

  const handleAccionItem = async (productoId: number, accion: "sumar" | "restar") => {
    if (procesando) return;
    setProcesando(true);
    try {
      await apiRequest(`/api/carrito/${accion}/${productoId}/`, {
        method: "POST",
      });
      await refrescar();
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo actualizar la cantidad",
        icon: "error",
      });
    } finally {
      setProcesando(false);
    }
  };

  const handlePagar = async () => {
    if (procesando) return;
    setProcesando(true);
    try {
      const res = await apiRequest<{ mensaje?: string }>("/api/carrito/guardar/", {
        method: "POST",
      });
      await refrescar();
      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Compra procesada exitosamente.",
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo procesar el pago",
        icon: "error",
      });
    } finally {
      setProcesando(false);
    }
  };

  const handleLimpiar = async () => {
    if (procesando) return;
    setProcesando(true);
    try {
      const res = await apiRequest<{ mensaje?: string }>("/api/carrito/limpiar/", {
        method: "POST",
      });
      await refrescar();
      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "El carrito se ha limpiado.",
        icon: "success",
      });
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo limpiar el carrito",
        icon: "error",
      });
    } finally {
      setProcesando(false);
    }
  };

  return (
    <>
      <style>{`
        .mb-cart-wrapper {
          width: 100%;
        }

        .mb-cart-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: #f8fafc;
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 16px;
          overflow: hidden;
        }

        .mb-cart-table thead th {
          background: rgba(30, 41, 59, 0.92);
          color: #f8fafc;
          font-weight: 700;
          font-size: 0.9rem;
          padding: 0.95rem 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
        }

        .mb-cart-table thead tr:first-child th {
          background: linear-gradient(90deg, rgba(249, 115, 22, 0.22), rgba(30, 41, 59, 0.92));
          font-size: 1rem;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }

        .mb-cart-table tbody td {
          padding: 1rem;
          color: #e2e8f0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          vertical-align: middle;
        }

        .mb-cart-table tbody tr:last-child td {
          border-bottom: none;
        }

        .mb-cart-table tbody tr:hover td {
          background: rgba(255, 255, 255, 0.04);
        }

        .mb-qty-controls {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
        }

        .mb-qty-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.16);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .mb-qty-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .mb-qty-plus {
          background: rgba(34, 197, 94, 0.2);
          color: #86efac;
        }

        .mb-qty-plus:hover:not(:disabled) {
          background: #22c55e;
          color: #ffffff;
        }

        .mb-qty-minus {
          background: rgba(249, 115, 22, 0.2);
          color: #fdba74;
        }

        .mb-qty-minus:hover:not(:disabled) {
          background: #f97316;
          color: #ffffff;
        }

        .mb-qty-value {
          min-width: 24px;
          font-weight: 700;
          color: #ffffff;
        }

        .mb-price-text {
          font-weight: 700;
          color: #fdba74;
          font-size: 0.98rem;
        }

        .mb-empty-cart {
          text-align: center;
          padding: 2.25rem 1rem;
        }

        .mb-empty-cart img {
          height: 120px;
          margin-bottom: 1rem;
          opacity: 0.95;
        }

        .mb-empty-cart p {
          color: #cbd5e1;
          font-size: 1rem;
          margin-bottom: 1.25rem;
        }

        .mb-btn-products {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 12px;
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #ffffff !important;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .mb-btn-products:hover {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
        }

        .mb-cart-footer-td {
          background: rgba(30, 41, 59, 0.75);
          padding: 1rem 1.25rem !important;
          border-top: 1px solid rgba(255, 255, 255, 0.14) !important;
        }

        .mb-cart-footer-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .mb-total-box {
          font-size: 1.05rem;
          color: #cbd5e1;
          font-weight: 600;
        }

        .mb-total-amount {
          color: #ffffff;
          font-weight: 800;
          font-size: 1.2rem;
          margin-left: 0.35rem;
        }

        .mb-cart-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .mb-btn-pay {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.62rem 1.35rem;
          border-radius: 11px;
          background: linear-gradient(135deg, #f97316, #ea580c);
          color: #ffffff !important;
          font-weight: 700;
          font-size: 0.92rem;
          text-decoration: none;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 20px -4px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .mb-btn-pay:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 12px 24px -4px rgba(249, 115, 22, 0.6);
          color: #ffffff !important;
        }

        .mb-btn-pay:disabled,
        .mb-btn-clear:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .mb-btn-clear {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.62rem 1.15rem;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0 !important;
          border: 1px solid rgba(255, 255, 255, 0.18);
          font-weight: 600;
          font-size: 0.9rem;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .mb-btn-clear:hover:not(:disabled) {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.45);
          color: #fecaca !important;
        }
      `}</style>

      <div className="mb-cart-wrapper">
        <div className="table-responsive">
          <table className="mb-cart-table">
            <thead>
              <tr>
                <th colSpan={3} className="text-center">
                  Resumen del Carrito
                </th>
              </tr>
              <tr className="text-center">
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Suma</th>
              </tr>
            </thead>

            <tbody>
              {cargando ? (
                <tr>
                  <td colSpan={3} className="text-center py-4">
                    Cargando resumen del carrito...
                  </td>
                </tr>
              ) : items.length > 0 ? (
                items.map((value) => (
                  <tr key={value.producto_id} className="text-center">
                    <td className="fw-semibold">{value.nombre}</td>
                    <td>
                      <div className="mb-qty-controls">
                        <button
                          type="button"
                          className="mb-qty-btn mb-qty-plus"
                          title="Sumar unidad"
                          disabled={procesando}
                          onClick={() => void handleAccionItem(value.producto_id, "sumar")}
                        >
                          +
                        </button>
                        <span className="mb-qty-value">{value.cantidad}</span>
                        <button
                          type="button"
                          className="mb-qty-btn mb-qty-minus"
                          title="Restar unidad"
                          disabled={procesando}
                          onClick={() => void handleAccionItem(value.producto_id, "restar")}
                        >
                          -
                        </button>
                      </div>
                    </td>
                    <td className="mb-price-text">${value.precio}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3}>
                    <div className="mb-empty-cart">
                      <img src="/imagenes/carro-vacio.png" alt="Carrito vacío" />
                      <p>Su carrito se encuentra vacío, ¡agregue productos!</p>
                      <Link to="/productos" className="mb-btn-products">
                        <i className="fas fa-store" /> Ver productos
                      </Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>

            <tfoot>
              <tr>
                <td colSpan={3} className="mb-cart-footer-td">
                  <div className="mb-cart-footer-bar">
                    <div className="mb-total-box">
                      Total: <span className="mb-total-amount">{total}</span>
                    </div>

                    <div className="mb-cart-actions">
                      <button
                        type="button"
                        className="mb-btn-pay"
                        disabled={procesando || items.length === 0}
                        onClick={() => void handlePagar()}
                      >
                        <i className="fas fa-credit-card" /> Pagar
                      </button>
                      <button
                        type="button"
                        className="mb-btn-clear"
                        disabled={procesando || items.length === 0}
                        onClick={() => void handleLimpiar()}
                      >
                        <i className="fas fa-trash-alt" /> Limpiar carrito
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </>
  );
}