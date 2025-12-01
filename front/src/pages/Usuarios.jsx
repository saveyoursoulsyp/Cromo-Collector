import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import { toast } from "react-toastify";

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/usuarios/todos", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsuarios(res.data);
    } catch (err) {
      console.error("❌ Error al cargar usuarios:", err);
      toast.error("Error al cargar usuarios");
    }
  };

  const handleBuscar = async (texto) => {
    setBusqueda(texto);

    try {
      const token = localStorage.getItem("token");

      // Si hay texto, buscamos jugadores repetidos
      if (texto.trim().length > 2) {
        const res = await API.get(`/usuarios/buscar-repetidos?jugador=${texto}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.length > 0) {
          setUsuarios(res.data);
        } else {
          toast.info("Nadie tiene ese jugador repetido 😢");
          setUsuarios([]);
        }
      } else {
        // Si el texto está vacío, recargamos todos
        cargarUsuarios();
      }
    } catch (err) {
      console.error("❌ Error al buscar jugadores repetidos:", err);
      toast.error("Error al buscar repetidos");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4 text-light">👥 Usuarios</h2>

      {/* Barra de búsqueda */}
      <div className="input-group mb-3">
        <span className="input-group-text bg-secondary text-light border-secondary">🔍</span>
        <input
          type="text"
          className="form-control bg-dark text-white border-secondary placeholder-blanco"
          placeholder="Buscar usuario o jugador repetido..."
          value={busqueda}
          onChange={(e) => handleBuscar(e.target.value)}
        />
      </div>

      {usuarios.length === 0 ? (
        <p className="text-muted">No se encontraron resultados</p>
      ) : (
        <ul className="list-group">
          {usuarios.map((u) => (
            <li
              key={u.id}
              className="list-group-item d-flex justify-content-between align-items-center bg-dark text-white border-secondary"
            >
              <div>
                <strong>{u.nombre}</strong>{" "}
                <span className="text-muted">({u.email})</span>
                <br />
                <span className="badge bg-info text-dark mt-1">
                  🌍 {u.comunidad || "Sin comunidad"}
                </span>
              </div>
              <div>
                <Link
                  to={`/perfil/${u.id}`}
                  className="btn btn-outline-info btn-sm me-2"
                >
                  Ver repetidos
                </Link>
                <button
                  className="btn btn-outline-success btn-sm"
                  onClick={() => toast.info("Aquí podrías enviar mensaje 😄")}
                >
                  Enviar mensaje
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Usuarios;
