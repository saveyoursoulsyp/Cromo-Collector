import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Buzon() {
  const [conversaciones, setConversaciones] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBuzon = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/usuarios/buzon", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setConversaciones(res.data);
      } catch (err) {
        console.error("❌ Error al cargar buzón:", err);
      }
    };

    fetchBuzon();
  }, []);

  return (
    <div className="container py-4 text-light">
      <h2 className="mb-4">📬 Mi Buzón</h2>

      {conversaciones.length > 0 ? (
        <ul className="list-group">
          {conversaciones.map((conv) => (
            <li
              key={conv.conversacion_id}
              className="list-group-item bg-dark text-light d-flex justify-content-between align-items-center"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/conversacion/${conv.conversacion_id}`)}
            >
              <div>
                <strong>{conv.otro_usuario_nombre}</strong>{" "}
                <span className="text-muted">({conv.otro_usuario_email})</span>
                <br />
                <small className="text-muted">{conv.ultimo_mensaje}</small>
              </div>
              <span className="badge bg-secondary">
                {new Date(conv.fecha).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">No tienes conversaciones aún.</p>
      )}
    </div>
  );
}

export default Buzon;
