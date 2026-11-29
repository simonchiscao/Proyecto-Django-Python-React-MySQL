import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export function Inicio() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMenuAbierto(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuAbierto(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <style>{`
        .inicio-sd-page {
          --primary: #f97316;
          --primary-hover: #ea580c;
          --bg-main: #0b1120;
          --bg-secondary: #1e293b;
          --glass-bg: rgba(15, 23, 42, 0.76);
          --glass-border: rgba(255, 255, 255, 0.12);
          --text-main: #f8fafc;
          --text-muted: #94a3b8;
          position: relative;
          min-height: 100vh;
          background:
            radial-gradient(circle at 85% 12%, rgba(249, 115, 22, 0.16), transparent 42%),
            radial-gradient(circle at 12% 78%, rgba(56, 189, 248, 0.08), transparent 45%),
            var(--bg-main);
          color: var(--text-main);
          font-family: 'Plus Jakarta Sans', sans-serif;
          overflow-x: hidden;
          padding-bottom: 4rem;
        }

        .inicio-sd-page * {
          box-sizing: border-box;
        }

        /* Sutil rejilla técnica de taller */
        .inicio-sd-page::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.022) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(circle at 50% 35%, black 25%, transparent 82%);
          z-index: 0;
        }

        .inicio-sd-page .content-layer {
          position: relative;
          z-index: 1;
        }

        /* Navbar cinematográfico */
        .inicio-sd-page .sd-navbar {
          position: sticky;
          top: 0;
          z-index: 1030;
          background: rgba(11, 17, 32, 0.82);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--glass-border);
          padding: 0.85rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .inicio-sd-page .sd-brand {
          display: flex;
          align-items: center;
          gap: 0.95rem;
          text-decoration: none;
          color: #ffffff;
        }

        .inicio-sd-page .imagenPortada {
          width: 54px;
          height: 54px;
          object-fit: cover;
          border-radius: 14px;
          border: 1.5px solid rgba(249, 115, 22, 0.55);
          box-shadow: 0 8px 24px -6px rgba(249, 115, 22, 0.45);
          background: #0f172a;
          padding: 3px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .inicio-sd-page .sd-brand:hover .imagenPortada {
          transform: scale(1.04) rotate(-1.5deg);
          border-color: #fb923c;
        }

        .inicio-sd-page .brand-text-wrap {
          display: flex;
          flex-direction: column;
        }

        .inicio-sd-page .navbar-brand {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.95rem;
          letter-spacing: 0.08em;
          line-height: 1;
          color: #ffffff;
          margin: 0;
          padding: 0;
        }

        .inicio-sd-page .navbar-brand span.accent {
          color: var(--primary);
        }

        .inicio-sd-page .brand-tagline {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-top: 0.2rem;
        }

        /* Dropdown de acceso */
        .inicio-sd-page .sd-dropdown {
          position: relative;
        }

        .inicio-sd-page .sd-menu-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.62rem 1.15rem;
          border-radius: 12px;
          background: rgba(30, 41, 59, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #f8fafc;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .inicio-sd-page .sd-menu-btn:hover {
          border-color: rgba(249, 115, 22, 0.55);
          background: rgba(30, 41, 59, 1);
          box-shadow: 0 8px 20px -8px rgba(249, 115, 22, 0.45);
        }

        .inicio-sd-page .sd-dropdown-panel {
          position: absolute;
          right: 0;
          top: calc(100% + 0.6rem);
          min-width: 220px;
          background: rgba(15, 23, 42, 0.96);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 16px;
          padding: 0.5rem;
          box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.75);
          animation: menuPop 0.18s ease-out;
          z-index: 1060;
        }

        @keyframes menuPop {
          from {
            opacity: 0;
            transform: translateY(-6px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .inicio-sd-page .sd-menu-item {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          padding: 0.65rem 0.8rem;
          border-radius: 10px;
          color: #e2e8f0;
          text-decoration: none;
          font-size: 0.88rem;
          font-weight: 600;
          transition: all 0.15s ease;
        }

        .inicio-sd-page .sd-menu-item i {
          width: 18px;
          text-align: center;
          color: #fb923c;
        }

        .inicio-sd-page .sd-menu-item:hover {
          background: rgba(249, 115, 22, 0.16);
          color: #ffffff;
        }

        .inicio-sd-page .sd-menu-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
          margin: 0.4rem 0.5rem;
        }

        /* Hero / Encabezado principal */
        .inicio-sd-page .hero-section {
          max-width: 1080px;
          margin: 3rem auto 0 auto;
          padding: 0 1.5rem;
          text-align: center;
          animation: fadeUp 0.5s ease-out;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .inicio-sd-page .hero-kicker {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.38rem 0.95rem;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #fdba74;
          background: rgba(249, 115, 22, 0.13);
          border: 1px solid rgba(249, 115, 22, 0.32);
          margin-bottom: 1rem;
        }

        .inicio-sd-page .subtitulo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(2.8rem, 6vw, 4.4rem);
          letter-spacing: 0.05em;
          line-height: 1.02;
          color: #ffffff;
          margin: 0;
          text-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
        }

        .inicio-sd-page .subtitulo span.highlight {
          background: linear-gradient(135deg, #f97316, #fbbf24);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .inicio-sd-page .hero-lead {
          max-width: 640px;
          margin: 0.85rem auto 0 auto;
          color: var(--text-muted);
          font-size: 1rem;
          line-height: 1.6;
        }

        /* Contenedor principal de servicios */
        .inicio-sd-page .centrar-card {
          max-width: 1080px;
          width: calc(100% - 3rem);
          margin: 2.5rem auto 0 auto;
          padding: 2.25rem;
          border-radius: 28px;
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border);
          box-shadow:
            0 30px 60px -15px rgba(0, 0, 0, 0.72),
            inset 0 1px 0 rgba(255, 255, 255, 0.08);
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.85rem;
          animation: fadeUp 0.65s ease-out;
        }

        /* Tarjetas de servicio cinematográficas */
        .inicio-sd-page .card {
          position: relative;
          display: flex;
          flex-direction: column;
          background: linear-gradient(180deg, rgba(30, 41, 59, 0.72) 0%, rgba(15, 23, 42, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.11);
          border-radius: 22px;
          overflow: hidden;
          margin: 0;
          width: 100%;
          box-shadow: 0 18px 36px -14px rgba(0, 0, 0, 0.65);
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }

        .inicio-sd-page .card:hover {
          transform: translateY(-6px);
          border-color: rgba(249, 115, 22, 0.5);
          box-shadow: 0 26px 48px -14px rgba(249, 115, 22, 0.28);
        }

        .inicio-sd-page .card-media-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #090d16;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .inicio-sd-page .card-media-wrap::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 42%, rgba(15, 23, 42, 0.88) 100%);
          pointer-events: none;
        }

        .inicio-sd-page .card-img-top {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          margin: 0 !important;
          transition: transform 0.45s ease;
        }

        .inicio-sd-page .card:hover .card-img-top {
          transform: scale(1.05);
        }

        .inicio-sd-page .card-tag {
          position: absolute;
          top: 0.9rem;
          left: 0.9rem;
          z-index: 2;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          background: rgba(11, 17, 32, 0.78);
          backdrop-filter: blur(10px);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.35);
        }

        .inicio-sd-page .card-body {
          padding: 1.5rem 1.6rem 1.65rem 1.6rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .inicio-sd-page .card-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 2rem;
          letter-spacing: 0.04em;
          color: #ffffff;
          margin: 0 0 0.5rem 0 !important;
          line-height: 1.05;
        }

        .inicio-sd-page .card-text {
          color: #cbd5e1;
          font-size: 0.95rem;
          line-height: 1.6;
          margin: 0 0 1.35rem 0;
          flex: 1;
        }

        .inicio-sd-page .card-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.72rem 1.2rem;
          border-radius: 12px;
          font-size: 0.88rem;
          font-weight: 700;
          text-decoration: none;
          color: #ffffff;
          background: linear-gradient(135deg, var(--primary), var(--primary-hover));
          box-shadow: 0 10px 22px -6px rgba(249, 115, 22, 0.5);
          transition: transform 0.18s ease, box-shadow 0.2s ease;
          align-self: flex-start;
        }

        .inicio-sd-page .card-cta:hover {
          color: #ffffff;
          transform: translateY(-1px);
          box-shadow: 0 14px 26px -6px rgba(249, 115, 22, 0.68);
        }

        .inicio-sd-page .card-cta i {
          font-size: 0.8rem;
          transition: transform 0.18s ease;
        }

        .inicio-sd-page .card-cta:hover i {
          transform: translateX(3px);
        }

        @media (max-width: 820px) {
          .inicio-sd-page .centrar-card {
            grid-template-columns: 1fr;
            padding: 1.35rem;
            border-radius: 22px;
          }
        }

        @media (max-width: 576px) {
          .inicio-sd-page .sd-navbar {
            padding: 0.75rem 1rem;
          }

          .inicio-sd-page .navbar-brand {
            font-size: 1.5rem;
          }

          .inicio-sd-page .brand-tagline {
            display: none;
          }

          .inicio-sd-page .imagenPortada {
            width: 44px;
            height: 44px;
          }

          .inicio-sd-page .hero-section {
            margin-top: 2rem;
          }

          .inicio-sd-page .card-cta {
            width: 100%;
          }
        }
      `}</style>

      <div className="inicio-sd-page">
        <div className="content-layer">
          <nav className="sd-navbar">
            <Link to="/home" className="sd-brand">
              <img
                className="imagenPortada"
                src="/imagenes/logoFerreteria.png"
                alt="Logo Fábrica San Diego"
              />
              <div className="brand-text-wrap">
                <span className="navbar-brand">
                  FÁBRICA <span className="accent">SAN DIEGO</span>
                </span>
                <span className="brand-tagline">Taller &amp; Movilidad Urbana</span>
              </div>
            </Link>

            <div className="sd-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className="sd-menu-btn"
                aria-expanded={menuAbierto}
                onClick={() => setMenuAbierto((prev) => !prev)}
              >
                <i className="fas fa-bars" style={{ color: "#fb923c" }} />
                <span>Menú</span>
                <i
                  className={`fas fa-chevron-${menuAbierto ? "up" : "down"}`}
                  style={{ fontSize: "0.72rem", color: "#94a3b8" }}
                />
              </button>

              {menuAbierto && (
                <div className="sd-dropdown-panel" role="menu">
                  <Link
                    className="sd-menu-item"
                    to="/register"
                    onClick={() => setMenuAbierto(false)}
                  >
                    <i className="fas fa-user-plus" />
                    <span>Registrarse</span>
                  </Link>
                  <Link
                    className="sd-menu-item"
                    to="/login"
                    onClick={() => setMenuAbierto(false)}
                  >
                    <i className="fas fa-sign-in-alt" />
                    <span>Iniciar Sesión</span>
                  </Link>
                  <div className="sd-menu-divider" />
                  <Link
                    className="sd-menu-item"
                    to="/home"
                    onClick={() => setMenuAbierto(false)}
                  >
                    <i className="fas fa-phone-alt" />
                    <span>Contacto</span>
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <header className="hero-section">
            <div className="hero-kicker">
              <i className="fas fa-bolt" />
              <span>Ingeniería sobre dos ruedas</span>
            </div>
            <h1 className="subtitulo">
              ¿QUÉ <span className="highlight">OFRECEMOS?</span>
            </h1>
            <p className="hero-lead">
              Servicio técnico especializado y bicicletas listas para rodar en cada ruta, desde
              salidas diarias hasta aventuras en familia.
            </p>
          </header>

          <section className="centrar-card" aria-label="Servicios principales">
            <article className="card">
              <div className="card-media-wrap">
                <span className="card-tag">
                  <i className="fas fa-tools" /> Taller Especializado
                </span>
                <img
                  src="/imagenes/Fabrica.jpg"
                  className="card-img-top"
                  alt="Reparación de bicicletas"
                />
              </div>
              <div className="card-body">
                <h2 className="card-title">Reparación</h2>
                <p className="card-text">
                  En nuestra empresa reparamos todo tipo de bicicleta, desde bicicletas de montañas
                  hasta bicicletas pisteras
                </p>
                <Link to="/login" className="card-cta">
                  <span>Solicitar servicio</span>
                  <i className="fas fa-arrow-right" />
                </Link>
              </div>
            </article>

            <article className="card">
              <div className="card-media-wrap">
                <span className="card-tag">
                  <i className="fas fa-bicycle" /> Flota Disponible
                </span>
                <img
                  src="/imagenes/Fabrica2.jpg"
                  className="card-img-top"
                  alt="Arriendo de bicicletas"
                />
              </div>
              <div className="card-body">
                <h2 className="card-title">Arriendo</h2>
                <p className="card-text">
                  Con nosotros puedes arrendar todo tipo de bicicletas, ya sea para viajes largos
                  hasta cortos como para la familia
                </p>
                <Link to="/login" className="card-cta">
                  <span>Explorar arriendo</span>
                  <i className="fas fa-arrow-right" />
                </Link>
              </div>
            </article>
          </section>
        </div>
      </div>
    </>
  );
}