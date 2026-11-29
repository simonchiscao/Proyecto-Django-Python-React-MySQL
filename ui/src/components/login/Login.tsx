import { useState, type SyntheticEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { apiRequest } from "../../services/api";

interface RespuestaLogin {
  mensaje?: string;
  error?: string;
  user?: {
    username?: string;
  };
}

export function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviando(true);

    try {
      const res = await apiRequest<RespuestaLogin>("/api/auth/login/", {
        method: "POST",
        body: JSON.stringify({
          usernamee: username,
          username,
          password,
          remember,
        }),
      });

      await Swal.fire({
        title: "Sesión iniciada",
        text: res.mensaje || `Bienvenido ${res.user?.username || username}`,
        icon: "success",
      });

      navigate("/home");
    } catch (err) {
      await Swal.fire({
        title: "No se ha podido iniciar su sesión",
        text: (err as Error).message || "Usuario o contraseña incorrectos",
        icon: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <style>{`
        .login-glass-page {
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

        .login-glass-page * {
          box-sizing: border-box;
        }

        .login-glass-page .inicioSesion {
          width: 100%;
          max-width: 440px;
          background: var(--glass-bg);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid var(--glass-border);
          border-radius: 20px;
          padding: 2.5rem 2.25rem;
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

        .login-glass-page .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .login-glass-page .brand-icon {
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

        .login-glass-page .brand-name {
          font-size: 1.5rem;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .login-glass-page .brand-name span {
          color: var(--primary);
        }

        .login-glass-page .header-text {
          margin-bottom: 1.5rem;
        }

        .login-glass-page .header-text h2 {
          font-size: 1.65rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #ffffff;
          margin-bottom: 0.3rem;
        }

        .login-glass-page .header-text p {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin: 0;
        }

        .login-glass-page .form-group {
          margin-bottom: 1.15rem;
        }

        .login-glass-page .form-group label.text {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.45rem;
        }

        .login-glass-page .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .login-glass-page .input-wrapper i.field-icon {
          position: absolute;
          left: 14px;
          font-size: 1rem;
          color: #94a3b8;
          pointer-events: none;
          transition: color 0.2s ease;
        }

        .login-glass-page .Nombre,
        .login-glass-page .Contraseña {
          width: 100%;
          padding: 0.8rem 2.75rem 0.8rem 2.6rem;
          background: var(--input-bg);
          border: 1px solid var(--input-border);
          border-radius: 12px;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: all 0.2s ease;
        }

        .login-glass-page .Nombre::placeholder,
        .login-glass-page .Contraseña::placeholder {
          color: #94a3b8;
        }

        .login-glass-page .Nombre:focus,
        .login-glass-page .Contraseña:focus {
          border-color: var(--primary);
          background: rgba(255, 255, 255, 0.12);
          box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.22);
        }

        .login-glass-page .input-wrapper:focus-within i.field-icon {
          color: var(--primary);
        }

        .login-glass-page .toggle-password {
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
        }

        .login-glass-page .toggle-password:hover {
          color: #ffffff;
        }

        .login-glass-page .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.84rem;
          margin-top: 0.25rem;
          margin-bottom: 1.4rem;
          color: var(--text-muted);
        }

        .login-glass-page .remember-me {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          cursor: pointer;
          margin: 0;
        }

        .login-glass-page .remember-me input[type="checkbox"] {
          accent-color: var(--primary);
          width: 15px;
          height: 15px;
          cursor: pointer;
        }

        .login-glass-page .forgot-link {
          color: #fdba74;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .login-glass-page .forgot-link:hover {
          color: var(--primary);
          text-decoration: underline;
        }

        .login-glass-page .buttonMandar {
          width: 100%;
          height: 46px;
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

        .login-glass-page .buttonMandar:hover:not(:disabled) {
          transform: translateY(-1px);
          box-shadow: 0 14px 28px -5px rgba(249, 115, 22, 0.6);
        }

        .login-glass-page .buttonMandar:active:not(:disabled) {
          transform: translateY(0);
        }

        .login-glass-page .buttonMandar:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-glass-page .regis {
          margin-top: 1.5rem;
          padding-top: 1.15rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          text-align: center;
          font-size: 0.88rem;
          color: var(--text-muted);
        }

        .login-glass-page .textRegistrar {
          color: var(--primary);
          font-weight: 700;
          text-decoration: none;
          margin-left: 0.25rem;
          transition: color 0.2s ease;
        }

        .login-glass-page .textRegistrar:hover {
          color: #fdba74;
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .login-glass-page {
            justify-content: center;
            padding: 1.5rem;
          }

          .login-glass-page .inicioSesion {
            padding: 2rem 1.4rem;
          }
        }
      `}</style>

      <div
        className="login-glass-page"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(9, 13, 22, 0.72) 0%, rgba(9, 13, 22, 0.3) 55%, rgba(9, 13, 22, 0.1) 100%), url('/imagenes/Portadalogin.jpg')",
        }}
      >
        <main className="inicioSesion">
          <div className="brand">
            <div className="brand-icon">
              <i className="bi bi-bicycle" />
            </div>
            <div className="brand-name">
              Mister<span>Bikes</span>
            </div>
          </div>

          <div className="header-text">
            <h2>Iniciar Sesión</h2>
            <p>Ingresa tus credenciales para acceder a tu cuenta</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="t1">
              <div className="form-group">
                <label className="text" htmlFor="username">
                  Nombre
                </label>
                <div className="input-wrapper">
                  <i className="bi bi-person field-icon" />
                  <input
                    className="Nombre"
                    type="text"
                    name="usernamee"
                    id="username"
                    placeholder="Ingresa tu usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="text" htmlFor="password">
                  Contraseña
                </label>
                <div className="input-wrapper">
                  <i className="bi bi-lock field-icon" />
                  <input
                    className="Contraseña"
                    type={mostrarPassword ? "text" : "password"}
                    name="password"
                    id="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setMostrarPassword((prev) => !prev)}
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    <i className={`bi ${mostrarPassword ? "bi-eye-slash" : "bi-eye"}`} />
                  </button>
                </div>
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input
                    type="checkbox"
                    name="remember"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>Recordarme</span>
                </label>
                <a
                  href="#recuperar"
                  className="forgot-link"
                  onClick={(e) => e.preventDefault()}
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              <div className="buttons">
                <button type="submit" className="buttonMandar" disabled={enviando}>
                  {enviando ? "Iniciando..." : "Iniciar"}
                </button>
              </div>

              <div className="regis">
                ¿Aún no tienes cuenta?
                <Link className="textRegistrar" to="/register">
                  Regístrate Aquí!
                </Link>
              </div>
            </div>
          </form>
        </main>
      </div>
    </>
  );
}