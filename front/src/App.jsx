import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Layout from "./components/Layout";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Cromos from "./pages/Cromos";
import Home from "./pages/Home";
import Coleccion from "./pages/Coleccion";
import Perfil from "./pages/Perfil";
import PerfilPublico from "./pages/PerfilPublico";
import Usuarios from "./pages/Usuarios";
import Buzon from "./pages/Buzon";
import Conversacion from "./pages/Conversacion";

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cromos" element={<Cromos />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/coleccion" element={<Coleccion />} />
          <Route path="/perfil" element={<Perfil />} /> 
          <Route path="/perfil/:id" element={<PerfilPublico />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/buzon" element={<Buzon />} />
          <Route path="/conversacion/:id" element={<Conversacion />} />
        </Routes>
      </Layout>

      {/* Contenedor global de notificaciones */}
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover 
        theme="dark" 
      />
    </Router>
  );
}

export default App;
