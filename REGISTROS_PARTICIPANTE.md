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

Status dos ajustes pos manutenção:

* o Undo deve desfazer somente a última jogada realizada; [STATUS: FEITO E TESTADO]
* após um Undo, o tabuleiro deve voltar à situação anterior àquela jogada e o turno deve retornar ao jogador que a realizou; [STATUS: FEITO PARCIALMENTE, HOUVE PROBLEMAS NA TROCA DE JOGADOR]
* após realizar um Undo, não deve ser possível desfazer uma segunda jogada consecutivamente; [STATUS: FEITO E TESTADO]
* o Redo deve refazer a jogada desfeita pelo Undo, restaurando o tabuleiro e o jogador da vez correspondentes; [STATUS: FEITO PARCIALMENTE, HOUVE PROBLEMAS NA TROCA DE JOGADOR]
* ao desfazer uma jogada que resultou em vitória ou empate, a partida deve voltar a permitir novas jogadas; [STATUS: NÃO IMPLEMENTADO]
* ao refazer uma jogada que resulte em vitória ou empate, o resultado correspondente deve voltar a ser reconhecido e a partida deve permanecer encerrada; [STATUS: NÃO IMPLEMENTADO]
* se uma nova jogada for realizada após um Undo, a jogada anteriormente disponível para Redo não deve mais poder ser refeita; [STATUS: FEITO E TESTADO]
* o controle de Undo deve ficar indisponível quando não houver uma jogada que possa ser desfeita; [STATUS: FEITO E TESTADO]
* o controle de Redo deve ficar indisponível quando não houver uma jogada que possa ser refeita; [STATUS: NÃO IMPLEMENTADO, NÃO FUNCIONARÁ, MAS O BOTÃO ESTÁ ATIVO VISUALMENTE]
* ao iniciar uma nova partida, não deve ser possível desfazer ou refazer jogadas da partida anterior. [STATUS: NÃO IMPLEMENTADO, NÃO FUNCIONARÁ, MAS O BOTÃO ESTÁ ATIVO VISUALMENTE]


O processo de manutenção seguiu por esses passos:
- entendimento do ajuste necessário
- entendimento do projeto como um todo
- reconhecimento de onde precisaria ser ajustado
- realização da refatoração e realização de testes conforme o desenvolvimento

Dificuldades:
- a principal dificuldade que encontrei é minha pouca experiência com desenvolvimentos de jogos e javascript, tendo eu um perfil mais de dados. 
- para solucionar algumas dúvidas técnicos, fiz o uso de stackoverflow, mas contudo as soluções não são tão bem direcionados e específicas ao problema quanto uma AI. 
- foi possível desenvolver parcialmente a solução, mas senti bastante falta de AI para ajudar a traduzir a lógica que estava pensando em, de fato, alterações no código. Acredito também que o resultado com AI seria um pouco mais robusto e mais organizado, obviamente utilizando boas técnicas de uso de AI.