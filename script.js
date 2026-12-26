const cells = [...document.querySelectorAll('.cell')];
const statusText = document.getElementById('status');
const xScoreText = document.getElementById('xScore');
const oScoreText = document.getElementById('oScore');
const xCard = document.getElementById('xCard');
const oCard = document.getElementById('oCard');
const restartBtn = document.getElementById('restartBtn');
const resetBtn = document.getElementById('resetBtn');

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0 };

function updateTurnDisplay() {
  xCard.classList.toggle('active', currentPlayer === 'X' && gameActive);
  oCard.classList.toggle('active', currentPlayer === 'O' && gameActive);
}

function getWinner() {
  for (const combination of winningCombinations) {
    const [a, b, c] = combination;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combination;
    }
  }
  return null;
}

function handleCellClick(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  // Validation: ignore occupied cells and moves after the game ends.
  if (!gameActive || board[index] !== '') return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer === 'X' ? 'x-mark' : 'o-mark');
  cell.disabled = true;

  const winningLine = getWinner();
  if (winningLine) {
    gameActive = false;
    scores[currentPlayer] += 1;
    updateScores();
    winningLine.forEach(i => cells[i].classList.add('winner'));
    statusText.textContent = `Player ${currentPlayer} wins! 🎉`;
    updateTurnDisplay();
    return;
  }

  if (board.every(value => value !== '')) {
    gameActive = false;
    statusText.textContent = "It's a draw! 🤝";
    updateTurnDisplay();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
  updateTurnDisplay();
}

function updateScores() {
  xScoreText.textContent = scores.X;
  oScoreText.textContent = scores.O;
}

function restartRound() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameActive = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.disabled = false;
    cell.classList.remove('x-mark', 'o-mark', 'winner');
  });
  statusText.textContent = "Player X's turn";
  updateTurnDisplay();
}

function resetScores() {
  scores = { X: 0, O: 0 };
  updateScores();
  restartRound();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartRound);
resetBtn.addEventListener('click', resetScores);
updateTurnDisplay();
