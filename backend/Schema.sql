CREATE DATABASE IF NOT EXISTS registrar_lotes
    CHARACTER SET utf8mb4;

USE registrar_lotes;

CREATE TABLE IF NOT EXISTS lotes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    area DECIMAL(10, 2) NOT NULL,
    descripcion VARCHAR(500) NOT NULL,
    cantidad INT UNSIGNED NOT NULL,
    CONSTRAINT chk_lotes_area CHECK (area > 0),
    CONSTRAINT chk_lotes_cantidad CHECK (cantidad > 0)
);

CREATE USER IF NOT EXISTS 'registrar_app'@'127.0.0.1'
    IDENTIFIED BY '1234';
GRANT SELECT, INSERT, DELETE ON registrar_lotes.lotes
    TO 'registrar_app'@'127.0.0.1';
