# 🔐 Guía de Autenticación - Hotel El Sol

**Versión:** 1.0  
**Fecha:** 29 de Marzo, 2026

---

## 📍 Endpoints de Autenticación

### Base URL
```
http://localhost:3000/api/auth
```

---

## 1️⃣ REGISTRO DE NUEVOS USUARIOS

### Endpoint
```
POST /api/auth/register
```

### Headers Requeridos
```json
{
  "Content-Type": "application/json"
}
```

### Body (JSON)
```json
{
  "nombres": "Juan",
  "apellidos": "Pérez",
  "email": "juan@example.com",
  "password": "Segura123*",
  "telefono": "3104567890"
}
```

### Campos Obligatorios
| Campo | Tipo | Restricciones |
|-------|------|---------------|
| `nombres` | string | Requerido, no vacío |
| `apellidos` | string | Requerido, no vacío |
| `email` | string | Requerido, formato válido, único |
| `password` | string | Requerido, mínimo 6 caracteres |
| `telefono` | string | Opcional |

### Ejemplo con cURL
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombres": "Juan",
    "apellidos": "Pérez",
    "email": "juan@example.com",
    "password": "Segura123*",
    "telefono": "3104567890"
  }'
```

### Respuesta Exitosa (201 Created)
```json
{
  "message": "Usuario registrado exitosamente",
  "user": {
    "id_usuarios": 1,
    "nombres": "Juan",
    "apellidos": "Pérez",
    "email": "juan@example.com",
    "telefono": "3104567890",
    "tipo_usuario": "cliente"
  }
}
```

### Respuestas de Error

#### 400 - Campos faltantes
```json
{
  "message": "Faltan campos obligatorios: nombres, apellidos, email y password."
}
```

#### 400 - Email inválido
```json
{
  "message": "El formato del correo electrónico no es válido."
}
```

#### 400 - Email duplicado
```json
{
  "message": "El correo ya está en uso."
}
```

#### 400 - Contraseña débil
```json
{
  "message": "La contraseña debe tener al menos 6 caracteres."
}
```

#### 500 - Error del servidor
```json
{
  "message": "Error al registrar el usuario.",
  "error": "Descripción del error..."
}
```

---

## 2️⃣ INICIO DE SESIÓN (LOGIN)

### Endpoint
```
POST /api/auth/login
```

### Headers Requeridos
```json
{
  "Content-Type": "application/json"
}
```

### Body (JSON)
```json
{
  "email": "juan@example.com",
  "password": "Segura123*"
}
```

### Campos Obligatorios
| Campo | Tipo |
|-------|------|
| `email` | string |
| `password` | string |

### Ejemplo con cURL
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@example.com",
    "password": "Segura123*"
  }'
```

### Respuesta Exitosa (200 OK)
```json
{
  "message": "Inicio de sesión exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nombre": "Juan",
    "apellidos": "Pérez",
    "rol": "cliente"
  }
}
```

### Respuestas de Error

#### 404 - Usuario no encontrado
```json
{
  "message": "El correo electrónico no se encuentra registrado."
}
```

#### 401 - Contraseña incorrecta
```json
{
  "message": "Contraseña incorrecta. Inténtalo de nuevo."
}
```

#### 500 - Error del servidor
```json
{
  "message": "Error interno del servidor al procesar el login."
}
```

---

## 🔑 Token JWT

### Características
- **Tipo:** Bearer Token
- **Expiración:** 8 horas
- **Contiene:**
  - `id`: ID del usuario (`id_usuarios`)
  - `rol`: Tipo de usuario (ej: "cliente", "admin")

### Cómo Usar el Token

**Header para peticiones protegidas:**
```
Authorization: Bearer <tu_token_aqui>
```

**Ejemplo con cURL:**
```bash
curl -X GET http://localhost:3000/api/usuarios \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**En JavaScript/Fetch:**
```javascript
const response = await fetch('http://localhost:3000/api/usuarios', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

---

## 📋 Flujo Completo de Autenticación

```
1. Usuario hace POST a /api/auth/register
   ↓
2. Sistema valida campos
   ↓
3. Sistema verifica que el email no exista
   ↓
4. Sistema encripta la contraseña con bcryptjs
   ↓
5. Sistema guarda el usuario en la BD
   ↓
6. Sistema retorna los datos del usuario creado
   ↓
7. Usuario usa POST /api/auth/login con sus credenciales
   ↓
8. Sistema valida email y contraseña
   ↓
9. Sistema genera un JWT válido por 8 horas
   ↓
10. Sistema retorna el token al usuario
   ↓
11. Usuario incluye el token en el header Authorization de futuras peticiones
   ↓
12. Sistema valida el token para proteger rutas sensibles
```

---

## 🛡️ Seguridad

✅ **Implementado:**
- Validación de campos obligatorios
- Validación de formato de email
- Verificación de duplicados de email
- Encriptación de contraseñas con bcryptjs (sal de 10 rondas)
- JWT con expiración configurable
- Middleware de autenticación para rutas protegidas
- No se retorna password_hash en respuestas

---

## ⚙️ Configuración

**Variables de entorno (.env):**
```
JWT_SECRET=hotel_sol_secret_2026
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001
```

---

## 💡 Consejos

✅ Prueba con Postman o Insomnia primero
✅ Asegúrate de enviar Content-Type: application/json
✅ Trimea espacios al inicio/final de campos
✅ Email debe ser único en el sistema
✅ Guarda el token en localStorage/sessionStorage en el frontend
✅ Refresca el token antes de que expire (implementar en futuro)

---

**¿Necesitas más ayuda?** Revisa los logs del servidor en la terminal 🚀
