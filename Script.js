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
    // maj score affichage au chargement de la page
    scoreValue.textContent = savedScore;

    answerButtons.forEach(button => {
        const questionId = button.dataset.question;
        const review = document.getElementById(`feedback-${questionId}`);

        if (answeredQuestions[questionId] && review) {
            review.textContent = answeredQuestions[questionId].message;
            review.className = `feedback-text ${answeredQuestions[questionId].status}`;
        }
        button.addEventListener("click", () => {
            const isCorrect = button.dataset.correct === "true";
            const currentAnswer = JSON.parse(localStorage.getItem(ANSWERS_KEY) || "{}");
            let score = Number(localStorage.getItem(SCORE_KEY) || "0");

            if (!currentAnswer[questionId] && isCorrect) {
                score += 1;
            } 

            currentAnswer[questionId] = {
                status: isCorrect ? "correct" : "incorrect",
                message: isCorrect ? "Bonne réponse !" : "Mauvaise réponse."
            };
            
            localStorage.setItem(SCORE_KEY, String(score));
            localStorage.setItem(ANSWERS_KEY, JSON.stringify(currentAnswer));

            scoreValue.textContent = score;

            if (review) {
                review.textContent = currentAnswer[questionId].message;
                review.className = `feedback-text ${currentAnswer[questionId].status}`;
            }
        });

    });

    resetScoreBtn.addEventListener("click", () => {
        localStorage.removeItem(SCORE_KEY);
        localStorage.removeItem(ANSWERS_KEY);
        scoreValue.textContent = "0";
        document.querySelectorAll(".feedback-text").forEach(review => {
            review.textContent = "";
            review.className = "feedback-text";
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
    newsletterRadios.forEach(radio => {
        radio.addEventListener("change", updateFrequencyOptions);
    });

    updateFrequencyOptions();
}

document.addEventListener("DOMContentLoaded", () => {
    setupQuizPage();
    setupContactForm();
});


