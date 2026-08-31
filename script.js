'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');

/* ALTERAÇÃO NOVA - VARIÁVEIS/CONSTANTES AUXILIARES PARA AS FUNCIONALIDADES DE UNDO/REDO */
const undoBtn = document.getElementById('UNDO');
const redoBtn = document.getElementById('REDO');
var undo_cell = undefined;
var redo_cell = undefined;
var boolUndoUtilizado = false;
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

function handleClick(e, idx_argv = '') {
  boolUndoUtilizado = false;
  var idx = null;
  if (idx_argv=='') {
    idx = Number(e.currentTarget.dataset.index);
  }else{
    idx = idx_argv;
  }
  if (data.board[idx] || data.gameOver) return;

  

  const nextBoard = applyMove(data.board, idx, data.current);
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

  /* ALTERAÇÃO NOVA - MARCANDO VARIÁVEL COM A CÉLULA ESCRITA POR ÚLTIMO */
  redo_cell = idx;
  
}

function restartGame() {
  data = createInitialState();
  render();
  setStatus(`Player ${data.current}'s turn`);
}
/* ALTERAÇÃO NOVA - FUNCTION UNDOMOVE */
function undoMove(){
  if(!boolUndoUtilizado){
    undo_cell = getLastPosition(data.board);
    data.board[undo_cell]='';
    render();
    boolUndoUtilizado = true;  
  }
}

/* ALTERAÇÃO NOVA - FUNCTION REDOMOVE */
function redoMove(){
  handleClick("", redo_cell);
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

/* ALTERAÇÃO NOVA - EVENT LISTENERS DOS ALTERAÇÕES DE UNDO/REDO */
undoBtn.addEventListener('click', undoMove);
redoBtn.addEventListener('click', redoMove);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
