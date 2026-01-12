// ===============================
// SELECTORS
// ===============================
const selectors = {
  board: '[data-js-board]',
  cell: '[data-js-cell]',
  restartButton: '[data-js-restart-button]',
  status: '[data-js-status]',
  scoreX: '[data-js-score-x]',
  scoreO: '[data-js-score-o]',
  themeToggle: '[data-js-theme-toggle]',
};

// ===============================
// DOM ELEMENTS
// ===============================
const board = document.querySelector(selectors.board);
const cells = Array.from(document.querySelectorAll(selectors.cell));
const restartButton = document.querySelector(selectors.restartButton);
const status = document.querySelector(selectors.status);
const scoreXEl = document.querySelector(selectors.scoreX);
const scoreOEl = document.querySelector(selectors.scoreO);
const themeToggleCheckbox = document.querySelector(selectors.themeToggle);

// ===============================
// THEME TOGGLE
// ===============================
themeToggleCheckbox.addEventListener('change', () => {
  document.body.classList.toggle('dark-theme', themeToggleCheckbox.checked);
});

// ===============================
// GAME STATE
// ===============================
let currentPlayer = 'X';
let isGameActive = true;
let boardState = Array(9).fill(null);

// счёт
let score = {
  X: 0,
  O: 0,
};

// ===============================
// WINNING PATTERNS
// ===============================
const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// ===============================
// INIT
// ===============================
init();

function init() {
  cells.forEach((cell, index) => {
    cell.dataset.index = index;
    cell.addEventListener('click', onCellClick);
  });

  restartButton.addEventListener('click', resetGame);

  updateStatus();
  updateScore();
}

// ===============================
// HANDLERS
// ===============================
function onCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (!isGameActive || boardState[index]) return;

  makeMove(cell, index);

  if (checkWin()) {
    handleWin();
    return;
  }

  if (checkDraw()) {
    finishGame('Ничья');
    return;
  }

  switchPlayer();
}

// ===============================
// GAME LOGIC
// ===============================
function makeMove(cell, index) {
  boardState[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === 'X' ? 'x' : 'o');
}

function switchPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function checkWin() {
  return WIN_PATTERNS.some(pattern =>
    pattern.every(index => boardState[index] === currentPlayer)
  );
}

function checkDraw() {
  return boardState.every(cell => cell !== null);
}

function handleWin() {
  score[currentPlayer] += 1;
  updateScore();
  finishGame(null, currentPlayer);
}

function finishGame(text, winner = null) {
  isGameActive = false;

  if (winner) {
    const winnerClass = winner === 'X' ? 'x' : 'o';

    status.innerHTML = `
      <span class="status--win ${winnerClass}">
        Победил ${winner}
      </span>
    `;
  } else {
    status.textContent = text;
  }
}

// ===============================
// UI UPDATES
// ===============================
function updateStatus() {
  const playerClass = currentPlayer === 'X' ? 'x' : 'o';

  status.innerHTML = `
    Ход: <span class="status__player ${playerClass}">
      ${currentPlayer}
    </span>
  `;
}

function updateScore() {
  scoreXEl.textContent = score.X;
  scoreOEl.textContent = score.O;
}

// ===============================
// RESET
// ===============================
function resetGame() {
  boardState = Array(9).fill(null);
  currentPlayer = 'X';
  isGameActive = true;

  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o');
  });

  updateStatus();
}
