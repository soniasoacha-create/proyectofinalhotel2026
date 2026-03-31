/**
 * Configuración centralizada de API
 */

export const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_BASE_URL || '/api',
  timeout: parseInt(process.env.REACT_APP_API_TIMEOUT) || 5000,
  headers: {
    'Content-Type': 'application/json',
  },
};

/**
 * Endpoints de API por módulo
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    VERIFY: '/auth/verify',
  },
  USUARIOS: {
    GET_ALL: '/usuarios',
    GET_BY_ID: (id) => `/usuarios/${id}`,
    CREATE: '/usuarios',
    UPDATE: (id) => `/usuarios/${id}`,
    DELETE: (id) => `/usuarios/${id}`,
  },
  HABITACIONES: {
    GET_ALL: '/habitaciones',
    GET_BY_ID: (id) => `/habitaciones/${id}`,
    CREATE: '/habitaciones',
    UPDATE: (id) => `/habitaciones/${id}`,
    DELETE: (id) => `/habitaciones/${id}`,
    GET_TIPOS: '/tipos-habitacion',
  },
  TIPOS_HABITACION: {
    GET_ALL: '/tipos-habitacion',
    GET_BY_ID: (id) => `/tipos-habitacion/${id}`,
    CREATE: '/tipos-habitacion',
    UPDATE: (id) => `/tipos-habitacion/${id}`,
    DELETE: (id) => `/tipos-habitacion/${id}`,
  },
  RESERVAS: {
    GET_ALL: '/reservas',
    GET_BY_ID: (id) => `/reservas/${id}`,
    CREATE: '/reservas',
    UPDATE: (id) => `/reservas/${id}`,
    DELETE: (id) => `/reservas/${id}`,
  },
  SERVICIOS: {
    GET_ALL: '/servicios',
    GET_BY_ID: (id) => `/servicios/${id}`,
    CREATE: '/servicios',
    UPDATE: (id) => `/servicios/${id}`,
    DELETE: (id) => `/servicios/${id}`,
  },
  SERVICIOS_RESERVA: {
    GET_ALL: '/servicios-reserva',
    GET_BY_ID: (id) => `/servicios-reserva/${id}`,
    CREATE: '/servicios-reserva',
    UPDATE: (id) => `/servicios-reserva/${id}`,
    DELETE: (id) => `/servicios-reserva/${id}`,
  },
  FACTURACION: {
    GET_ALL: '/facturacion',
    GET_BY_ID: (id) => `/facturacion/${id}`,
    CREATE: '/facturacion',
    UPDATE: (id) => `/facturacion/${id}`,
    DELETE: (id) => `/facturacion/${id}`,
  },
};

/**
 * Códigos HTTP comunes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};
