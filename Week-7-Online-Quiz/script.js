const questions = [
  { question: "Which language runs in browser?", options: ["Java", "C", "Python", "JavaScript"], answer: "JavaScript" },
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "Home Tool Markup Language", "Hyperlinks Text Mark", "HighText Machine Language"], answer: "HyperText Markup Language" },
  { question: "Which CSS property changes text color?", options: ["background", "font-style", "color", "text-align"], answer: "color" },
  { question: "Which symbol is used for arrow function?", options: ["=>", "->", "::", "==>"], answer: "=>" },
  { question: "Which method is used to parse a string to integer in JS?", options: ["parseInt()", "int()", "Number()", "parseFloat()"], answer: "parseInt()" },
  { question: "Which HTML tag is used to include JavaScript?", options: ["<js>", "<script>", "<javascript>", "<code>"], answer: "<script>" },
  { question: "Which property is used to make text bold in CSS?", options: ["font-weight", "font-style", "text-decoration", "font-size"], answer: "font-weight" },
  { question: "Which operator is used for strict equality in JS?", options: ["==", "=", "===", "!="], answer: "===" },
  { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
  { question: "Which HTML attribute specifies an image source?", options: ["src", "href", "link", "img"], answer: "src" },
  { question: "Which event occurs when a user clicks on an element?", options: ["onclick", "onmouseover", "onchange", "onload"], answer: "onclick" },
  { question: "Which JS function is used to display output on console?", options: ["console.log()", "print()", "echo()", "log()"], answer: "console.log()" },
  { question: "Which HTML tag defines a paragraph?", options: ["<p>", "<para>", "<h1>", "<div>"], answer: "<p>" },
  { question: "Which symbol is used for ID selector in CSS?", options: [".", "#", "*", "$"], answer: "#" },
  { question: "Which operator is used for addition assignment in JS?", options: ["+=", "-=", "*=", "/="], answer: "+=" }
];

let currentIndex = 0;
let score = 0;
let totalTime = 240; // 4 minutes in seconds
let quizTimer;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const timerEl = document.getElementById("timer");
const resultEl = document.getElementById("result");
const quizEl = document.getElementById("quiz");
const progressEl = document.getElementById("progress");
const finalScoreEl = document.getElementById("finalScore");
const performanceEl = document.getElementById("performance");
const highScoreEl = document.getElementById("highScore");
const toggleThemeBtn = document.getElementById("toggleTheme");

// Shuffle array helper
function shuffleArray(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

let quizQuestions = shuffleArray([...questions]);

// Format seconds to MM:SS
function formatTime(sec) {
  const minutes = Math.floor(sec / 60);
  const seconds = sec % 60;
  return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Start the global quiz timer
function startQuizTimer() {
  timerEl.textContent = `Time Left: ${formatTime(totalTime)}`;
  timerEl.style.color = "black";

  quizTimer = setInterval(() => {
    totalTime--;
    timerEl.textContent = `Time Left: ${formatTime(totalTime)}`;

    if (totalTime <= 30) timerEl.style.color = "red"; // warning last 30s

    if (totalTime <= 0) {
      clearInterval(quizTimer);
      showResult();
    }
  }, 1000);
}

// Load question
function loadQuestion() {
  const currentQuestion = quizQuestions[currentIndex];
  questionEl.textContent = currentQuestion.question;
  optionsEl.innerHTML = "";

  shuffleArray([...currentQuestion.options]).forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(btn, option);
    optionsEl.appendChild(btn);
  });

  updateProgress();
}

// Select answer
function selectAnswer(button, selected) {
  const correct = quizQuestions[currentIndex].answer;
  const buttons = optionsEl.querySelectorAll("button");

  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) btn.classList.add("correct");
  });

  if (selected === correct) score++;
  else button.classList.add("wrong");

  setTimeout(nextQuestion, 500);
}

// Next question
function nextQuestion() {
  currentIndex++;
  if (currentIndex < quizQuestions.length) loadQuestion();
  else showResult();
}

// Update question progress
function updateProgress() {
  const progressPercent = ((currentIndex + 1) / quizQuestions.length) * 100;
  progressEl.style.width = progressPercent + "%";
}

// Show final result
function showResult() {
  clearInterval(quizTimer);
  quizEl.classList.add("hidden");
  resultEl.classList.remove("hidden");

  finalScoreEl.textContent = `Your Score: ${score} / ${quizQuestions.length}`;

  let performance = "";
  if (score === quizQuestions.length) performance = "Excellent! 🏆";
  else if (score >= Math.floor(quizQuestions.length / 2)) performance = "Good Job 👍";
  else performance = "Keep Practicing 💪";

  performanceEl.textContent = performance;

  let highScore = localStorage.getItem("highScore") || 0;
  if (score > highScore) {
    localStorage.setItem("highScore", score);
    highScore = score;
  }
  highScoreEl.textContent = `High Score: ${highScore}`;
}

// Restart quiz
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  totalTime = 240;
  quizQuestions = shuffleArray([...questions]);

  resultEl.classList.add("hidden");
  quizEl.classList.remove("hidden");
  loadQuestion();
  startQuizTimer();
}

// Dark/Light mode toggle
toggleThemeBtn.onclick = () => document.body.classList.toggle("dark-theme");

// Start quiz
loadQuestion();
startQuizTimer();