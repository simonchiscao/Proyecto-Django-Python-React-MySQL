import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, Navigate, Outlet } from "react-router-dom";
import { apiRequest } from "./services/api";
import { MainLayout } from "./components/layout/MainLayout";
import { Inicio } from "./components/index/Inicio";
import { Login } from "./components/login/Login";
import { Register } from "./components/register/Register";
import { Home } from "./components/home/Home";

// Arriendo
import { AgregarArriendo } from "./components/arriendo/AgregarArriendo";
import { Arrendar } from "./components/arriendo/Arrendar";
import { HistorialArriendo } from "./components/arriendo/HistorialArriendo";

// Carro
import { CarritoCompra } from "./components/carro/CarritoCompra";
import { Wit } from "./components/carro/Wit";

// Inventario y Stock
import { InventarioStock } from "./components/InventarioStock/InventarioStock";
import { AgregarStock } from "./components/InventarioStock/AgregarStock";

// Ofertas
import { ListadoOfertas } from "./components/ofertas/Ofertas";
import { Ofertas } from "./components/ofertas/ListadoOfertas";

// Producto y Seguimiento
import { ListarProducto } from "./components/producto/ListarProducto";
import { AddProducto } from "./components/producto/AddProducto";
import { Seguimiento } from "./components/producto/Seguimiento";
import { FormularioSeguimiento } from "./components/producto/FormularioSeguimiento";
import { SeguimientoCrud } from "./components/producto/SeguimientoCrud";

// Promocion
import { AddPromociones } from "./components/promocion/Promocion";
import { ListarPromocion } from "./components/promocion/ListarPromocion";

// Reparacion
import { ReparacionBicicleta } from "./components/reparacion/Reparacion";
import { HistorialReparacion } from "./components/reparacion/Historial";

// Tecnico
import { ListadoProductoCorreo } from "./components/tecnico/ListadoReparacion";
import { EnviarCorreo } from "./components/tecnico/EnviarCorreo";
import { CorreoEnviado } from "./components/tecnico/Success";

interface RespuestaSesion {
  authenticated?: boolean;
  is_authenticated?: boolean;
  user?: {
    username?: string;
    is_superuser?: boolean;
    permissions?: string[];
  } | null;
}

function RutaProtegida() {
  const [estado, setEstado] = useState<"cargando" | "autorizado" | "denegado">("cargando");

  useEffect(() => {
    let activo = true;

    apiRequest<RespuestaSesion>("/api/auth/sesion/")
      .then((res) => {
        if (!activo) return;
        const estaAutenticado = Boolean(
          res.authenticated ?? res.is_authenticated ?? res.user
        );
        setEstado(estaAutenticado ? "autorizado" : "denegado");
      })
      .catch(() => {
        if (!activo) return;
        setEstado("denegado");
      });

    return () => {
      activo = false;
    };
  }, []);

  if (estado === "cargando") {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0b1120",
          color: "#f8fafc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.75rem",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        <i className="fas fa-spinner fa-spin" style={{ color: "#f97316", fontSize: "1.25rem" }} />
        <span>Verificando sesión...</span>
      </div>
    );
  }

  if (estado === "denegado") {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Acceso público / autenticación */}
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas protegidas: exigen sesión activa */}
        <Route element={<RutaProtegida />}>
          <Route element={<MainLayout />}>
            <Route path="/home" element={<Home />} />

            {/* Arriendo */}
            <Route path="/arrendar" element={<Arrendar />} />
            <Route path="/arriendo/agregar" element={<AgregarArriendo />} />
            <Route path="/historial-arriendo" element={<HistorialArriendo />} />

            {/* Carro */}
            <Route path="/carrito" element={<CarritoCompra />} />
            <Route path="/carro/wit" element={<Wit />} />

            {/* InventarioStock */}
            <Route path="/inventario" element={<InventarioStock />} />
            <Route path="/inventario/agregar" element={<AgregarStock />} />

            {/* Ofertas */}
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/ofertas/listado" element={<ListadoOfertas />} />

            {/* Producto y Seguimiento */}
            <Route path="/productos" element={<ListarProducto />} />
            <Route path="/productos/agregar" element={<AddProducto />} />
            <Route path="/seguimiento" element={<Seguimiento />} />
            <Route path="/seguimiento/formulario" element={<FormularioSeguimiento />} />
            <Route path="/seguimiento-crud" element={<SeguimientoCrud />} />

            {/* Promocion */}
            <Route path="/promociones" element={<ListarPromocion />} />
            <Route path="/promociones/listado" element={<AddPromociones />} />

            {/* Reparacion */}
            <Route path="/reparacion" element={<ReparacionBicicleta />} />
            <Route path="/historial-reparacion" element={<HistorialReparacion />} />

            {/* Tecnico */}
            <Route path="/tecnico/reparaciones" element={<ListadoProductoCorreo />} />
            <Route path="/correo" element={<EnviarCorreo />} />
            <Route path="/tecnico/success" element={<CorreoEnviado />} />
          </Route>
        </Route>

        {/* Siempre al final */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;