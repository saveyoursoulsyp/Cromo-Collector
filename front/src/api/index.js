import axios from "axios";
import { toast } from "react-toastify";

// 👉 Ajusta la baseURL si tu backend no usa /api
export const api = axios.create({
  baseURL: "/api",
});

// ⬇️ Interceptor de request: añade Authorization si hay token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ⬇️ Interceptor de response: toasts para errores comunes
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const msg = error?.response?.data?.msg || "Error de servidor";

    if (status === 401) {
      toast.error("Tu sesión ha caducado. Inicia sesión de nuevo.");
      // Opcional: redirigir a /login
      // window.location.href = "/login";
    } else if (status === 403) {
      toast.error("No tienes permisos para esta acción.");
    } else if (status >= 500) {
      toast.error("Error en el servidor. Inténtalo más tarde.");
    } else {
      // para 400 u otros
      toast.error(msg);
    }

    return Promise.reject(error);
  }
);
