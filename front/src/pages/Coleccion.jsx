import { useEffect, useState } from "react";
import API from "../api";
import { toast } from "react-toastify";

function Coleccion() {
  const [coleccion, setColeccion] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Cargar colección
  const fetchColeccion = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.success("⚠️ Debes iniciar sesión para ver tu colección");
        setLoading(false);
        return;
      }

      const res = await API.get("/coleccion", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setColeccion(res.data);
      setLoading(false);
    } catch (err) {
      console.error("❌ Error al cargar colección:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColeccion();
  }, []);

  // 🔹 Alternar entre "tengo" y "repetido"
  const toggleEstado = async (cromoId, estadoActual) => {
    const nuevoEstado = estadoActual === "tengo" ? "repetido" : "tengo";

    try {
      const token = localStorage.getItem("token");
      await API.put(
        `/coleccion/${cromoId}/estado`,
        { estado: nuevoEstado },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Actualizar en frontend
      setColeccion((prev) =>
        prev.map((c) =>
          c.id === cromoId ? { ...c, estado: nuevoEstado } : c
        )
      );
    } catch (err) {
      console.error("❌ Error al cambiar estado:", err);
    }
  };

  if (loading) return <p>Cargando colección...</p>;

  // Agrupar por equipo
  const coleccionPorEquipo = coleccion.reduce((acc, cromo) => {
    if (!acc[cromo.equipo]) acc[cromo.equipo] = [];
    acc[cromo.equipo].push(cromo);
    return acc;
  }, {});

  return (
    <div className="container-fluid">
      <h2 className="mb-4">Mi Colección</h2>
      {coleccion.length === 0 ? (
        <p>No tienes cromos en tu colección todavía.</p>
      ) : (
        Object.keys(coleccionPorEquipo).map((equipo) => (
          <div key={equipo} className="mb-5">
            <h3 className="text-success mb-3">{equipo}</h3>
            <div className="row">
              {coleccionPorEquipo[equipo].map((cromo) => (
                <div className="col-md-3 mb-3" key={cromo.id}>
                  <div
                    className={`card h-100 shadow border-${
                      cromo.estado === "repetido" ? "warning" : "success"
                    }`}
                    style={{ cursor: "pointer" }}
                    onClick={() => toggleEstado(cromo.id, cromo.estado)}
                  >
                    <div className="card-body">
                      <h5 className="card-title">
                        #{cromo.numero} {cromo.jugador}
                      </h5>
                      <p className="card-text">{cromo.equipo}</p>
                      <span
                        className={`badge ${
                          cromo.estado === "repetido"
                            ? "bg-warning text-dark"
                            : "bg-success"
                        }`}
                      >
                        {cromo.estado}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Coleccion;
