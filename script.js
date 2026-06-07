let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const modeSelect = document.getElementById("mode");

function handleClick(index) {
  if (board[index] !== "" || gameActive === false) {
    return;
  }

  board[index] = currentPlayer;
  cells[index].innerText = currentPlayer;

  if (checkWinner()) {
    statusText.innerText = "Player " + currentPlayer + " Wins!";
    gameActive = false;
    return;
  }

  if (checkDraw()) {
    statusText.innerText = "Game Draw!";
    gameActive = false;
    return;
  }

  if (modeSelect.value === "computer") {
    currentPlayer = "O";
    statusText.innerText = "Computer Turn";

    setTimeout(computerMove, 500);
  } else {
    changePlayer();
  }
}

function computerMove() {
  let emptyCells = [];

  for (let i = 0; i < board.length; i++) {
    if (board[i] === "") {
      emptyCells.push(i);
    }
  }

  let randomIndex = Math.floor(Math.random() * emptyCells.length);
  let move = emptyCells[randomIndex];

  board[move] = "O";
  cells[move].innerText = "O";

  if (checkWinner()) {
    statusText.innerText = "Computer Wins!";
    gameActive = false;
    return;
  }

  if (checkDraw()) {
    statusText.innerText = "Game Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = "X";
  statusText.innerText = "Player X Turn";
}

function changePlayer() {
  if (currentPlayer === "X") {
    currentPlayer = "O";
  } else {
    currentPlayer = "X";
  }

  statusText.innerText = "Player " + currentPlayer + " Turn";
}

function checkWinner() {
  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  for (let i = 0; i < winningPatterns.length; i++) {
    const [a, b, c] = winningPatterns[i];

    if (board[a] !== "" && board[a] === board[b] && board[b] === board[c]) {
      return true;
    }
  }

  return false;
}

function checkDraw() {
  return !board.includes("");
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player X Turn";

  for (let i = 0; i < cells.length; i++) {
    cells[i].innerText = "";
  }
}
let xScore = 0;
let oScore = 0;
xScore++;
document.getElementById("xScore").innerText = xScore;