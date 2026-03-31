# 📋 REFERENCIA RÁPIDA DE ENDPOINTS

## Hotel El Sol - API REST

---

## 🔐 AUTENTICACIÓN

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@email.com",
  "password": "contraseña"
}

Response: { token, user }
```

### Registro
```http
POST /api/auth/register
Content-Type: application/json

{
  "nombres": "Juan",
  "apellidos": "Pérez",
  "email": "juan@email.com",
  "password": "abc123",
  "telefono": "3001234567"
}
```

---

## 📅 RESERVAS

### Listar Reservas
```http
GET /api/reservas
Authorization: Bearer {token}

Respuesta: Lista de reservas (cliente: solo sus; admin: todas)
```

### Obtener Reserva por ID
```http
GET /api/reservas/:id
Authorization: Bearer {token}

Respuesta: Reserva con detalles y servicios
```

### Obtener Resumen de Reserva
```http
GET /api/reservas/resumen/:id
Authorization: Bearer {token}

Respuesta: Resumen para cliente (precios desglosados)
```

### Crear Reserva (con servicios)
```http
POST /api/reservas
Authorization: Bearer {token}
Content-Type: application/json

{
  "id_usuario": 1,
  "id_habitacion": 5,
  "fecha_checkin": "2026-06-01",
  "fecha_checkout": "2026-06-05",
  "total_huespedes": 2,
  "servicios": [
    { "id_servicio": 1, "cantidad": 1 },
    { "id_servicio": 2, "cantidad": 2 }
  ]
}

Respuesta: { id_reserva, precio_hospedaje, precio_total, noches }
```

### Actualizar Reserva (Admin/Moderador)
```http
PUT /api/reservas/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "id_usuario": 1,
  "id_habitacion": 5,
  "fecha_checkin": "2026-06-01",
  "fecha_checkout": "2026-06-05",
  "total_huespedes": 2,
  "estado_reserva": "confirmada"
}
```

### Cambiar Estado de Reserva (Admin/Moderador)
```http
PUT /api/reservas/:id/estado
Authorization: Bearer {token}
Content-Type: application/json

{
  "estado_reserva": "confirmada"
}

Estados válidos: pendiente, confirmada, check-in, check-out, cancelada
```

### Eliminar Reserva (Admin/Moderador)
```http
DELETE /api/reservas/:id
Authorization: Bearer {token}
```

---

## 🏨 HABITACIONES

### Listar Habitaciones
```http
GET /api/habitaciones
Authorization: Bearer {token}

Acceso: Admin/Moderador solo
```

### Obtener Habitación por ID
```http
GET /api/habitaciones/:id
Authorization: Bearer {token}
```

### Habitaciones Disponibles por Fechas
```http
GET /api/habitaciones/disponibilidad?fecha_inicio=2026-06-01&fecha_fin=2026-06-05
Authorization: Bearer {token}

Parámetros: fecha_inicio, fecha_fin (YYYY-MM-DD)
Acceso: Todos los autenticados
```

### Crear Habitación (Admin/Moderador)
```http
POST /api/habitaciones
Authorization: Bearer {token}
Content-Type: application/json

{
  "numero_habitacion": "204",
  "id_tipo_habitacion": 1,
  "estado": "disponible"
}
```

### Actualizar Habitación (Admin/Moderador)
```http
PUT /api/habitaciones/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "numero_habitacion": "204",
  "id_tipo_habitacion": 1,
  "estado": "disponible"
}
```

### Eliminar Habitación (Admin/Moderador)
```http
DELETE /api/habitaciones/:id
Authorization: Bearer {token}
```

---

## 🏷️ TIPOS DE HABITACIÓN

### Listar Tipos
```http
GET /api/tipos-habitacion
Authorization: Bearer {token}
```

### Obtener Tipo por ID
```http
GET /api/tipos-habitacion/:id
Authorization: Bearer {token}
```

### Crear Tipo (Admin/Moderador)
```http
POST /api/tipos-habitacion
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_tipo": "Doble Deluxe",
  "descripcion": "Habitación con vista al mar",
  "precio_noche": 150
}
```

### Actualizar Tipo (Admin/Moderador)
```http
PUT /api/tipos-habitacion/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_tipo": "Doble Deluxe",
  "descripcion": "Habitación con vista al mar",
  "precio_noche": 150
}
```

### Eliminar Tipo (Admin/Moderador)
```http
DELETE /api/tipos-habitacion/:id
Authorization: Bearer {token}
```

---

## 🛎️ SERVICIOS

### Listar Servicios
```http
GET /api/servicios
Authorization: Bearer {token}

Acceso: Todos los autenticados
```

### Obtener Servicio por ID
```http
GET /api/servicios/:id
Authorization: Bearer {token}
```

### Crear Servicio (Admin/Moderador)
```http
POST /api/servicios
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_servicio": "Desayuno",
  "descripcion": "Buffet completo",
  "precio": 25.00
}
```

### Actualizar Servicio (Admin/Moderador)
```http
PUT /api/servicios/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombre_servicio": "Desayuno",
  "descripcion": "Buffet completo",
  "precio": 30.00
}
```

### Eliminar Servicio (Admin/Moderador)
```http
DELETE /api/servicios/:id
Authorization: Bearer {token}
```

---

## 💼 SERVICIOS ADICIONALES POR RESERVA

### Agregar Servicio a Reserva
```http
POST /api/reserva-servicios
Authorization: Bearer {token}
Content-Type: application/json

