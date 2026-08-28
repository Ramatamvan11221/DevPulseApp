CREATE DATABASE db_devpulse;
USE db_devpulse;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(50),
    password VARCHAR(50)
);

INSERT INTO users (email, password) VALUES ('dev@smk.sch.id', 'coder123');