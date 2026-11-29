import { Link } from "react-router-dom";

export function Inicio() {
  return (
    <>
      <style>{`
        .inicio-sd-page {
          min-height: 100vh;
          background-color: rgb(148, 159, 159);
          padding-bottom: 3rem;
        }

        .inicio-sd-page .navbar-brand {
          font-size: 50px;
          font-family: "Dancing Script", cursive;
          font-optical-sizing: auto;
          font-style: normal;
        }

        .inicio-sd-page .imagenPortada {
          width: 90px;
          border: 3px solid white;
          padding: 6px;
          border-radius: 10px 10px;
        }

        .inicio-sd-page .card {
          background: transparent;
          width: 250px;
          display: inline-block;
          margin-left: 130px;
          margin-top: 30px;
          border: 2px solid rgb(0, 0, 0);
        }

        .inicio-sd-page .centrar-card {
          border: 3px solid white;
          width: 900px;
          max-width: 95%;
          min-height: 400px;
          margin: 0 auto;
          margin-top: 60px;
          padding-bottom: 24px;
          border-radius: 30px 30px;
        }

        .inicio-sd-page .card-title {
          margin-left: 50px;
        }

        .inicio-sd-page .subtitulo {
          font-size: 60px;
          text-align: center;
          margin-top: 20px;
        }

        @media (max-width: 992px) {
          .inicio-sd-page .navbar-brand {
            font-size: 32px;
            margin-left: 0 !important;
          }

          .inicio-sd-page .centrar-card {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
          }

          .inicio-sd-page .card {
            margin-left: 0;
          }
        }
      `}</style>

      <div className="inicio-sd-page">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
          <div className="dropdown" style={{ marginLeft: "20px" }}>
            <button
              className="btn btn-secondary dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Menú
            </button>
            <ul className="dropdown-menu dropdown-menu-dark">
              <li>
                <Link className="dropdown-item" to="/register">
                  Registrarse
                </Link>
              </li>
              <li>
                <Link className="dropdown-item" to="/login">
                  Iniciar Sesión
                </Link>
              </li>
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <Link className="dropdown-item" to="/home">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="container-fluid">
            <span className="navbar-brand" style={{ marginLeft: "280px" }}>
              <img
                className="imagenPortada"
                src="/imagenes/logoFerreteria.png"
                alt="Logo Fábrica San Diego"
              />{" "}
              FRABRICA SAN DIEGO
            </span>
          </div>
        </nav>

        <p className="subtitulo">¿Que ofrecemos?</p>

        <div className="centrar-card">
          <div className="card">
            <img
              src="/imagenes/Fabrica.jpg"
              className="card-img-top"
              style={{ width: "200px", marginLeft: "20px", marginTop: "11px" }}
              alt="Reparación de bicicletas"
            />
            <div className="card-body">
              <h5 className="card-title">Reparación</h5>
              <p className="card-text">
                En nuestra empresa reparamos todo tipo de bicleta, desde bicicletas de montañas hasta
                bicicletas pisteras
              </p>
            </div>
          </div>

          <div className="card">
            <img
              src="/imagenes/Fabrica2.jpg"
              className="card-img-top"
              style={{ width: "220px", marginLeft: "20px" }}
              alt="Arriendo de bicicletas"
            />
            <div className="card-body">
              <h5 className="card-title">Arriendo</h5>
              <p className="card-text">
                Con nosotros puedes arrendar todo tipo de bicicletas, ya sea para viajes largos hasta
                cortos como para la familia
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}