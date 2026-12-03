# Endpoints de la API

Guía de consulta para los endpoints implementados.

## GET `/api/v1/test`

- **Descripción:** comprueba que la API está funcionando; no requiere SQL Server.
- **Método HTTP:** `GET`.
- **URL:** `/api/v1/test`.
- **Headers:** no requiere headers específicos. La respuesta usa `application/json`.
- **Parámetros de ruta:** ninguno.
- **Parámetros de consulta:** ninguno.
- **Body:** no aplica.
- **Respuesta exitosa — HTTP 200:**

```json
{
  "status": "operational"
}
```

## GET `/api/v1/testDB`

- **Descripción:** intenta establecer una conexión autenticada con SQL Server usando la configuración de entorno. No ejecuta consultas.
- **Método HTTP:** `GET`.
- **URL:** `/api/v1/testDB`.
- **Headers:** no requiere headers específicos. La respuesta usa `application/json`.
- **Parámetros de ruta:** ninguno.
- **Parámetros de consulta:** ninguno.
- **Body:** no aplica.
- **Respuesta exitosa — HTTP 200:** devuelve el estado de conexión sin exponer parámetros de infraestructura.

```json
{
  "status": "connected"
}
```

- **Configuración incompleta o puerto inválido — HTTP 503:** `missingVariables` indica las variables faltantes o inválidas, sin incluir sus valores.

```json
{
  "error": {
    "code": "DATABASE_CONFIGURATION_INCOMPLETE",
    "message": "Database configuration is incomplete.",
    "missingVariables": ["DB_NAME", "DB_USER", "DB_PASSWORD"]
  }
}
```

- **Fallo de conexión o autenticación — HTTP 503:** el detalle del controlador SQL no se expone.

```json
{
  "error": {
    "code": "DATABASE_CONNECTION_FAILED",
    "message": "Unable to establish a connection with SQL Server."
  }
}
```

Este documento debe actualizarse obligatoriamente cada vez que se cree, modifique o elimine un endpoint.
