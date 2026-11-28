-- =====================================================================
-- Práctica TAW-251 - Sistema de Gestión de Cine
-- Script para MySQL / MariaDB (XAMPP + phpMyAdmin)
-- Se puede ejecutar varias veces: recrea las tablas desde cero.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS cine_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE cine_db;

-- Borrar en orden inverso a las dependencias
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS boleto;
DROP TABLE IF EXISTS funcion;
DROP TABLE IF EXISTS pelicula_genero;
DROP TABLE IF EXISTS cliente;
DROP TABLE IF EXISTS genero;
DROP TABLE IF EXISTS pelicula;
DROP TABLE IF EXISTS sala;
DROP TABLE IF EXISTS usuario;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------------------------------------------------------------------
-- SALA
-- ---------------------------------------------------------------------
CREATE TABLE sala (
  idSala        INT NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  capacidad     INT NOT NULL,
  tipo          VARCHAR(10) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idSala),
  CONSTRAINT chk_sala_capacidad CHECK (capacidad > 0),
  CONSTRAINT chk_sala_tipo CHECK (tipo IN ('2D', '3D', 'IMAX'))
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- PELICULA
-- ---------------------------------------------------------------------
CREATE TABLE pelicula (
  idPelicula    INT NOT NULL AUTO_INCREMENT,
  titulo        VARCHAR(150) NOT NULL,
  sinopsis      TEXT NOT NULL,
  duracionMin   INT NOT NULL,
  clasificacion VARCHAR(5) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idPelicula),
  CONSTRAINT chk_pelicula_duracion CHECK (duracionMin > 0),
  CONSTRAINT chk_pelicula_clasificacion CHECK (clasificacion IN ('ATP', '+13', '+18'))
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- GENERO
-- ---------------------------------------------------------------------
CREATE TABLE genero (
  idGenero      INT NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(80) NOT NULL,
  descripcion   VARCHAR(255) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idGenero)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- PELICULA_GENERO (tabla intermedia automática N:M, sin entidad propia)
