# 📚 SUSTENTACIÓN ACADÉMICA - PROYECTO JCT HOTEL EL SOL
## Sistema Integral de Gestión Hotelera
**Autor**: Equipo de Desarrollo  
**Fecha**: 30 de Marzo, 2026  
**Versión**: 2.0 (Refactorización Completa)

---

## INTRODUCCIÓN

Este documento presenta la sustentación académica del **Proyecto JCT Hotel El Sol**, un sistema web completo de gestión hotelera desarrollado con **React 18**, **Node.js/Express**, **MySQL** y **Bootstrap 5**.

El proyecto demuestra competencias en:
- **Desarrollo Frontend**: React con hooks, state management, componentes reutilizables
- **Desarrollo Backend**: API RESTful, manejo de datos, autenticación JWT
- **Base de Datos**: Diseño relacional, operaciones CRUD, integridad de datos
- **UX/UI**: Diseño responsivo, accesibilidad, experiencia de usuario

---

## 1. ARQUITECTURA DEL SISTEMA

### 1.1 Stack Tecnológico

```
┌─────────────────────────────────────────────────────┐
│                    FRONTEND                         │
│  React 18 + Bootstrap 5 + Axios + SweetAlert2     │
│  Port 3001 (Development Server)                   │
└─────────────────────────────────────────────────────┘
                          ↓ (HTTP/JSON)
┌─────────────────────────────────────────────────────┐
│                    BACKEND                          │
│  Node.js + Express (ESM) + JWT Authentication     │
│  Port 3000 (API Server)                            │
└─────────────────────────────────────────────────────┘
                          ↓ (SQL)
┌─────────────────────────────────────────────────────┐
│                    DATABASE                         │
│  MySQL 8.0 | hotel_el_sol_test                    │
│  7 tablas relacionales | InnoDB                    │
└─────────────────────────────────────────────────────┘
```

### 1.2 Modelo de Datos

```sql
├── usuarios (5 registros)
│   ├── id_usuarios (PK)
│   ├── nombres, apellidos
│   ├── email (UNIQUE), password (bcrypt)
│   ├── telefono, cedula
│   └── rol (administrador, moderador, cliente)
│
├── tipos_habitacion (5 registros)
│   ├── id_tipo_habitacion (PK)
│   ├── nombre_tipo
│   ├── descripcion
│   ├── precio_noche
│   └── capacidad_maxima
│
├── habitaciones (10 registros)
│   ├── id_habitacion (PK)
│   ├── numero_habitacion (UNIQUE)
│   ├── id_tipo_habitacion (FK)
│   ├── estado (disponible, ocupada, mantenimiento)
│   ├── fecha_mantenimiento_inicio/fin (nullable)
│   └── timestamp creado/actualizado
│
├── servicios (8 registros)
│   ├── id_servicio (PK)
│   ├── nombre_servicio
│   ├── descripcion
│   ├── precio
│   └── estado (activo, inactivo)
│
├── reservas (3+ registros)
│   ├── id_reserva (PK)
│   ├── id_usuario (FK)
│   ├── id_habitacion (FK)
│   ├── fecha_checkin, fecha_checkout
│   ├── total_huespedes
│   ├── precio_total
│   ├── estado_reserva (pendiente, confirmada, cancelada)
│   ├── notas
│   └── timestamp
│
├── reserva_servicios (many-to-many)
│   ├── id (PK)
│   ├── id_reserva (FK)
│   ├── id_servicio (FK)
│   └── (Permite múltiples servicios por reserva)
│
└── facturas (3+ registros)
    ├── id_factura (PK)
    ├── id_reserva (FK)
    ├── numero_factura (UNIQUE)
    ├── fecha_factura
    ├── total_iva
    ├── total_general
    └── estado (pagada, pendiente)
```

---

## 2. COMPONENTES FRONTEND

### 2.1 Arquitectura de Componentes

#### **Patrón de Diseño**
```
┌─ App.js (enrutador principal)
│
├─ Layouts/
│  ├─ MainLayout.jsx (navbar + main + footer)
│  └─ ProtectedRoute.jsx (HOC para rutas privadas)
│
├─ Pages/
│  ├─ LandingPage.jsx (pública, inicio)
│  ├─ Login.jsx (autenticación)
│  └─ Register.jsx (creación de cuenta)
│
└─ Components/
   ├─ Dashboard (admin views)
   ├─ Reservas.js (form + tabla)
   ├─ Habitaciones.js (admin CRUD)
   ├─ TiposHabitacion.js (admin CRUD)
   ├─ Servicios.js (admin CRUD)
   ├─ UserList.js (admin CRUD usuarios)
   ├─ Facturacion.js (view/print invoices)
   ├─ ReservaServicios.js (junction table UI)
   └─ Navbar.jsx, common/
```

