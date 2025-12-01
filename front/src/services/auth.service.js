import { api } from "../api";

export const authService = {
  login: async (email, password) => {
    const { data } = await api.post("/usuarios/login", { email, password });
    localStorage.setItem("token", data.token);
    return data;
  },

  registro: async (payload) => {
    // payload: { nombre, email, password, comunidad }
    const { data } = await api.post("/usuarios/registro", payload);
    return data;
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  getTokenPayload: () => {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch {
      return null;
    }
  },
};
