import { api } from "../api";

export const cromosService = {
  getCromosConEstado: async () => {
    const { data } = await api.get("/cromos");
    return data; // [{id, jugador, equipo, numero, estado}]
  },

  addToColeccion: async (cromoId, estado = "tengo") => {
    const { data } = await api.post("/cromos/coleccion", { cromoId, estado });
    return data;
  },

  removeFromColeccion: async (cromoId) => {
    const { data } = await api.delete(`/cromos/coleccion/${cromoId}`);
    return data;
  },
};