#### **Data Flow**
```
Usuario Input → Component State → Service Call → API → Backend
                                    ↑
                              Intercepts JWT Token
                              
Backend → DB Query → Response JSON → Service → Component
                      ↓ (erro/success)
                  Swal Alert
```

### 2.2 Componentes Destacados

#### 🏆 **SERVICIOS.JS** — Referencia de Calidad
**Propósito**: Admin CRUD de servicios disponibles  
**Data Source**: `serviciosService.obtenerServicios()`

**Características Clave**:
```javascript
// Color-coding inteligente por precio
const getPrecioNivel = (precio) => {
  const v = Number(precio || 0);
  if (v <= 0)  return { label: 'Pendiente', bg: 'danger'  };
  if (v < 20)  return { label: 'Básico',    bg: 'info'    };
  if (v < 50)  return { label: 'Estándar',  bg: 'success' };
  if (v < 90)  return { label: 'Plus',      bg: 'warning' };
  if (v < 140) return { label: 'Premium',   bg: 'primary' };
  return              { label: 'VIP',       bg: 'danger'  };
};

// Emojis contextuales
const getEmoji = (nombre) => {
  const n = (nombre || '').toLowerCase();
  if (n.includes('desayuno')) return '☕';
  if (n.includes('spa'))      return '💆';
  if (n.includes('tour'))     return '🗺️';
  // ... más emojis
};
```

**Interfaz**:
- Stats cards: Total, Activos, Promedio, Más Caro
- Grid de cards con hover effects
- Búsqueda en tiempo real
- Form slide-in para crear/editar
- Tabla admin con CRUD

---

#### 🏆 **TIPOS_HABITACION.JS** — Bootstrap Best Practices
**Propósito**: Admin CRUD de tipos de habitación  
**Data Source**: `tiposHabitacionService.getAllTipos()`

**Características Clave**:
```jsx
// Form responsivo con Bootstrap grid
<div className="row g-3">
  <div className="col-md-6">
    <label className="form-label">Nombre Tipo</label>
    <input className="form-control" ... />
  </div>
</div>

// Tabla con badges dinámicos
<table className="table table-hover">
  <thead className="bg-primary text-white">
    <th>ID</th><th>Nombre</th>
    <th>Precio/Noche</th><th>Capacidad</th>
  </thead>
  <tbody>
    {tipos.map(t => (
      <tr>
        <td>{t.nombre_tipo}</td>
        <td>
          <span className={`badge bg-${getPrecioNivel(t.precio_noche).bg}`}>
            {formatCurrency(t.precio_noche)}
          </span>
        </td>
      </tr>
    ))}
  </tbody>
</table>
```

**Validación**: Campos obligatorios, mensajes de error dinámicos

---

#### 📅 **RESERVAS.JS** — Validación Avanzada
**Propósito**: Form para cliente + tabla admin  
**Data Sources**: Multiple servicios (usuarios, habitaciones, servicios)

**Validación Específica por Campo**:
```javascript
const validateForm = () => {
  const newErrors = {};
  
  if (!formData.id_usuario) 
    newErrors.id_usuario = 'Debe seleccionar un huésped';
  if (!formData.id_habitacion) 
    newErrors.id_habitacion = 'Debe seleccionar una habitación';
  if (new Date(checkin) >= new Date(checkout)) 
    newErrors.fecha_checkout = 'La salida debe ser posterior a la entrada';
    
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```

**Cálculo Dinámico de Precios**:
```javascript
const calcularPrecio = () => {
  const dias = (checkout - checkin) / (1000*60*60*24);
  const precioHab = tipo.precio_noche * dias;
  const precioServ = selectedServicios.reduce((sum, id) => {
    return sum + servicios.find(s => s.id_servicio === id).precio;
  }, 0);
  return precioHab + precioServ;
};
```

**Servicios Integrados**:
- Checkboxes por cada servicio
- Mostrar precio junto a nombre
- Total se actualiza en tiempo real
- Visual feedback (color verde si total válido)

---

