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
('Le langage HTML permet de structurer une page web.', 'Oui', 10),

('CSS est utilisé pour gérer le style d’une page web.', 'Oui', 10),

('PHP est exécuté directement dans le navigateur.', 'Non', 30),

('MySQL est un système de gestion de base de données.', 'Oui', 20),

('Une clé primaire permet d’identifier une ligne de manière unique.', 'Oui', 30),

('JavaScript ne peut jamais être utilisé côté serveur.', 'Non', 40),

('La balise <img> permet d’afficher une image.', 'Oui', 10),

('Une requête SELECT permet de supprimer des données.', 'Non', 20),

('La fonction SQL RAND() retourne une valeur aléatoire.', 'Oui', 30),

('Un mot de passe doit être stocké en clair dans une base de données.', 'Non', 100);

CREATE USER IF NOT EXISTS "usr_concours"@"localhost" IDENTIFIED BY "secret_password";
GRANT ALL PRIVILEGES ON concours.* TO "usr_concours"@"localhost";
SHOW GRANTS FOR "usr_concours"@"localhost";
SELECT RAND();
SELECT * RAND() AS hasard
FROM QUESTION
SELECT * RAND() AS hasard
FROM QUESTION
ORDER BY hasard ASC
LIMIT 1;


CREATE TABLE IF NOT EXISTS Joueur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    pseudo VARCHAR(50) NOT NULL UNIQUE,
    code CHAR(6) NOT NULL,
    CHECK (code REGEXP '^[A-Z0-9]{6}$')
);
INSERT INTO Joueur (pseudo, code) VALUES
('Wijdane', 'WIJ123'),
('Yassine', 'YAS456'),
('Anjali', 'ANJ789'),
('Sarah', 'SAR345'),
('Mohamed', 'MOH678'),


CREATE TABLE IF NOT EXISTS Partie (
    id INT AUTO_INCREMENT PRIMARY KEY,
    joueur_id INT NOT NULL,
    score INT NOT NULL,
    FOREIGN KEY (joueur_id) REFERENCES Joueur(id)
);

INSERT INTO Partie (joueur_id, score) VALUES
(1, 80),
(1, 90),
(2, 70),
(2, 150),
(3, 60),
(3, 110),
(4, 50),
(4, 120),
(5, 40),
(5, 130);


SELECT joueur.pseudo, partie.score
FROM Partie
JOIN joueur ON partie.joueur_id = joueur.id
ORDER BY partie.score DESC
LIMIT 5;
