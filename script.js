'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');
const undoBtn = document.getElementById('undo');
const redoBtn = document.getElementById('redo');

let data = createInitialState();
const board = document.getElementById('board');
let undoStack = [data.board];
let redoStack = []
let previousBoard = data.board
let previousPlayer = data.current
let redoBoard
let redoPlayer

function render() {
  cells.forEach((cell, i) => {
    cell.textContent = data.board[i];
    cell.className   = 'cell' + (data.board[i] ? ` ${data.board[i].toLowerCase()}` : '');
    cell.disabled    = data.board[i] !== '' || data.gameOver;
  });
  if (undoStack.length == 1) {
    undoBtn.disabled = true
  } else {
    undoBtn.disabled = false
  }
  if (redoStack.length == 0) {
    redoBtn.disabled = true
  } else {
    redoBtn.disabled = false
  }
}

function setStatus(msg, cls = '') {
  status.textContent = msg;
  status.className   = 'status' + (cls ? ` ${cls}` : '');
}

function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (data.board[idx] || data.gameOver) return;

  previousBoard = data.board
  previousPlayer = data.current
  const nextBoard = applyMove(data.board, idx, data.current);
  undoStack.push(nextBoard)
  redoStack = []
  if (!nextBoard) return;
  data.board = nextBoard;
  render();

  // Animate the placed cell
  cells[idx].classList.add('placed');

  const result = check(data.board);

  if (result) {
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

  data.current = getNextPlayer(data.current);
  setStatus(`Player ${data.current}'s turn`);
}

function restartGame() {
  data = createInitialState();
  render();
  setStatus(`Player ${data.current}'s turn`);
}

function HandleUndo() {
  if (undoStack.length > 1){
    undo();
  }
}

function HandleRedo() {
  if (redoStack.length >= 1) {
        redo();
    }
}

//Undo the previous action
function undo() {
    redoStack.push(undoStack.pop());
    redoBoard = data.board
    redoPlayer = data.current
    const result = check(data.board);
    if (result) {
      data.gameOver = false;
      // Re-enable all cells
      cells.forEach(c => (c.disabled = false));
    }
    data.current = previousPlayer;
    data.board = previousBoard;
    setStatus(`Player ${data.current}'s turn`);
    render();
}
//Undo the previous action
function redo() {
    undoStack.push(redoStack.pop());
    data.current = redoPlayer;
    data.board = redoBoard;
    const result = check(data.board);
    if (result) {
      data.gameOver = true;
      if (result.winner) {
        result.combo.forEach(i => cells[i].classList.add('winning'));
        setStatus(`Player ${result.winner} wins!`, 'win');
      } else {
        setStatus("It's a draw!", 'draw');
      }
      // Disable all cells
      cells.forEach(c => (c.disabled = true));
    } else {
      setStatus(`Player ${data.current}'s turn`);
    }
    render();
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
undoBtn.addEventListener('click', HandleUndo);
redoBtn.addEventListener('click', HandleRedo);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
