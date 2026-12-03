# Biblioteca API

API REST para la administración de una biblioteca, organizada con Clean Architecture.

## Tecnologías

- Node.js 26 y JavaScript (CommonJS).
- Express.
- SQL Server mediante el paquete `mssql`.
- Docker y Docker Compose.

## Requisitos

- Node.js 26 y npm para ejecución local.
- Docker con Docker Compose.
- La red Docker externa existente `red-desarrollo`.
- El contenedor SQL Server existente `sqlserver` conectado a `red-desarrollo` para usar `/api/v1/testDB`.

## Configuración de entorno

Copiar `.env.example` a `.env` y completar `DB_NAME`, `DB_USER` y `DB_PASSWORD` con los valores proporcionados para el entorno. No guardar `.env` en Git. `DB_SERVER` y `DB_PORT` tienen valores predeterminados `sqlserver` y `1433`.

Para ejecutar en local, instalar dependencias y arrancar en modo desarrollo:

```sh
npm ci
npm run dev
```

## Docker Compose

Con la red externa disponible y `.env` configurado, construir y levantar únicamente la API:

```sh
docker compose up --build
```

Compose publica la API en el puerto `3000` y la conecta a `red-desarrollo`. No crea ni administra SQL Server.

## Endpoints

- `GET http://localhost:3000/api/v1/test` — estado de la API, sin conexión a SQL Server.
- `GET http://localhost:3000/api/v1/testDB` — prueba conexión autenticada con SQL Server sin ejecutar consultas; requiere las variables de base de datos.

Las respuestas y errores implementados se describen en [docs/API_ENDPOINTS.md](docs/API_ENDPOINTS.md). La configuración de base de datos se describe en [docs/DATABASE.md](docs/DATABASE.md).
