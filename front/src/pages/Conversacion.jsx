import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function Conversacion() {
  const { id } = useParams(); // id de la conversación
  const [mensajes, setMensajes] = useState([]);
  const [nuevoMensaje, setNuevoMensaje] = useState("");
  const [otroUsuario, setOtroUsuario] = useState(""); // 👈 nombre del otro usuario
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // cargar mensajes
  useEffect(() => {
    const fetchMensajes = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get(`/usuarios/conversacion/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const decoded = JSON.parse(atob(token.split(".")[1]));
        const myId = decoded.id;

        // marcar quién soy yo y quién es el otro
        const msgs = res.data.map((m) => ({
          ...m,
          remitente: m.remitente_id === myId ? "yo" : "otro",
        }));

        setMensajes(msgs);

        // establecer nombre del otro usuario
        if (res.data.length > 0) {
          const alguno = res.data.find((m) => m.remitente_id !== myId);
          if (alguno) setOtroUsuario(alguno.remitente_nombre);
        }
      } catch (err) {
        console.error("❌ Error al cargar conversación:", err);
      }
    };

    fetchMensajes();
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [mensajes]);

  // enviar nuevo mensaje
  const enviarMensaje = async () => {
    if (!nuevoMensaje.trim()) return;

    try {
      const token = localStorage.getItem("token");
      await API.post(
        "/usuarios/mensaje",
        { conversacionId: id, contenido: nuevoMensaje },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const decoded = JSON.parse(atob(token.split(".")[1]));
      const myId = decoded.id;

      // añadir el mensaje localmente
      setMensajes([
        ...mensajes,
        {
          id: Date.now(),
          remitente: "yo",
          remitente_id: myId,
          contenido: nuevoMensaje,
          fecha: new Date().toISOString(),
        },
      ]);

      setNuevoMensaje("");
    } catch (err) {
      console.error("❌ Error al enviar mensaje:", err);
    }
  };

  return (
    <div className="container py-4 text-light">
      {/* Encabezado con el nombre del otro usuario */}
      <h2 className="mb-4 text-dark bg-light p-2 rounded">
        💬 {otroUsuario || "Conversación"}
      </h2>

      {/* Lista de mensajes */}
      <div
        className="card bg-dark text-light shadow p-3 mb-3"
        style={{ maxHeight: "70vh", overflowY: "auto" }}
      >
        <ul className="list-group list-group-flush">
          {mensajes.map((msg) => (
            <li
              key={msg.id}
              className={`list-group-item border-0 ${
                msg.remitente === "yo"
                  ? "text-end bg-secondary rounded-3 my-2 ms-5 text-white"
                  : "text-start bg-dark rounded-3 my-2 me-5 text-white"
              }`}
            >
              <p className="mb-1">{msg.contenido}</p>
              <span className="text-white-50" style={{ fontSize: "0.8rem" }}>
                {new Date(msg.fecha).toLocaleString()}
              </span>
            </li>
          ))}
          {/* Ancla para scroll automático */}
          <div ref={chatEndRef}></div>
        </ul>
      </div>

      {/* Caja de texto + botón enviar */}
      <div className="d-flex">
        <input
          type="text"
          className="form-control bg-dark text-white border-secondary me-2"
          placeholder="Escribe un mensaje..."
          value={nuevoMensaje}
          onChange={(e) => setNuevoMensaje(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && enviarMensaje()}
        />
        <button className="btn btn-success" onClick={enviarMensaje}>
          Enviar
        </button>
      </div>
    </div>
  );
}

export default Conversacion;
