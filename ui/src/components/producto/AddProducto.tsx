import { useEffect, useState, type ChangeEvent, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaSesion {
  user?: {
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

interface RespuestaAddProducto {
  mensaje?: string;
  error?: string;
}

export function AddProducto() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

  const [nombreProducto, setNombreProducto] = useState("");
  const [precioProducto, setPrecioProducto] = useState("");
  const [descripcionProducto, setDescripcionProducto] = useState("");
  const [imagenProducto, setImagenProducto] = useState<File | null>(null);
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

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0] ?? null;
    setImagenProducto(archivo);
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);

    try {
      const formData = new FormData();
      formData.append("nombreProducto", nombreProducto);
      formData.append("precioProducto", precioProducto);
      formData.append("descripciónProducto", descripcionProducto);
      if (imagenProducto) {
        formData.append("imagenProducto", imagenProducto);
      }

      const res = await apiRequest<RespuestaAddProducto>("/api/productos/agregar/", {
        method: "POST",
        body: formData,
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Producto agregado exitosamente.",
        icon: "success",
      });

      setNombreProducto("");
      setPrecioProducto("");
      setDescripcionProducto("");
      setImagenProducto(null);
      e.currentTarget.reset();
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo guardar el producto",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .add-producto-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .add-producto-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .add-producto-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .add-producto-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .add-producto-page .sidebar {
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

        .add-producto-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .add-producto-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .add-producto-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .add-producto-page .formulario {
          border: 3px solid rgb(53, 113, 201);
          width: 15cm;
          max-width: 100%;
          margin-left: 280px;
          margin-top: 20px;
          padding: 20px;
          background: linear-gradient(rgba(5, 7, 12, 0.75), rgba(5, 7, 12, 0.75));
          box-shadow: 0 0 10px rgb(67, 74, 86);
          border-radius: 8px;
        }

        .add-producto-page .formulario p {
          display: inline-block;
          width: 180px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          margin-top: 20px;
          margin-left: 20px;
        }

        .add-producto-page .formulario input[type="text"],
        .add-producto-page .formulario input[type="date"],
        .add-producto-page .formulario input[type="number"],
        .add-producto-page .formulario input[type="file"],
        .add-producto-page .formulario select {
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

        .add-producto-page .formulario input::placeholder,
        .add-producto-page .formulario select::placeholder {
          color: #888;
        }

        .add-producto-page .input-submit-wrap {
          margin-left: 500px;
          margin-top: 15px;
        }

        .add-producto-page .btn-lindo {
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

        .add-producto-page .btn-lindo:hover:not(:disabled) {
          background-color: #4abea7;
          transform: scale(1.05);
        }

        .add-producto-page .btn-lindo:active:not(:disabled) {
          background-color: #4abea7;
          transform: scale(0.95);
        }

        .add-producto-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 992px) {
          .add-producto-page .main-container {
            flex-direction: column;
          }

          .add-producto-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }

          .add-producto-page .formulario {
            margin-left: 0;
            margin-top: 24px;
          }

          .add-producto-page .input-submit-wrap {
            margin-left: 0;
            text-align: center;
          }
        }
      `}</style>

      <div className="add-producto-page">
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

            {tienePermiso("productos.add_producto") && (
              <Link to="/inventario/agregar" className="text-decoration-none d-block">
                <i className="far fa-plus-circle fa-2x" style={{ color: "#00ffb3" }} /> Agregar Inventario
              </Link>
            )}
          </div>

          <div>
            <form onSubmit={handleSubmit}>
              <div className="formulario">
                <p>Nombre de producto</p>
                <input
                  type="text"
                  name="nombreProducto"
                  value={nombreProducto}
                  onChange={(e) => setNombreProducto(e.target.value)}
                  required
                />

                <p>Precio de producto</p>
                <input
                  type="number"
                  name="precioProducto"
                  value={precioProducto}
                  onChange={(e) => setPrecioProducto(e.target.value)}
                  required
                />

                <p>Descripción de producto</p>
                <input
                  type="text"
                  name="descripciónProducto"
                  value={descripcionProducto}
                  onChange={(e) => setDescripcionProducto(e.target.value)}
                  required
                />

                <p>Imagen</p>
                <input
                  type="file"
                  name="imagenProducto"
                  accept="image/*"
                  onChange={handleFileChange}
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
      </div>
    </>
  );
}