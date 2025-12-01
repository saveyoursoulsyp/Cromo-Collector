import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    API.post("/usuarios/login", formData)
      .then((res) => {
        localStorage.setItem("token", res.data.token);
        toast.success("✅ Login exitoso");
        navigate("/");
      })
      .catch((err) => {
        console.error(err);
        toast.error("❌ Credenciales incorrectas");
      });
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card bg-black text-light shadow-lg p-4" style={{ width: "400px" }}>
        <h2 className="mb-4 text-center text-success">🔑 Iniciar Sesión</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-light">Correo</label>
            <input
              type="email"
              name="email"
              className="form-control bg-dark text-light border-secondary"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label text-light">Contraseña</label>
            <input
              type="password"
              name="password"
              className="form-control bg-dark text-light border-secondary"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
