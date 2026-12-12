
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sukuna | Portfolio</title>

<style>
@font-face {
  font-family: "Milky Biscuit";
  src: url("https://static.wfonts.com/data/2026/12/01/milky-biscuit/Milky%20Biscuit.woff") format("woff");
  font-display: swap;
}

:root {
  --red: #e50925;
  --dark: #080808;
  --panel: rgba(15, 15, 15, .88);
  --white: #f5f5f5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--dark);
  color: var(--white);
  font-family: "Milky Biscuit", cursive;
  overflow-x: hidden;
}

#bg-video {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -3;
  filter: brightness(30%);
}

.overlay {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(0,0,0,.92),
    rgba(0,0,0,.55),
    rgba(90,0,0,.2)
  );
  z-index: -2;
}

header {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 18px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0,0,0,.65);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(229,9,37,.3);
  z-index: 100;
}

.logo {
  color: var(--red);
  font-size: 28px;
  letter-spacing: 2px;
  text-shadow: 0 0 15px #e50925;
}

nav {
  display: flex;
  gap: 22px;
}

nav a {
  text-decoration: none;
  color: white;
  transition: .3s;
}

nav a:hover {
  color: var(--red);
}

section {
  padding: 100px 8%;
}

.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero small {
  color: var(--red);
  font-size: 20px;
}

.hero h1 {
  font-size: clamp(50px, 9vw, 110px);
  line-height: 1.1;
  text-shadow: 0 0 25px rgba(229,9,37,.6);
}

.hero p {
  max-width: 550px;
  margin-top: 20px;
  font-size: 20px;
  color: #ccc;
}

.btn {
  display: inline-block;
  padding: 13px 25px;
  margin-top: 25px;
  border: 1px solid var(--red);
  background: var(--red);
  color: white;
  text-decoration: none;
  border-radius: 6px;
  cursor: pointer;
  transition: .3s;
}

.btn:hover {
  background: transparent;
  box-shadow: 0 0 20px var(--red);
}

.section-title {
  font-size: 45px;
  color: var(--red);
  margin-bottom: 30px;
}

.panel {
  background: var(--panel);
  border: 1px solid rgba(229,9,37,.3);
  border-radius: 14px;
  padding: 25px;
  box-shadow: 0 0 25px rgba(0,0,0,.4);
  backdrop-filter: blur(10px);
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 20px;
}

.card {
  padding: 25px;
  border-radius: 12px;
  background: rgba(15,15,15,.9);
  border: 1px solid #292929;
  transition: .3s;
}

.card:hover {
  transform: translateY(-7px);
  border-color: var(--red);
  box-shadow: 0 0 20px rgba(229,9,37,.2);
}

.card h3 {
  color: var(--red);
  margin-bottom: 12px;
  font-size: 26px;
}

input, textarea, select {
  width: 100%;
  padding: 13px;
  margin: 8px 0;
  background: #111;
  border: 1px solid #333;
  border-radius: 7px;
  color: white;
  font-family: inherit;
  font-size: 17px;
  outline: none;
}

input:focus, textarea:focus {
  border-color: var(--red);
}

.chat-box {
  height: 280px;
  overflow-y: auto;
  padding: 15px;
  background: #080808;
  border: 1px solid #333;
  border-radius: 8px;
  margin-bottom: 10px;
}

.message {
  margin-bottom: 12px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.user {
  color: #ff6879;
}

.ai {
  color: #eee;
}

.calculator {
  max-width: 350px;
  margin: auto;
}

.calc-display {
  font-size: 30px;
  text-align: right;
  min-height: 65px;
  background: #050505;
}

.calc-buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.calc-buttons button {
  padding: 16px 5px;
  font-size: 20px;
  background: #171717;
  color: white;
  border: 1px solid #333;
  border-radius: 7px;
  cursor: pointer;
  font-family: inherit;
}

.calc-buttons button:hover {
  background: var(--red);
}

.game-area {
  text-align: center;
}

.game-area button {
  margin: 5px;
}

#tic-board {
  display: grid;
  grid-template-columns: repeat(3, 80px);
  justify-content: center;
  gap: 7px;
  margin: 20px auto;
}

#tic-board button {
  height: 80px;
  font-size: 35px;
  background: #111;
  color: white;
  border: 1px solid var(--red);
  border-radius: 8px;
  cursor: pointer;
}

footer {
  text-align: center;
  padding: 30px;
  background: rgba(0,0,0,.8);
  color: #999;
}

