import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Perfil() {
  const [perfil, setPerfil] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await API.get("/usuarios/perfil", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // ⬇️ Mantenemos tu misma asignación
        setPerfil(res.data.estadisticas);
      } catch (err) {
        console.error("❌ Error al cargar perfil:", err);
      }
    };

    fetchPerfil();
  }, []);

  if (!perfil) {
    return (
      <div className="bg-dark text-light min-vh-100 d-flex justify-content-center align-items-center">
        <p className="mb-0">Cargando perfil...</p>
      </div>
    );
  }

  return (
    <div className="bg-dark text-light min-vh-100 d-flex flex-column">
      <div className="container py-5">
        <h2 className="mb-4">📊 Mi Perfil</h2>

        <div className="row g-4">
          {/* Cromos Totales */}
          <div className="col-md-3">
            <div className="card bg-dark text-light border-info shadow-lg h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Cromos Totales</h5>
                <p className="card-text fs-4">{perfil.totalCromos}</p>
              </div>
            </div>
          </div>

          {/* Equipo con más cromos */}
          <div className="col-md-3">
            <div className="card bg-dark text-light border-warning shadow-lg h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Equipo con más cromos</h5>
                <p className="card-text">
                  {perfil.equipoTop
                    ? `${perfil.equipoTop.equipo} (${perfil.equipoTop.cantidad})`
                    : "Ninguno"}
                </p>
              </div>
            </div>
          </div>

          {/* Duplicados */}
          <div className="col-md-3">
            <div className="card bg-dark text-light border-secondary shadow-lg h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Duplicados</h5>
                <p className="card-text fs-4">{perfil.duplicados}</p>
              </div>
            </div>
          </div>

          {/* Faltantes */}
          <div className="col-md-3">
            <div className="card bg-dark text-light border-danger shadow-lg h-100">
              <div className="card-body text-center">
                <h5 className="card-title">Faltantes</h5>
                <p className="card-text fs-4">{perfil.faltantes}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Botón hacia el buzón (sin verde) */}
        <div className="text-center mt-4">
          <button
            className="btn btn-outline-light btn-lg"
            onClick={() => navigate("/buzon")}
          >
            📬 Ir al Buzón
          </button>
        </div>
      </div>
    </div>
  );
}

export default Perfil;
