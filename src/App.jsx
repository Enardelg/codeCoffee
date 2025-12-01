import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./componentes/Header";
import Footer from "./componentes/Footer";
import Inicio from "./pages/Inicio";
import Menu from "./pages/Menu";
import ProductoDetalle from "./pages/DetalleProdutos";
import Formulario from "./componentes/Formulario";
import Carrito from "./componentes/Carrito";
import RutaProtegida from "./componentes/Rutaprotegida";
import Admin from "./componentes/Admin";
import Login from "./pages/Login";

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/servicios" element={<Menu />} />
          <Route path="/productos/:id" element={<ProductoDetalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contacto" element={<Formulario />} />
          <Route
            path="/carrito"
            element={
              <RutaProtegida>
                <Carrito />
              </RutaProtegida>
            }
          />
          <Route
            path="/admin"
            element={
              <RutaProtegida>
                <Admin />
              </RutaProtegida>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
