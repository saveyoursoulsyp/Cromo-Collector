-- Crear base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS cromos_db;
USE cromos_db;

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Crear tabla de cromos
CREATE TABLE IF NOT EXISTS cromos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  jugador VARCHAR(100) NOT NULL,
  equipo VARCHAR(100),
  numero INT NOT NULL
);

-- Crear tabla de colección de usuarios
CREATE TABLE IF NOT EXISTS coleccion_usuario (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT NOT NULL,
  id_cromo INT NOT NULL,
  estado ENUM('tiene','busca','repetido') NOT NULL,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id),
  FOREIGN KEY (id_cromo) REFERENCES cromos(id)
);

-- Insertar usuarios de ejemplo
INSERT INTO usuarios (nombre, email, password) VALUES
('Juan Pérez', 'juan@example.com', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36v4F3UdC6xuVY.C6bp8x5e'), -- password: 123456