@media(max-width:700px) {
  header {
    padding: 15px 5%;
  }

  nav {
    gap: 10px;
    font-size: 13px;
  }

  .logo {
    font-size: 20px;
  }

  section {
    padding: 90px 5%;
  }
}
</style>
</head>

<body>

<video autoplay muted loop playsinline id="bg-video">
  <source src="assets/sukuna.mp4" type="video/mp4">
</video>
<div class="overlay"></div>

<header>
  <div class="logo">SUKUNA</div>
  <nav>
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
    <a href="#ai">AI</a>
    <a href="#games">Games</a>
  </nav>
</header>

<section class="hero" id="home">
  <small>THE KING OF CURSES</small>
  <h1>WELCOME<br>TO MY DOMAIN</h1>
  <p>
    Dark portfolio website dengan AI assistant,
    mini games, calculator dan dunia Sukuna.
  </p>
  <a class="btn" href="#projects">Explore Domain</a>
</section>

<section id="about">
  <h2 class="section-title">About Me</h2>
  <div class="panel">
    <h3>Ryomen Sukuna</h3>
    <p>
      Welcome to my domain. Website ini adalah portfolio
      dengan tema dark red, anime atmosphere dan fitur
      interaktif yang bisa dimainkan langsung.
    </p>
  </div>
</section>

<section id="projects">
  <h2 class="section-title">My Projects</h2>
  <div class="grid">
    <div class="card">
      <h3>AI Assistant</h3>
      <p>Chat dengan AI yang terhubung ke Grok API.</p>
    </div>
    <div class="card">
      <h3>Calculator</h3>
      <p>Kalkulator sederhana untuk menghitung angka.</p>
    </div>
    <div class="card">
      <h3>Mini Games</h3>
      <p>Main game langsung dari portfolio website.</p>
    </div>
  </div>
</section>

<section id="ai">
  <h2 class="section-title">Grok AI</h2>
  <div class="panel">
    <div class="chat-box" id="chatBox">
      <div class="message ai">
        <b>Grok:</b> Welcome to my domain. Ask me anything.
      </div>
    </div>

    <input id="chatInput" placeholder="Tanya sesuatu ke Grok...">
    <button class="btn" onclick="sendChat()">Send Message</button>
  </div>
</section>

<section id="calculator">
  <h2 class="section-title">Calculator</h2>
  <div class="panel calculator">
    <input class="calc-display" id="calcDisplay" readonly value="0">

    <div class="calc-buttons">
      <button onclick="clearCalc()">AC</button>
      <button onclick="delCalc()">DEL</button>
      <button onclick="appendCalc('/')">÷</button>
      <button onclick="appendCalc('*')">×</button>

      <button onclick="appendCalc('7')">7</button>
      <button onclick="appendCalc('8')">8</button>
      <button onclick="appendCalc('9')">9</button>
      <button onclick="appendCalc('-')">−</button>

      <button onclick="appendCalc('4')">4</button>
      <button onclick="appendCalc('5')">5</button>
      <button onclick="appendCalc('6')">6</button>
      <button onclick="appendCalc('+')">+</button>

      <button onclick="appendCalc('1')">1</button>
      <button onclick="appendCalc('2')">2</button>
      <button onclick="appendCalc('3')">3</button>
      <button onclick="calculate()">=</button>

      <button onclick="appendCalc('0')">0</button>
      <button onclick="appendCalc('.')">.</button>
      <button onclick="appendCalc('(')">(</button>
      <button onclick="appendCalc(')')">)</button>
    </div>
  </div>
</section>

<section id="games">
  <h2 class="section-title">Mini Games</h2>

  <div class="grid">

    <div class="card game-area">
      <h3>Guess The Number</h3>
      <p>Tebak angka 1 sampai 20.</p>
      <input type="number" id="guessInput" min="1" max="20" placeholder="Masukkan angka">
      <button class="btn" onclick="guessNumber()">Tebak</button>
      <p id="guessResult">Good luck!</p>
      <button class="btn" onclick="resetGuess()">Restart</button>
    </div>

    <div class="card game-area">
      <h3>Tic Tac Toe</h3>
      <p>Lu X, komputer O.</p>
      <div id="tic-board"></div>
      <p id="ticResult">Your turn!</p>
      <button class="btn" onclick="resetTic()">Restart Game</button>
    </div>

  </div>
</section>

<footer>
  <p>© 2026 Sukuna Domain | Portfolio</p>
</footer>

