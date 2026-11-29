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

interface RespuestaAddPromocion {
  mensaje?: string;
  error?: string;
}

export function AddPromociones() {
  const [permisos, setPermisos] = useState<string[]>([]);
  const [esSuperuser, setEsSuperuser] = useState(false);

  const [descripcionPromocion, setDescripcionPromocion] = useState("");
  const [imagenPromocion, setImagenPromocion] = useState<File | null>(null);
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
    setImagenPromocion(archivo);
  };

  const handleNuevoIngreso = (formEl?: HTMLFormElement | null) => {
    setDescripcionPromocion("");
    setImagenPromocion(null);
    formEl?.reset();
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);
    const formElement = e.currentTarget;

    try {
      const formData = new FormData();
      formData.append("descripciónPromoción", descripcionPromocion);
      if (imagenPromocion) {
        formData.append("imagenPromoción", imagenPromocion);
      }

      const res = await apiRequest<RespuestaAddPromocion>("/api/promociones/agregar/", {
        method: "POST",
        body: formData,
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Promoción agregada exitosamente.",
        icon: "success",
      });

      handleNuevoIngreso(formElement);
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo agregar la promoción",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .add-promocion-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .add-promocion-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .add-promocion-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .add-promocion-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .add-promocion-page .sidebar {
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

        .add-promocion-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .add-promocion-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .add-promocion-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .add-promocion-page .btn {
          color: white;
        }

        .add-promocion-page .formulario {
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

        .add-promocion-page .formulario p {
          display: inline-block;
          width: 180px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          margin-top: 20px;
          margin-left: 20px;
        }

        .add-promocion-page .formulario input[type="text"],
        .add-promocion-page .formulario input[type="date"],
        .add-promocion-page .formulario input[type="file"],
        .add-promocion-page .formulario select {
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

        .add-promocion-page .formulario input::placeholder,
        .add-promocion-page .formulario select::placeholder {
          color: #888;
        }

        .add-promocion-page .input-actions-wrap {
          margin-left: 500px;
          margin-top: 15px;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        @media (max-width: 992px) {
          .add-promocion-page .main-container {
            flex-direction: column;
          }

          .add-promocion-page .sidebar {
            width: 100%;
            min-width: 100%;
            min-height: auto;
          }

          .add-promocion-page .formulario {
            margin-left: 0;
            margin-top: 24px;
          }

          .add-promocion-page .input-actions-wrap {
            margin-left: 0;
          }
        }
      `}</style>

      <div className="add-promocion-page">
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
            <form
              onSubmit={handleSubmit}
              onReset={(e) => handleNuevoIngreso(e.currentTarget)}
            >
              <div className="formulario">
                <p>descripción</p>
                <input
                  type="text"
                  name="descripciónPromoción"
                  value={descripcionPromocion}
                  onChange={(e) => setDescripcionPromocion(e.target.value)}
                  required
                />

                <p>Imagen</p>
                <input
                  type="file"
                  name="imagenPromoción"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>

              <div className="input-actions-wrap">
                <button type="submit" className="btn btn-success" disabled={guardando}>
                  {guardando ? "Agregando..." : "Agregar"}
                </button>
                <button type="reset" className="btn btn-secondary">
                  Nuevo ingreso
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}