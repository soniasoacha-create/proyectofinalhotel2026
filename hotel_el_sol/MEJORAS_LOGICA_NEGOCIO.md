# MEJORAS DE LÓGICA DE NEGOCIO - HOTEL EL SOL

## 📋 Resumen de Cambios

Se han implementado mejoras significativas en la lógica de negocio del sistema de hotel, enfocándose en:

1. **Control de Acceso Basado en Roles (RBAC)**
2. **Integración de Facturación Automática**
3. **Reservas con Servicios Incluidos**
4. **Vistas de Resumen para Clientes**

---

## 🔐 1. SISTEMAS DE CONTROL DE ACCESO (RBAC)

### Nuevos Middlewares

#### `roleMiddleware.js` - Controla permisos por rol

```javascript
// 4 middlewares principales:
- authenticate()           // Verifica token JWT válido
- requireAdmin()           // Solo administrador
- requireAdminOrModerator()// Admin O Moderador
- requireClientOrHigher()  // Cliente o superior
```

### Roles Disponibles

```
- administrador  : Acceso total
- moderador     : Acceso a operaciones comerciales
- cliente       : Acceso limitado a sus datos
```

### Rutas Protegidas

#### SOLO LECTURA (Todos los autenticados)
```
GET /api/habitaciones               - Ver habitaciones
GET /api/habitaciones/:id           - Ver detalle
GET /api/habitaciones/disponibilidad - Ver disponibilidad
GET /api/servicios                  - Ver catálogo servicios
GET /api/tipos-habitacion           - Ver tipos
```

#### CRUD ADMIN/MODERADOR (Crear, Editar, Eliminar)
```
POST   /api/habitaciones            - Crear habitación
PUT    /api/habitaciones/:id        - Editar
DELETE /api/habitaciones/:id        - Eliminar

POST   /api/servicios               - Crear servicio
PUT    /api/servicios/:id           - Editar
DELETE /api/servicios/:id           - Eliminar

POST   /api/tipos-habitacion        - Crear tipo
PUT    /api/tipos-habitacion/:id    - Editar
DELETE /api/tipos-habitacion/:id    - Eliminar
```

---

## 📅 2. GESTIÓN MEJORADA DE RESERVAS

### Crear Reserva con Servicios Incluidos

**Endpoint:** `POST /api/reservas`

**Solicitud:**
```json
{
  "id_usuario": 1,
  "id_habitacion": 5,
  "fecha_checkin": "2026-04-01",
  "fecha_checkout": "2026-04-05",
  "total_huespedes": 2,
  "estado_reserva": "pendiente",
  "servicios": [
    {
      "id_servicio": 1,
      "cantidad": 1
    },
    {
      "id_servicio": 3,
      "cantidad": 2
    }
  ]
}
```

**Respuesta:**
```json
{
  "message": "Reserva creada exitosamente",
  "id_reserva": 15,
  "precio_hospedaje": 400,
  "precio_total": 450,
  "noches": 4
}
```

### Obtener Reserva Completa

**Endpoint:** `GET /api/reservas/:id`

**Respuesta:**
```json
{
  "message": "Reserva obtenida exitosamente",
  "data": {
    "id_reserva": 15,
    "id_usuario": 1,
    "nombre_usuario": "Juan Pérez",
    "email": "juan@email.com",
    "numero_habitacion": "204",
    "nombre_tipo": "Doble Deluxe",
    "fecha_checkin": "2026-04-01",
    "fecha_checkout": "2026-04-05",
    "estado_reserva": "confirmada",
    "noches_estadia": 4,
    "servicios": [
      {
        "nombre_servicio": "Desayuno incluido",
        "cantidad": 1,
        "subtotal": 50,
        "descripcion": "Desayuno buffet completo"
      }
    ]
  }
}
```

### Obtener Resumen de Reserva (Para Cliente)

**Endpoint:** `GET /api/reservas/resumen/:id`

**Respuesta:**
```json
{
  "message": "Resumen de reserva obtenido exitosamente",
  "resumen": {
    "reserva": {
      "id": 15,
      "habitacion": {
        "numero": "204",
        "tipo": "Doble Deluxe"
      },
      "fechas": {
        "checkin": "2026-04-01",
        "checkout": "2026-04-05",
        "noches": 4
      },
      "huespedes": 2,
      "estado": "confirmada"
    },
    "precios": {
      "precioPorNoche": 100,
      "precioHospedaje": 400,
      "servicios": [
        {
          "nombre_servicio": "Desayuno",
          "cantidad": 1,
          "subtotal": 50
        }
      ]
    },
    "totales": {
      "hospitalidad": 400,
      "serviciosAdicionales": 50,
      "general": 450
    }
  }
}
```

### Cambiar Estado de Reserva (Admin/Moderador)

