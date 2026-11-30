# Documentación de base de datos

La información se completará conforme se confirme e implemente. No se presuponen nombres, estructuras ni configuraciones.

## 1. Información general

Pendiente de documentar.

## 2. Infraestructura y contenedor SQL Server

Se debe reutilizar el contenedor SQL Server existente llamado `sqlserver`; no se debe crear un segundo contenedor SQL Server. Los detalles de infraestructura están pendientes de documentar.

## 3. Configuración de conexión

Pendiente de documentar. No se han proporcionado credenciales ni parámetros de conexión.

## 4. Modelo de datos

Pendiente de documentar.

## 5. Tablas y relaciones

Pendiente de documentar.

## 6. Procedimientos almacenados

Pendiente de documentar. El acceso a datos de la aplicación debe realizarse exclusivamente mediante Stored Procedures.

## 7. Reglas de persistencia

- Acceder a la base de datos exclusivamente mediante Stored Procedures.
- No ejecutar consultas SQL directas desde los repositorios.
- Utilizar parámetros para evitar SQL Injection.
- Todo cambio de base de datos debe contar con su correspondiente script en `docs/scripts/`.

## 8. Transacciones

Pendiente de documentar.

## 9. Manejo de errores

Pendiente de documentar.

## 10. Historial de cambios de base de datos

Pendiente de documentar. Los cambios futuros deberán registrarse con su script correspondiente en `docs/scripts/`.
