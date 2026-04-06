// fonction quiz 
// detectation de la page quiz
// score - bouton reponse - reset score 


// 05/04/2026 

// Fonction pour initialiser la page du quiz
function setupQuizPage() {
    const scoreValue = document.getElementById("scoreValue");
    const answerButtons = document.querySelectorAll(".answer-btn");
    const resetScoreBtn = document.getElementById("resetScoreBtn");
    if (scoreValue) {
