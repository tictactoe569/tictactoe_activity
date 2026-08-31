'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');

let data = createInitialState(); // estado do tab
const board = document.getElementById('board');

let undoBtn = document.getElementById('undoBtn');
let redoBtn = document.getElementById('redoBtn');
undoBtn.addEventListener("click",undo);
redoBtn.addEventListener("click",redo);
undoBtn.disabled=true;
redoBtn.disabled=true;

let undoData;
let redoData;

function render() { //Renderiza tab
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
  data.board = nextBoard;
  render();

  undoData=data;
  undoBtn.disabled=false;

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

function undo() {
    redoData=data;
    data=undoData;
    undoData=null;
    render();
}


function redo() {
    undoData = data;
    data = redoData;
    redoData=null;
    render();
}

function restartGame() {
  data = createInitialState();
  undoBtn.disabled=true;
  redoBtn.disabled=true;
  render();
  setStatus(`Player ${data.current}'s turn`);
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
