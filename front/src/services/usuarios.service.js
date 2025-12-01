import { api } from "../api";

export const usuariosService = {
  getTodos: async () => {
    const { data } = await api.get("/usuarios/todos");
    return data;
  },

  buscarPorTexto: async (q) => {
    // tu endpoint /usuarios/buscar
    const { data } = await api.get(`/usuarios/buscar?q=${encodeURIComponent(q)}`);
    return data;
  },

  buscarRepetidosPorJugador: async (jugador) => {
    const { data } = await api.get(`/usuarios/buscar-repetidos?jugador=${encodeURIComponent(jugador)}`);
    return data;
  },

  getPerfilPropio: async () => {
    const { data } = await api.get("/usuarios/perfil");
    return data;
  },

  getPerfilPublico: async (id) => {
    const { data } = await api.get(`/usuarios/publico/${id}`);
    return data;
  },
};
