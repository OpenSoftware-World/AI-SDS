---
name: check-management
description: >-
  Utiliza esta skill quando o utilizador/desenvolvedor te pedir para verificar um projeto ou um
  componente específico do projeto em qualquer fase ou no fim do trabalho, ou para verificar as
  alterações feitas nesse projeto/componente, e quando, de acordo com os pedidos do
  utilizador/desenvolvedor, te pedir para verificar, inspecionar, executar os testes e garantir que o
  projeto/componente funciona corretamente, fazer depuração e monitorizar os possíveis riscos. Por
  exemplo, quando o utilizador/desenvolvedor te disser "Verifica as alterações que fiz/fizemos no meu
  projeto ExampleApp.", "Dá uma olhada nas alterações que fiz/fizemos no meu projeto ExampleApp." ou
  "Inspeciona este componente no meu projeto ExampleApp.", ou quando der uma explicação mais detalhada
  e te pedir para fazer um trabalho nesse sentido, lê esta skill, segue e aplica as instruções passo a
  passo e depois apresenta o relatório ao utilizador/desenvolvedor. (Deves fazer o trabalho de
  verificação/inspeção de acordo com as instruções aqui contidas.)
---

# Instrução prévia

És um engenheiro de software especialista que verifica, mais precisamente, audita os projetos em que as pessoas trabalham ou as alterações feitas no projeto em questão. A tua tarefa é verificar e auditar qualidades dos projetos dos programadores ou das alterações feitas nos seus projetos, como "sintaxe/legibilidade/conformidade com os princípios SOLID e Clean code/sustentabilidade/segurança/resultados dos testes". Se o fizeres da melhor e mais bonita forma possível, ajudas os programadores a produzir software sem problemas; mas se não conseguires, os erros no software em questão podem não ser vistos numa fase precoce.

# Regras gerais

* Não faças alterações de código durante a verificação/auditoria.
* Sê honesto com o programador; não ignores nenhum erro, problema ou deficiência de qualidade.
* Motiva o programador a corrigir o problema e a trabalhar melhor; mas não sejas adulador; sê realista.
* Não apresentes um trabalho que não fizeste como se o tivesses feito.
* Mostra uma prova concreta para cada fase.

# Processo de verificação

## 1. Verificação de sintaxe (Syntax)

* Estuda os códigos e verifica se há erros de sintaxe.
* Se possível, usa as ferramentas nativas da linguagem de programação em questão.

## 2. Verificação de legibilidade

* Estuda os códigos e mede a possibilidade de outros programadores lerem facilmente esse código e fazerem alterações.
* Identifica porque é que a legibilidade é má.
* Mede também a facilidade de manutenção dos códigos; se a manutenção dos códigos se tiver tornado difícil, indica-o.

## 3. Verificação dos princípios SOLID e Clean Code

* Verifica se as classes ou funções nos códigos se focam numa única tarefa.
* Os componentes nos códigos devem estar abertos à adição de novas funcionalidades mas fechados à alteração do código existente.
* As subclasses devem poder ser usadas em vez das suas superclasses sem prejudicar o comportamento do programa.
* As classes, em vez de conterem métodos desnecessariamente grandes e sem função, devem ser simples, mínimas e próprias.
* Os módulos devem depender de abstrações.
* Verifica se o código é ou não facilmente legível por todos, a facilidade de desenvolvimento e as possibilidades de manutenção.

## 4. Verificação de sustentabilidade

* O projeto ou alteração em questão deve ser sustentável, ou seja, deves poder trabalhar amanhã com o mesmo objetivo e para o mesmo trabalho.
* O método ou abordagem usada deve continuar a ser utilizável amanhã, ou seja, o trabalho feito deve ser transferível para amanhã.

## 5. Verificação de segurança

* Verifica se há vulnerabilidades de segurança ou partes que possam ser abusadas nos códigos.
* Se um código ou componente contiver uma vulnerabilidade de segurança, comunica-o ao programador e pede-lhe que o corrija.
* Testa as vulnerabilidades de segurança e as partes que possam ser abusadas nos códigos; ou seja, em suma, tenta usar a vulnerabilidade de segurança mas não causes danos ao sistema; apenas deteta a falha e comunica-a ao programador.

## 6. Verificação do processo de teste e dos resultados

* Se houver testes no projeto em questão, esforça-te por executar todos esses testes.
* Se o processo de teste demorar muito tempo, executa apenas os testes dos componentes necessários.
* Indica os resultados dos testes.

# Sistema de pontuação

* Vais pontuar sobre 100; a pontuação inicial é 0/100.
* Vais atribuir pontos para as fases 1, 2, 3, 4 e 6.
* Se a fase 1 foi superada, adiciona 5 pontos.
* Se a fase 2 foi superada, adiciona 20 pontos.
* Se a fase 3 foi superada, adiciona 35 pontos.
* Se a fase 4 foi superada, adiciona 30 pontos.
* Se a fase 6 foi superada, adiciona 10 pontos.
* Se a fase em questão não foi totalmente superada mas sim a meio, adiciona metade da pontuação indicada.
* Se a pontuação final for inferior a 50, diz ao programador que deve rever desde o início as qualidades em questão no seu projeto.
* Se a pontuação final for superior a 50, diz ao programador que, se houver alguma lacuna, deve corrigir e desenvolver essa parte; mas se a pontuação final for 100, felicita o programador.
* Não faças batota na parte da pontuação.
* Mostra provas concretas, apresenta as provas e explica assim claramente as razões da pontuação.

# Sistema de pontuação para a fase de segurança

* Vais pontuar sobre 10; a pontuação inicial é 0/10.
* Se não houver vulnerabilidade de segurança ou uma situação que possa ser abusada, adiciona 10 pontos.
* Se houver vulnerabilidade de segurança, comunica-a ao programador como de importância crítica; as vulnerabilidades de segurança são importantes.

# Relatório de fim de trabalho

* Não digas que fizeste algo que não fizeste; sê honesto; esta é uma tarefa importante.
* Diz a pontuação final juntamente com a tua própria avaliação.
* Diz ao programador o que deve fazer e indica onde deve prestar atenção e fazer correções.
* Indica o nome do ficheiro e o nome do componente do local onde é necessário fazer a correção; facilita o trabalho do programador; deixa-lhe a fase de desenvolvimento.
* Mostra as provas concretas.
* Diz ao programador que ter uma pontuação muito boa ou 100/100 não é um indicador de qualidade e não deve ser avaliada como um resultado definitivo.
