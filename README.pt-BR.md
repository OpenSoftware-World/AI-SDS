# AI-SDS (Sistema de Desenvolvimento de Software com IA)

[English](README.md) |
[Türkçe](README.tr.md) |
[Deutsch](README.de.md) |
[Español](README.es.md) |
[Français](README.fr.md) |
[Italiano](README.it.md) |
[Svenska](README.sv.md) |
[Nederlands](README.nl.md) |
[Dansk](README.da.md) |
[Suomi](README.fi.md) |
[Gaeilge](README.ga.md) |
[Norsk bokmål](README.nb.md) |
[Português](README.pt.md) |
[Português (Brasil)](README.pt-BR.md) |
[日本語](README.ja.md) |
[한국어](README.ko.md) |
[简体中文](README.zh-CN.md)

## O que é este projeto?

Estes são conjuntos de instruções projetados para ajudar pessoas, seja você alguém que está desenvolvendo (ou deseja desenvolver) aplicações usando a abordagem "vibe coding" com o auxílio de diversas ferramentas de programação impulsionadas por IA, ou um desenvolvedor que busca aproveitar a IA para tarefas específicas em seus próprios projetos, a usar essas ferramentas de IA com facilidade.

## O propósito do projeto

O desenvolvimento de software usando ferramentas de programação impulsionadas por IA, caracterizado por decisões de arquitetura mais sistemáticas e precisas.

## Qual é o meu objetivo com este projeto?

Facilitar o trabalho de desenvolvedores e pessoas que desejam se envolver no desenvolvimento de software usando ferramentas de programação impulsionadas por IA, ao mesmo tempo que estabelece um sistema que incentiva as pessoas a contribuir com este projeto e escolhê-lo.

## Qual é o seu valor da minha perspectiva?

Há alguns meses, eu era alguém que não abraçava realmente o uso de IA nos processos de desenvolvimento de software e, em certa medida, ainda me sinto assim. Ainda assim, quis desenvolver um projeto para enfrentar esse desafio. Meu objetivo era criar conjuntos de instruções mais sistemáticos e mais alinhados aos fluxos de trabalho de desenvolvimento de software, ajudando os modelos de IA a obter uma compreensão mais profunda do desenvolvimento de software e, em última análise, levando à criação de produtos de software de maior qualidade.

## Em quais ferramentas eu testei?

Posso dizer que, até agora, realizei testes apenas no "opencode" e comecei a ver resultados melhores do que o habitual.

## Pontos a considerar / riscos potenciais

* Antes de começar a usar estes conjuntos de instruções, verifique se eles estão alinhados com seus próprios processos de desenvolvimento e atendem às suas necessidades específicas. Se este projeto não se adequar ao seu fluxo de trabalho no momento, você pode considerar contribuir com o seu desenvolvimento futuro.
* Você não deve presumir que estas instruções sempre produzirão resultados 100% precisos; recomendo verificar a saída fornecida pela IA.
* Você também pode testar estas instruções em diferentes modelos de IA. Compartilhar suas descobertas, especialmente quais modelos produzem os resultados mais precisos, seria uma contribuição valiosa para melhorar este repositório em conjunto.

## O que inclui?

Os conjuntos de instruções estão disponíveis em 17 idiomas, assim como no site da AI-SDS. Cada idioma usa os mesmos arquivos de conteúdo. (Por exemplo: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* O arquivo `AGENTS.md`, que define regras sistemáticas para agentes de programação.
* O comando `commands/review.md`, que permite examinar um projeto de código aberto e identificar suas deficiências.
* O comando `commands/docs.md`, que permite gerar documentação para o seu projeto.
* O comando `commands/create-test` é usado para criar testes executáveis para os seus projetos.
* `commands/run-test` executa os testes disponíveis para os seus projetos e relata os resultados.
* A pasta `agents/` inclui onze agentes: um agente principal `orchestrator` que planeja o trabalho e delega, um agente `ask` somente leitura (todas as permissões de ação negadas, ele só responde a perguntas) e nove subagentes especializados: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
* E habilidades projetadas para serem reutilizáveis para diversas necessidades.

## Como eu uso?

* Escolha sua pasta de idioma: `instructions/tr/` para turco, `instructions/en/` para inglês, `instructions/de/` para alemão ou `instructions/fr/` para francês (como observado no site da AI-SDS, está disponível em 17 idiomas diferentes).
* Se você estiver usando uma distribuição Linux, navegue até o diretório ".config/opencode" e copie o arquivo `AGENTS.md` da pasta de idioma escolhida para lá.
* Para comandos personalizados, navegue até o diretório ".config/opencode/commands" e copie seus comandos personalizados para lá.
* Para agentes e habilidades, copie as pastas `agents/` e `skills/` da pasta de idioma escolhida para ".config/opencode".

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Gráfico do histórico de estrelas" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
