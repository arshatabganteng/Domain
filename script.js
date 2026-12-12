
"use strict";

/* =====================================
   SUKUNA PORTFOLIO - SCRIPT.JS
   Grok AI + Calculator + Mini Games
===================================== */


/* =====================================
   HELPER
===================================== */

function getElement(id) {
  return document.getElementById(id);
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


/* =====================================
   GROK AI CHAT
===================================== */

async function sendChat() {
  const input = getElement("chatInput");
  const chatBox = getElement("chatBox");
  const sendBtn = getElement("sendBtn");

  if (!input || !chatBox) return;

  const message = input.value.trim();

  if (!message) return;

  // Tampilkan pesan user
  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.innerHTML = "<b>Lu:</b> " + escapeHTML(message);

  chatBox.appendChild(userMessage);

  // Kosongkan input
  input.value = "";

  // Loading state
  if (sendBtn) {
    sendBtn.disabled = true;
    sendBtn.textContent = "Loading...";
  }

  input.disabled = true;

  const loading = document.createElement("div");
  loading.className = "message ai";
  loading.textContent = "Grok sedang berpikir...";

  chatBox.appendChild(loading);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message
      })
    });

    let data;

    try {
      data = await response.json();
    } catch {
      throw new Error("Server mengirim response yang tidak valid.");
    }

    if (!response.ok) {
      throw new Error(data.error || "Gagal menghubungi Grok API.");
    }

    loading.remove();

    const answer = document.createElement("div");
    answer.className = "message ai";

    answer.innerHTML =
      "<b>Grok:</b> " +
      escapeHTML(data.reply || "Grok tidak memberikan jawaban.");

    chatBox.appendChild(answer);

  } catch (error) {
    loading.textContent =
      "Error: " + error.message;

    console.error("Grok Chat Error:", error);

  } finally {
    input.disabled = false;

    if (sendBtn) {
      sendBtn.disabled = false;
      sendBtn.textContent = "Send Message";
    }

    input.focus();
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}


// Enter untuk mengirim chat
const chatInput = getElement("chatInput");

if (chatInput) {
  chatInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendChat();
    }
  });
}


/* =====================================
   CALCULATOR
===================================== */

const calcDisplay = getElement("calcDisplay");

function appendCalc(value) {
  if (!calcDisplay) return;

  if (calcDisplay.value === "Error") {
    calcDisplay.value = "0";
  }

  const current = calcDisplay.value;

  const operators = ["+", "-", "*", "/"];

  if (current === "0") {
    if (value === ".") {
      calcDisplay.value = "0.";
      return;
    }

    if (operators.includes(value)) {
      calcDisplay.value += value;
      return;
    }

    calcDisplay.value = value;
    return;
  }

  // Hindari operator berulang di akhir ekspresi
  if (operators.includes(value)) {
    if (operators.includes(current.slice(-1))) {
      calcDisplay.value = current.slice(0, -1) + value;
    } else {
      calcDisplay.value += value;
    }

    return;
  }

  // Batasi titik desimal dalam angka yang sedang diketik
  if (value === ".") {
    const parts = current.split(/[+\-*/()]/);
    const lastNumber = parts[parts.length - 1];

    if (lastNumber.includes(".")) return;
  }

  calcDisplay.value += value;
}

function clearCalc() {
  if (calcDisplay) {
    calcDisplay.value = "0";
  }
}

function delCalc() {
  if (!calcDisplay) return;

  calcDisplay.value =
    calcDisplay.value.slice(0, -1) || "0";
}

function calculate() {
  if (!calcDisplay) return;

  const expression = calcDisplay.value;

  // Hanya izinkan angka dan operator kalkulator
  if (!/^[0-9+\-*/(). ]+$/.test(expression)) {
    calcDisplay.value = "Error";
    return;
  }

  try {
    const result = Function(
      '"use strict"; return (' + expression + ')'
    )();

    if (!Number.isFinite(result)) {
      calcDisplay.value = "Error";
    } else {
      calcDisplay.value = String(
        Number(result.toPrecision(12))
      );
    }

  } catch {
    calcDisplay.value = "Error";
  }
}


/* =====================================
   GUESS THE NUMBER
===================================== */

let secretNumber = randomNumber();
let guessFinished = false;
let guessAttempts = 0;

function randomNumber() {
  return Math.floor(Math.random() * 20) + 1;
}

