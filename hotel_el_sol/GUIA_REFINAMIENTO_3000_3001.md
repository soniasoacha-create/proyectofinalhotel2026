# Guia de refinamiento Backend 3000 y Frontend 3001

Fecha: 2026-03-29

## Estado actual

Este workspace contiene el backend (Node/Express en puerto 3000). El codigo del frontend React (puerto 3001) no esta en este repositorio, por lo que los ajustes visuales se documentan como contrato de integracion.

## Ajustes ejecutados en backend (3000)

1. Reservas: correccion de rutas
- Se corrigio el orden de rutas para evitar que /api/reservas/disponibilidad-edicion fuera capturado por /api/reservas/:id.
- Archivo: src/routes/reservas-routes.js

2. Reservas: validaciones y mensajes claros
- Ahora el backend devuelve los campos faltantes exactos en la creacion de reservas.
- Valida que total_huespedes sea entero mayor a 0.
- Valida capacidad maxima de la habitacion.
- Valida que la habitacion este en estado disponible.
- Valida traslape de reservas para la misma habitacion y fechas.
- Valida servicios enviados (id_servicio y cantidad > 0).
- Archivo: src/controllers/reservas-controller.js

3. Habitaciones: datos completos para tarjetas y hospedaje
- Se exponen desde BD: nombre de tipo, descripcion, capacidad_maxima y precio_noche.
- Aplica para listado general, disponibilidad y detalle por ID.
- Archivo: src/models/habitaciones-model.js

4. Reserva confirmada con servicios
- La respuesta de crear reserva ahora incluye:
  - habitacion seleccionada (numero, tipo, capacidad, precio_noche)
  - servicios aplicados (nombre, cantidad, precio_unitario, subtotal)
  - totales
  - factura generada
- Archivo: src/controllers/reservas-controller.js

5. Facturacion robusta y compatible
- Se corrigio creacion de factura para esquema mixto (columnas legacy y nuevas).
- Se unifico numero_factura para evitar inconsistencias.
- Se agrego resumen_financiero con:
  - subtotal
  - porcentaje_impuesto (0.19)
  - impuestos
  - total_con_impuestos
- Factura completa incluye detalle_estadia (dias_hospedaje y numero_personas).
- Archivo: src/models/facturacion-model.js

6. Servicios con precios no cero
- Seed actualizado para generar precios aleatorios no cero en servicios.
- Nuevo script para actualizar servicios existentes con precio 0:
  - npm run servicios:precios
- Archivos:
  - seed.js
  - scripts_sql/asignar_precios_servicios_aleatorios.js
  - package.json

## Contrato recomendado para frontend React (3001)

1. Footer con redes sociales
- Implementar iconos (por ejemplo, Instagram, Facebook, X, WhatsApp) con enlaces externos.
- El backend no requiere cambios para este punto.

2. Tarjetas de habitaciones en Reservas
- Consumir GET /api/habitaciones
- Mostrar: numero_habitacion, nombre_tipo, capacidad_maxima, precio_noche, estado.
- Para ver detalle de una opcion: GET /api/habitaciones/:id.

3. Servicios en flujo de reserva
- Consumir GET /api/servicios para obtener nombres y precios reales desde BD.
- En el formulario de reserva, enviar servicios como arreglo:
  [
    { "id_servicio": 1, "cantidad": 2 },
    { "id_servicio": 4, "cantidad": 1 }
  ]

4. Mensajes de validacion de reserva
- Si hay 400 por faltantes, leer respuesta:
  {
    "message": "Faltan datos obligatorios para crear la reserva",
    "faltantes": ["id_habitacion", "total_huespedes"]
  }
- Mostrar esos campos faltantes en la UI.

5. Confirmacion de reserva
- Tras POST /api/reservas, usar data.servicios, data.precio_hospedaje, data.precio_total y data.factura para la pantalla de confirmacion.

6. Hospedaje/Admin habitaciones
- Consumir GET /api/habitaciones para panel admin y pagina principal.
- Mapear estado a estilos de color:
  - disponible: verde
  - ocupada: rojo
  - mantenimiento: amarillo
  - pendiente: naranja
  - reservada: azul claro

7. Tipos de habitacion
- Consumir GET /api/tipos-habitacion.
- Si falla, revisar token y permisos del usuario autenticado.

8. Formato de factura
- Consumir GET /api/facturacion/completa/:id_reserva
- Usar:
  - data.detalle_estadia.dias_hospedaje
  - data.detalle_estadia.numero_personas
  - data.servicios[]
  - data.resumen_financiero.impuestos
  - data.numero_factura

## Pruebas rapidas sugeridas

1. npm run seed
2. npm run servicios:precios
3. Login admin y validar endpoints:
- GET /api/habitaciones
- GET /api/tipos-habitacion
- GET /api/reservas/disponibilidad-edicion
- POST /api/reservas
- GET /api/facturacion/completa/:id_reserva
