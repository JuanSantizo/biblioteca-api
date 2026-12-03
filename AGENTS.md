# Reglas del proyecto Biblioteca API

Este documento establece las reglas rectoras para el desarrollo y mantenimiento del proyecto.

## Tecnologías

- Node.js.
- JavaScript.
- Express.
- SQL Server.
- Docker.
- Git y GitHub.

## Arquitectura

- Aplicar Clean Architecture.
- Separar las responsabilidades en Domain, Application, Infrastructure y Presentation.
- Respetar la regla de dependencias: las capas externas pueden depender de las internas, pero las internas no deben depender de las externas.
- Evitar mezclar responsabilidades entre componentes.

## Base de datos

- Utilizar SQL Server.
- Reutilizar el contenedor SQL Server existente llamado `sqlserver`.
- No crear un segundo contenedor de SQL Server.
- Acceder a la base de datos exclusivamente mediante Stored Procedures.
- No ejecutar consultas SQL directas desde los repositorios.
- Utilizar parámetros para evitar SQL Injection.
- No inventar credenciales ni configuraciones de conexión; documentar únicamente los valores proporcionados y confirmados.

## Scripts SQL

- Almacenar todos los scripts en `docs/scripts/`.
- Usar la convención obligatoria `NNNN - descripcion breve.sql`, donde `NNNN` son cuatro dígitos correlativos.
- El primer script debe comenzar con `0001`.
- Antes de asignar un número, revisar los scripts existentes y nunca reutilizar correlativos.
- No modificar scripts históricos para implementar cambios nuevos; crear un script nuevo.
- Incluir comentarios descriptivos en los scripts.
- Asegurar que todos los scripts sean compatibles con SQL Server.

## Pruebas

- No implementar pruebas automatizadas ni instalar frameworks de testing.
- Validar los endpoints manualmente.

## Git y GitHub

- Ramas permanentes: `develop`, `quality` y `main`.
- `develop` corresponde al desarrollo; `quality`, al ambiente de calidad; y `main`, a producción.
- Usar ramas de trabajo con prefijos descriptivos, por ejemplo: `feature/`, `bugfix/`, `hotfix/`, `design/`, `refactor/` y `docs/`.
- Integrar cambios mediante Pull Requests conforme a las reglas de protección existentes.
- No configurar despliegues automáticos todavía.

## Documentación

- Mantener la documentación sincronizada con la implementación.
- No documentar funcionalidades, endpoints, tablas o procedimientos almacenados que todavía no existan.
- Actualizar `docs/API_ENDPOINTS.md` cada vez que se cree, modifique o elimine un endpoint.
- Actualizar `docs/DATABASE.md` ante cualquier modificación de la base de datos.
- Todo cambio de base de datos debe contar con su correspondiente script en `docs/scripts/`.
