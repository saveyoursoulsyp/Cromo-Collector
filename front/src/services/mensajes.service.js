import { api } from "../api";

export const mensajesService = {
  getBuzon: async () => {
    const { data } = await api.get("/usuarios/buzon");
    return data;
  },

  getConversacion: async (id) => {
    const { data } = await api.get(`/usuarios/conversacion/${id}`);
    return data;
  },

  enviarMensaje: async ({ conversacionId, destinatarioId, contenido }) => {
    // El back acepta ambos: conversacionId O destinatarioId
    const { data } = await api.post("/usuarios/mensaje", { conversacionId, destinatarioId, contenido });
    return data;
  },
};
