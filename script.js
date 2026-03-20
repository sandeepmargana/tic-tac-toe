let board = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

const boardDiv = document.getElementById("board");

// Create board
function createBoard() {
  boardDiv.innerHTML = "";
  board.forEach((val, i) => {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    cell.innerText = val;
    cell.addEventListener("click", () => humanMove(i));
    boardDiv.appendChild(cell);
  });
}

createBoard();

// ---------------- WIN CHECK ----------------
function checkWinner(b) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let combo of wins) {
    let [a,b1,c] = combo;
    if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
      return b[a];
    }
  }

  if (!b.includes("")) return "draw";
  return null;
}

// ---------------- HUMAN MOVE ----------------
function humanMove(i) {
  if (board[i] !== "" || gameOver) return;

  board[i] = "X";
  createBoard();

  let result = checkWinner(board);
  if (result) {
    endGame(result);
    return;
  }

  setTimeout(aiMove, 300);
}

// ---------------- AI (MINIMAX) ----------------
function minimax(newBoard, isMax) {
  let result = checkWinner(newBoard);
  if (result === "O") return 1;
  if (result === "X") return -1;
  if (result === "draw") return 0;

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "O";
        let score = minimax(newBoard, false);
        newBoard[i] = "";
        best = Math.max(score, best);
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (newBoard[i] === "") {
        newBoard[i] = "X";
        let score = minimax(newBoard, true);
        newBoard[i] = "";
        best = Math.min(score, best);
      }
    }
    return best;
  }
}

function aiMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < 9; i++) {
    if (board[i] === "") {
      board[i] = "O";
      let score = minimax(board, false);
      board[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }

  board[move] = "O";
  createBoard();

  let result = checkWinner(board);
  if (result) endGame(result);
}

// ---------------- END GAME ----------------
function endGame(result) {
  gameOver = true;
  if (result === "draw") {
    alert("🤝 Draw!");
  } else {
    alert(result + " wins!");
  }
}

// ---------------- RESTART ----------------
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameOver = false;
  createBoard();
}