# GalvaStock – Actividad 4 (versión nueva e independiente)

## Descripción del proyecto

GalvaStock es una aplicación web para la gestión básica de inventarios de productos terminados. Esta versión se desarrolla como parte de la actividad de Desarrollo de Aplicaciones Web y utiliza una arquitectura separada entre frontend, backend y base de datos.

Este proyecto es independiente de la versión anterior de GalvaStock. No modifica ni reemplaza su código, estructura o base de datos.

## Objetivo

Desarrollar una aplicación web que permita administrar productos y registrar movimientos de inventario mediante una interfaz construida con React y una API REST desarrollada en PHP, utilizando MySQL para almacenar la información.

## Tecnologías utilizadas

- **Frontend:** React 18, Vite, React Router y Axios.
- **Backend:** PHP con API REST.
- **Base de datos:** MySQL.
- **Conexión a base de datos:** PDO.
- **Manejo de estado:** Context API, useReducer y Hooks de React.
- **Documentación de API:** OpenAPI 3 y Swagger.

## Estructura del proyecto

```text
GALVASTOCK_ACTIVIDAD_4_NUEVO/
├── backend/
│   ├── api/
│   │   ├── movimientos.php
│   │   └── productos.php
│   └── config/
│       ├── database.php
│       └── headers.php
├── database/
│   └── galvastock_actividad4.sql
├── docs/
│   └── openapi.yaml
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── .gitignore
└── README.md
```

## Funcionalidades implementadas

### 1. Panel principal
- Visualización de la cantidad de productos registrados.
- Consulta de unidades disponibles en inventario.
- Identificación de productos con stock bajo.
- Visualización de los últimos movimientos registrados.

### 2. Gestión de productos
- Consultar productos registrados.
- Registrar nuevos productos.
- Eliminar productos desde la interfaz.
- La API también dispone de un método PUT para actualizar datos generales de productos, aunque todavía no se encuentra implementado el formulario de edición en React.

### 3. Movimientos de inventario
- Registrar entradas de productos.
- Registrar salidas de productos.
- Consultar el historial de movimientos.
- Visualizar el stock anterior y posterior a cada movimiento.
- Actualizar automáticamente las existencias.
- Validar que las salidas no superen el stock disponible.

Los movimientos se procesan mediante transacciones en la base de datos para mantener la consistencia de las existencias.

## Requisitos

- XAMPP con Apache y MySQL.
- Node.js LTS.
- npm.
- Navegador web moderno.
- Git (opcional, para trabajar con el repositorio).

## Instalación y ejecución en Windows

### 1. Ubicar el proyecto

Copiar la carpeta del proyecto en:

`C:\xampp\htdocs\GALVASTOCK_ACTIVIDAD_4_NUEVO`

Mantener esta carpeta separada del proyecto GalvaStock anterior.

### 2. Crear la base de datos

1. Iniciar Apache y MySQL desde el panel de XAMPP.
2. Abrir `http://localhost/phpmyadmin`.
3. Seleccionar la opción Importar.
4. Cargar el archivo `database/galvastock_actividad4.sql`.
5. Verificar que se haya creado la base de datos `galvastock_actividad4`.

### 3. Configurar el backend

Abrir el archivo:

`backend/config/database.php`

Verificar los datos de conexión a MySQL. En una instalación local típica de XAMPP se utiliza el usuario `root` y una contraseña vacía, pero se debe confirmar la configuración del equipo.

La API estará disponible en:

`http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api`

Endpoint de productos:

`http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api/productos.php`

Endpoint de movimientos:

`http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api/movimientos.php`

### 4. Ejecutar el frontend

Abrir una terminal dentro de la carpeta:

`C:\xampp\htdocs\GALVASTOCK_ACTIVIDAD_4_NUEVO\frontend`

Ejecutar:

```bash
npm install
npm run dev
```

Vite iniciará el servidor de desarrollo y mostrará una dirección local, normalmente:

`http://localhost:5173`

### 5. Probar la aplicación

1. Ingresar a la dirección local de Vite.
2. Acceder al módulo Productos.
3. Registrar un producto y comprobar que aparezca en la tabla.
4. Verificar el registro en phpMyAdmin.
5. Acceder a Movimientos.
6. Registrar una entrada y comprobar el aumento del stock.
7. Registrar una salida y comprobar la disminución del stock.
8. Intentar una salida superior a las existencias para comprobar la validación.
9. Consultar el panel principal y verificar los indicadores.

## Documentación de la API

El proyecto incluye la especificación OpenAPI 3 en:

`docs/openapi.yaml`

Puede consultarse utilizando Swagger Editor:

https://editor.swagger.io/

Para visualizar la documentación, abrir Swagger Editor y pegar el contenido del archivo `openapi.yaml`.

## Compilación del frontend

Para comprobar que la aplicación React puede compilarse correctamente, ejecutar desde la carpeta `frontend`:

```bash
npm run build
```

## Publicación en GitHub

El proyecto se encuentra publicado en un repositorio independiente:

https://github.com/GeraldineGuerra/GalvaStock-Actividad4-React-PHP

El archivo `.gitignore` evita publicar dependencias instaladas, archivos temporales y configuraciones locales que no deben compartirse.

## Alcance de la entrega

Esta versión constituye una base académica funcional para la gestión de productos y movimientos de inventario mediante React, PHP y MySQL.

No incluye todos los módulos ni funcionalidades de la versión anterior de GalvaStock. Su desarrollo se mantiene independiente y puede ampliarse posteriormente con nuevas operaciones y módulos.