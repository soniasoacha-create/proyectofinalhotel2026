# GUIA DE IMPLEMENTACIÓN - MEJORAS DE LÓGICA NEGOCIO

## 🚀 Pasos para Implementar las Mejoras

### PASO 1: Crear la Tabla de Facturación en la Base de Datos

**Archivo:** `scripts_sql/crear_facturacion.sql`

```bash
# Desde MySQL Workbench o línea de comandos:
mysql -u root -p hotel_el_sol < scripts_sql/crear_facturacion.sql
```

O copiar y ejecutar el contenido del archivo `crear_facturacion.sql` directamente en MySQL.

### PASO 2: Verificar Que la Tabla Existe

```sql
SHOW TABLES LIKE 'facturacion';
DESCRIBE facturacion;
```

Deberías ver una tabla con los siguientes campos:
- id_factura
- id_reserva (FK)
- id_usuario (FK)
- numero_factura
- fecha_factura
- subtotal_hospedaje
- total_servicios
- total_general
- estado_factura
- fecha_creacion

### PASO 3: Reiniciar el Servidor Node.js

```bash
# Detener el servidor si está corriendo
# Ctrl+C en la terminal

# Reinstalar dependencias (si es necesario)
npm install

# Iniciar en modo desarrollo
npm run dev

# O en modo producción
npm start
```

### PASO 4: Pruebar los Nuevos Endpoints

#### A. Autenticarse como Administrador

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@hotel.com",
    "password": "admin123"
  }'
```

Copia el token JWT de la respuesta.

#### B. Crear una Reserva con Servicios

```bash
curl -X POST http://localhost:3000/api/reservas \
  -H "Authorization: Bearer [COPIAR_TOKEN_AQUI]" \
  -H "Content-Type: application/json" \
  -d '{
    "id_usuario": 1,
    "id_habitacion": 1,
    "fecha_checkin": "2026-06-01",
    "fecha_checkout": "2026-06-05",
    "total_huespedes": 2,
    "servicios": [
      {
        "id_servicio": 1,
        "cantidad": 1
      }
    ]
  }'
```

Guardar el `id_reserva` de la respuesta.

#### C. Obtener Resumen de Reserva

```bash
curl http://localhost:3000/api/reservas/resumen/[id_reserva] \
  -H "Authorization: Bearer [TOKEN]"
```

#### D. Obtener Factura Completa

```bash
curl http://localhost:3000/api/facturacion/completa/[id_reserva] \
  -H "Authorization: Bearer [TOKEN]"
```

#### E. Verificar Factura Generada

```bash
curl http://localhost:3000/api/facturacion/usuario/1 \
  -H "Authorization: Bearer [TOKEN]"
```

---

## 📊 Nuevos Modelos de Datos

### Tabla `facturacion`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id_factura | INT | Clave primaria |
| id_reserva | INT (FK) | Referencia a la reserva |
| id_usuario | INT (FK) | Referencia al usuario |
| numero_factura | VARCHAR(50) | Número único (FAC-timestamp) |
| fecha_factura | DATETIME | Fecha de generación |
| subtotal_hospedaje | DECIMAL(10,2) | Costo total hospedaje |
| total_servicios | DECIMAL(10,2) | Costo total servicios |
| total_general | DECIMAL(10,2) | Total a pagar |
| estado_factura | ENUM | generada/pagada/cancelada |
| fecha_creacion | TIMESTAMP | Fecha de creación |

---

## 🔑 Funcionalidades Implementadas

### ✅ Control de Acceso Basado en Roles

```
Tipos de Usuario:
┌─────────────────┬──────────┬──────────┬────────┐
│ Operación       │ Admin    │ Moderador│ Cliente│
├─────────────────┼──────────┼──────────┼────────┤
│ Ver Todas Reservas │ ✅     │ ✅      │ ❌     │
│ Ver Sus Reservas   │ ✅     │ ✅      │ ✅     │
│ Crear Reserva      │ ✅     │ ✅      │ ✅     │
│ Editar Reserva     │ ✅     │ ✅      │ ❌     │
│ Eliminar Reserva   │ ✅     │ ✅      │ ❌     │
│ Ver Todas Facturas │ ✅     │ ✅      │ ❌     │
│ Ver Sus Facturas   │ ✅     │ ✅      │ ✅     │
│ Cambiar Estado Fact│ ✅     │ ✅      │ ❌     │
│ CRUD Servicios     │ ✅     │ ✅      │ ❌     │
│ CRUD Habitaciones  │ ✅     │ ✅      │ ❌     │
└─────────────────┴──────────┴──────────┴────────┘
```

### ✅ Reservas Avanzadas

- ✅ Crear reserva con servicios incluidos en una sola solicitud
- ✅ Cálculo automático de precio total
- ✅ Cálculo automático de noches de estadia
- ✅ Validación de fechas
- ✅ Obtener reserva con detalles completos
- ✅ Ver resumen de reserva para cliente
- ✅ Cambiar estado de reserva (pendiente/confirmada/check-in/check-out/cancelada)

### ✅ Facturación Automática

- ✅ Generación automática al crear reserva
- ✅ Obtener factura por ID
- ✅ Obtener factura completa con servicios
- ✅ Listar todas las facturas (admin)
- ✅ Ver facturas de un usuario
- ✅ Cambiar estado de factura (generada/pagada/cancelada)

### ✅ Vistas SQL para Reportes

- ✅ `v_facturacion_usuario` - Resumen por usuario
- ✅ `v_facturacion_diaria` - Ingresos diarios
- ✅ `v_facturacion_por_estado` - Análisis por estado

### ✅ Procedimientos Almacenados

- ✅ `sp_generar_factura()` - Generar factura automáticamente
- ✅ `sp_actualizar_estado_factura()` - Actualizar estado
- ✅ `sp_resumen_facturacion()` - Reportes por rango de fechas

---

## 📝 Cambios en Archivos Existentes

### server.js
- Agregadas importaciones de nuevas rutas y middleware
- Agregado middleware de autenticación a todas las rutas privadas
- Mejorada estructura de rutas

### reservas-controller.js
- Aumentado significativamente
- Nuevos endpoints para operaciones avanzadas
- Mejor validación de datos
- Control de acceso basado en roles
- Transacciones para integridad de datos

### reservas-routes.js
- Agregado control de acceso mediante middlewares
- Nuevas rutas para funcionalidades avanzadas

---

## 🧪 Ejemplos de Uso Completos

### Caso 1: Cliente Crea Reserva con Servicios

```javascript
// 1. Cliente se autentica
POST /api/auth/login
Body: { email: "cliente@email.com", password: "abc123" }

