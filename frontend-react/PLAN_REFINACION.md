# 🎯 PLAN DE REFINACIÓN - Proyecto JCT Hotel El Sol

## Objetivo
Validar que los componentes mantienen su estilo y dinámica, refinar si es necesario, y documentar los resultados.

---

## FASE 1: VALIDACIÓN EN BROWSER

### 1.1 Setup
```bash
# Terminal 1: Backend
cd d:\20251\ProyectoJCT\backend
npm start
# Debe mostrar: "Servidor escuchando en puerto 3000"

# Terminal 2: Frontend
cd d:\20251\ProyectoJCT\frontend-react
npm start
# Debe abrir automáticamente http://localhost:3001
```

### 1.2 Checklist de Componentes

#### ✅ SERVICIOS
Acceder a: `http://localhost:3001/servicios`

- [ ] **Stats Cards** aparecen con números correctos
  - Total: debe mostrar cantidad de servicios
  - Activos: servicios con precio > 0
  - Promedio: promedio de precios
  - Más Caro: precio máximo

- [ ] **Búsqueda** funciona
  - Escribir en input filtra servicios en tiempo real
  - Botón limpiar (🔍) vacía búsqueda

- [ ] **Grid de Cards**
  - Mostrar 1 card por servicio (responsive)
  - Hover: se levanta la tarjeta (translateY)
  - Mostrar: nombre, descripción, precio con badge

- [ ] **Badge de Precio**
  - Colores correcto según rango:
    - < 20: info (azul claro)
    - 20-50: success (verde)
    - 50-90: warning (naranja)
    - 90-140: primary (azul oscuro)
    - > 140: danger (rojo)

- [ ] **Botón "Nuevo Servicio"**
  - Abre form slide-in
  - Puedo llenar campos
  - Botón guardar crea el servicio

- [ ] **Tabla Admin**
  - Mostrar todos los servicios
  - Botones Edit (✏️) y Delete (🗑️)
  - Click Edit abre form con datos precargados

---

#### ✅ TIPOS HABITACION
Acceder a: `http://localhost:3001/tipos-habitacion`

- [ ] **Form**
  - Campos visibles: nombreTipo, precioNoche, capacidadMaxima, descripcion
  - Validación: campos obligatorios marcan en rojo si falta
  - Botón "Crear" o "Actualizar" funciona

- [ ] **Tabla**
  - thead con fondo azul (bg-primary)
  - tbody con filas que cambian color al hover
  - Scroll horizontal en mobile
  - Botones Edit (✏️) y Delete (🗑️) funcionan

- [ ] **Badges**
  - Precio con color según nivel
  - Capacidad como badge gris

- [ ] **Responsive**
  - Mobile: 1 columna form
  - Tablet: 2 columnas (nombre + precio)
  - Desktop: 4 columnas (nombre + precio+ cap + descripción)

---

#### ✅ FACTURACION
Acceder a: `http://localhost:3001/facturacion`

- [ ] **Búsqueda**
  - Input para buscar por ID o email
  - Botón "Buscar" encuentra reserva
  - Quick-select buttons muestran últimas 5 reservas

- [ ] **Factura**
  - Header con logo + Hotel El Sol
  - Número factura: JCT-2026-XXXX
  - Datos cliente: nombre, email, teléfono
  - Estancia: entrada, salida, días, personas
  - Tabla con detalles: habitación, días, precio/noche = total
  - Cálculo IVA: subtotal × 0.19
  - **Destacado en amarillo**: TOTAL A PAGAR

- [ ] **Botones**
  - 🖨️ Imprimir abre print dialog (Ctrl+P)
  - 📥 Descargar PDF (funcionalidad simulada por ahora)

---

#### 🟡 RESERVAS
Acceder a: `http://localhost:3001/reservas`

- [ ] **Form (Huésped)**
  - Si es cliente logueado: ID usuario preseleccionado
  - Select Habitación: muestra solo disponibles con formato "Hab #201 - Suite (Cap: 2) - $300,000/noche"
  - Dates: entrada/salida con validación
  - Personas: número mínimo 1
  - Checkboxes Servicios: aparecer si hay servicios en BD
  - Total: se actualiza dinámicamente al cambiar fechas/servicios
  - Botón Confirmar: valida todos los campos

- [ ] **Tabla Admin**
  - Mostrar todas las reservas
  - Columnas: ID, Huésped, Habitación, Entrada-Salida, Personas, Total, Estado, Acciones
  - Estado badges: Verde (confirmada), Amarillo (pendiente), Rojo (cancelada)
  - Botón Edit abre form

- [ ] **Validación**
  - Si falta usuario: "Debe seleccionar un huésped"
  - Si falta habitación: "Debe seleccionar una habitación"
  - Si fecha_salida <= fecha_entrada: "La salida debe ser posterior a la entrada"
  - Toast muestra errores específicos (no "Faltan datos" genérico)

---

#### 🟡 HABITACIONES
Acceder a: `http://localhost:3001/habitaciones`

- [ ] **Tabla**
  - Columnas: ID, Número, Tipo, Estado, Acciones
  - Estado badges con colores:
    - disponible: ✓ Verde (bg-success)
    - ocupada: ⛔ Rojo (bg-danger)
    - mantenimiento: ⚙️ Naranja (bg-warning)
  - Hover en filas
  - Botones Edit/Delete

- [ ] **Form**
  - Select Tipo: muestra nombres disponibles
  - Select Estado: disponible, ocupada, mantenimiento
  - Si mantenimiento: mostrar fecha inicio/fin
  - Validación: número único, tipo obligatorio

- [ ] **Responsive**
  - Mobile: stacked form
  - Desktop: grid layout

---

#### 🟡 USUARIOS
Acceder a: `http://localhost:3001/usuarios`

