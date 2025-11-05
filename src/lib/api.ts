// src/lib/api.ts
import axios, { AxiosInstance, AxiosRequestHeaders, AxiosError, AxiosResponse } from "axios";

// Cria a instância do Axios
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BASE_URL_API,
  withCredentials: true, // envia cookies automaticamente
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 segundos
});

// Interceptor de requisição
api.interceptors.request.use(
  (config) => {
    // Garante que headers nunca sejam undefined
    config.headers = config.headers ?? {} as AxiosRequestHeaders;

    // 🔹 Captura token do localStorage
    const token = localStorage.getItem("authToken");

    // Adiciona token no header Authorization
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Interceptor de resposta
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      console.warn("Não autorizado - token inválido ou expirado");
      // redirecionamento para login pode ser feito aqui
    }
    return Promise.reject(error);
  }
);

export default api;
