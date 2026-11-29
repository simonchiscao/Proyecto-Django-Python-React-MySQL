import { useEffect, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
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
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

export function InventarioStock() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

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
      })
      .catch(() => {
        setPermisos([]);
        setEsSuperuser(false);
      });
  }, []);

  const tienePermiso = (perm: string) => esSuperuser || permisos.includes(perm);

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
      title: "¿Estas seguro?",
      text: "Esta acción no se puede deshacer",
      icon: "question",
      showCancelButton: true,
      cancelButtonText: "No, cancelar",
      confirmButtonText: "Si, eliminar",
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
      <style>{`
        .inventario-stock-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .inventario-stock-page .btn {
          color: white;
        }

        .inventario-stock-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .inventario-stock-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .inventario-stock-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .inventario-stock-page .sidebar {
          width: 250px;
          min-width: 250px;
          min-height: 772px;
          background-color: #2c3e50;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 15px;
          border: solid 3px black;
        }

        .inventario-stock-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .inventario-stock-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .inventario-stock-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .inventario-stock-page .inv-content-area {
          flex: 1;
          background: #42576b;
          padding: 1.5rem;
          min-width: 0;
        }

        .inventario-stock-page .inv-table {
          margin-top: 24px;
          background-color: #2c3e50;
          color: #ffffff;
        }

        .inventario-stock-page .inv-table th,
        .inventario-stock-page .inv-table td {
          color: #ffffff;
          vertical-align: middle;
          border-color: rgba(255, 255, 255, 0.16);
        }

        .inventario-stock-page .inv-action-btn {
          background: transparent;
          border: none;
          padding: 0;
          cursor: pointer;
        }

        .inventario-stock-page .inv-empty-alert {
          background-color: #2c3e50;
          color: #ffffff;
          border: 1px solid rgba(255, 255, 255, 0.25);
          margin-top: 40px;
        }

        @media (max-width: 992px) {
          .inventario-stock-page .main-container {
            flex-direction: column;
          }

          .inventario-stock-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }
        }
      `}</style>

      <div className="inventario-stock-page">
        <div className="main-container d-flex" style={{ border: "3px solid white" }}>
          <div className="sidebar">
            <h2>Servicios</h2>
            <Link to="/home" className="text-decoration-none d-block">
              <i className="fad fa-home-lg fa-2x" style={{ color: "rgb(229, 255, 0)" }} /> Home
            </Link>

            {tienePermiso("productos.view_productos") && (
              <Link to="/correo" className="text-decoration-none d-block">
                <i className="fad fa-at fa-2x" style={{ color: "#e83e8c" }} /> Confimar reparación
              </Link>
            )}

            {tienePermiso("productos.view_productos") && (
              <Link to="/seguimiento-crud" className="text-decoration-none d-block">
                <i className="fad fa-exchange-alt fa-2x" style={{ color: "#20c997" }} /> Seguimiento Crud
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/productos/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#00ffb3" }} /> Agregar producto
              </Link>
            )}

            {tienePermiso("productos.add_Promociones") && (
              <Link to="/promociones/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#26ff00" }} /> Agregar Promociones
              </Link>
            )}

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/ofertas/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#ffffff" }} /> Agregar ofertas
              </Link>
            )}

            {tienePermiso("productos.add_producto") && (
              <Link to="/inventario/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#00ffb3" }} /> Agregar Inventario
              </Link>
            )}
          </div>

          <div className="inv-content-area">
            <div className="container" style={{ marginBottom: "24px" }}>
              <div className="row">
                <div className="col-md-12 search">
                  <form onSubmit={handleBuscar}>
                    <div id="custom-search-input">
                      <div className="input-group">
                        <input
                          className="form-control me-2"
                          name="buscar"
                          type="text"
                          placeholder="Buscar producto..."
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
                        <button className="btn btn-success my-2 my-sm-0" type="submit">
                          Buscador
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {cargando ? (
              <div className="alert alert-warning text-center inv-empty-alert" role="alert">
                <strong>Cargando inventario...</strong>
              </div>
            ) : productos.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped inv-table">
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
                        <td>{p.nombreProductoReparación}</td>
                        <td>{p.descripciónProductoReparación}</td>
                        <td>{p.precioProductoReparación}</td>
                        <td>{p.cantidadEnStock}</td>
                        <td>{p.fechaCreación}</td>
                        <td className="text-center">
                          <Link
                            to={`/inventario/actualizar/${p.id}`}
                            title="Modificar producto de inventario"
                          >
                            <i className="far fa-edit fa-2x" style={{ color: "#6610f2" }} />
                          </Link>
                        </td>
                        <td className="text-center">
                          <button
                            type="button"
                            className="inv-action-btn"
                            onClick={() => void handleEliminar(p.id)}
                            title="Eliminar producto de inventario"
                          >
                            <i className="far fa-trash-alt fa-2x" style={{ color: "#e52424" }} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="alert alert-warning text-center inv-empty-alert" role="alert">
                <strong>Sin stock disponible</strong>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}