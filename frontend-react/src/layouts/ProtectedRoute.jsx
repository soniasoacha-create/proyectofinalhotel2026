import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute — Guardia de rutas con control de roles.
 *
 * Props:
 *   rolesPermitidos: string[]  ej. ['administrador', 'moderador']
 *                              Si se omite, solo verifica autenticación.
 *   children: JSX              Componente a renderizar si pasa la guardia.
 */
const ProtectedRoute = ({ rolesPermitidos, children }) => {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  // Sin token → ir al login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const rol = user.rol || user.tipo_usuario || '';

  // Si se especifican roles y el usuario no tiene el rol requerido
  if (rolesPermitidos && rolesPermitidos.length > 0 && !rolesPermitidos.includes(rol)) {
    // Redirigir a la página principal del rol actual en lugar de dar 403
    if (rol === 'administrador' || rol === 'moderador') {
      return <Navigate to="/admin-reportes" replace />;
    }
    return <Navigate to="/reservas" replace />;
  }

  return children;
};

export default ProtectedRoute;