-- Solo contiene las dos llaves foráneas, igual que la que crea TypeORM.
-- ---------------------------------------------------------------------
CREATE TABLE pelicula_genero (
  idPelicula INT NOT NULL,
  idGenero   INT NOT NULL,
  PRIMARY KEY (idPelicula, idGenero),
  KEY idx_pg_genero (idGenero),
  CONSTRAINT fk_pg_pelicula FOREIGN KEY (idPelicula) REFERENCES pelicula (idPelicula) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_pg_genero   FOREIGN KEY (idGenero)   REFERENCES genero (idGenero)     ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- FUNCION (Sala 1:N Funcion, Pelicula 1:N Funcion)
-- ---------------------------------------------------------------------
CREATE TABLE funcion (
  idFuncion     INT NOT NULL AUTO_INCREMENT,
  idSala        INT NOT NULL,
  idPelicula    INT NOT NULL,
  fechaHora     DATETIME NOT NULL,
  precio        DECIMAL(10,2) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idFuncion),
  KEY idx_funcion_sala (idSala),
  KEY idx_funcion_pelicula (idPelicula),
  CONSTRAINT chk_funcion_precio CHECK (precio >= 0),
  CONSTRAINT fk_funcion_sala     FOREIGN KEY (idSala)     REFERENCES sala (idSala),
  CONSTRAINT fk_funcion_pelicula FOREIGN KEY (idPelicula) REFERENCES pelicula (idPelicula)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- CLIENTE
-- ---------------------------------------------------------------------
CREATE TABLE cliente (
  idCliente     INT NOT NULL AUTO_INCREMENT,
  nombres       VARCHAR(100) NOT NULL,
  paterno       VARCHAR(60) NOT NULL,
  materno       VARCHAR(60) NULL,
  email         VARCHAR(150) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idCliente),
  KEY idx_cliente_email (email)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- BOLETO (tabla intermedia N:M hecha a mano: Funcion <-> Cliente)
-- No lleva UNIQUE (idFuncion, numeroAsiento): chocaría con los boletos
-- anulados por soft delete. La regla "asiento no repetido" se valida
-- en el service (BadRequestException).
-- ---------------------------------------------------------------------
CREATE TABLE boleto (
  idBoleto      INT NOT NULL AUTO_INCREMENT,
  idFuncion     INT NOT NULL,
  idCliente     INT NOT NULL,
  numeroAsiento INT NOT NULL,
  precioPagado  DECIMAL(10,2) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idBoleto),
  KEY idx_boleto_funcion_asiento (idFuncion, numeroAsiento),
  KEY idx_boleto_cliente (idCliente),
  CONSTRAINT chk_boleto_asiento CHECK (numeroAsiento >= 1),
  CONSTRAINT chk_boleto_precio  CHECK (precioPagado >= 0),
  CONSTRAINT fk_boleto_funcion FOREIGN KEY (idFuncion) REFERENCES funcion (idFuncion),
  CONSTRAINT fk_boleto_cliente FOREIGN KEY (idCliente) REFERENCES cliente (idCliente)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- USUARIO (solo para el EXTRA de JWT; se puede ignorar si no se hace)
-- ---------------------------------------------------------------------
CREATE TABLE usuario (
  idUsuario     INT NOT NULL AUTO_INCREMENT,
  username      VARCHAR(60) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  password      VARCHAR(255) NOT NULL,
  creadoEn      DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  actualizadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  eliminadoEn   DATETIME(6) NULL,
  PRIMARY KEY (idUsuario),
  UNIQUE KEY uq_usuario_email (email)
) ENGINE=InnoDB;

-- =====================================================================
-- DATOS DE PRUEBA
-- =====================================================================
INSERT INTO sala (nombre, capacidad, tipo) VALUES
  ('Sala 1', 80, '2D'),
  ('Sala 2', 60, '3D'),
  ('Sala IMAX', 120, 'IMAX');

INSERT INTO genero (nombre, descripcion) VALUES
  ('Acción', 'Persecuciones, peleas y escenas de alto ritmo'),
  ('Ciencia ficción', 'Futuros posibles, tecnología y espacio'),
  ('Comedia', 'Películas pensadas para hacer reír'),
  ('Drama', 'Historias centradas en conflictos humanos'),
  ('Animación', 'Películas animadas para todo público');

INSERT INTO pelicula (titulo, sinopsis, duracionMin, clasificacion) VALUES
  ('Horizonte Final', 'Una tripulación viaja al borde del sistema solar y descubre una señal imposible.', 128, '+13'),
  ('Risas en la Ciudad', 'Tres amigos intentan abrir un negocio en el centro de La Paz.', 98, 'ATP'),
  ('El Último Invierno', 'Un drama sobre una familia que enfrenta la pérdida durante un invierno crudo.', 115, '+18'),
  ('Aventuras en el Altiplano', 'Dos hermanos recorren el altiplano en busca de un tesoro legendario.', 92, 'ATP');

INSERT INTO pelicula_genero (idPelicula, idGenero) VALUES
  (1, 1), (1, 2),
  (2, 3),
  (3, 4),
  (4, 5), (4, 3);

INSERT INTO funcion (idSala, idPelicula, fechaHora, precio) VALUES
  (1, 2, '2026-12-05 16:00:00', 35.00),
  (2, 4, '2026-12-05 18:30:00', 45.00),
  (3, 1, '2026-12-05 21:00:00', 60.00),
  (1, 3, '2026-12-06 20:00:00', 35.00);

INSERT INTO cliente (nombres, paterno, materno, email) VALUES
  ('Juan Carlos', 'Quispe', 'Mamani', 'juan.quispe@example.com'),
  ('María Elena', 'Flores', 'Condori', 'maria.flores@example.com'),
  ('Luis Alberto', 'Choque', NULL, 'luis.choque@example.com');

INSERT INTO boleto (idFuncion, idCliente, numeroAsiento, precioPagado) VALUES
  (1, 1, 10, 35.00),
  (1, 2, 11, 35.00),
  (3, 3, 45, 60.00);
