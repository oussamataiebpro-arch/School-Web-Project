// fonction quiz 
// detectation de la page quiz
// score - bouton reponse - reset score 


// 05/04/2026 

// c des KEY pour memoriser le score et la reponse dans le local storage du navigateur.
const SCORE_KEY = "progweb-score";
const ANSWERS_KEY = "progweb-answers";









// Fonction pour initialiser la page du quiz
function setupQuizPage() {
    const scoreValue = document.getElementById("scoreValue");
    const answerButtons = document.querySelectorAll(".answer-btn");
    const resetScoreBtn = document.getElementById("resetScoreBtn");
    if (!scoreValue || !resetScoreBtn || answerButtons.length === 0) {
        return;
    }
    const savedScore = Number(localStorage.getItem(SCORE_KEY) || "0");
    const answeredQuestions = JSON.parse(localStorage.getItem(ANSWERS_KEY) || "{}");
    scoreValue.textContent = savedScore;
    answerButtons.forEach(button => {
        const questionId = button.dataset.question;
        const review = document.getElementById(`${questionId}-review`);
        button.addEventListener("click", () => {
            const isCorrect = button.dataset.correct === "true";
        });

    });

}


function setupContactForm() {
    const frequenceSelect = document.getElementById("frequence");
    const newsletterRadios = document.querySelectorAll('input[name="newsletter"]');

    if (!frequenceSelect || newsletterRadios.length === 0) {
        return;
    }
    function updateFrequencyOptions() {
        const selected= document.querySelector('input[name="newsletter"]:checked');
        const wantsNewsletter = selected && selected.value === "oui";
        frequenceSelect.required = Boolean(wantsNewsletter);
        frequenceSelect.disabled = !wantsNewsletter;

        if (!wantsNewsletter) {
            frequenceSelect.value = "";
        }
    }
}
