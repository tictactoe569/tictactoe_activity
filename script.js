'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script. 
const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');
const redoBtn     = document.getElementById('redo');
const undoBtn     = document.getElementById('undo');

let vetBoard =[]

let data = createInitialState();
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
  console.log(data);
  vetBoard.push(data.board);

  if (data.board[idx] || data.gameOver) return;

  const nextBoard = applyMove(data.board, idx, data.current, data.undo, data.redo);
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
  data.undo = false;
  data.redo = false;
  render();
  setStatus(`Player ${data.current}'s turn`);
}

function redoGame(){
  data = createInitialState();
  data.redo = true;
  data.undo = false;
  data.current =  getNextPlayer(data.current);
  if(data.redo){
    data.board = vetBoard[vetBoard.length - 1];
  }
  render();
  setStatus(`Player ${data.current }'s turn`);
}

function undoGame(){
  //data = createInitialState();
  data.undo = true;
  data.redo = false;
  data.current = getNextPlayer(data.current);
  vetBoard.push(data.board);
  if(data.undo){
    data.board = vetBoard[vetBoard.length - 2];
  } 
  render();
  setStatus(`Player ${data.current}'s turn`);
}


cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);
undoBtn.addEventListener('click', undoGame);
redoBtn.addEventListener('click', redoGame);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
