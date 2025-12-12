// scripts/app.js

const CONTAINER = document.getElementById("lesson-container");
const POINTS_COUNTER = document.getElementById("points-counter");
const PROGRESS_TEXT = document.getElementById("progress-text");
const PROGRESS_BAR_FILL = document.getElementById("progress-bar-fill");

const QUIZ_MODAL = document.getElementById("quiz-modal");
const QUIZ_QUESTION = document.getElementById("quiz-question");
const QUIZ_OPTIONS = document.getElementById("quiz-options");

let currentLesson = null;
let currentQuestionIndex = 0;
let correctAnswers = 0;

let currentUser = {
    username: "Learner123",
    totalPoints: 0,
    completedLessons: []
};

function loadDashboard() {
    POINTS_COUNTER.textContent = currentUser.totalPoints;
    updateProgress();
    renderLessons();
}

function updateProgress() {
    const completed = currentUser.completedLessons.length;
    const percent = (completed / LEARNING_PATH.length) * 100;

    PROGRESS_BAR_FILL.style.width = percent + "%";
    PROGRESS_TEXT.textContent = Math.round(percent) + "% Completed";
}

function renderLessons() {
    CONTAINER.innerHTML = "";

    LEARNING_PATH.forEach((lesson, i) => {
        const locked = i > 0 && !currentUser.completedLessons.includes(LEARNING_PATH[i - 1].id);
        const completed = currentUser.completedLessons.includes(lesson.id);

        const card = document.createElement("div");
        card.className = "lesson-card";

        card.innerHTML = `
            <h3>${lesson.title}</h3>
            <p>${lesson.content}</p>

            ${
                locked
                    ? `<button disabled>🔒 Locked</button>`
                    : completed
                        ? `<button disabled>✅ Completed</button>`
                        : `<button onclick="startQuiz('${lesson.id}')">Take Quiz</button>`
            }
        `;

        CONTAINER.appendChild(card);
    });
}

function startQuiz(id) {
    currentLesson = LEARNING_PATH.find(x => x.id === id);
    currentQuestionIndex = 0;
    correctAnswers = 0;

    QUIZ_MODAL.classList.remove("hidden");
    loadQuestion();
}

function loadQuestion() {
    const q = currentLesson.quiz[currentQuestionIndex];

    QUIZ_QUESTION.textContent = `Question ${currentQuestionIndex + 1} of ${currentLesson.quiz.length}`;

    QUIZ_OPTIONS.innerHTML = `
        <p class="quiz-main-question">${q.q}</p>
    `;

    q.choices.forEach((choice, i) => {
        const btn = document.createElement("div");
        btn.className = "quiz-option";
        btn.textContent = choice;
        btn.onclick = () => answerQuestion(i);
        QUIZ_OPTIONS.appendChild(btn);
    });
}

function answerQuestion(selected) {
    const correct = currentLesson.quiz[currentQuestionIndex].correctIndex;
    if (selected === correct) correctAnswers++;

    currentQuestionIndex++;

    if (currentQuestionIndex >= currentLesson.quiz.length) {
        finishQuiz();
    } else {
        loadQuestion();
    }
}

function finishQuiz() {
    const total = currentLesson.quiz.length;
    const score = (correctAnswers / total) * 100;

    QUIZ_MODAL.classList.add("hidden");

    if (score >= 70) {
        alert(`🎉 You passed! Score: ${score.toFixed(0)}%`);
        completeLesson(currentLesson);
    } else {
        alert(`❌ You failed! Score: ${score.toFixed(0)}%. Try again.`);
    }

    loadDashboard();
}

function completeLesson(lesson) {
    currentUser.totalPoints += lesson.rewardPoints;
    currentUser.completedLessons.push(lesson.id);
}

function closeQuiz() {
    QUIZ_MODAL.classList.add("hidden");
}

window.onload = loadDashboard;

