'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, removeMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const redoBtn = document.getElementById('redo');
const undoBtn = document.getElementById('undo');
const status   = document.getElementById('status');
const restartBtn = document.getElementById('restart');
let last = Number;

let data = createInitialState();
let lastplayer = data.current;

redoBtn.classList.add('disabled');
undoBtn.classList.add('disabled');
redoBtn.disabled=true;
undoBtn.disabled=true;

const board = document.getElementById('board');

function render() {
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

  undoBtn.disabled =false;
  undoBtn.classList.remove('disabled');
  redoBtn.disabled=true;


  data.board = nextBoard; 
  render();

  // Animate the placed cell
  cells[idx].classList.add('placed');

  last = idx;
  lastplayer = data.current;

  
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

function redo(){
  const redoBoard = applyMove(data.board, last, lastplayer);
  data.board= redoBoard;

  redoBtn.disabled= true;

  redoBtn.classList.add('disabled');
  undoBtn.classList.remove('disabled');
  render();
  const resultredo = check(redoBoard);

  if (resultredo) {
    if (resultredo.winner) {
      resultredo.combo.forEach(i => cells[i].classList.add('winning'));
      setStatus(`Player ${resultredo.winner} wins!`, 'win');
    } else {
      setStatus("It's a draw!", 'draw');
    }
    // Disable all cells
    cells.forEach(c => (c.disabled = true));
    return;
  }else {
    data.gameOver=false;
    setStatus("", '')
    cells.forEach(c => (c.disabled = false));
  }

}

function undo(){

  const undoBoard= RemoveMove(data.board, last);
  cells[last].classList.remove('placed');
  data.board= undoBoard;
  undoBtn.classList.add('disabled');



  redoBtn.disabled=false;
  redoBtn.classList.remove('disabled');
  render();
  const resultundo = check(undoBoard);

  if (resultundo) {
    data.gameOver = true;
    if (resultundo.winner) {
      resultundo.combo.forEach(i => cells[i].classList.add('winning'));
      setStatus(`Player ${resultundo.winner} wins!`, 'win');
    } else {
      setStatus("", '');
    }
    cells.forEach(c => (c.disabled = true));
    return;
  }
  else{
    data.gameOver=false;
    setStatus("", '')
    cells.forEach(c => (c.disabled = false));
  }


}


function restartGame() {
  data = createInitialState();
  render();
  setStatus(`Player ${data.current}'s turn`);
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
undoBtn.addEventListener('click', undo);
redoBtn.addEventListener('click', redo);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
