'use strict';

// WINNING_COMBOS, check, getNextPlayer, applyMove, createInitialState
// are provided by game.js, loaded before this script.

const cells    = document.querySelectorAll('.cell');
const status   = document.getElementById('status');
const restartBtn     = document.getElementById('restart');
const undoBtn = document.getElementById('undo');
const redoBtn = document.getElementById('redo');


let data = createInitialState();

/////////////////////////////
// criando variaveis para undo e redo
// estou usando let para que não seja possível alterar essas variaveis fora do bloco

// UNDO
let undo_board_bu; // backup do tabuleiro
let undo_currentstate_bu; // backup do undo atual
let undo_go_bu; // backup do game over com undo
let undo_allowed = false; // permissao para usar o undo começa negada

// REDDO
let redo_board_bu; // backup do tabuleiro
let redo_currentstate_bu; // backup do redo atual
let redo_go_bu; // backup do game over com redo
let redo_allowed = false; // permissao para usar o redo começa negada
let redo_flag = false; // flag começa como false
////////////////////////////////////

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

function Win(result) {
  data.gameOver = true;
    if (result.winner) {
      result.combo.forEach(i => cells[i].classList.add('winning'));
      setStatus(`Player ${result.winner} wins!`, 'win');
    } else {
      setStatus("It's a draw!", 'draw');
    }
    return;
}
function handleClick(e) {
  const idx = Number(e.currentTarget.dataset.index);

   if (data.board[idx] || data.gameOver || redo_flag) return;


  // fazendo o backup do tabuleiro para undo e redo
  undo_board_bu = data.board;
  undo_currentstate_bu = data.current;
  undo_go_bu = data.gameOver;

  undo_allowed = true;
  // o redo permanece falso, já que você precisaria primeiro fazer um undo antes
  redo_allowed = false;

  const nextBoard = applyMove(data.board, idx, data.current);
  if (!nextBoard) return;
  data.board = nextBoard;
  render();

  // animação da célula
  cells[idx].classList.add('placed');

  const result = check(data.board);

  // aqui está a animação resultante após o gameover
  if (result) {
    Win(result);
    return;
  }

  data.current = getNextPlayer(data.current);
  setStatus(`Player ${data.current}'s turn`);
}

function restartGame() {
  data = createInitialState();
  redo_flag = false; // redo é resetado para false
  render();
  setStatus(`Player ${data.current}'s turn`);
}

// FUNÇÃO UNDO

/**
 * o Undo deve desfazer somente a última jogada realizada;
 * após um Undo, o tabuleiro deve voltar à situação anterior àquela jogada e o turno deve retornar ao jogador que a realizou;
 * após realizar um Undo, não deve ser possível desfazer uma segunda jogada consecutivamente;
 * ao desfazer uma jogada que resultou em vitória ou empate, a partida deve voltar a permitir novas jogadas;
 * se uma nova jogada for realizada após um Undo, a jogada anteriormente disponível para Redo não deve mais poder ser refeita;
 * o controle de Undo deve ficar indisponível quando não houver uma jogada que possa ser desfeita;
 * ao iniciar uma nova partida, não deve ser possível desfazer ou refazer jogadas da partida anterior.
 */

function undoFunction() {

  // Agora há uma checagem para o a permissão do undo
  // Se o undo já foi realizado, não há como fazer de novo

  if (!undo_allowed) return; 

  // Uma vez que o undo foi feito, já se torna possível fazer um redo

  redo_board_bu = data.board;
  redo_currentstate_bu = data.current;
  redo_go_bu = data.gameOver;

  // Regressando ao backup do redo
  data.board = undo_board_bu;
  data.current = undo_currentstate_bu;
  data.gameOver = undo_go_bu;

  render();
  setStatus(`Player ${data.current}'s turn`);

  undo_allowed = false; // undo fica bloqueado após ter sido realizado
  redo_allowed = true; // redo se torna possível depois de um undo

}

//Função redo
/**
 * o Redo deve refazer a jogada desfeita pelo Undo, restaurando o tabuleiro e o jogador da vez correspondentes;
 * ao refazer uma jogada que resulte em vitória ou empate, o resultado correspondente deve voltar a ser reconhecido e
 *  a partida deve permanecer encerrada;
 * o controle de Redo deve ficar indisponível quando não houver uma jogada que possa ser refeita;
  ao iniciar uma nova partida, não deve ser possível desfazer ou refazer jogadas da partida anterior.
 * 
*/

function redoFunction() {

  // Agora há uma checagem para o a permissão do redo
  // Se o redo já foi realizado, não há como fazer de novo
  // (mesma lógica da função anterior)

  if (!redo_allowed) return; 

  // Regressando ao backup do undo

  data.board = redo_board_bu;
  data.current = redo_currentstate_bu;
  data.gameOver = redo_go_bu;

  render();
  setStatus(`Player ${data.current}'s turn`);

  undo_allowed = true; // depois de um redo, o undo é permitido
  redo_allowed = false; // não é permitido realizar dois redo's em sequência
  const result = check(data.board);

  if (result) {
    
    Win(result);
    redo_flag = true;
    undo_allowed = false;
    return;
  }
  
}

// Adicionando os listeners (para que os eventos sejam percebidos)
cells.forEach(cell => cell.addEventListener('click', handleClick));
undoBtn.addEventListener('click', undoFunction);
redoBtn.addEventListener('click', redoFunction);
restartBtn.addEventListener('click', restartGame);

// Initial render
render();
setStatus(`Player ${data.current}'s turn`);