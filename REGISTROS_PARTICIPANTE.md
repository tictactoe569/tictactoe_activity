# Registros do Participante

Este arquivo é um espaço opcional e de uso livre durante a atividade.

Você pode utilizá-lo da forma que considerar mais útil para o seu trabalho. Por exemplo, ele pode servir como:

documentação própria da solução;

- anotações;
Como não trabalho com javascript, estou um pouco enferrujada. Portanto minhas anotações serão com base no meu conhecimento em Swift (Apple). Perdão.

- refatorações;
Eu usaria um sistema de stack para conseguir ter controle das jogadas por ordem de ocorrencia. Um undo iria remover a ultima jogada da stack e guardaria para caso o jogador resolva fazer um redo com a mesma jogada. Isso resultaria em ter que salvar os estados do jogo em outra stack tambem - o que cada jogada resulta (win, lose, empate). como a ultima jogada altera o comportamento do jogo (nao teria como ter um empate no meio do jogo), remover a ultima jogada removeria o ultimo status (caso houvesse). Considerando que é uma matriz e para nao ter que gastar tempo procurando a ultima jogada na matriz, seria necessario salvar o lugar da ultima jogada dentro dessa matriz para ter O(1) na retirada. 

- rascunhos;

- observações;

    Swiftui
    TCA
    Salvaria as jogadas e status em um unico observable file para ter controle por todo o projeto.
    Faria um unico arquivo para controlar as stacks com comandos basicos de push, pop, etc e reusaria herdando nos outros dois arquivos de status e jogada.
    
- lembretes;

- listas ou checklists;

De acordo com as regras do undo, ele deve ser feito uma vez, portanto teria que travar seu uso caso tenha sido recem utilizado, facil de saber checando se temos ou nao algo na fila de espera do controle de moves (o undo remove do stack e salva temporariamente). caso há algo na fila, o undo está inativo. O redo ira apenas recolocar a jogada guardada na fila de volta para a stack e limpála. caso o jogador faça outra jogada, sem fazer o redo, a fila será limpa também.

Caso a ultima jogada tenha tipo uma alteracao em estado, caso ela seja refeita com Redo, recolocamos o estado que foi removido da stack de volta. Caso a utlima jogada tenha sido abandonada (usuario seguiu com outro caminho sem o redo) removemos o estado que foi salvo na fila.

Com o final da partida, e o new game comecou, as stacks devem ser esvaziadas assim impedindo que tenha retenção de estados da partida anterior.

- referências;

qualquer outro registro que você considere útil durante a implementação.

Não existe um formato esperado, nem é necessário preencher este arquivo para concluir a atividade.

Caso utilize este espaço, organize o conteúdo da maneira que preferir.

---

Registros
