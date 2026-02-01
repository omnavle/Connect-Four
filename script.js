const ROWS = 6;
const COLS = 7;

let board = [];
let currentPlayer = "red";
let gameOver = false;

const game = document.getElementById("game");
const statusText = document.getElementById("status");

function createBoard() {
    board = [];
    game.innerHTML = "";
    gameOver = false;
    currentPlayer = "red";
    statusText.textContent = "Player 🔴 Turn";

    for (let r = 0; r < ROWS; r++) {
        board[r] = [];
        for (let c = 0; c < COLS; c++) {
            board[r][c] = "";
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener("click", () => dropDisc(c));
            game.appendChild(cell);
        }
    }
}

function dropDisc(col) {
    if (gameOver) return;

    for (let r = ROWS - 1; r >= 0; r--) {
        if (board[r][col] === "") {
            board[r][col] = currentPlayer;
            updateUI();

            if (checkWin(r, col)) {
                statusText.textContent = `Player ${currentPlayer === "red" ? "🔴" : "🟡"} Wins!`;
                gameOver = true;
            } else {
                currentPlayer = currentPlayer === "red" ? "yellow" : "red";
                statusText.textContent = `Player ${currentPlayer === "red" ? "🔴" : "🟡"} Turn`;
            }
            return;
        }
    }
}

function updateUI() {
    document.querySelectorAll(".cell").forEach(cell => {
        const r = cell.dataset.row;
        const c = cell.dataset.col;
        cell.classList.remove("red", "yellow");
        if (board[r][c]) cell.classList.add(board[r][c]);
    });
}

function checkWin(row, col) {
    return (
        checkDirection(row, col, 1, 0) ||
        checkDirection(row, col, 0, 1) ||
        checkDirection(row, col, 1, 1) ||
        checkDirection(row, col, 1, -1)
    );
}

function checkDirection(row, col, dr, dc) {
    let count = 1;
    count += countDiscs(row, col, dr, dc);
    count += countDiscs(row, col, -dr, -dc);
    return count >= 4;
}

function countDiscs(row, col, dr, dc) {
    let r = row + dr;
    let c = col + dc;
    let count = 0;

    while (
        r >= 0 && r < ROWS &&
        c >= 0 && c < COLS &&
        board[r][c] === currentPlayer
    ) {
        count++;
        r += dr;
        c += dc;
    }
    return count;
}

function resetGame() {
    createBoard();
}

createBoard();