- [ ] **Dual View: Cards**
  - Mostrar usuarios en grid (col-sm-6 col-lg-4)
  - Header coloreado por rol:
    - Admin: Rojo con 👑
    - Moderador: Amarillo con ⚙️
    - Cliente: Verde con 👤
  - Body: nombre, email, teléfono
  - Botones: Edit, Delete
  - Hover: se levanta card (translateY) + shadow

- [ ] **Dual View: Table**
  - Tabla con mismos datos
  - Rol badge con color y emoji

- [ ] **CRUD**
  - Crear usuario: form con validación
  - Editar: precargar datos
  - Eliminar: confirmación Swal con nombre

---

#### 🟡 LANDING PAGE
Acceder a: `http://localhost:3001` (sin login)

- [ ] **Hero Section**
  - Fondo con imagen + gradiente
  - Texto centrado
  - CTAs: "Reservar Ahora" (guests), "Ver Mis Reservas" (logged-in)
  - Responsive: texto legible en mobile

- [ ] **Secciones**
  - Sobre Nosotros (2 columnas)
  - Habitaciones (3 columnas responsive)
  - Servicios (imagen + descripción)
  - Ubicación
  - Responsive en mobile (1 columna)

- [ ] **Footer**
  - 3 columnas: Empresa, Contacto, Acceso Rápido
  - Redes sociales: Facebook, Instagram, WhatsApp, TikTok, Email
  - Sin navbar duplicate (solo Navbar global)

- [ ] **No hay errores en console**
  - F12 → Console
  - No debe haber errores rojos

---

## FASE 2: IDENTIFICAR MEJORAS

Si algo no se ve bien, documentar:

```markdown
### PROBLEMA ENCONTRADO
**Componente**: [Nombre]
**Descripción**: [Qué no se ve/funciona como esperado]
**Severidad**: Alta / Media / Baja
**Solución Propuesta**: [Cómo arreglarlo]
```

### Ejemplos de Problemas Comunes

1. **Checkboxes servicios no están visuales**
   - Solución: Cambiar a cards pequeñas o con background
   
2. **Tabla no es responsive**
   - Solución: Envolver en `<div className="table-responsive">`

3. **Colores no coinciden con estándar**
   - Solución: Usar Bootstrap classes: bg-success, bg-danger, etc.

4. **No hay hover effects**
   - Solución: Agregar `transition: all 0.3s ease` en CSS

5. **Falta animación loading**
   - Solución: Mostrar spinner mientras `loading === true`

---

## FASE 3: REFINACIÓN (SI NECESARIA)

### Prioridades de Refinación

**🔴 CRÍTICA**: Funcionalidad rota
- Fix inmediato
- Ejemplo: Form no valida, tabla no muestra datos

**🟡 ALTA**: Estilo no coincide con estándar
- Refinar en próxima iteración
- Ejemplo: Falta color badge, hover effect

**🟢 BAJA**: Mejoras opcionales
- Considerar pero no bloqueante
- Ejemplo: Agregar animación fade-in

---

## FASE 4: DOCUMENTACIÓN FINAL

### 4.1 Generar Reporte
```
VALIDACIÓN COMPLETADA: [Fecha/Hora]

ESTADO FINAL:
✅ Servicios: Óptimo
✅ TiposHabitacion: Óptimo
✅ Facturación: Óptimo
⚠️ Reservas: [Necesita refinación: especificar]
⚠️ Habitaciones: [Necesita refinación: especificar]
⚠️ Usuarios: [Necesita refinación: especificar]
⚠️ LandingPage: [Necesita refinación: especificar]

CAMBIOS REALIZADOS:
- [Si hubo refinaciones, listar aquí]

SCREENSHOTS TOMADAS:
- servicios.png
- tipos-habitacion.png
- etc.
```

### 4.2 Actualizar Info de Sustentación
- Agregar estado final de cada componente
- Incluir screenshots
- Documentar decisiones de diseño

---

## FASE 5: GO-LIVE CHECKLIST

```
PRE-LAUNCH:
[ ] Build: npm run build → ✅ Compiled successfully
[ ] Tests: Todos los componentes validados en browser
[ ] Console: Sin errores rojos
[ ] Performance: Gzip < 150 kB
[ ] Responsive: Probado en mobile/tablet/desktop
[ ] Autenticación: JWT funciona, logout limpia token
[ ] CRUD: Todas operaciones funcionan
[ ] Errores: Manejados con Swal alerts

DOCUMENTACIÓN:
[ ] README.md actualizado
[ ] Endpoints documentados
[ ] Variables de ambiente configuradas
[ ] Base de datos seeded

SEGURIDAD:
[ ] JWT en Authorization header
[ ] CORS configurado
[ ] Validación server-side activa
[ ] Passwords con bcrypt
```

---

## PRÓXIMOS PASOS RECOMENDADOS

1. **Ejecutar Validación en Browser** (2 horas)
2. **Documentar Hallazgos** (30 min)
3. **Refinar si Necesario** (1-2 horas)
4. **Generar Reporte Final** (1 hora)
5. **Usar Reporte para Sustentación Académica**

---

## COMANDOS ÚTILES

```bash
# Terminal: Backend (desde backend/)
npm start              # Inicia servidor en 3000

# Terminal: Frontend (desde frontend-react/)
npm start              # Inicia dev server en 3001
npm run build          # Build para producción
npm test               # Ejecutar tests

# Para ver errores en tiempo real:
npm start 2>&1 | grep -E "error|warning"

# Build limpio (borrar cache):
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

**Plan Generado**: 30 de Marzo, 2026  
**Estimación**: 4-6 horas de validación y refinación  
**Owner**: Equipo de Desarrollo JCT
