CREATE DATABASE IF NOT EXISTS pasteleria_umm;
USE pasteleria_umm;

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(90) NOT NULL,
    correo VARCHAR(120) NOT NULL,
    password VARCHAR(150) NOT NULL
);
