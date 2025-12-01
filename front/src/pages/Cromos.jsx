import { useEffect, useState } from "react";
import API from "../api";

function Cromos() {
  const [cromos, setCromos] = useState([]);
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  useEffect(() => {
    const fetchCromos = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/cromos", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCromos(res.data);
      } catch (err) {
        console.error("❌ Error al cargar cromos:", err);
      }
    };

    fetchCromos();
  }, []);

  // 👉 Toggle de añadir / quitar cromo
  const toggleCromo = async (cromo) => {
    try {
      const token = localStorage.getItem("token");

      if (cromo.estado === "tengo") {
        // ❌ Si ya lo tengo, lo elimino de mi colección
        await API.delete(`/cromos/coleccion/${cromo.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setCromos(
          cromos.map((c) =>
            c.id === cromo.id ? { ...c, estado: null } : c
          )
        );
      } else {
        // ✅ Si no lo tengo, lo guardo
        await API.post(
          "/cromos/coleccion",
          { cromoId: cromo.id, estado: "tengo" },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setCromos(
          cromos.map((c) =>
            c.id === cromo.id ? { ...c, estado: "tengo" } : c
          )
        );
      }
    } catch (err) {
      console.error("❌ Error al alternar cromo:", err);
    }
  };

  // Sacamos los nombres únicos de equipos
  const equipos = [...new Set(cromos.map((c) => c.equipo))];

  return (
    <div className="container py-4 text-light">
      <h2 className="mb-4">📒 Mi Álbum de Cromos</h2>

      {/* Tarjetas de equipos */}
      <div className="row">
        {equipos.map((equipo) => (
          <div
            key={equipo}
            className="col-md-3 mb-3"
            onClick={() => setEquipoSeleccionado(equipo)}
          >
            <div className="card bg-dark text-light shadow text-center p-4 equipo-card">
              <h5>{equipo}</h5>
            </div>
          </div>
        ))}
      </div>

      {/* Modal con jugadores del equipo */}
      {equipoSeleccionado && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content bg-dark text-light">
              <div className="modal-header">
                <h5 className="modal-title">{equipoSeleccionado}</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setEquipoSeleccionado(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  {cromos
                    .filter((c) => c.equipo === equipoSeleccionado)
                    .map((cromo) => (
                      <div key={cromo.id} className="col-md-4 mb-3">
                        <div className="card bg-secondary text-light h-100 p-2">
                          <h6>{cromo.jugador}</h6>
                          <button
                            className="btn btn-sm btn-outline-light mt-2"
                            onClick={() => toggleCromo(cromo)}
                          >
                            {cromo.estado === "tengo"
                              ? "✅ Tengo (clic para quitar)"
                              : "➕ Añadir"}
                          </button>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cromos;
