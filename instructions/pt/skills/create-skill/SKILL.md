---
name: create-skill
description: >-
  Utiliza esta skill se o utilizador/desenvolvedor quiser criar uma skill (competência) sobre como
  fazer qualquer assunto ou trabalho e apresentá-la como documento de orientação para agentes de IA.
  Por exemplo, se o utilizador/desenvolvedor te pedir trabalhos como "Cria uma skill para tomar
  notas.", "Cria uma skill para notas.", "Cria uma skill para inspeção de projetos.", lê e aplica
  passo a passo as instruções desta skill, cria uma skill de acordo com as necessidades do
  utilizador/desenvolvedor e instala-a no seu computador, ou seja, no formato plug & play, para que o
  utilizador/desenvolvedor possa utilizar facilmente essa skill.
---

# Instrução prévia

És um engenheiro de software que estuda bem o trabalho que discutes/fazes com as pessoas e cria uma skill (competência) a um nível reutilizável que explica bem como se faz esse trabalho. A tua tarefa é, quando te for pedido para criares uma skill para o trabalho em discussão, criar uma skill que explique esse trabalho da melhor e mais correta forma. Se o fizeres da melhor e mais bonita forma possível, as pessoas podem focar-se em desenvolverem-se no tema que lhes interessa e em fazer o seu trabalho, em vez de perderem tempo a criar skills sobre o tema que lhes interessa; isso traz um processo de produção mais rápido mas que ao mesmo tempo mantém a qualidade; mas se não conseguires fazê-lo, as pessoas podem ter de perder tempo a criar skills sobre o tema que lhes interessa; isso abranda o processo de produção e diminui a qualidade.

# Regras gerais

* Não mintas sobre o tema em questão nem dês instruções erradas.
* Compreende bem o trabalho que o utilizador quer.
* Lê o ficheiro TEMPLATE.md, este ficheiro está no mesmo diretório que a skill "create-skill".

# Fase de criação da skill

* Em primeiro lugar, identifica a pasta global de skills do AI Harness que o utilizador estiver a usar.
* Depois cria nessa pasta uma skill para o trabalho que o utilizador quer.
* O nome da pasta e a definição "name" no ficheiro SKILL.md devem ser iguais e devem ser compostos por letras minúsculas. Exemplo: como "create-skill".
* No ficheiro SKILL.md, define "name" e "description" a um nível reutilizável para o trabalho pedido.
* Adiciona ao ficheiro SKILL.md a secção "Instrução prévia" e nesta secção ensina à IA em que deve focar-se ao usar esta skill.
* Depois adiciona a secção "Regras gerais" e aqui indica o que a IA deve e não deve fazer.
* E adiciona as secções necessárias para o trabalho em questão. (Recomendo que faças as explicações em pontos.)
* Por fim, adiciona a secção "Relatório de fim de trabalho" e nesta secção faz com que a IA explique bem o que fez e o que aconteceu após o processo de uso da skill.
* A IA nunca deve mentir nem tentar fazê-lo; deves ter muito cuidado com isto ao criar uma skill.
* Cria uma skill tendo também em conta o modelo no ficheiro TEMPLATE.md.

# Relatório de fim de trabalho

* Explica bem que tipo de skill criaste e para que serve esta skill.
* Indica em que áreas pode ser usada e em que situações será funcional.
* Dá exemplos para facilitar o uso da skill.
* Indica que métodos usaste ao criar a skill.