function guessNumber() {
  const input = getElement("guessInput");
  const result = getElement("guessResult");

  if (!input || !result) return;

  if (guessFinished) {
    result.textContent = "Game selesai! Tekan Restart.";
    return;
  }

  const value = Number(input.value);

  if (
    input.value.trim() === "" ||
    !Number.isInteger(value) ||
    value < 1 ||
    value > 20
  ) {
    result.textContent = "Masukkan angka 1 sampai 20!";
    return;
  }

  guessAttempts++;

  if (value === secretNumber) {
    result.textContent =
      "🔥 BENAR! Angka " + secretNumber +
      "! Lu menang dalam " + guessAttempts + " percobaan.";

    guessFinished = true;

  } else if (value < secretNumber) {
    result.textContent = "Terlalu kecil! Coba angka lebih besar.";

  } else {
    result.textContent = "Terlalu besar! Coba angka lebih kecil.";
  }

  input.value = "";
  input.focus();
}

function resetGuess() {
  secretNumber = randomNumber();
  guessFinished = false;
  guessAttempts = 0;

  const input = getElement("guessInput");
  const result = getElement("guessResult");

  if (input) input.value = "";

  if (result) {
    result.textContent = "Game baru dimulai! Tebak angka 1-20.";
  }
}


/* =====================================
   TIC TAC TOE
===================================== */

let board = Array(9).fill("");
let gameOver = false;
let computerTimer = null;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
];

function drawBoard() {
  const container = getElement("tic-board");

  if (!container) return;

  container.innerHTML = "";

  board.forEach((value, index) => {
    const button = document.createElement("button");

    button.textContent = value;
    button.disabled = Boolean(value) || gameOver;
    button.setAttribute("aria-label", "Kotak " + (index + 1));

    button.onclick = () => playerMove(index);

    container.appendChild(button);
  });
}

function checkWinner(player) {
  return winningCombos.some(combo =>
    combo.every(index => board[index] === player)
  );
}

function playerMove(index) {
  if (gameOver || board[index] !== "") return;

  board[index] = "X";

  drawBoard();

  if (checkWinner("X")) {
    gameOver = true;

    getElement("ticResult").textContent =
      "🔥 Lu menang! Sukuna domain conquered!";

    drawBoard();
    return;
  }

  if (board.every(cell => cell !== "")) {
    gameOver = true;

    getElement("ticResult").textContent =
      "Seri! Tidak ada pemenang.";

    drawBoard();
    return;
  }

  getElement("ticResult").textContent =
    "Komputer sedang berpikir...";

  computerTimer = setTimeout(computerMove, 450);
}

function computerMove() {
  if (gameOver) return;

  const available = board
    .map((value, index) => value === "" ? index : null)
    .filter(index => index !== null);

  if (available.length === 0) return;

  // Komputer mencoba menang jika ada peluang
  let move = findWinningMove("O");

  // Komputer mencoba memblokir pemain
  if (move === null) {
    move = findWinningMove("X");
  }

  // Prioritas tengah
  if (move === null && board[4] === "") {
    move = 4;
  }

  // Prioritas sudut
  if (move === null) {
    const corners = [0, 2, 6, 8].filter(index => board[index] === "");

    if (corners.length > 0) {
      move = corners[Math.floor(Math.random() * corners.length)];
    }
  }

  // Jika belum ada pilihan, ambil kotak acak
  if (move === null) {
    move = available[Math.floor(Math.random() * available.length)];
  }

  board[move] = "O";

  if (checkWinner("O")) {
    gameOver = true;

    getElement("ticResult").textContent =
      "Komputer menang! Coba lagi.";

  } else if (board.every(cell => cell !== "")) {
    gameOver = true;

    getElement("ticResult").textContent =
      "Seri! Rematch?";

  } else {
    getElement("ticResult").textContent =
      "Giliran lu!";
  }

  drawBoard();
}

function findWinningMove(player) {
  for (const combo of winningCombos) {
    const values = combo.map(index => board[index]);

    const playerCount = values.filter(value => value === player).length;
    const emptyCount = values.filter(value => value === "").length;

    if (playerCount === 2 && emptyCount === 1) {
      return combo.find(index => board[index] === "");
    }
  }

  return null;
}

function resetTic() {
  if (computerTimer) {
    clearTimeout(computerTimer);
  }

  board = Array(9).fill("");
  gameOver = false;

  const result = getElement("ticResult");

  if (result) {
    result.textContent = "Your turn! Lu X, komputer O.";
  }

  drawBoard();
}


/* =====================================
   INITIALIZE
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  drawBoard();

  console.log("Sukuna Portfolio Loaded 🔥");
});
