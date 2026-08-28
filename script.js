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
let state = [];
let future = [];

// Renderiza o "tabuleiro"
function render() {
  cells.forEach((cell, i) => {
    cell.textContent = data.board[i];
    cell.className   = 'cell' + (data.board[i] ? ` ${data.board[i].toLowerCase()}` : '');
    cell.disabled    = data.board[i] !== '' || data.gameOver;
  });
}

//salva o estado atual do "tabuleiro"
function salvarEstado() {
  data.forEach((board, i) => {
    state.push(data.board[i]);
  })
};

//caso o jogo seja vencido, empatado ou perdido chamamos essa função
function setStatus(msg, cls = '') {
  status.textContent = msg;
  status.className   = 'status' + (cls ? ` ${cls}` : '');
}

//pegar o clique
function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);
  if (data.board[idx] || data.gameOver) return;

  salvarEstado(); //antes de movimentar temos que pegar o estado do tabuleiro
  const nextBoard = applyMove(data.board, idx, data.current);
  if (!nextBoard)
    return;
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

//reinicia o jogo 
function restartGame() {
  data = createInitialState();
  render();
  setStatus(`Player ${data.current}'s turn`);
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
restartBtn.addEventListener('click', restartGame);

//função de reconhecer click do undo
undoBtn.addEventListener('click', undoGame());

//função de reconhecer click do redo
redoBtn.addEventListener('click', undoGame());


function undoGame(){
  let check = "used";
  if (length.state === 0){
    console.log("no moves to undo");
    return;// ou seja, caso não tenha sido feita nenhuma alteração no tabuleiro, mantenha// ou seja, caso não tenha sido feita nenhuma alteração no tabuleiro, mantenha
  } 
  future = state.applyMove();
  if (data.current === "X"){
    data.current == "y";
  }
  else{
    data.current == "x";
  };
};

function redoGame(){
  if (check /= "used"){
    console.log("no moves to undo");
    return;// ou seja, caso não tenha sido feita nenhuma alteração no tabuleiro, mantenha// ou seja, caso não tenha sido feita nenhuma alteração no tabuleiro, mantenha
  } 
}


// Initial render
render();
setStatus(`Player ${data.current}'s turn`);
