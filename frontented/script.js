let questions = [];
let currentQuestion = 0;

async function loadQuestions() {

    const response = await fetch("http://localhost:3000/questions");
    questions = await response.json();

    showQuestion();
}

function showQuestion() {

    const q = questions[currentQuestion];

    document.getElementById("question").textContent = q.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {

        const btn = document.createElement("button");
        btn.textContent = option;

        btn.onclick = () => {
            nextQuestion();
        };

        optionsDiv.appendChild(btn);

    });

}

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz").innerHTML = "<h2>Quiz Finished</h2>";
    }

}

loadQuestions();