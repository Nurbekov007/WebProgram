CREATE DATABASE IF NOT EXISTS palette_studio
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE palette_studio;

CREATE TABLE guests (
  guest_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  interest VARCHAR(50) NOT NULL,
  consent TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_guests_email (email)
);

CREATE TABLE feedback (
  feedback_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  sender_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_feedback_email (email)
);