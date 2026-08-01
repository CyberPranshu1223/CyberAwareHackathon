let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");

function loadQuestion() {

  feedbackEl.style.display = "none";
  nextBtn.style.display = "none";
  optionsEl.innerHTML = "";

  const q = questions[currentQuestion];

  progressEl.textContent = `Question ${currentQuestion + 1}/${questions.length}`;
  scoreEl.textContent = `Score: ${score}`;

  questionEl.textContent = q.question;

  q.options.forEach((option, index) => {

    const btn = document.createElement("button");

    btn.textContent = option;

    btn.addEventListener("click", () => checkAnswer(index, btn));

    optionsEl.appendChild(btn);

  });

}

function checkAnswer(selected, button) {

  const q = questions[currentQuestion];

  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach(btn => btn.disabled = true);

  if (selected === q.answer) {

    score++;

    button.classList.add("correct");

    feedbackEl.innerHTML = `
      <strong>✅ Correct!</strong><br>
      ${q.explanation}
    `;

  } else {

    button.classList.add("wrong");

    buttons[q.answer].classList.add("correct");

    feedbackEl.innerHTML = `
      <strong>❌ Wrong!</strong><br>
      ${q.explanation}
    `;

  }

  feedbackEl.style.display = "block";
  nextBtn.style.display = "block";

  scoreEl.textContent = `Score: ${score}`;

}

nextBtn.addEventListener("click", () => {

  currentQuestion++;

  if (currentQuestion < questions.length) {

    loadQuestion();

  } else {

    showResult();

  }

});

function showResult() {

  const percentage = Math.round((score / questions.length) * 100);

  questionEl.innerHTML = "🎉 Game Completed!";

  optionsEl.innerHTML = "";

  feedbackEl.style.display = "block";

  feedbackEl.innerHTML = `
    <h3>Final Score: ${score}/${questions.length}</h3>
    <p>Accuracy: ${percentage}%</p>
    <br>
    <p>${
      percentage >= 80
      ? "🛡 Excellent! You are a Cyber Defender."
      : percentage >= 50
      ? "⚠ Good! But keep learning cybersecurity."
      : "📚 You need more cybersecurity awareness."
    }</p>
  `;

  nextBtn.style.display = "none";

  progressEl.textContent = "Completed";

}

loadQuestion();