**Endpoint:** `PUT /api/reservas/:id/estado`

**Solicitud:**
```json
{
  "estado_reserva": "confirmada"
}
```

**Estados Válidos:**
- `pendiente` - Reserva pendiente de confirmación
- `confirmada` - Confirmada
- `check-in` - Cliente ha ingresado
- `check-out` - Cliente ha salido
- `cancelada` - Reserva cancelada

---

## 💰 3. SISTEMA DE FACTURACIÓN AUTOMÁTICA

### Generar Factura para Reserva

**Endpoint:** `POST /api/facturacion/:id_reserva`

**Respuesta:**
```json
{
  "message": "Factura generada o recuperada exitosamente",
  "data": {
    "id_reserva": 15,
    "id_usuario": 1,
    "numero_factura": "FAC-1711733400000",
    "fecha_factura": "2026-03-29T10:30:00Z",
    "nombres": "Juan",
    "apellidos": "Pérez",
    "numero_habitacion": "204",
    "nombre_tipo": "Doble Deluxe",
    "noches_estadia": 4,
    "precio_noche": 100,
    "subtotal_hospedaje": 400,
    "total_servicios": 50,
    "total_general": 450,
    "estado_factura": "generada"
  }
}
```

### Obtener Factura Completa con Servicios

**Endpoint:** `GET /api/facturacion/completa/:id_reserva`

**Respuesta:**
```json
{
  "message": "Factura completa recuperada exitosamente",
  "data": {
    "id_factura": 5,
    "numero_factura": "FAC-1711733400000",
    "fecha_factura": "2026-03-29T10:30:00Z",
    "nombres": "Juan",
    "apellidos": "Pérez",
    "email": "juan@email.com",
    "numero_habitacion": "204",
    "nombre_tipo": "Doble Deluxe",
    "precio_noche": 100,
    "fecha_checkin": "2026-04-01",
    "fecha_checkout": "2026-04-05",
    "noches_estadia": 4,
    "subtotal_hospedaje": 400,
    "total_servicios": 50,
    "total_general": 450,
    "estado_factura": "generada",
    "servicios": [
      {
        "nombre_servicio": "Desayuno",
        "descripcion": "Desayuno buffet",
        "cantidad": 1,
        "subtotal": 50
      }
    ]
  }
}
```

### Listar Todas las Facturas (Admin)

**Endpoint:** `GET /api/facturacion/todas`

**Respuesta:**
```json
{
  "message": "Facturas obtenidas exitosamente",
  "total": 12,
  "data": [
    {
      "id_factura": 5,
      "numero_factura": "FAC-1711733400000",
      "fecha_factura": "2026-03-29",
      "nombre_cliente": "Juan Pérez",
      "numero_habitacion": "204",
      "total_general": 450,
      "estado_factura": "generada"
    }
  ]
}
```

### Obtener Facturas de Usuario

**Endpoint:** `GET /api/facturacion/usuario/:id_usuario`

**Acceso:**
- Cliente ver sus propias facturas
- Admin ver las de cualquiera

**Respuesta:**
```json
{
  "message": "Facturas del usuario obtenidas exitosamente",
  "total": 3,
  "data": [
    {
      "id_factura": 5,
      "numero_factura": "FAC-1711733400000",
      "fecha_factura": "2026-03-29",
      "numero_habitacion": "204",
      "nombre_tipo": "Doble Deluxe",
      "total_general": 450,
      "estado_factura": "generada"
    }
  ]
}
```

### Cambiar Estado Factura (Admin)

**Endpoint:** `PUT /api/facturacion/:id_factura/estado`

**Solicitud:**
```json
{
  "estado_factura": "pagada"
}
```

**Estados Válidos:**
- `generada` - Factura generada
- `pagada` - Pagada
- `cancelada` - Cancelada

---

## 🗄️ 4. ESQUEMA DE BASE DE DATOS REQUERIDO

### Tabla de Facturación

```sql
CREATE TABLE facturacion (
  id_factura INT AUTO_INCREMENT PRIMARY KEY,
  id_reserva INT NOT NULL,
  id_usuario INT NOT NULL,
  numero_factura VARCHAR(50) UNIQUE NOT NULL,
  fecha_factura DATETIME NOT NULL,
  subtotal_hospedaje DECIMAL(10, 2) NOT NULL,
  total_servicios DECIMAL(10, 2) DEFAULT 0,
  total_general DECIMAL(10, 2) NOT NULL,
  estado_factura ENUM('generada', 'pagada', 'cancelada') DEFAULT 'generada',
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_reserva) REFERENCES reservas(id_reserva) ON DELETE CASCADE,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuarios) ON DELETE CASCADE,
  INDEX idx_reserva (id_reserva),
  INDEX idx_usuario (id_usuario),
  INDEX idx_fecha (fecha_factura)
);
```

