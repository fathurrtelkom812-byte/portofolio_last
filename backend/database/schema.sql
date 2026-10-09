CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

-- Tabel hero (perkenalan singkat di halaman Home)
CREATE TABLE IF NOT EXISTS hero (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  title VARCHAR(150),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel projects (untuk halaman Portfolio)
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  image_url VARCHAR(255),
  link VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel messages (untuk menyimpan pesan dari form Contact)
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Data awal (contoh)
INSERT INTO hero (name, title, description) VALUES
('Nama Kamu', 'Full Stack Developer', 'Deskripsi singkat tentang diri kamu di sini.');

INSERT INTO projects (title, description, image_url, link) VALUES
('Contoh Project 1', 'Deskripsi singkat contoh project pertama.', '', ''),
('Contoh Project 2', 'Deskripsi singkat contoh project kedua.', '', '');
