import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [query, setQuery] = useState("");
  const [resultados, setResultados] = useState([]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const buscarUsuarios = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const res = await API.get(`/usuarios/buscar?q=${query}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setResultados(res.data);
    } catch (err) {
      console.error("❌ Error en la búsqueda:", err);
    }
  };

  const handleSelectUsuario = (id) => {
    navigate(`/perfil/${id}`);
    setQuery("");
    setResultados([]);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-black shadow-sm">
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold text-success" to="/">
            ⚽ Home
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            {token && (
              <>
                <ul className="navbar-nav me-3">
                  <li className="nav-item">
                    <Link className="nav-link" to="/cromos">Cromos</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/coleccion">Mi Colección</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/perfil">Perfil</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/usuarios">Usuarios</Link>
                  </li>
                </ul>

                {/* 🔍 Buscador pegado a la izquierda */}
                <form className="d-flex" onSubmit={buscarUsuarios}>
                  <input
                    className="form-control bg-dark text-white border-secondary me-2"
                    type="search"
                    placeholder="Buscar usuarios..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <button className="btn btn-outline-success" type="submit">
                    Buscar
                  </button>
                </form>
              </>
            )}

            {/* 🔑 Botones de login/logout */}
            <div className="ms-auto d-flex">
              {token ? (
                <button className="btn btn-outline-danger" onClick={handleLogout}>
                  Cerrar sesión
                </button>
              ) : (
                <>
                  <Link className="btn btn-outline-light me-2" to="/login">
                    Login
                  </Link>
                  <Link className="btn btn-success" to="/registro">
                    Registro
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* 📌 Resultados debajo del nav */}
      {token && resultados.length > 0 && (
        <div
          className="bg-dark text-white p-3 position-absolute w-100 shadow"
          style={{ top: "56px", zIndex: 1000 }}
        >
          <h6 className="text-success">Resultados:</h6>
          <ul className="list-group">
            {resultados.map((usuario) => (
              <li
                key={usuario.id}
                className="list-group-item bg-dark text-white border-secondary"
                onClick={() => handleSelectUsuario(usuario.id)}
                style={{ cursor: "pointer" }}
              >
                {usuario.nombre}{" "}
                <span className="text-muted">({usuario.email})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

export default Navbar;