// 2. Cliente obtiene habitaciones disponibles
GET /api/habitaciones/disponibilidad?fecha_inicio=2026-06-01&fecha_fin=2026-06-05
Header: Authorization: Bearer {token}

// 3. Cliente ve servicios disponibles
GET /api/servicios
Header: Authorization: Bearer {token}

// 4. Cliente crea reserva con servicios
POST /api/reservas
Body: {
  "id_usuario": 5,
  "id_habitacion": 3,
  "fecha_checkin": "2026-06-01",
  "fecha_checkout": "2026-06-05",
  "total_huespedes": 2,
  "servicios": [
    { "id_servicio": 1, "cantidad": 1 },  // Desayuno
    { "id_servicio": 2, "cantidad": 2 }   // Tours
  ]
}

// 5. Sistema genera factura automáticamente
// (Sucede internamente)

// 6. Cliente ve su resumen
GET /api/reservas/resumen/10
Header: Authorization: Bearer {token}

// 7. Cliente ve su factura
GET /api/facturacion/usuario/5
Header: Authorization: Bearer {token}
```

### Caso 2: Admin Gestiona Reservas

```javascript
// 1. Admin se autentica (rol: administrador)
POST /api/auth/login
Body: { email: "admin@hotel.com", password: "admin123" }

// 2. Admin ve todas las reservas
GET /api/reservas
Header: Authorization: Bearer {admin_token}

// 3. Admin obtiene detalle de una reserva
GET /api/reservas/15
Header: Authorization: Bearer {admin_token}

// 4. Admin cambia estado a confirmada
PUT /api/reservas/15/estado
Body: { "estado_reserva": "confirmada" }

// 5. Admin ve todas las facturas
GET /api/facturacion/todas
Header: Authorization: Bearer {admin_token}

// 6. Admin cambia estado de factura a pagada
PUT /api/facturacion/5/estado
Body: { "estado_factura": "pagada" }
```

---

## 🐛 Solución de Problemas

### Error: "Token inválido"
- Verifica que el token sea válido
- Verifica que el header sea: `Authorization: Bearer [token]`
- Verifica que el token no haya expirado

### Error: "Acceso denegado"
- Verifica tu rol de usuario
- Asegúrate de ser admin/moderador para operaciones CRUD
- Cliente solo puede ver y crear sus propias reservas

### Error: "Factura no encontrada"
- Verifica que la reserva exista
- Asegúrate de crear facturas después de reservas
- Verifica id_reserva correcto

### Error: "Tabla no existe"
- Ejecuta el script SQL: `crear_facturacion.sql`
- Verifica que la tabla `facturacion` existe en tu BD

---

## 📌 Checklist de Implementación

- [ ] Tabla `facturacion` creada en BD
- [ ] Vistas SQL creadas
- [ ] Procedimientos almacenados creados
- [ ] Archivo `roleMiddleware.js` existe
- [ ] Archivo `facturacion-model.js` existe
- [ ] Archivo `facturacion-controller.js` existe
- [ ] Archivo `facturacion-routes.js` existe
- [ ] `server.js` actualizado con nuevas rutas
- [ ] `reservas-controller.js` actualizado
- [ ] `reservas-routes.js` actualizado
- [ ] Servidor reiniciado
- [ ] Tests básicos pasados
- [ ] Documentación leída

---

## 📚 Documentación Relacionada

- [MEJORAS_LOGICA_NEGOCIO.md](MEJORAS_LOGICA_NEGOCIO.md) - Documentación completa
- [GUIA_AUTENTICACION.md](GUIA_AUTENTICACION.md) - Autenticación JWT
- [PROYECTO_AJUSTADO.md](PROYECTO_AJUSTADO.md) - Información del proyecto

---

## 💬 Soporte

Para dudas sobre la implementación:
1. Revisa la documentación en MEJORAS_LOGICA_NEGOCIO.md
2. Verifica los ejemplos CURL
3. Prueba con Postman o similar
4. Revisa los logs del servidor

---

**Última actualización:** 29 de Marzo de 2026  
**Versión:** 2.0  
**Autor:** Asistente de Desarrollo
