import axios from 'axios';
import { API_CONFIG } from '../config/api';

/**
 * Instancia centralizada de Axios con interceptores
 */
const api = axios.create(API_CONFIG);

/**
 * Interceptor de Request - Inyecta token JWT
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Interceptor de Response - Maneja errores y expiración de token
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el token expiró (401), limpiar datos y redirigir a login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
