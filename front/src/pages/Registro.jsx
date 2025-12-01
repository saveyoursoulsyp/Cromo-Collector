import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

function Registro() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    comunidad: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/usuarios/registro", formData)
      .then(() => {
        toast.success("✅ Usuario registrado correctamente");
        navigate("/login");
      })
      .catch((err) => {
        console.error(err);
        toast.error("❌ Error al registrar usuario");
      });
  };

  const comunidades = [
    "Andalucía", "Aragón", "Asturias", "Baleares", "Canarias",
    "Cantabria", "Castilla-La Mancha", "Castilla y León", "Cataluña",
    "Comunidad Valenciana", "Extremadura", "Galicia", "Madrid",
    "Murcia", "Navarra", "País Vasco", "La Rioja", "Ceuta", "Melilla"
  ];

  return (
    <div className="container d-flex flex-column justify-content-center align-items-center vh-100 text-light">
      <div className="card bg-dark text-white p-4 shadow-lg w-100" style={{ maxWidth: "500px" }}>
        <h2 className="mb-4 text-center">Registro</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-white">Nombre</label>
            <input
              type="text"
              name="nombre"
              className="form-control bg-dark text-white border-secondary"
              value={formData.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-white">Correo</label>
            <input
              type="email"
              name="email"
              className="form-control bg-dark text-white border-secondary"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-white">Contraseña</label>
            <input
              type="password"
              name="password"
              className="form-control bg-dark text-white border-secondary"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-white">Comunidad Autónoma</label>
            <select
              name="comunidad"
              className="form-control bg-dark text-white border-secondary"
              value={formData.comunidad}
              onChange={handleChange}
              required
            >
              <option value="">Selecciona una comunidad</option>
              {comunidades.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
}

export default Registro;
