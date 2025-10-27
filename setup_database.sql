-- Script d'installation complet de la base de données SoundWeb
-- Exécutez ce script pour créer la base de données et un utilisateur de démonstration

-- Créer la base de données
CREATE DATABASE IF NOT EXISTS `soundweb` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utiliser la base de données
USE `soundweb`;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des administrateurs
CREATE TABLE IF NOT EXISTS `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des genres musicaux
CREATE TABLE IF NOT EXISTS `genres` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des auteurs/artistes
CREATE TABLE IF NOT EXISTS `authors` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des musiques
CREATE TABLE IF NOT EXISTS `musics` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `id_genre` int(11) NOT NULL,
  `id_auteur` int(11) NOT NULL,
  `file_name` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `id_genre` (`id_genre`),
  KEY `id_auteur` (`id_auteur`),
  CONSTRAINT `musics_ibfk_1` FOREIGN KEY (`id_genre`) REFERENCES `genres` (`id`) ON DELETE CASCADE,
  CONSTRAINT `musics_ibfk_2` FOREIGN KEY (`id_auteur`) REFERENCES `authors` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion des genres
INSERT INTO `genres` (`id`, `name`) VALUES
(1, 'Pop'),
(2, 'Rock'),
(3, 'Jazz');

-- Insertion des auteurs
INSERT INTO `authors` (`id`, `name`) VALUES
(1, 'Elvis Presley'),
(2, 'Michael Jackson'),
(3, 'Freddie Mercury'),
(4, 'Whitney Houston'),
(5, 'Madonna'),
(6, 'Bob Marley'),
(7, 'Prince'),
(8, 'David Bowie'),
(9, 'Aretha Franklin'),
(10, 'John Lennon'),
(11, 'Major Lazer'),
(12, 'Imagine Dragons'),
(13, 'Maitre Gims'),
(14, 'Guy2Bezbar');

-- Insertion d'un utilisateur de démonstration
-- Email: demo@soundweb.com
-- Mot de passe: Demo@123456
INSERT INTO `users` (`email`, `password`) VALUES
('demo@soundweb.com', '$2y$10$YourHashedPasswordHere');

-- Note: Le hash ci-dessus est un placeholder. Utilisez l'inscription depuis l'interface pour créer un vrai utilisateur.

-- Insertion d'un admin par défaut
-- Email: admin@soundweb.com
-- Mot de passe: Admin@123456
INSERT INTO `admins` (`email`, `password`) VALUES
('admin@soundweb.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- Insertion de musiques de démonstration
INSERT INTO `musics` (`title`, `id_genre`, `id_auteur`, `file_name`, `image_url`) VALUES
('Billie Jean', 1, 2, 'demo-music-1.mp3', 'https://via.placeholder.com/300x300.png?text=Billie+Jean'),
('Bohemian Rhapsody', 2, 3, 'demo-music-2.mp3', 'https://via.placeholder.com/300x300.png?text=Bohemian+Rhapsody'),
('I Will Always Love You', 1, 4, 'demo-music-3.mp3', 'https://via.placeholder.com/300x300.png?text=I+Will+Always+Love+You'),
('Like a Prayer', 1, 5, 'demo-music-4.mp3', 'https://via.placeholder.com/300x300.png?text=Like+a+Prayer'),
('No Woman No Cry', 2, 6, 'demo-music-5.mp3', 'https://via.placeholder.com/300x300.png?text=No+Woman+No+Cry');

SELECT 'Base de données créée avec succès!' AS message;