#### 🌆 **HABITACIONES.JS** — Color-Coding Visual
**Propósito**: Admin CRUD de habitaciones  
**Data Source**: `habitacionesService.getAllHabitaciones()`

**Sistema de Estados Visuales**:
```javascript
const estadoConfig = {
  'disponible': { icon: '✓', color: 'success',  label: 'Disponible' },
  'ocupada':  { icon: '⛔', color: 'danger',   label: 'Ocupada'     },
  'mantenimiento': { icon: '⚙️', color: 'warning', label: 'Mantenimiento' }
};

// En la tabla:
<span className={`badge bg-${estadoConfig[hab.estado].color}`}>
  {estadoConfig[hab.estado].icon} {hab.estado}
</span>
```

**Integración Multi-Tabla**:
```javascript
const hab = habitaciones.find(h => h.id_habitacion === res.id_habitacion);
const tipo = tipos.find(t => t.id_tipo_habitacion === hab.id_tipo_habitacion);
// Muestra: Hab #201 - Suite (Cap: 2)
```

---

#### 👥 **USERLIST.JS** — Dual View Pattern
**Propósito**: Admin CRUD de usuarios  
**Data Source**: `getAllUsuarios()` from usuariosService

**Rol-Based Coloring**:
```javascript
const getRolColor = (rol) => {
  const config = {
    administrador: { bg: 'danger', icon: '👑', label: 'Administrador' },
    moderador:    { bg: 'warning', icon: '⚙️', label: 'Moderador' },
    cliente:     { bg: 'success', icon: '👤', label: 'Cliente' }
  };
  return config[rol] || config.cliente;
};
```

**Dual View**:
1. **Cards Layout** (col-sm-6 col-lg-4)
   - Header coloreado por rol
   - Body con datos: nombre, email, teléfono
   - Botones edit/delete
   - Hover effect: `transform translateY(-4px) + shadow`

2. **Table Layout**
   - ID, Nombre, Email, Teléfono, Rol (badge), Acciones
   - Mismos datos, diferente formato

---

#### 💳 **FACTURACION.JS** — Documento Profesional
**Propósito**: Generar e imprimir/descargar facturas  
**Data Source**: Reservas + Usuarios + Habitaciones

**Estructura de Factura**:
```
╔═══════════════════════════════════════╗
║ 🏨 HOTEL EL SOL                      ║
║ Factura #JCT-2026-0001               ║
╠═══════════════════════════════════════╣
║ CLIENTE: Juan Pérez García           ║
║ Email: juan@example.com              ║
║ ─────────────────────────────────    ║
║ Habitación #201 (Suite Doble)        ║
║ Entrada: 01/04/2026 Salida: 05/04   ║
║ 4 noches × $300,000 = $1,200,000    ║
║ ─────────────────────────────────    ║
║ Servicios:                           ║
║   ☕ Desayuno Buffet: $80,000        ║
║   💆 Spa Masaje: $150,000            ║
║ ─────────────────────────────────    ║
║ Subtotal:      $1,430,000            ║
║ IVA (19%):     $271,700              ║
║ TOTAL:         $1,701,700            ║
╚═══════════════════════════════════════╝

[🖨️ Imprimir] [📥 Descargar PDF]
```

**Dinámica**:
- Búsqueda por ID o email
- Cálculo automático de días
- IVA 19% auto-calculado
- window.print() para impresión

---

### 2.3 Servicios (Data Layer)

#### Patrón Service

```javascript
// serviciosService.js
export default {
  obtenerServicios: async () => {
    const response = await axiosInstance.get('/servicios');
    return response.data;
  },
  
  obtenerServicioById: async (id) => {
    const response = await axiosInstance.get(`/servicios/${id}`);
    return response.data;
  },
  
  crear: async (datos) => {
    const response = await axiosInstance.post('/servicios', datos);
    return response.data;
  },
  
  actualizar: async (id, datos) => {
    const response = await axiosInstance.put(`/servicios/${id}`, datos);
    return response.data;
  },
  
  eliminar: async (id) => {
    const response = await axiosInstance.delete(`/servicios/${id}`);
    return response.data;
  }
};
```

#### Interceptor de Autenticación

