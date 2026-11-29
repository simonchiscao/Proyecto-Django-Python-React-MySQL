import { useState, type SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface ErroresRegistro {
  username?: string[];
  email?: string[];
  password1?: string[];
  password2?: string[];
  non_field_errors?: string[];
}

interface RespuestaRegistro {
  mensaje?: string;
  error?: string;
  errors?: ErroresRegistro;
}

export function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const [mostrarPassword1, setMostrarPassword1] = useState(false);
  const [mostrarPassword2, setMostrarPassword2] = useState(false);
  const [erroresCampo, setErroresCampo] = useState<ErroresRegistro>({});
  const [enviando, setEnviando] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErroresCampo({});
    setEnviando(true);

    try {
      const res = await apiRequest<RespuestaRegistro>("/api/auth/register/", {
        method: "POST",
        body: JSON.stringify({
          username,
          email,
          password1,
          password2,
        }),
      });

      if (res.errors) {
        setErroresCampo(res.errors);
      }

      await Swal.fire({
        title: "Se ha creado correctamente",
        text: res.mensaje || "Tu cuenta ha sido registrada exitosamente.",
        icon: "success",
      });

      navigate("/login");
    } catch (err) {
      const errorObj = err as Error & { data?: RespuestaRegistro };
      if (errorObj.data?.errors) {
        setErroresCampo(errorObj.data.errors);
      }

      await Swal.fire({
        title: "No se pudo completar el registro",
        text: errorObj.message || "Revisa los datos ingresados e inténtalo nuevamente.",
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <style>{`
        .register-glass-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --glass-bg: rgba(15, 23, 42, 0.74);
          --glass-border: rgba(255, 255, 255, 0.16);
          --input-bg: rgba(255, 255, 255, 0.08);
          --input-border: rgba(255, 255, 255, 0.2);
          --text-main: #f8fafc;
          --text-muted: #cbd5e1;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 2rem 6%;
          color: var(--text-main);
          background-repeat: no-repeat;
          background-size: cover;
          background-position: center center;
          background-attachment: fixed;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        .register-glass-page * {
          box-sizing: border-box;
        }

        .register-glass-page .register-card {
          width: 100%;
          max-width: 470px;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          padding: 2.35rem 2.25rem;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65);
          animation: fadeUp 0.45s ease-out;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .register-glass-page .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.35rem;
        }

        .register-glass-page .brand-icon {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), #fb923c);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 1.35rem;
          box-shadow: 0 8px 20px -4px rgba(249, 115, 22, 0.5);
        }

        .register-glass-page .brand-name {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .register-glass-page .brand-name span {
          color: var(--primary);
        }

        .register-glass-page .header-text {
          margin-bottom: 1.4rem;
        }

        .register-glass-page .header-text h2 {
          font-size: 1.6rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .register-glass-page .header-text p {
          font-size: 0.88rem;
          color: var(--text-muted);
          margin: 0;
        }

        .register-glass-page .form-group {
          margin-bottom: 1rem;
        }

        .register-glass-page .form-group label {
          display: block;
          font-size: 0.84rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.4rem;
        }

        .register-glass-page .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .register-glass-page .input-wrapper i.field-icon {
          position: absolute;
          left: 14px;
          font-size: 1rem;
          color: #94a3b8;
          pointer-events: none;
          transition: color 0.2s ease;
          z-index: 2;
        }

        .register-glass-page .input-wrapper input {
          width: 100%;
          padding: 0.75rem 2.65rem 0.75rem 2.55rem;
          background: var(--input-bg);
          border: 1px solid var(--input-border);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.93rem;
          outline: none;
          transition: all 0.2s ease;
        }

        .register-glass-page .input-wrapper input::placeholder {
          color: #94a3b8;
        }

        .register-glass-page .input-wrapper input:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .register-glass-page .input-wrapper:focus-within i.field-icon {
          color: var(--primary);
        }

        .register-glass-page .toggle-password {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 4px;
          font-size: 1.05rem;
          transition: color 0.2s ease;
          z-index: 2;
        }

        .register-glass-page .toggle-password:hover {
          color: #ffffff;
        }

        .register-glass-page .field-errors {
          list-style: none;
          padding: 0;
          margin: 0.35rem 0 0 0;
          font-size: 0.78rem;
          color: #fca5a5;
        }

        .register-glass-page .alert-nonfield {
          background: rgba(239, 68, 68, 0.18);
          border: 1px solid rgba(239, 68, 68, 0.45);
          color: #fecaca;
          padding: 0.7rem 0.95rem;
          border-radius: 10px;
          font-size: 0.83rem;
          margin-bottom: 1rem;
        }

        .register-glass-page .buttonRegistrar {
          width: 100%;
          height: 46px;
          margin-top: 0.6rem;
          border: none;
          outline: none;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          color: #ffffff;
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 10px 25px -5px rgba(249, 115, 22, 0.45);
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }

        .register-glass-page .buttonRegistrar:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        .register-glass-page .buttonRegistrar:active:not(:disabled) {
          transform: translateY(0);
        }

        .register-glass-page .buttonRegistrar:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .register-glass-page .login-footer {
          margin-top: 1.35rem;
          padding-top: 1.05rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          text-align: center;
          font-size: 0.88rem;
          color: var(--text-muted);
        }

        .register-glass-page .textLogin {
          color: var(--primary);
          font-weight: 700;
          text-decoration: none;
          margin-left: 0.25rem;
          transition: color 0.2s ease;
        }

        .register-glass-page .textLogin:hover {
          color: #fdba74;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .register-glass-page {
            justify-content: center;
            padding: 1.5rem;
          }

          .register-glass-page .register-card {
            padding: 2rem 1.4rem;
          }
        }
      `}</style>

      <div
        className="register-glass-page"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.72) 0%, rgba(9, 13, 22, 0.3) 55%, rgba(9, 13, 22, 0.1) 100%), url('/imagenes/Portadalogin.jpg')",
        }}
      >
        <main className="register-card">
          <div className="brand">
            <div className="brand-icon">
              <i className="bi bi-bicycle" />
            </div>
            <div className="brand-name">
              Mister<span>Bikes</span>
            </div>
          </div>

          <div className="header-text">
            <h2>Registro de cuenta</h2>
            <p>Crea tu cuenta para comenzar a pedalear con nosotros</p>
          </div>

          {erroresCampo.non_field_errors && erroresCampo.non_field_errors.length > 0 && (
            <div className="alert-nonfield">
              {erroresCampo.non_field_errors.map((errMsg, idx) => (
                <div key={idx}>{errMsg}</div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="id_username">Nombre de usuario</label>
              <div className="input-wrapper">
                <i className="bi bi-person field-icon" />
                <input
                  id="id_username"
                  name="username"
                  type="text"
                  placeholder="Elige un nombre de usuario"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              {erroresCampo.username && erroresCampo.username.length > 0 && (
                <ul className="field-errors">
                  {erroresCampo.username.map((errMsg, idx) => (
                    <li key={idx}>{errMsg}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="id_email">Correo Electrónico</label>
              <div className="input-wrapper">
                <i className="bi bi-envelope field-icon" />
                <input
                  id="id_email"
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              {erroresCampo.email && erroresCampo.email.length > 0 && (
                <ul className="field-errors">
                  {erroresCampo.email.map((errMsg, idx) => (
                    <li key={idx}>{errMsg}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="id_password1">Contraseña</label>
              <div className="input-wrapper">
                <i className="bi bi-lock field-icon" />
                <input
                  id="id_password1"
                  name="password1"
                  type={mostrarPassword1 ? "text" : "password"}
                  placeholder="Crea una contraseña segura"
                  value={password1}
                  onChange={(e) => setPassword1(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setMostrarPassword1((prev) => !prev)}
                  aria-label="Mostrar u ocultar contraseña"
                >
                  <i className={`bi ${mostrarPassword1 ? "bi-eye-slash" : "bi-eye"}`} />
                </button>
              </div>
              {erroresCampo.password1 && erroresCampo.password1.length > 0 && (
                <ul className="field-errors">
                  {erroresCampo.password1.map((errMsg, idx) => (
                    <li key={idx}>{errMsg}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="id_password2">Repita su contraseña</label>
              <div className="input-wrapper">
                <i className="bi bi-shield-lock field-icon" />
                <input
                  id="id_password2"
                  name="password2"
                  type={mostrarPassword2 ? "text" : "password"}
                  placeholder="Repite tu contraseña"
                  value={password2}
                  onChange={(e) => setPassword2(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setMostrarPassword2((prev) => !prev)}
                  aria-label="Mostrar u ocultar confirmación"
                >
                  <i className={`bi ${mostrarPassword2 ? "bi-eye-slash" : "bi-eye"}`} />
                </button>
              </div>
              {erroresCampo.password2 && erroresCampo.password2.length > 0 && (
                <ul className="field-errors">
                  {erroresCampo.password2.map((errMsg, idx) => (
                    <li key={idx}>{errMsg}</li>
                  ))}
                </ul>
              )}
            </div>

            <button type="submit" className="buttonRegistrar" disabled={enviando}>
              {enviando ? "Registrando..." : "Registrarse"}
            </button>

            <div className="login-footer">
              ¿Ya tienes una cuenta?
              <Link className="textLogin" to="/login">
                Iniciar Sesión
              </Link>
            </div>
          </form>
        </main>
      </div>
    </>
  );
}