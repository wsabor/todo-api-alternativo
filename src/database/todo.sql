-- Script do banco da API de Tarefas
-- Este script ja esta PRONTO: so rode o arquivo inteiro no MySQL Workbench (raio ⚡).
-- Ele apaga e recria tudo: pode rodar de novo sempre que quiser comecar do zero.

DROP DATABASE IF EXISTS todo;
CREATE DATABASE todo;
USE todo;

CREATE TABLE tarefas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(100) NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'a_fazer'
);

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(50) NOT NULL
);

INSERT INTO tarefas (titulo, status) VALUES
  ('Estudar para a prova de PBE', 'fazendo'),
  ('Lavar a louca', 'feita'),
  ('Arrumar o quarto', 'a_fazer');

INSERT INTO categorias (nome) VALUES
  ('Escola'),
  ('Casa'),
  ('Pessoal');

SELECT * FROM tarefas;
