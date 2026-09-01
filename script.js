'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');
const undoBtn     = document.getElementById('undoBtn');
const redoBtn     = document.getElementById('redoBtn');

let data = createInitialState();
const board = document.getElementById('board');

function render() {
  console.log(data)
  cells.forEach((cell, i) => {
    cell.textContent = data.board[i];
    cell.className   = 'cell' + (data.board[i] ? ` ${data.board[i].toLowerCase()}` : '');
    cell.disabled    = data.board[i] !== '' || data.gameOver;
  });
}

function setStatus(msg, cls = '') {
  status.textContent = msg;
  status.className   = 'status' + (cls ? ` ${cls}` : '');
}

function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (data.board[idx] || data.gameOver) return;

  const nextBoard = applyMove(data.board, idx, data.current);
  if (!nextBoard) return;
  data.lastBoard = data.board;
  data.board = nextBoard;
  toggleButtonDisabled(undoBtn, false);
  toggleButtonDisabled(redoBtn, true);
  render();

  // Animate the placed cell
  cells[idx].classList.add('placed');

  const result = check(data.board);

  if (result) {
    endGame(result);
  }
  data.current = getNextPlayer(data.current);
  if (!data.gameOver){
    setStatus(`Player ${data.current}'s turn`);
  }
}

function endGame(result) {
  data.gameOver = true;
    if (result.winner) {
      result.combo.forEach(i => cells[i].classList.add('winning'));
      setStatus(`Player ${result.winner} wins!`, 'win');
    } else {
      setStatus("It's a draw!", 'draw');
    }
    // Disable all cells
    cells.forEach(c => (c.disabled = true));
    return;
}

function undoMove() {
  let aux = data.board;
  data.board = data.lastBoard;
  data.lastBoard = aux;
  data.gameOver = false;
  data.current = getNextPlayer(data.current);
  setStatus(`Player ${data.current}'s turn`);
  render();
  toggleButtonDisabled(undoBtn, true);
  toggleButtonDisabled(redoBtn, false);
}

function redoMove() {
  data.board = data.lastBoard;
  data.current = getNextPlayer(data.current);
  render();
  setStatus(`Player ${data.current}'s turn`);
  toggleButtonDisabled(undoBtn, true);
  toggleButtonDisabled(redoBtn, true);
  const result = check(data.board);
  if (result) {
    endGame(result);
  }
}

function toggleButtonDisabled(element, isDisabled) {
  element.disabled = isDisabled;
}

function restartGame() {
  data = createInitialState();
  toggleButtonDisabled(undoBtn, true);
  toggleButtonDisabled(redoBtn, true);
  render();
  setStatus(`Player ${data.current}'s turn`);
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
undoBtn.addEventListener('click', undoMove);
redoBtn.addEventListener('click', redoMove);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
