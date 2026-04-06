// services/api.js - Configuração do Axios para comunicação com a API
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

// Interceptor de requisição - adiciona token JWT automaticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('melhor_amigo_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de resposta - trata erros globais
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('melhor_amigo_token');
      localStorage.removeItem('melhor_amigo_usuario');
      if (window.location.pathname.startsWith('/crm')) {
        window.location.href = '/crm/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
