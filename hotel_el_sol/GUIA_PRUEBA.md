# 🧪 Guía de Prueba - Hotel El Sol

## ✅ Estado Actual
El sistema está completamente configurado y listo para pruebas. La base de datos ha sido poblada con datos de prueba.

## 🚀 Iniciar el Servidor

```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

---

## 🔐 Autenticación

### 1. Login como ADMIN
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@hotel.com",
  "password": "admin123"
}
```

**Respuesta:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id_usuario": 1,
    "email": "admin@hotel.com",
    "rol": "administrador"
  }
}
```

### 2. Login como CLIENTE
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "cliente1@email.com",
  "password": "cliente123"
}
```

---

## 📋 Endpoints Principales

### 📅 Reservas

#### Crear Nueva Reserva (Cliente)
```bash
POST http://localhost:3000/api/reservas
Authorization: Bearer {token_cliente}
Content-Type: application/json

{
  "id_habitacion": 1,
  "fecha_checkin": "2026-05-01",
  "fecha_checkout": "2026-05-05",
  "servicios": [1, 2, 3]
}
```

#### Obtener Resumen de Mi Reserva (Cliente)
```bash
GET http://localhost:3000/api/reservas/:id/resumen
Authorization: Bearer {token_cliente}
```

#### Obtener Todas las Reservas (Admin/Moderador)
```bash
GET http://localhost:3000/api/reservas
Authorization: Bearer {token_admin}
```

#### Cambiar Estado de Reserva (Admin/Moderador)
```bash
PATCH http://localhost:3000/api/reservas/:id/estado
Authorization: Bearer {token_admin}
Content-Type: application/json

{
  "estado": "confirmada"
}
```

### 💰 Facturación

#### Obtener o Generar Factura
```bash
POST http://localhost:3000/api/facturacion/1
Authorization: Bearer {token}
```

#### Ver Mis Facturas (Cliente)
```bash
GET http://localhost:3000/api/facturacion/usuario
Authorization: Bearer {token_cliente}
```

#### Listar Todas las Facturas (Admin)
```bash
GET http://localhost:3000/api/facturacion
Authorization: Bearer {token_admin}
```

#### Cambiar Estado de Factura (Admin)
```bash
PATCH http://localhost:3000/api/facturacion/:id/estado
Authorization: Bearer {token_admin}
Content-Type: application/json

{
  "estado": "pagada"
}
```

### 🏠 Habitaciones

#### Listar Habitaciones (Público)
```bash
GET http://localhost:3000/api/habitaciones
```

#### Crear Habitación (Admin/Moderador)
```bash
POST http://localhost:3000/api/habitaciones
Authorization: Bearer {token_admin}
Content-Type: application/json

{
  "numero_habitacion": 501,
  "id_tipo_habitacion": 1,
  "capacidad": 2
}
```

### 🛎️ Servicios

#### Listar Servicios (Público)
```bash
GET http://localhost:3000/api/servicios
```

#### Crear Servicio (Admin/Moderador)
```bash
POST http://localhost:3000/api/servicios
Authorization: Bearer {token_admin}
Content-Type: application/json

{
  "nombre": "Servicio de Spa",
  "descripcion": "Masaje y spa",
  "precio": 150000
}
```

---

## 🧪 Caso de Prueba Completo

### Paso 1: Obtener Token de Cliente
Test la autenticación creando el token de login.

### Paso 2: Ver Mis Reservas
```bash
GET http://localhost:3000/api/reservas/usuario
Authorization: Bearer {token_cliente}
```

### Paso 3: Ver Resumen de Reserva
```bash
GET http://localhost:3000/api/reservas/1/resumen
Authorization: Bearer {token_cliente}
```

### Paso 4: Generar Factura
```bash
POST http://localhost:3000/api/facturacion/1
Authorization: Bearer {token_cliente}
```

### Paso 5: Ver Facturas del Usuario
```bash
GET http://localhost:3000/api/facturacion/usuario
Authorization: Bearer {token_cliente}
```

---

## 📊 Datos de Prueba Creados

### 👥 Usuarios
- **Admin**: admin@hotel.com / admin123
- **Moderador**: moderador@hotel.com / moderador123
- **Cliente 1**: cliente1@email.com / cliente123
- **Cliente 2**: cliente2@email.com / cliente123
- **Cliente 3**: cliente3@email.com / cliente123

### 🏠 Habitaciones
- 10 habitaciones (101-105, 201-205, 301-305, etc.)
- 5 tipos de habitación con diferentes precios

### 🛎️ Servicios
- 8 servicios registrados (desayuno, spa, transporte, etc.)

### 📅 Reservas
- 3 reservas de prueba con servicios asociados
- Automáticamente facturadas

---

## ⚠️ Control de Acceso por Rol

| Operación | Admin | Moderador | Cliente |
|-----------|-------|-----------|---------|
| Ver todas las reservas | ✅ | ✅ | ❌ |
| Ver mis reservas | ✅ | ✅ | ✅ |
| Crear reserva | ✅ | ✅ | ✅ |
| Cambiar estado reserva | ✅ | ✅ | ❌ |
| Ver todas facturas | ✅ | ✅ | ❌ |
| Ver mis facturas | ✅ | ✅ | ✅ |
| Crear habitación | ✅ | ✅ | ❌ |
| Crear servicio | ✅ | ✅ | ❌ |

---

## 🛠️ Herramientas Recomendadas

- **Postman** o **Insomnia**: Client REST
- **VS Code Extension**: Thunder Client o REST Client
- **Curl**: Línea de comandos

---

## 🐛 Troubleshooting

Si el servidor no inicia:
1. Verifica que MySQL esté ejecutándose
2. Comprueba las variables de entorno en `.env`
3. Asegúrate de que la base de datos fue creada correctamente

## 📝 Notas
- Los tokens JWT expiran en 8 horas
- Las contraseñas están hasheadas con bcryptjs
- El sistema valida fechas de check-in y check-out automáticamente
