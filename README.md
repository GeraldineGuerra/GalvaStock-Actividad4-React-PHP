# GalvaStock – Actividad 4 (versión nueva e independiente)

Este proyecto es una **versión separada** para la actividad de Desarrollo de Aplicaciones Web. No modifica ni reemplaza el proyecto GalvaStock anterior.

## Tecnologías
- Frontend: React + Vite + React Router + Axios
- Backend: PHP (API REST)
- Base de datos: MySQL
- Documentación API: OpenAPI 3 / Swagger

## Estructura
- `backend/`: API PHP y conexión PDO.
- `database/galvastock_actividad4.sql`: base de datos nueva.
- `docs/openapi.yaml`: especificación OpenAPI.
- `frontend/`: aplicación React.

## Requisitos
XAMPP con Apache y MySQL, Node.js LTS y navegador moderno.

## Instalación en Windows / XAMPP

### 1. Mantener separado el proyecto anterior
Copia esta carpeta completa en:
`C:\xampp\htdocs\GALVASTOCK_ACTIVIDAD_4_NUEVO`

No sobrescribas ni borres `GALVASTOCK_ACTIVIDAD_4` ni la carpeta donde esté tu proyecto anterior.

### 2. Crear la base de datos nueva
1. Inicia Apache y MySQL desde XAMPP.
2. Abre `http://localhost/phpmyadmin`.
3. Importa `database/galvastock_actividad4.sql`.
4. Se creará una base de datos llamada `galvastock_actividad4`.

### 3. Configurar el backend
Abre `backend/config/database.php` y confirma usuario y contraseña de MySQL. En una instalación local típica de XAMPP el usuario es `root` y la contraseña está vacía, pero verifica tu configuración.

La API queda disponible en:
`http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api`

Prueba:
`http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api/productos.php`

### 4. Ejecutar React
Abre una terminal en:
`C:\xampp\htdocs\GALVASTOCK_ACTIVIDAD_4_NUEVO\frontend`

Ejecuta:
```bash
npm install
npm run dev
```
Vite mostrará una dirección local, normalmente `http://localhost:5173`.

### 5. Probar
- Entra a la dirección que muestra Vite.
- Abre Productos y registra un producto.
- Revisa que aparezca en la tabla y en phpMyAdmin.
- Abre Movimientos para consultar el historial generado.

## Publicación en GitHub
Crea un repositorio nuevo, por ejemplo `GalvaStock-Actividad4-React-PHP`.
Sube el contenido de esta carpeta (no la carpeta antigua). Puedes hacerlo con GitHub Desktop:
1. File > Add Local Repository si ya inicializaste Git, o Create New Repository.
2. Selecciona `GALVASTOCK_ACTIVIDAD_4_NUEVO`.
3. Publica en GitHub con un nombre diferente al repositorio anterior.

No subas contraseñas reales, archivos `.env` ni datos personales.

## Alcance funcional de esta entrega
Incluye un módulo de productos con consulta, registro y eliminación desde la interfaz React; la API PHP también expone el método PUT para actualización de datos generales, aunque todavía no hay formulario de edición en la interfaz. Incluye un módulo de movimientos para registrar entradas y salidas con actualización transaccional del stock. Es una base académica ampliable; no se afirma que incluya todos los módulos del proyecto PHP anterior.
