# Registo de alterações breve do AI-SDS

Descreve brevemente as melhorias feitas nas instruções do AI-SDS ou no site do AI-SDS.

## 2026-12-13 — Nove subagentes especializados e um orchestrator

- O conjunto de agentes cresceu de um para onze: um `orchestrator` que planeia o trabalho e delega, o agente `ask` só de leitura e nove especialistas.
- Novos subagentes: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
- O conjunto de instruções em inglês tem agora os mesmos agentes que o turco, pelo que ambos os idiomas incluem onze ficheiros de agente.
- O catálogo e a documentação do site listam cada agente com o seu modo e função.

## 2026-12-12 — Bandeiras dos países adicionadas ao menu de idiomas

- O menu de seleção de idioma mostra agora a bandeira do país antes de cada nome de idioma; por exemplo, a bandeira turca antes de «Türkçe».
- As bandeiras são desenhadas como gráficos vetoriais incorporados em vez de emoji, para que fiquem iguais em todos os sistemas operativos e navegadores.
- O menu foi ligeiramente alargado para que nomes longos como «Português (Brasil)» deixem de ser cortados.

## 2026-12-12 — O repositório GitHub do AI-SDS ficou mais minimalista e foi adicionada uma secção de atualizações

- O repositório GitHub do AI-SDS foi dividido em 2 pastas para separar as instruções e o site. (instructions/ e site/) Assim, trabalhar no AI-SDS torna-se mais confortável.
- Foi adicionada uma secção de atualizações ao site do AI-SDS, pelo que agora é mais fácil acompanhar as melhorias feitas tanto nas instruções do AI-SDS como no site.
- Foram corrigidos os erros visuais que surgiam no site do AI-SDS ao escolher um idioma diferente do inglês e o problema de o tamanho da barra de navegação mudar ao deslocar a página para baixo.

## 2026-12-08 — Carregamento de idiomas mais rápido

- Os pacotes de idioma são agora descarregados apenas quando são necessários, em vez de todos de uma vez, pelo que a primeira visita é mais leve.
- A mudança de tema e de idioma foi reformulada para que a interface deixe de saltar enquanto uma tradução carrega.

## 2026-12-08 — 15 idiomas e um feed RSS

- A interface do site suporta agora 15 idiomas.
- Um novo feed RSS permite aos leitores acompanhar o blogue a partir de qualquer leitor de feeds.

## 2026-12-07 — Pesquisa no blogue e menu de idiomas

- O blogue ganhou pesquisa por palavras-chave e filtros por etiquetas.
- Foi adicionado um menu pendente para escolher o idioma da interface.

## 2026-12-06 — Competência de tradução e instruções em inglês

- A competência `translation-specialist` foi adicionada para traduzir documentos.
- As instruções do AI-SDS ficaram disponíveis em inglês, além de turco.

## 2026-12-05 — Secção de blogue

- A secção de blogue foi lançada com os seus primeiros artigos.

## 2026-12-03 — Novo site

- O site do AI-SDS foi lançado com documentação, um catálogo e guias de instalação.
- Foram adicionados ao conjunto de instruções um agente `Ask` personalizado que pode usar em situações de pergunta/resposta e seis novas competências para casos específicos.
