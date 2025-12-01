import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function PerfilPublico() {
  const { id } = useParams();
  const [perfil, setPerfil] = useState(null);

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const res = await API.get(`/usuarios/publico/${id}`);
        console.log("📊 Perfil público:", res.data);
        setPerfil(res.data);
      } catch (err) {
        console.error("❌ Error al cargar perfil público:", err);
      }
    };

    fetchPerfil();
  }, [id]);

  if (!perfil) return <p className="text-center text-light">Cargando perfil público...</p>;

  const { usuario, estadisticas, cromos } = perfil;

  return (
    <div className="container py-4 text-light">
      <h2 className="mb-4">👤 Perfil de {usuario?.nombre || "Desconocido"}</h2>
      <p className="text-muted">📧 {usuario?.email || "Sin email"}</p>

      <div className="row mb-4">
        <div className="col-md-4">
          <div className="card bg-dark text-light shadow border-info">
            <div className="card-body">
              <h5 className="card-title">Cromos Totales</h5>
              <p className="card-text">{estadisticas?.total ?? 0}</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-light shadow border-warning">
            <div className="card-body">
              <h5 className="card-title">Equipo Favorito</h5>
              <p className="card-text">
                {estadisticas?.equipoFavorito || "Ninguno"} ({estadisticas?.cantidadEquipoFavorito ?? 0})
              </p>
            </div>
          </div>
        </div>
      </div>

      <h4 className="mt-4">🔁 Cromos Repetidos</h4>
      <div className="row">
        {cromos && cromos.filter((c) => c.estado === "repetido").length > 0 ? (
          cromos
            .filter((c) => c.estado === "repetido")
            .map((cromo) => (
              <div className="col-md-3 mb-3" key={cromo.id}>
                <div className="card bg-dark text-light border-warning shadow">
                  <div className="card-body">
                    <h5 className="card-title">
                      #{cromo.numero} {cromo.jugador}
                    </h5>
                    <p className="card-text">{cromo.equipo}</p>
                  </div>
                </div>
              </div>
            ))
        ) : (
          <p className="text-muted">Este usuario no tiene cromos repetidos.</p>
        )}
      </div>
    </div>
  );
}

export default PerfilPublico;
