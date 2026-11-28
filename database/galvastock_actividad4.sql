CREATE DATABASE IF NOT EXISTS galvastock_actividad4
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE galvastock_actividad4;

CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(40) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  tipo_terminado VARCHAR(80) NOT NULL,
  unidad VARCHAR(20) NOT NULL DEFAULT 'unidad',
  stock INT NOT NULL DEFAULT 0,
  stock_minimo INT NOT NULL DEFAULT 0,
  ubicacion VARCHAR(100) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS movimientos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  producto_id INT NOT NULL,
  tipo ENUM('ENTRADA','SALIDA') NOT NULL,
  cantidad INT NOT NULL,
  stock_antes INT NOT NULL,
  stock_despues INT NOT NULL,
  observacion VARCHAR(255) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_mov_producto FOREIGN KEY (producto_id) REFERENCES productos(id)
);

INSERT INTO productos (codigo, nombre, tipo_terminado, unidad, stock, stock_minimo, ubicacion)
VALUES ('GAL-001', 'Soporte galvanizado', 'Soporte', 'unidad', 25, 5, 'Estante A1')
ON DUPLICATE KEY UPDATE nombre=VALUES(nombre);