---

## 📁 5. ARCHIVOS NUEVOS Y MODIFICADOS

### Nuevos Archivos Creados

```
src/middlewares/roleMiddleware.js      - Control de acceso por rol
src/models/facturacion-model.js        - Modelo de facturación
src/controllers/facturacion-controller.js - Lógica de facturación
src/routes/facturacion-routes.js       - Rutas de facturación
MEJORAS_LOGICA_NEGOCIO.md              - Este documento
```

### Archivos Modificados

```
src/server.js                          - Integración de nuevas rutas
src/middlewares/authMiddleware.js      - Sin cambios, se mantiene
src/controllers/reservas-controller.js - Mejorado (nuevos endpoints)
src/routes/reservas-routes.js          - Protegido con roles
src/routes/servicios-routes.js         - Protegido con roles
src/routes/habitaciones-routes.js      - Protegido con roles
src/routes/tipos-habitacion-routes.js  - Protegido con roles
```

---

## 🔄 6. FLUJO DE OPERACIÓN

### Flujo: Cliente Realiza Reserva

```
1. Cliente autenticado → GET /api/habitaciones/disponibilidad
   (Obtiene habitaciones disponibles entre fechas)

2. Cliente obtiene → GET /api/servicios
   (Ve catálogo de servicios disponibles)

3. Cliente crea → POST /api/reservas
   (Crea reserva con servicios incluidos)

4. Sistema automáticamente → POST /api/facturacion/:id_reserva
   (Genera factura)

5. Cliente consulta → GET /api/reservas/resumen/:id
   (Ve resumen de su reserva)

6. Cliente ve → GET /api/facturacion/usuario/:id_usuario
   (Ve sus facturas)
```

### Flujo: Admin Gestiona Reserva

```
1. Admin → GET /api/reservas
   (Ve todas las reservas)

2. Admin → PUT /api/reservas/:id/estado
   (Cambia estado a confirmada/check-in/etc)

3. Admin → GET /api/facturacion/todas
   (Ve todas las facturas)

4. Admin → PUT /api/facturacion/:id_factura/estado
   (Cambia estado a pagada)

5. Admin → DELETE /api/reservas/:id
   (Elimina reserva si es necesario)
```

---

## 🛡️ 7. VALIDACIONES IMPLEMENTADAS

### En Reservas
- ✅ Verificación de fechas válidas
- ✅ Cálculo automático de noches
- ✅ Cálculo automático de precio total
- ✅ Validación de usuario (cliente solo ve sus reservas)

### En Facturación
- ✅ Generación automática al crear reserva
- ✅ Cálculo correcto de hospedaje + servicios
- ✅ Control de acceso (cliente solo ve sus facturas)
- ✅ Estados validados

### En Control de Acceso
- ✅ Token JWT requerido para acceso
- ✅ Rol validado en endpoints sensibles
- ✅ Cliente no puede modificar datos ajenos

---

## 📊 8. EJEMPLO COMPLETO: RESERVA A FACTURACIÓN

### Paso 1: Crear Reserva

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Authorization: Bearer [token]" \
  -H "Content-Type: application/json" \
  -d '{
    "id_usuario": 1,
    "id_habitacion": 5,
    "fecha_checkin": "2026-04-01",
    "fecha_checkout": "2026-04-05",
    "total_huespedes": 2,
    "servicios": [
      {"id_servicio": 1, "cantidad": 1},
      {"id_servicio": 3, "cantidad": 2}
    ]
  }'
```

### Paso 2: Obtener Resumen

```bash
curl http://localhost:3000/api/reservas/resumen/15 \
  -H "Authorization: Bearer [token]"
```

### Paso 3: Obtener Factura Completa

```bash
curl http://localhost:3000/api/facturacion/completa/15 \
  -H "Authorization: Bearer [token]"
```

---

## ⚙️ 9. VARIABLES DE ENTORNO REQUERIDAS

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=hotel_el_sol
JWT_SECRET=hotel_sol_secret_2026
NODE_ENV=development
CORS_ORIGIN=http://localhost:3001
```

---

## 🚀 10. PRÓXIMOS PASOS

### Recomendado Implementar

1. **Sistema de Reportes** - Reportes mensuales de ocupación y facturación
2. **Notificaciones** - Enviar facturas por email
3. **Métodos de Pago** - Integración con pasarelas de pago
4. **Auditoría** - Registrar cambios en BD
5. **Validaciones Avanzadas** - Dominio de emails, teléfono formato
6. **Rate Limiting** - Protección contra brute force
7. **Logging** - Sistema completo de logs

---

**Documento Actualizado:** 29 de Marzo de 2026  
**Versión:** 2.0 - Lógica de Negocio Mejorada
