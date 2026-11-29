import { useState, type SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

export function AgregarArriendo() {
  const [tipoBicicleta, setTipoBicicleta] = useState("");
  const [periodoArriendo, setPeriodoArriendo] = useState("");
  const [depositoGarantia, setDepositoGarantia] = useState("");
  const [formaPago, setFormaPago] = useState("");
  const [guardando, setGuardando] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setGuardando(true);

    try {
      const res = await apiRequest<{ mensaje: string }>("/api/arriendo/agregar/", {
        method: "POST",
        body: JSON.stringify({
          tipo_bicicleta: tipoBicicleta,
          periodo_arriendo: periodoArriendo,
          deposito_garantia: depositoGarantia,
          forma_pago: formaPago,
        }),
      });

      await Swal.fire({
        title: "Felicitaciones!",
        text: res.mensaje || "Ingresado exitosamente",
        icon: "success",
      });

      setTipoBicicleta("");
      setPeriodoArriendo("");
      setDepositoGarantia("");
      setFormaPago("");
    } catch (err) {
      await Swal.fire({
        title: "Error",
        text: (err as Error).message || "No se pudo guardar el arriendo",
        icon: "error",
      });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <>
      <style>{`
        .arriendo-page-bg {
          background-color: #42576b;
          min-height: 100vh;
        }
        .fa-bicycle {
          font-size: 30px;
          color: rgb(246, 255, 0);
        }
        .fa-tools {
          font-size: 30px;
          color: rgb(250, 103, 235);
        }
        .fa-percentage {
          font-size: 30px;
          color: rgb(28, 135, 228);
        }
        .sidebar {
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
        .sidebar a {
          color: white;
          text-decoration: none;
          padding: 10px;
          border-radius: 5px;
          transition: background-color 0.3s;
        }
        .sidebar a:hover {
          background-color: #8a8ba3;
          border: 1px solid rgb(255, 255, 255);
        }
        .sidebar h2 {
          font-family: 'Montserrat', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          text-align: center;
          margin-top: 50px;
          border-bottom: 2px solid #ca6565;
          display: inline-block;
          padding-bottom: 10px;
        }
        .formulario {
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
        .formulario p {
          display: inline-block;
          width: 180px;
          color: white;
          font-size: 16px;
          font-weight: bold;
          margin-top: 20px;
          margin-left: 20px;
        }
        .formulario input[type="text"],
        .formulario input[type="date"],
        .formulario select {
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
        .formulario input[type="text"]::placeholder,
        .formulario input[type="date"]::placeholder,
        .formulario select::placeholder {
          color: #888;
        }
        .input-btn-wrap {
          margin-left: 500px;
          margin-top: 15px;
        }
        .btn-lindo {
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
        .btn-lindo:hover {
          background-color: #4abea7;
          transform: scale(1.05);
        }
        .btn-lindo:active {
          background-color: #4abea7;
          transform: scale(0.95);
        }
      `}</style>

      <div className="arriendo-page-bg">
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
              <p>Tipo de bicicleta</p>
              <input
                type="text"
                name="tipo_bicicleta"
                value={tipoBicicleta}
                onChange={(e) => setTipoBicicleta(e.target.value)}
                required
              />

              <p>periodo arriendo</p>
              <input
                type="text"
                name="periodo_arriendo"
                value={periodoArriendo}
                onChange={(e) => setPeriodoArriendo(e.target.value)}
                required
              />

              <p>deposito garantia</p>
              <input
                type="text"
                name="deposito_garantia"
                value={depositoGarantia}
                onChange={(e) => setDepositoGarantia(e.target.value)}
                required
              />

              <p>forma de pago</p>
              <input
                type="text"
                name="forma_pago"
                value={formaPago}
                onChange={(e) => setFormaPago(e.target.value)}
                required
              />
            </div>

            <div className="input-btn-wrap">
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