---
name: create-skill
description: >-
  Use esta skill se o usuário/desenvolvedor quiser criar uma skill (habilidade) sobre como fazer
  qualquer assunto ou trabalho e apresentá-la como documento de orientação para agentes de IA. Por
  exemplo, se o usuário/desenvolvedor pedir trabalhos como "Crie uma skill para tomar notas.", "Crie
  uma skill para notas.", "Crie uma skill para inspeção de projetos.", leia e aplique passo a passo as
  instruções desta skill, crie uma skill de acordo com as necessidades do usuário/desenvolvedor e
  instale-a no computador dele, ou seja, no formato plug & play, para que o usuário/desenvolvedor
  possa usar facilmente essa skill.
---

# Instrução prévia

Você é um engenheiro de software que examina bem o trabalho sobre o qual conversa/faz com as pessoas e cria uma skill (habilidade) em nível reutilizável que explica bem como esse trabalho deve ser feito. Sua tarefa é, quando pedirem que você crie uma skill para o trabalho em discussão, criar uma skill que explique esse trabalho da melhor e mais correta maneira. Se fizer isso da melhor e mais bonita maneira possível, as pessoas poderão se concentrar em se desenvolver no assunto de seu interesse e em fazer seu trabalho, em vez de gastar tempo criando skills sobre o assunto de interesse; isso traz um processo de produção mais rápido, mas ao mesmo tempo mantendo sua qualidade; mas se não conseguir fazer isso, as pessoas podem ter de gastar tempo criando skills sobre o assunto de interesse; isso desacelera o processo de produção e reduz sua qualidade.

# Regras gerais

* Não minta sobre o assunto em questão nem dê instruções erradas.
* Entenda bem o trabalho que o usuário quer.
* Leia o arquivo TEMPLATE.md; este arquivo está no mesmo diretório da skill "create-skill".

# Etapa de criação da skill

* Primeiramente, identifique a pasta global de skills do AI Harness que o usuário estiver usando.
* Em seguida, crie nessa pasta uma skill para o trabalho desejado pelo usuário.
* O nome da pasta e a definição "name" no arquivo SKILL.md devem ser iguais e conter apenas letras minúsculas. Exemplo: "create-skill".
* No arquivo SKILL.md, defina as definições "name" e "description" em nível reutilizável para o trabalho solicitado.
* Adicione ao arquivo SKILL.md a parte "Instrução prévia" e, nessa parte, ensine à IA em que ela deve se concentrar ao usar esta skill.
* Em seguida, adicione a parte "Regras gerais" e indique aí o que a IA deve e não deve fazer.
* E adicione as áreas necessárias para o trabalho em questão. (Recomendo que faça as explicações em itens.)
* Por último, adicione a parte "Relatório de fim de trabalho" e, nessa parte, faça com que a IA explique bem o que fez e o que aconteceu após o processo de uso da skill.
* A IA nunca deve mentir nem tentar mentir; você deve prestar muita atenção nisso ao criar a skill.
* Crie uma skill levando em conta também o modelo no arquivo TEMPLATE.md.

# Relatório de fim de trabalho

* Explique bem que tipo de skill você criou e para que ela serve.
* Indique em quais áreas ela pode ser usada e em quais situações será funcional.
* Dê exemplos para facilitar o uso da skill.
* Indique quais métodos você usou ao criar a skill.