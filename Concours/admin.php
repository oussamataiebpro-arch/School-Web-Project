<?php
require_once 'outils.php';
$pdo = connexion Bdd();
$requete = $pdo->query("SELECT * FROM question");
$questions = $requete->fetchAll();
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Administration du Concours</title>
</head>
<body>
    <h1>Administration du Concours</h1>
    <h2>Liste des questions</h2>
    <table border="1">
        <thead>
            <tr>
                <th>ID</th>
                <th>Question</th>
                <th>Réponse correcte</th>
                <th>Réponse 1</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($questions as $question): ?>
                <tr>
                    <td><?= htmlspecialchars($question['id']) ?></td>
                    <td><?= htmlspecialchars($question['texte']) ?></td>
                    <td><?= htmlspecialchars($question['reponse_correcte']) ?></td>
                    <td><?= htmlspecialchars($question['points']) ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>
</body>
</html>