<script>
// GROK AI CHAT
async function sendChat() {
  const input = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");
  const message = input.value.trim();

  if (!message) return;

  chatBox.innerHTML += `
    <div class="message user"><b>Lu:</b> ${escapeHTML(message)}</div>
  `;

  input.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;

  const loading = document.createElement("div");
  loading.className = "message ai";
  loading.textContent = "Grok sedang berpikir...";
  chatBox.appendChild(loading);

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message })
    });

    const data = await response.json();
    loading.remove();

    if (!response.ok) {
      throw new Error(data.error || "API error");
    }

    const answer = document.createElement("div");
    answer.className = "message ai";
    answer.innerHTML = "<b>Grok:</b> " + escapeHTML(data.reply || "No response");
    chatBox.appendChild(answer);

  } catch (error) {
    loading.textContent = "Gagal menghubungi Grok. Cek API atau koneksi.";
    console.error(error);
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHTML(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

document.getElementById("chatInput").addEventListener("keydown", e => {
  if (e.key === "Enter") sendChat();
});


// CALCULATOR
const calcDisplay = document.getElementById("calcDisplay");

function appendCalc(value) {
  if (calcDisplay.value === "0" || calcDisplay.value === "Error") {
    calcDisplay.value = value;
  } else {
    calcDisplay.value += value;
  }
}

function clearCalc() {
  calcDisplay.value = "0";
}

function delCalc() {
  calcDisplay.value = calcDisplay.value.slice(0, -1) || "0";
}

function calculate() {
  const expression = calcDisplay.value;

  if (!/^[0-9+\-*/(). ]+$/.test(expression)) {
    calcDisplay.value = "Error";
    return;
  }

  try {
    const result = Function('"use strict"; return (' + expression + ')')();

    if (!Number.isFinite(result)) {
      calcDisplay.value = "Error";
    } else {
      calcDisplay.value = String(result);
    }
  } catch {
    calcDisplay.value = "Error";
  }
}


// GUESS NUMBER
let secretNumber = Math.floor(Math.random() * 20) + 1;

function guessNumber() {
  const value = Number(document.getElementById("guessInput").value);
  const result = document.getElementById("guessResult");

  if (!value || value < 1 || value > 20) {
    result.textContent = "Masukkan angka 1 sampai 20!";
    return;
  }

  if (value === secretNumber) {
    result.textContent = "Benar! Lu berhasil!";
  } else if (value < secretNumber) {
    result.textContent = "Terlalu kecil! Coba lagi.";
  } else {
    result.textContent = "Terlalu besar! Coba lagi.";
  }
}

function resetGuess() {
  secretNumber = Math.floor(Math.random() * 20) + 1;
  document.getElementById("guessInput").value = "";
  document.getElementById("guessResult").textContent = "Game baru dimulai!";
}


// TIC TAC TOE
let board = Array(9).fill("");
let gameOver = false;

function drawBoard() {
  const container = document.getElementById("tic-board");
  container.innerHTML = "";

  board.forEach((value, index) => {
    const button = document.createElement("button");
    button.textContent = value;
    button.onclick = () => playerMove(index);
    container.appendChild(button);
  });
}

function checkWinner(player) {
  const wins = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];

  return wins.some(combo => combo.every(index => board[index] === player));
}

function playerMove(index) {
  if (board[index] || gameOver) return;

  board[index] = "X";
  drawBoard();

  if (checkWinner("X")) {
    document.getElementById("ticResult").textContent = "Lu menang!";
    gameOver = true;
    return;
  }

  if (board.every(cell => cell)) {
    document.getElementById("ticResult").textContent = "Seri!";
    gameOver = true;
    return;
  }

  setTimeout(computerMove, 400);
}

function computerMove() {
  if (gameOver) return;

  const available = board
    .map((value, index) => value === "" ? index : null)
    .filter(index => index !== null);

  if (!available.length) return;

  const move = available[Math.floor(Math.random() * available.length)];
  board[move] = "O";
  drawBoard();

  if (checkWinner("O")) {
    document.getElementById("ticResult").textContent = "Komputer menang!";
    gameOver = true;
  } else if (board.every(cell => cell)) {
    document.getElementById("ticResult").textContent = "Seri!";
    gameOver = true;
  }
}

function resetTic() {
  board = Array(9).fill("");
  gameOver = false;
  document.getElementById("ticResult").textContent = "Your turn!";
  drawBoard();
}

drawBoard();
</script>

</body>
</html>