```javascript
// axiosConfig.js
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

---

## 3. VALIDACIÓN Y SEGURIDAD

### 3.1 Validación Client-Side

**Estrategia**: Validación específica por campo, antes de enviar al servidor.

```javascript
// Ejemplo: Validar Reserva
const validateForm = () => {
  const errors = {};
  
  // Validación de presencia
  if (!formData.id_usuario) 
    errors.id_usuario = 'Debe seleccionar un huésped';
  
  // Validación de lógica
  if (checkin && checkout) {
    if (new Date(checkin) >= new Date(checkout)) 
      errors.fecha_checkout = 'La salida debe ser posterior a la entrada';
  }
  
  // Validación de rango
  if (total_huespedes < 1) 
    errors.total_huespedes = 'Mínimo 1 huésped';
  
  setErrors(errors);
  return Object.keys(errors).length === 0;
};
```

**Ventajas**:
- Feedback inmediato al usuario
- Reduce llamadas innecesarias al servidor
- UX mejorada

---

### 3.2 Autenticación JWT

**Flow**:
1. Usuario registra/login
2. Backend genera JWT (válido 8 horas)
3. Token se almacena en `localStorage`
4. Cada petición incluye `Authorization: Bearer <token>`
5. Backend verifica token antes de procesar

**ProtectedRoute**:
```javascript
// Envuelve rutas que requieren autenticación
<ProtectedRoute>
  <AdminDashboard />
</ProtectedRoute>
```

---

## 4. EXPERIENCIA DE USUARIO (UX/UI)

### 4.1 Color & Emoji System

**Sistema Consistente**:

| Elemento | Significado | Color | Emoji |
|---------|-----------|-------|-------|
| Cliente | Rol usuario | Verde | 👤 |
| Moderador | Rol staff | Amarillo | ⚙️ |
| Admin | Rol máximo | Rojo | 👑 |
| Disponible | Habitación | Verde | ✓ |
| Ocupada | Habitación | Rojo | ⛔ |
| Mantenimiento | Habitación | Naranja | ⚙️ |
| Confirmada | Reserva | Verde | ✓ |
| Pendiente | Reserva | Amarillo | ⏳ |
| Cancelada | Reserva | Rojo | ❌ |

---

### 4.2 Diseño Responsivo

**Breakpoints Bootstrap**:
```
xs: < 576px   (mobile)
sm: ≥ 576px   (landscape phone)
md: ≥ 768px   (tablet)
lg: ≥ 992px   (desktop)
xl: ≥ 1200px  (large desktop)
xxl: ≥ 1400px (very large)
```

**Grid Responsive**:
```jsx
// Ejemplo: Tarjetas
<div className="row g-3">
  {items.map(item => (
    <div key={item.id} className="col-sm-6 col-md-4 col-lg-3">
      <Card>{item.name}</Card>
    </div>
  ))}
</div>
// sm: 2 columnas
// md: 3 columnas
// lg: 4 columnas
```

---

### 4.3 Animaciones & Interactividad

**Hover Effects**:
```css
/* Card hover */
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0,0,0,0.15);
  transition: all 0.3s ease;
}

/* Button hover */
.btn:hover {
  opacity: 0.9;
  transform: scale(1.02);
}

/* Tabla row hover */
.table-hover tbody tr:hover {
  background-color: rgba(0,123,255,0.05);
}
```

**Loading States**:
```jsx
{loading ? (
  <div className="spinner-border text-primary">
    <span className="visually-hidden">Cargando...</span>
  </div>
) : (
  <Content />
)}
```

---

## 5. BACKEND & API

### 5.1 Endpoints Principales

```
AUTH:
  POST   /auth/register       → Crear usuario
  POST   /auth/login          → Obtener JWT
  POST   /auth/logout         → Limpiar sesión

USUARIOS:
  GET    /usuarios            → Listar todos
  GET    /usuarios/:id        → Obtener uno
  POST   /usuarios            → Crear
  PUT    /usuarios/:id        → Actualizar
  DELETE /usuarios/:id        → Eliminar

HABITACIONES:
  GET    /habitaciones        → Listar
  GET    /habitaciones/:id    → Obtener
  POST   /habitaciones        → Crear
  PUT    /habitaciones/:id    → Actualizar
  DELETE /habitaciones/:id    → Eliminar

SERVICIOS:
  GET    /servicios           → Listar
  GET    /servicios/:id       → Obtener
  POST   /servicios           → Crear
  PUT    /servicios/:id       → Actualizar
  DELETE /servicios/:id       → Eliminar

RESERVAS:
  GET    /reservas            → Listar
  POST   /reservas            → Crear
  PUT    /reservas/:id        → Actualizar
  DELETE /reservas/:id        → Eliminar

