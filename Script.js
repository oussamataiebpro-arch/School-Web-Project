// fonction quiz 
// detectation de la page quiz
// score - bouton reponse - reset score 


// 05/04/2026 

// c des KEY pour memoriser le score et la reponse dans le local storage du navigateur.
const SCORE_KEY = "progweb-score";
const RESPONSE_KEY = "progweb-reponse";









// Fonction pour initialiser la page du quiz
function setupQuizPage() {
    const scoreValue = document.getElementById("scoreValue");
    const answerButtons = document.querySelectorAll(".answer-btn");
    const resetScoreBtn = document.getElementById("resetScoreBtn");
    if (!scoreValue || !resetScoreBtn || answerButtons.length === 0) {
        return;
    }
}

