# Changelog curto do AI-SDS

Descreve brevemente as melhorias feitas nas instruções do AI-SDS ou no site do AI-SDS.

## 2026-12-13 — Nove subagentes especializados e um orchestrator

- O conjunto de agentes cresceu de um para onze: um `orchestrator` que planeja o trabalho e delega, o agente `ask` somente leitura e nove especialistas.
- Novos subagentes: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
- O conjunto de instruções em inglês agora tem os mesmos agentes que o turco, então os dois idiomas incluem onze arquivos de agente.
- O catálogo e a documentação do site listam cada agente com seu modo e função.

## 2026-12-12 — Bandeiras dos países adicionadas ao menu de idiomas

- O menu de seleção de idioma agora mostra a bandeira do país antes de cada nome de idioma, por exemplo, a bandeira turca antes de “Türkçe”.
- As bandeiras são desenhadas como gráficos vetoriais incorporados em vez de emoji, para que fiquem iguais em todos os sistemas operacionais e navegadores.
- O menu foi ligeiramente alargado para que nomes longos como “Português (Brasil)” não sejam mais cortados.

## 2026-12-12 — O repositório GitHub do AI-SDS ficou mais minimalista e foi adicionada uma seção de atualizações

- O repositório GitHub do AI-SDS foi dividido em 2 pastas para separar as instruções e o site. (instructions/ e site/) Assim, trabalhar no AI-SDS fica mais confortável.
- Foi adicionada uma seção de atualizações ao site do AI-SDS, então agora é mais fácil acompanhar as melhorias feitas tanto nas instruções do AI-SDS quanto no site.
- Foram corrigidos os erros visuais que apareciam no site do AI-SDS ao escolher um idioma diferente do inglês e o problema de o tamanho da barra de navegação mudar ao rolar para baixo.

## 2026-12-08 — Carregamento de idiomas mais rápido

- Os pacotes de idioma agora são baixados apenas quando necessário, em vez de todos de uma vez, então a primeira visita fica mais leve.
- A troca de tema e idioma foi refeita para que a interface não pule mais enquanto uma tradução carrega.

## 2026-12-08 — 15 idiomas e um feed RSS

- A interface do site agora suporta 15 idiomas.
- Um novo feed RSS permite que os leitores acompanhem o blog de qualquer leitor de feeds.

## 2026-12-07 — Busca no blog e menu de idiomas

- O blog ganhou busca por palavras-chave e filtros por tags.
- Foi adicionado um menu suspenso para escolher o idioma da interface.

## 2026-12-06 — Skill de tradução e instruções em inglês

- A skill `translation-specialist` foi adicionada para traduzir documentos.
- As instruções do AI-SDS agora estão disponíveis em inglês e também em turco.

## 2026-12-05 — Seção de blog

- A seção de blog foi lançada com seus primeiros posts.

## 2026-12-03 — Novo site

- O site do AI-SDS foi lançado com documentação, um catálogo e guias de instalação.
- Foram adicionados ao conjunto de instruções um agente `Ask` personalizado que você pode usar em situações de pergunta/resposta e seis novas skills para casos específicos.
