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

Quando li inicialmente que era um undo/redo, pensei em utilizar uma pilha (ou até mais de uma para otimizar o redo) para gravar todas as mudanças de estado do jogo, só que como a tarefa pede que o undo apenas funcione para a última tarefa, acredito que uma abordagem mais simples é cabível.

Vou analisar o código para ver como posso implementar isso.

Comecei adicionando dois botões disabled no html, um para o undo e outro para o redo. Deixei eles disabled e cinza sem a transição do hover para mostrar que estão desabilitados.

Originalmente pensei em adicionar apenas um campo lastState global, mas vi que poderia fazer isso dentro do data. Adicionei também numa primeira tentativa um campo para controlar o redo, mas depois percebi que poderia fazer isso diretamente no fluxo mesmo.

A partir disso, criei funções para controlar tanto o estado do botão, quanto para o redo/undo. Comecei com as funções varias, e as poucos fui adicionando a lógica. Primeiro fiz o undo, e vi que a lógica poderia ser bem similar para o redo (foi quando retirei o campo booleano que tinha adicionado para controlar o redo).

Fui ajustando a lógica e consertando bugs que iam surgindo em testes manuais, e logo percebi que ia precisar dar uma refatorada, extraindo a parte de ganhar o jogo para outra função, para poder reaproveitar o comportamento no redo.

No final corrigi mais alguns bugs (e.g., texto não ficando verde ao final, quadrados do jogo continuando disabled após o redo em um jogo ganho, restart não deixando botão disabled, redo não trocando de quem era a vez corretamente) e finalizei.

Não sei se acabei com o código muito limpo, acabei duplicando muita lógica entre o undo/redo e o handleClick, mas isso acabou me dando mais controle para definir qual seria o fluxo correto, então para um MVP estou satisfeito. Numa versão final acredito que daria para refatorar isso um pouco para duplicar um pouco menos da lógica. E acredito que a abordagem de undo em pilha que mencionei além de possibilitar múltiplos undos e redos poderia deixar o código um pouco mais limpo também a depender de como fosse feita essa refatoração que mencionei anteriormente.