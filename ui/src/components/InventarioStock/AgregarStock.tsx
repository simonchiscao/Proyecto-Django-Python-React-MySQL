import { useEffect, useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaSesion {
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

interface RespuestaAgregarStock {
  mensaje?: string;
  error?: string;
}

export function AgregarStock() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

  const [nombreProductoReparacion, setNombreProductoReparacion] = useState("");
  const [precioProductoReparacion, setPrecioProductoReparacion] = useState("");
  const [cantidadEnStock, setCantidadEnStock] = useState("");
  const [descripcionProductoReparacion, setDescripcionProductoReparacion] = useState("");
  const [guardando, setGuardando] = useState(false);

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

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);

    try {
      const res = await apiRequest<RespuestaAgregarStock>("/api/inventario/agregar/", {
        method: "POST",
        body: JSON.stringify({
          nombreProductoReparación: nombreProductoReparacion,
          precioProductoReparación: Number(precioProductoReparacion),
          cantidadEnStock: Number(cantidadEnStock),
          descripciónProductoReparación: descripcionProductoReparacion,
        }),
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Stock agregado exitosamente.",
        icon: "success",
      });

      setNombreProductoReparacion("");
      setPrecioProductoReparacion("");
      setCantidadEnStock("");
      setDescripcionProductoReparacion("");
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo guardar el registro de stock",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .agregar-stock-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .agregar-stock-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .agregar-stock-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .agregar-stock-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .agregar-stock-page .sidebar {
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

        .agregar-stock-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .agregar-stock-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .agregar-stock-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .agregar-stock-page .formulario {
          border: 3px solid rgb(53, 113, 201);
          width: 15cm;
          max-width: 100%;
          margin-left: 280px;
          margin-top: 100px;
          padding: 20px;
          background: linear-gradient(rgba(5, 7, 12, 0.75), rgba(5, 7, 12, 0.75));
          box-shadow: 0 0 10px rgb(67, 74, 86);
          border-radius: 8px;
        }

        .agregar-stock-page .formulario p {
          display: inline-block;
          width: 180px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          margin-top: 20px;
          margin-left: 20px;
        }

        .agregar-stock-page .formulario input[type="text"],
        .agregar-stock-page .formulario input[type="date"],
        .agregar-stock-page .formulario input[type="number"],
        .agregar-stock-page .formulario textarea,
        .agregar-stock-page .formulario select {
          width: 280px;
          max-width: 100%;
          padding: 10px;
          margin-bottom: 15px;
          border: none;
          border-radius: 4px;
          box-sizing: border-box;
          background-color: rgba(255, 255, 255, 0.8);
          color: #333;
          font-size: 16px;
        }

        .agregar-stock-page .formulario input::placeholder,
        .agregar-stock-page .formulario textarea::placeholder,
        .agregar-stock-page .formulario select::placeholder {
          color: #888;
        }

        .agregar-stock-page .input-submit-wrap {
          margin-left: 500px;
          margin-top: 15px;
        }

        .agregar-stock-page .btn-lindo {
          font-family: 'Montserrat', sans-serif;
          font-size: 1rem;
          font-weight: 500;
          color: white;
          background-color: #18bc9c;
          border: none;
          border-radius: 25px;
          padding: 10px 30px;
          text-align: center;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
          display: inline-block;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        .agregar-stock-page .btn-lindo:hover:not(:disabled) {
          background-color: #4abea7;
          transform: scale(1.05);
        }

        .agregar-stock-page .btn-lindo:active:not(:disabled) {
          background-color: #4abea7;
          transform: scale(0.95);
        }

        .agregar-stock-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 992px) {
          .agregar-stock-page .main-container {
            flex-direction: column;
          }

          .agregar-stock-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }

          .agregar-stock-page .formulario {
            margin-left: 0;
            margin-top: 24px;
          }

          .agregar-stock-page .input-submit-wrap {
            margin-left: 0;
            text-align: center;
          }
        }
      `}</style>

      <div className="agregar-stock-page">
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

            {tienePermiso("ofertas.add_ofertas") && (
              <Link to="/inventario" className="text-decoration-none d-block">
                <i className="fas fa-boxes fa-2x" style={{ color: "#2688ea" }} /> Inventario
              </Link>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="formulario">
              <p>Nombre</p>
              <input
                type="text"
                name="nombreProductoReparación"
                value={nombreProductoReparacion}
                onChange={(e) => setNombreProductoReparacion(e.target.value)}
                required
              />

              <p>Precio</p>
              <input
                type="number"
                name="precioProductoReparación"
                value={precioProductoReparacion}
                onChange={(e) => setPrecioProductoReparacion(e.target.value)}
                required
              />

              <p>Cantidad Stock</p>
              <input
                type="number"
                name="cantidadEnStock"
                value={cantidadEnStock}
                onChange={(e) => setCantidadEnStock(e.target.value)}
                required
              />

              <p>Descripción</p>
              <input
                type="text"
                name="descripciónProductoReparación"
                value={descripcionProductoReparacion}
                onChange={(e) => setDescripcionProductoReparacion(e.target.value)}
                required
              />
            </div>

            <div className="input-submit-wrap">
              <button type="submit" className="btn-lindo" disabled={guardando}>
                {guardando ? "Guardando..." : "Guardar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}