# 🌱 GUÍA DE USO - SEED (SEMILLA DE DATOS)

## ¿Qué es el Seed?

El seed es un script que **puebla la base de datos con datos de prueba** para que puedas probar la aplicación inmediatamente sin tener que crear datos manualmente.

## Datos Que Crea

### 👥 **5 Usuarios**
- 1 Administrador
- 1 Moderador  
- 3 Clientes (para pruebas)

### 🏨 **Base de Datos Completa**
- 5 Tipos de habitación (Individual, Doble, Deluxe, Suite, Penthouse)
- 10 Habitaciones (diferentes números y tipos)
- 8 Servicios adicionales (Desayuno, Spa, Tour, etc.)
- 3 Reservas con servicios asociados
- 3 Facturas generadas automáticamente

## Cómo Usar

### Paso 1: Verificar Variables de Entorno

Asegúrate que tu archivo `.env` tenga:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_DATABASE=hotel_el_sol
JWT_SECRET=hotel_sol_secret_2026
```

### Paso 2: Ejecutar el Seed

```bash
# Desde la raíz del proyecto
node seed.js
```

O con npm (si lo añades a package.json):

```bash
npm run seed
```

### Paso 3: Ver los Datos

Busca en la salida de la consola las credenciales de prueba.

## 🔐 Credenciales de Prueba

Después de ejecutar el seed, podrás usar:

### Admin
```
Email: admin@hotel.com
Contraseña: admin123
Rol: administrador
```

### Moderador
```
Email: moderador@hotel.com
Contraseña: moderador123
Rol: moderador
```

### Clientes
```
Email: cliente1@email.com (o cliente2@email.com, cliente3@email.com)
Contraseña: cliente123
Rol: cliente
```

## 📊 Datos Generados

### Tipos de Habitación
1. Individual - $80/noche
2. Doble - $120/noche
3. Doble Deluxe - $150/noche
4. Suite - $200/noche
5. Penthouse - $300/noche

### Servicios
1. Desayuno buffet - $25
2. Room Service - $35
3. Spa y masajes - $80
4. Tour guiado - $50
5. Traslado aeropuerto - $40
6. Estacionamiento - $15/día
7. Wi-Fi premium - $10
8. Llamadas internacionales - $20

### Reservas de Prueba
- **Reserva 1**: Cliente 1 en Habitación 201 (3 noches) con Desayuno + Spa
- **Reserva 2**: Cliente 2 en Habitación 301 (5 noches) con Room Service
- **Reserva 3**: Cliente 3 en Habitación 302 (7 noches) con Traslado + Estacionamiento

## 🧯 Restablecer los Datos

Si quieres limpiar los datos y crear nuevos:

```bash
# Simplemente ejecuta de nuevo
node seed.js
```

El script automáticamente elimina datos antiguos antes de crear los nuevos.

## ⚠️ Advertencias

- ⚠️ El seed **eliminará datos existentes** que coincidan con los que va a crear
- ⚠️ Solo elimina usuarios, habitaciones y servicios de prueba, no elimina todas las reservas
- ✅ Las tablas de facturación se crean automáticamente

## 🔧 Personalizar el Seed

Si quieres cambiar los datos, edita el archivo `seed.js`:

### Cambiar contraseñas de usuarios
Busca la sección "CREAR USUARIOS DE PRUEBA" y modifica las contraseñas.

### Cambiar datos de reservas
Busca la sección "CREAR RESERVAS" y modifica fechas, usuarios, habitaciones.

### Agregar más servicios
Busca la sección "CREAR SERVICIOS" y añade más en el array `servicios`.

## 📝 Alternativa: Usar en package.json

Si quieres un comando más cómodo, añade esto a tu `package.json`:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "seed": "node seed.js",
    "reset-db": "node seed.js"
  }
}
```

Entonces podrás ejecutar:
```bash
npm run seed
```

## 🐛 Solucionar Problemas

### Error: "Database connection failed"
- Verifica que MySQL esté ejecutándose
- Verifica credenciales en `.env`
- Verifica que la base de datos exista

### Error: "Table doesn't exist"
- Ejecuta primero el script de creación de tablas: `node ejecutar_sql.js`
- O crea las tablas manualmente en MySQL

### Error: "Unknown column"
- Asegúrate que las tablas tengan los campos correctos
- Revisa que el script de creación se haya ejecutado correctamente

---

**Última actualización:** 29 de Marzo de 2026
