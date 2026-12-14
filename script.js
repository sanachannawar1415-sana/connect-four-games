
// Game Settings
const ROWS = 6;
const COLS = 7;

// Game Variables
let board = [];
let currentPlayer = 1;
let gameOver = false;

// HTML Elements
const gameBoard = document.getElementById("gameBoard");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

const player1 = document.getElementById("player1");
const player2 = document.getElementById("player2");

// Initialize Game
function initializeGame() {

    board = [];

    currentPlayer = 1;

    gameOver = false;

    // Create empty board
    for (let row = 0; row < ROWS; row++) {

        board[row] = [];

        for (let col = 0; col < COLS; col++) {
            board[row][col] = 0;
        }
    }

    statusText.textContent = "Player 1's Turn";

    updatePlayerDisplay();

    renderBoard();
}

// Display Game Board
function renderBoard() {

    gameBoard.innerHTML = "";

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            const cell = document.createElement("div");

            cell.classList.add("cell");

            cell.dataset.row = row;
            cell.dataset.col = col;

            if (board[row][col] === 1) {
                cell.classList.add("red");
            }

            if (board[row][col] === 2) {
                cell.classList.add("yellow");
            }

            cell.addEventListener("click", () => {
                dropDisc(col);
            });

            gameBoard.appendChild(cell);
        }
    }
}

// Drop Disc into Selected Column
function dropDisc(col) {

    if (gameOver) {
        return;
    }

    // Find lowest empty row
    for (let row = ROWS - 1; row >= 0; row--) {

        if (board[row][col] === 0) {

            board[row][col] = currentPlayer;

            renderBoard();

            // Check Winner
            const winningCells = checkWinner(
                row,
                col,
                currentPlayer
            );

            if (winningCells) {

                gameOver = true;

                statusText.textContent =
                    `Player ${currentPlayer} Wins! 🎉`;

                highlightWinningCells(winningCells);

                return;
            }

            // Check Draw
            if (board[0].every(cell => cell !== 0)) {

                gameOver = true;

                statusText.textContent = "It's a Draw!";

                return;
            }

            // Switch Player
            currentPlayer = currentPlayer === 1 ? 2 : 1;

            statusText.textContent =
                `Player ${currentPlayer}'s Turn`;

            updatePlayerDisplay();

            return;
        }
    }

    // Column is full
    statusText.textContent =
        `Column full! Player ${currentPlayer}, choose another.`;
}

// Check Winning Combinations
function checkWinner(row, col, player) {

    const directions = [
        [0, 1],   // Horizontal
        [1, 0],   // Vertical
        [1, 1],   // Diagonal
        [1, -1]   // Reverse Diagonal
    ];

    for (const [dr, dc] of directions) {

        let winningCells = [[row, col]];

        // Check in both directions
        for (const sign of [1, -1]) {

            let r = row + dr * sign;
            let c = col + dc * sign;

            while (
                r >= 0 && r < ROWS &&
                c >= 0 && c < COLS &&
                board[r][c] === player
            ) {

                winningCells.push([r, c]);

                r += dr * sign;
                c += dc * sign;
            }
        }

        if (winningCells.length >= 4) {
            return winningCells;
        }
    }

    return null;
}

// Highlight Winning Discs
function highlightWinningCells(cells) {

    cells.forEach(([row, col]) => {

        const index = row * COLS + col;

        gameBoard.children[index].classList.add("winning");
    });
}

// Update Player Turn Display
function updatePlayerDisplay() {

    player1.classList.toggle(
        "active",
        currentPlayer === 1
    );

    player2.classList.toggle(
        "active",
        currentPlayer === 2
    );
}

// Restart Game
restartBtn.addEventListener("click", initializeGame);

// Start Game
initializeGame();
