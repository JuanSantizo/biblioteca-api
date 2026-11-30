# Endpoints de la API

Guía de consulta para consumir la API. Los endpoints de esta sección son los endpoints iniciales previstos; todavía no se documentan respuestas, estructuras, códigos HTTP ni comportamientos porque no hay implementaciones confirmadas.

## Endpoints iniciales previstos

### Comprobación de funcionamiento de la API

- **Estado:** previsto, pendiente de implementación.
- **Método HTTP:** GET.
- **URL:** `/api/v1/test`.
- **Descripción:** comprobar que la API está funcionando.

### Comprobación de conexión con SQL Server

- **Estado:** previsto, pendiente de implementación.
- **Método HTTP:** GET.
- **URL:** `/api/v1/testDB`.
- **Descripción:** comprobar la conexión real con SQL Server.

## Detalle de endpoints implementados

Cuando un endpoint exista, documentar para él: descripción, método HTTP, URL, headers, parámetros de ruta, parámetros de consulta, body de entrada, respuesta exitosa y posibles errores con sus códigos HTTP. Completar esos datos a partir de la implementación, sin anticipar comportamientos.

Este documento debe actualizarse obligatoriamente cada vez que se cree, modifique o elimine un endpoint.
