const questions = [
    {
        question: "JavaScript ka full form kya hai?",
        options: ["Java Source Code", "Java Script", "Just Script", "None"],
        answer: 1
    },
    {
        question: "HTML ka use kis liye hota hai?",
        options: ["Styling", "Logic", "Structure", "Database"],
        answer: 2
    },
    {
        question: "CSS ka use kya hai?",
        options: ["Design", "Database", "Logic", "Server"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
let time = 10;
let timer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementsByClassName("option");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");

function loadQuestion() {
    time = 10;
    timerEl.innerText = "Time: " + time;
    startTimer();

    let q = questions[currentQuestion];
    questionEl.innerText = q.question;

    for (let i = 0; i < optionsEl.length; i++) {
        optionsEl[i].innerText = q.options[i];
    }
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        time--;
        timerEl.innerText = "Time: " + time;
        if (time === 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function checkAnswer(selected) {
    clearInterval(timer);
    if (selected === questions[currentQuestion].answer) {
        score++;
    }
    scoreEl.innerText = "Score: " + score;
    nextQuestion();
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    questionEl.innerText = "Quiz Finished!";
    document.getElementById("options").innerHTML = "";
    timerEl.innerText = "";
    scoreEl.innerText = "Final Score: " + score + "/" + questions.length;
}

loadQuestion();
