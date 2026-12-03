# Documentación de base de datos

## 1. Información general

La API utiliza SQL Server. No se han implementado tablas ni cambios de esquema.

## 2. Infraestructura y contenedor SQL Server

La aplicación se conecta al contenedor existente `sqlserver` a través de la red Docker externa `red-desarrollo`. El hostname predeterminado es `sqlserver` y el puerto predeterminado es `1433`. Compose administra únicamente el contenedor `biblioteca-api`.

## 3. Configuración de conexión

La conexión se realiza con el paquete Node.js `mssql` y autenticación configurada mediante variables de entorno:

| Variable | Requerida | Valor predeterminado |
| --- | --- | --- |
| `DB_SERVER` | No | `sqlserver` |
| `DB_PORT` | No | `1433` |
| `DB_NAME` | Sí | Sin valor predeterminado |
| `DB_USER` | Sí | Sin valor predeterminado |
| `DB_PASSWORD` | Sí | Sin valor predeterminado |

Las variables se proporcionan mediante `.env`; `.env.example` contiene únicamente los nombres y valores predeterminados no sensibles. No se incluyen credenciales en el repositorio.

## 4. Modelo de datos

Pendiente de documentar.

## 5. Tablas y relaciones

Pendiente de documentar.

## 6. Procedimientos almacenados

Pendiente de documentar. No se han creado procedimientos almacenados.

## 7. Reglas de persistencia

- El acceso a datos de la aplicación debe realizarse mediante Stored Procedures.
- No se ejecutan consultas SQL directas desde repositorios.
- Los endpoints implementados actualmente no ejecutan consultas ni acceden a repositorios.
- Todo cambio de base de datos debe contar con su correspondiente script en `docs/scripts/`.

## 8. Transacciones

Pendiente de documentar.

## 9. Manejo de errores

`GET /api/v1/testDB` responde HTTP 503 con código `DATABASE_CONFIGURATION_INCOMPLETE` cuando faltan variables requeridas o el puerto no es válido. Si no se establece la conexión o falla la autenticación, responde HTTP 503 con código `DATABASE_CONNECTION_FAILED`. Los detalles internos del controlador y los valores sensibles no se incluyen en la respuesta ni se registran en logs.

## 10. Historial de cambios de base de datos

El script `docs/scripts/0001 - crear base de datos biblioteca.sql` crea la base de datos `Biblioteca` solo si no existe. Si ya existe, no la modifica. No crea objetos de esquema. Todo cambio futuro deberá contar con su script correspondiente en `docs/scripts/`.
