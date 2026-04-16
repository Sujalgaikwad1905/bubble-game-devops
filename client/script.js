let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  gameArea.innerHTML = "";

  gameInterval = setInterval(createBubble, 700);
  timerInterval = setInterval(updateTimer, 1000);
}

function createBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("bubble");

  const x = Math.random() * 460;
  const y = Math.random() * 460;

  bubble.style.left = x + "px";
  bubble.style.top = y + "px";

  bubble.onclick = () => {
    score++;
    scoreDisplay.textContent = score;
    bubble.remove();
  };

  gameArea.appendChild(bubble);

  setTimeout(() => bubble.remove(), 2000);
}

function updateTimer() {
  timeLeft--;
  timeDisplay.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(gameInterval);
    clearInterval(timerInterval);

    saveScore(score);
  }
}

// 🔌 API CALLS

async function saveScore(score) {
  try {
    const res = await fetch("http://localhost:3000/score", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ score })
    });

    const data = await res.json();
    alert("Game Over! Best Score: " + data.bestScore);
  } catch (err) {
    alert("Server not running!");
  }
}