TIPOS_HABITACION:
  GET    /tipos-habitacion    → Listar
  POST   /tipos-habitacion    → Crear
  PUT    /tipos-habitacion/:id → Actualizar
  DELETE /tipos-habitacion/:id → Eliminar

FACTURAS:
  GET    /facturas            → Listar
  GET    /facturas/:id        → Obtener
  POST   /facturas            → Generar
```

### 5.2 Estructura de Respuestas

**Success (2xx)**:
```json
{
  "success": true,
  "message": "Operación exitosa",
  "data": { /* objeto o array */ }
}
```

**Error (4xx/5xx)**:
```json
{
  "success": false,
  "message": "Descripción del error",
  "error": "ERROR_CODE"
}
```

---

## 6. APRENDIZAJES & COMPETENCIAS

### 6.1 Desarrollo Frontend
- ✅ React Hooks (useState, useEffect, useMemo, useCallback)
- ✅ Component composition y reutilización
- ✅ State management (local state + props)
- ✅ Async/await y manejo de promesas
- ✅ Validación y manejo de errores
- ✅ Bootstrap 5 (utility-first CSS)

### 6.2 Desarrollo Backend
- ✅ REST API design
- ✅ Autenticación JWT
- ✅ Middleware (CORS, validación, autenticación)
- ✅ Manejo de errores estructurado
- ✅ CRUD operations

### 6.3 Base de Datos
- ✅ Diseño relacional (tablas, FK, constraints)
- ✅ Operaciones CRUD en MySQL
- ✅ Integridad referencial
- ✅ Queries óptimas

### 6.4 Soft Skills
- ✅ Resolución de problemas
- ✅ Debugging y testing
- ✅ UX/UI thinking
- ✅ Documentación

---

## 7. PRUEBAS REALIZADAS

### 7.1 Pruebas Funcionales

```
CRUD USUARIO
  [✓] Consultar (GET /usuarios)
  [✓] Crear (POST /usuarios)
  [✓] Actualizar (PUT /usuarios/:id)
  [✓] Eliminar (DELETE /usuarios/:id)

CRUD HABITACIÓN
  [✓] Crear tipo
  [✓] Asignar tipo a habitación
  [✓] Cambiar estado (disponible/ocupada/mantenimiento)

CRUD RESERVA
  [✓] Crear reserva con validación
  [✓] Seleccionar múltiples servicios
  [✓] Calcular precio total dinámicamente
  [✓] Editar/Cancelar reserva

FACTURACIÓN
  [✓] Buscar reserva por ID
  [✓] Generar factura con datos correctos
  [✓] Calcular IVA 19%
  [✓] Imprimir documento

AUTENTICACIÓN
  [✓] Login con JWT válido
  [✓] Logout limpia token
  [✓] Rutas protegidas requieren token
  [✓] Token expira después de 8 horas
```

### 7.2 Pruebas de Responsive

```
Mobile (375px)    [✓] Todos textos legibles, botones grandes
Tablet (768px)    [✓] Grid 2-3 columnas, buttons spaced
Desktop (1200px)  [✓] Grid 4+ columnas, full layout
```

---

## 8. CONCLUSIONES

El **Proyecto JCT Hotel El Sol** demuestra una implementación completa de un sistema web moderno con:

1. **Architecture**: Separación clara frontend/backend
2. **Database**: Diseño relacional con 7 tablas integradas
3. **Frontend**: React con componentes reutilizables, validación, UX pulida
4. **Backend**: API RESTful con autenticación JWT
5. **UX/UI**: Color-coding, responsive design, animaciones

**Logros Principales**:
- ✅ Sistema funcional y escalable
- ✅ Validación integral (client + server)
- ✅ Experiencia visual consistente
- ✅ Documentación clara
- ✅ Code clean y mantenible

**Mejoras Futuras**:
- [ ] Agregar reportes analíticos (reservas por mes, ocupación)
- [ ] Implementar notificaciones email
- [ ] Dashboard con gráficos
- [ ] Multi-language support

---

## 📖 REFERENCIAS

- **React Docs**: https://react.dev
- **Bootstrap 5**: https://getbootstrap.com
- **Express.js**: https://expressjs.com
- **MySQL**: https://www.mysql.com
- **JWT**: https://jwt.io

---

**Documento de Sustentación Académica**  
*Generado: 30 de Marzo, 2026*  
*Versión: 2.0 (Refactorización Q1)*
