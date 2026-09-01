# Registros do Participante

Este arquivo é um espaço opcional e de uso livre durante a atividade.

Você pode utilizá-lo da forma que considerar mais útil para o seu trabalho. Por exemplo, ele pode servir como:

documentação própria da solução;

- anotações;

- refatorações;

- rascunhos;

- observações;

- lembretes;

- listas ou checklists;

- referências;

qualquer outro registro que você considere útil durante a implementação.

Não existe um formato esperado, nem é necessário preencher este arquivo para concluir a atividade.

Caso utilize este espaço, organize o conteúdo da maneira que preferir.

---

Registros


As condições de vitorias sao hardcoded na matriz. O sistema só compara a um estado conhecido para cada jogada feita


createInitialState() -> dict : retorna board inicial

getNextPlayer() -> char : retorna quem é o proximo player

applyMove(tabuleiro, posicao do tabuleiro, jogador atual) -> string[] : retorna novo tabuleiro apos aplicar movimento. Retorna null caso nao seja valido

check(tabuleiro) -> retorna dicionario com vencedor e a configuração que fez vencer a partida (ou empate). Retorna null caso o jogo esteja em progresso



EU QUERO:

1. Fazer com que o tabuleiro nao trave quando eu dou o undo
2. Fazer com que o disabled fique bonitinho e meio cinza ao desabilitar


