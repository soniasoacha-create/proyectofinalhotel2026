/**
 * Rutas centralizadas de la aplicación
 */

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  HABITACIONES: '/habitaciones',
  TIPOS_HABITACION: '/tipos-habitacion',
  RESERVAS: '/reservas',
  SERVICIOS: '/servicios',
  SERVICIOS_RESERVA: '/servicios-reserva',
  FACTURACION: '/facturacion',
  USUARIOS: '/usuarios',
  NOT_FOUND: '*',
};

/**
 * Rutas públicas (no requieren autenticación)
 */
export const PUBLIC_ROUTES = [ROUTES.HOME, ROUTES.LOGIN, ROUTES.REGISTER];

/**
 * Rutas privadas (requieren autenticación)
 */
export const PRIVATE_ROUTES = [
  ROUTES.HABITACIONES,
  ROUTES.TIPOS_HABITACION,
  ROUTES.RESERVAS,
  ROUTES.SERVICIOS,
  ROUTES.SERVICIOS_RESERVA,
  ROUTES.FACTURACION,
  ROUTES.USUARIOS,
];