{
  "id_reserva": 15,
  "id_servicio": 2,
  "cantidad": 1
}

Respuesta: { status: "success", subtotal }
```

### Obtener Servicios de Reserva
```http
GET /api/reserva-servicios/:id_reserva
Authorization: Bearer {token}

Respuesta: Array de servicios con detalles
```

### Obtener Remisión Completa
```http
GET /api/reserva-servicios/remision/:id_reserva
Authorization: Bearer {token}

Respuesta: { hospedaje, servicios, total }
```

---

## 💰 FACTURACIÓN

### Generar/Obtener Factura
```http
POST /api/facturacion/:id_reserva
Authorization: Bearer {token}

Respuesta: Datos completos de la factura
```

### Obtener Factura por ID
```http
GET /api/facturacion/:id_factura
Authorization: Bearer {token}
```

### Obtener Factura Completa (con servicios)
```http
GET /api/facturacion/completa/:id_reserva
Authorization: Bearer {token}

Respuesta: Factura + Array de servicios
```

### Listar Todas las Facturas (Admin)
```http
GET /api/facturacion/todas
Authorization: Bearer {token}

Acceso: Solo administrador
Respuesta: Array de todas las facturas
```

### Obtener Facturas de Usuario
```http
GET /api/facturacion/usuario/:id_usuario
Authorization: Bearer {token}

Acceso: Cliente ve sus propias, admin ve todas
```

### Cambiar Estado de Factura (Admin)
```http
PUT /api/facturacion/:id_factura/estado
Authorization: Bearer {token}
Content-Type: application/json

{
  "estado_factura": "pagada"
}

Estados válidos: generada, pagada, cancelada
```

---

## 👥 USUARIOS

### Listar Usuarios (Admin)
```http
GET /api/usuarios
Authorization: Bearer {token}

Acceso: Solo administrador
```

### Obtener Usuario por ID
```http
GET /api/usuarios/:id
Authorization: Bearer {token}
```

### Actualizar Usuario
```http
PUT /api/usuarios/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "nombres": "Juan",
  "apellidos": "Pérez",
  "email": "juan@email.com",
  "telefono": "3001234567"
}
```

### Eliminar Usuario (Admin)
```http
DELETE /api/usuarios/:id
Authorization: Bearer {token}
```

---

## 🏥 HEALTH CHECK

### Verificar Estado del Servidor
```http
GET /api/health

Respuesta: { message, timestamp, environment }
```

---

## 🔑 ROLES Y PERMISOS

| Rol | GET | POST | PUT | DELETE |
|-----|-----|------|-----|--------|
| Cliente | Propios datos | Propias reservas | Propias reservas | ❌ |
| Moderador | Todos | Todos | Todos | Todos |
| Admin | Todos | Todos | Todos | Todos |

---

## 📝 HEADERS REQUERIDOS

### Todas las Solicitudes Autenticadas
```http
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

---

## 🔄 CÓDIGOS DE RESPUESTA HTTP

```
200 - OK (Solicitud exitosa)
201 - Created (Recurso creado)
400 - Bad Request (Error en datos)
401 - Unauthorized (Token inválido)
403 - Forbidden (Sin permiso)
404 - Not Found (Recurso no existe)
500 - Internal Server Error (Error del servidor)
```

---

## 📊 EJEMPLO COMPLETO DE FLUJO

### 1. Cliente se autentica
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"cliente@email.com","password":"abc123"}'

# Guardar el token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 2. Cliente ve habitaciones disponibles
```bash
curl "http://localhost:3000/api/habitaciones/disponibilidad?fecha_inicio=2026-06-01&fecha_fin=2026-06-05" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 3. Cliente ve servicios
```bash
curl http://localhost:3000/api/servicios \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 4. Cliente crea reserva con servicios
```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "id_usuario": 1,
    "id_habitacion": 5,
    "fecha_checkin": "2026-06-01",
    "fecha_checkout": "2026-06-05",
    "total_huespedes": 2,
    "servicios": [{"id_servicio": 1, "cantidad": 1}]
  }'

# Respuesta: { id_reserva: 15, precio_hospedaje: 400, precio_total: 425 }
```

### 5. Cliente ve su resumen
```bash
curl http://localhost:3000/api/reservas/resumen/15 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 6. Cliente descarga su factura
```bash
curl http://localhost:3000/api/facturacion/completa/15 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🚀 TIPS ÚTILES

### Obtener Token desde .env
Si guardas el token en una variable:
```bash
TOKEN=$(curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@email.com","password":"pass"}' | jq -r '.token')

echo $TOKEN
```

### Usar Postman
1. Crear colección "Hotel El Sol"
2. En Authorization → Type: Bearer Token
3. Token: Copiar el token JWT
4. Usar los endpoints de arriba

### Variables de Entorno en Postman
```
{{base_url}} = http://localhost:3000
{{token}} = [Tu JWT Token]
{{user_id}} = [ID del usuario]
{{reserva_id}} = [ID de la reserva]
```

### Ejemplos con Postman
```
GET {{base_url}}/api/reservas/{{reserva_id}}
Header: Authorization: Bearer {{token}}
```

---

**Última actualización:** 29 de Marzo de 2026  
**Versión:** 2.0
