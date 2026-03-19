/**
 * Tic Tac Toe Game Controller
 */

// State Management
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;
let scores = { X: 0, O: 0, Draw: 0 };

// DOM Elements
const cells = document.querySelectorAll(".cell");
const statusDisplay = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const scoreXDisplay = document.getElementById("scoreX");
const scoreODisplay = document.getElementById("scoreO");
const scoreDrawDisplay = document.getElementById("scoreDraw");

// Winning Combinations
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

/**
 * Handle user click on a cell
 */
function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute("data-index"));

    // Check if cell is already filled or game is over
    if (board[clickedCellIndex] !== "" || !isGameActive) {
        return;
    }

    updateCell(clickedCell, clickedCellIndex);
    checkForWinner();
}

/**
 * Update board state and UI
 */
function updateCell(cell, index) {
    board[index] = currentPlayer;
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

/**
 * Switch player turn
 */
function changePlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = `Player <span class="current-player">${currentPlayer}</span>'s Turn`;
}

/**
 * Core win/draw detection logic
 */
function checkForWinner() {
    let roundWon = false;
    let winningLine = [];

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            winningLine = [a, b, c];
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = `Player <span class="current-player">${currentPlayer}</span> Wins!`;
        statusDisplay.style.color = "var(--win-bg)";
        isGameActive = false;
        highlightWinningCells(winningLine);
        updateScore(currentPlayer);
        return;
    }

    // Check for draw
    if (!board.includes("")) {
        statusDisplay.innerHTML = "It's a <span class='current-player'>Draw!</span>";
        isGameActive = false;
        updateScore("Draw");
        return;
    }

    changePlayer();
}

/**
 * Visually highlight cells that formed the win
 */
function highlightWinningCells(indices) {
    indices.forEach(index => {
        cells[index].classList.add("win");
    });
}

/**
 * Update scoreboard and display
 */
function updateScore(winner) {
    scores[winner]++;
    scoreXDisplay.innerText = scores.X;
    scoreODisplay.innerText = scores.O;
    scoreDrawDisplay.innerText = scores.Draw;
}

/**
 * Reset game state to start a new round
 */
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    
    statusDisplay.innerHTML = `Player <span class="current-player">X</span>'s Turn`;
    statusDisplay.style.color = "var(--text-secondary)";
    
    cells.forEach(cell => {
        cell.innerText = "";
        cell.className = "cell"; // Removes 'x', 'o', and 'win' classes
    });
}

// Event Listeners
cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", restartGame);
