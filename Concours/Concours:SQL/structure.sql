CREATE DATABASE IF NOT EXISTS concours;
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;
USE concours;
CREATE TABLE IF NOT EXISTS QUESTION
(
    id INT AUTO_INCREMENT PRIMARY KEY,
    texte VARCHAR(255) NOT NULL,
    reponse_correcte ENUM('OUI', 'NON') NOT NULL,
    points INT NOT NULL check (points >= 10 and points <= 100),
);
INSERT INTO QUESTION (texte, reponse_correcte, points) VALUES
('Le langage HTML permet de structurer une page web.', ‘Oui’, 10),

('CSS est utilisé pour gérer le style d’une page web.', 'Oui', 10),

('PHP est exécuté directement dans le navigateur.', 'Non', 30),

('MySQL est un système de gestion de base de données.', 'Oui', 20),

('Une clé primaire permet d’identifier une ligne de manière unique.', 'Oui', 30),

('JavaScript ne peut jamais être utilisé côté serveur.', 'Non', 40),

('La balise <img> permet d’afficher une image.', 'Oui', 10),

('Une requête SELECT permet de supprimer des données.', 'Non', 20),

('La fonction SQL RAND() retourne une valeur aléatoire.', 'Oui', 30),

('Un mot de passe doit être stocké en clair dans une base de données.', 'Non', 100);

CREATE USER IF NOT EXISTS "concours_user"@"localhost" IDENTIFIED BY "concours_pass";
GRANT ALL PRIVILEGES ON concours.* TO "concours_user"@"localhost";
SHOW GRANTS FOR "concours_user"@"localhost";
SELECT RAND();
SELECT * RAND() AS hasard
FROM QUESTION
SELECT * RAND() AS hasard
FROM QUESTION
ORDER BY hasard ASC
LIMIT 1;