import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaSeguimientoForm {
  mensaje?: string;
  error?: string;
}

export function FormularioSeguimiento() {
  const [productoId, setProductoId] = useState("");
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [cantidad, setCantidad] = useState("");
  const [usuario, setUsuario] = useState("");
  const [seguimiento, setSeguimiento] = useState("");
  const [fechaEstadoSeguimiento, setFechaEstadoSeguimiento] = useState("");
  const [guardando, setGuardando] = useState(false);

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
      <style>{`
        .form-seguimiento-page {
          background-color: #42576b;
          min-height: 100vh;
          padding-bottom: 2rem;
        }

        .form-seguimiento-page .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }

        .form-seguimiento-page .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }

        .form-seguimiento-page .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }

        .form-seguimiento-page .sidebar {
          width: 250px;
          min-width: 250px;
          background-color: #2c3e50;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 15px;
          border: solid 3px black;
        }

        .form-seguimiento-page .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }

        .form-seguimiento-page .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }

        .form-seguimiento-page .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }

        .form-seguimiento-page .formulario {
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

        .form-seguimiento-page .formulario p {
          display: inline-block;
          width: 180px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          margin-top: 20px;
          margin-left: 20px;
        }

        .form-seguimiento-page .formulario input[type="text"],
        .form-seguimiento-page .formulario input[type="date"],
        .form-seguimiento-page .formulario input[type="number"],
        .form-seguimiento-page .formulario select {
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

        .form-seguimiento-page .formulario input::placeholder,
        .form-seguimiento-page .formulario select::placeholder {
          color: #888;
        }

        .form-seguimiento-page .input-submit-wrap {
          margin-left: 500px;
          margin-top: 15px;
        }

        .form-seguimiento-page .btn-lindo {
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

        .form-seguimiento-page .btn-lindo:hover:not(:disabled) {
          background-color: #4abea7;
          transform: scale(1.05);
        }

        .form-seguimiento-page .btn-lindo:active:not(:disabled) {
          background-color: #4abea7;
          transform: scale(0.95);
        }

        .form-seguimiento-page .btn-lindo:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        @media (max-width: 992px) {
          .form-seguimiento-page .main-container {
            flex-direction: column;
          }

          .form-seguimiento-page .sidebar {
            width: 100%;
            min-width: 100%;
          }

          .form-seguimiento-page .formulario {
            margin-left: 0;
            margin-top: 24px;
          }

          .form-seguimiento-page .input-submit-wrap {
            margin-left: 0;
            text-align: center;
          }
        }
      `}</style>

      <div className="form-seguimiento-page">
        <div className="main-container d-flex" style={{ border: "3px solid white" }}>
          <div className="sidebar">
            <h2>Servicios</h2>
            <Link to="/home" className="text-decoration-none d-block">
              <i className="fal fa-home fa-2x" style={{ color: "blue" }} /> Home
            </Link>
            <Link to="/arrendar">
              <i className="fas fa-bicycle" /> Arriendo de bicicletas
            </Link>
            <Link to="/reparacion" className="text-decoration-none d-block">
              <i className="fas fa-tools" /> Reparaciones
            </Link>
            <Link to="/promociones" className="text-decoration-none d-block">
              <i className="fas fa-fire fa-2x" style={{ color: "#eb6522" }} /> Promociones
            </Link>
            <Link to="/ofertas" className="text-decoration-none d-block">
              <i className="fas fa-percentage fa-2x" style={{ color: "#ff0505" }} /> Ofertas
            </Link>
            <Link to="/historial-arriendo" className="text-decoration-none d-block">
              <i
                className="fas fa-arrow-alt-circle-down fa-2x"
                style={{ color: "rgb(227, 200, 200)", marginTop: "10px" }}
              />{" "}
              Historial de arriendo
            </Link>
            <Link to="/productos" className="text-decoration-none d-block">
              <i className="fas fa-store fa-lg" style={{ color: "#908c7f" }} /> Productos
            </Link>
            <Link to="/historial-reparacion" className="text-decoration-none d-block">
              <i
                className="fas fa-arrow-alt-circle-down fa-2x"
                style={{ color: "rgb(191, 36, 36)", marginTop: "10px" }}
              />{" "}
              Historial de reparación
            </Link>
            <Link to="/seguimiento" className="text-decoration-none d-block">
              <i className="fas fa-search-location fa-2x" style={{ color: "#20c997" }} /> Seguimiento
            </Link>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="formulario">
              <p>ID del producto</p>
              <input
                type="text"
                name="producto_id"
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
                required
              />

              <p>Nombre del producto</p>
              <input
                type="text"
                name="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />

              <p>Precio del producto</p>
              <input
                type="number"
                name="precio"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                required
              />

              <p>Cantidad del producto</p>
              <input
                type="number"
                name="cantidad"
                value={cantidad}
                onChange={(e) => setCantidad(e.target.value)}
                required
              />

              <p>Usuario</p>
              <input
                type="text"
                name="usuario"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                required
              />

              <p>Estado de pedido</p>
              <input
                type="text"
                name="seguimiento"
                value={seguimiento}
                onChange={(e) => setSeguimiento(e.target.value)}
                required
              />

              <p>Fecha establecimiento de etapa</p>
              <input
                type="date"
                name="fechaEstadoSeguimiento"
                value={fechaEstadoSeguimiento}
                onChange={(e) => setFechaEstadoSeguimiento(e.target.value)}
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