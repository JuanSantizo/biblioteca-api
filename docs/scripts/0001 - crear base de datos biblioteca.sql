-- Crea la base de datos Biblioteca únicamente si todavía no existe.
-- Si ya existe, este script no realiza modificaciones.
IF DB_ID(N'Biblioteca') IS NULL
BEGIN
    CREATE DATABASE [Biblioteca];
END;
