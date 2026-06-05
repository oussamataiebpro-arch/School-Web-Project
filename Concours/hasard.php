<?php
require_once 'outils.php';
$pdo = connexionBdd();
$requete = $pdo->query('SELECT * RAND() AS hasard FROM question ORDER BY hasard LIMIT 1'
);
$question = $requete->fetch();
>?

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Question au hasard</title>
</head>
<body>
    <h1>Question au hasard</h1>

    <p>
        <a href="index.php">Accueil</a>
    </p>
</body>
</html>