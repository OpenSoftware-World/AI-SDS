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

Estes são conjuntos de instruções concebidos para ajudar as pessoas, quer estejam a desenvolver (ou a pretender desenvolver) aplicações utilizando a abordagem "vibe coding" com o auxílio de várias ferramentas de programação alimentadas por IA, quer sejam programadores que pretendem tirar partido da IA para tarefas específicas nos seus próprios projetos, a utilizar estas ferramentas de IA com facilidade.

## O propósito do projeto

O desenvolvimento de software utilizando ferramentas de programação alimentadas por IA, caracterizado por decisões arquiteturais mais sistemáticas e precisas.

## Qual é o meu objetivo para este projeto?

Facilitar o trabalho de programadores e de pessoas que pretendem dedicar-se ao desenvolvimento de software utilizando ferramentas de programação alimentadas por IA, estabelecendo ao mesmo tempo um sistema que incentive as pessoas a contribuir para este projeto e a escolhê-lo.

## Qual é o seu valor do meu ponto de vista?

Há alguns meses, eu era alguém que não abraçava realmente o uso da IA nos processos de desenvolvimento de software e, em certa medida, ainda me sinto assim. No entanto, quis desenvolver um projeto para enfrentar esse desafio. O meu objetivo era criar conjuntos de instruções mais sistemáticos e melhor alinhados com os fluxos de trabalho de desenvolvimento de software, ajudando os modelos de IA a obter uma compreensão mais profunda do desenvolvimento de software e, em última análise, levando à criação de produtos de software de maior qualidade.

## Em que ferramentas testei?

Posso dizer que, até à data, apenas realizei testes no "opencode" e comecei a ver melhores resultados do que o habitual.

## Pontos a considerar / riscos potenciais

* Antes de começar a utilizar estes conjuntos de instruções, verifique se estão alinhados com os seus próprios processos de desenvolvimento e se satisfazem as suas necessidades específicas. Se este projeto não se adequar atualmente ao seu fluxo de trabalho, poderá considerar contribuir para o seu desenvolvimento futuro.
* Não deve assumir que estas instruções produzirão sempre resultados 100 % precisos; recomendo que verifique a saída fornecida pela IA.
* Também pode testar estas instruções em diferentes modelos de IA. Partilhar as suas conclusões, especialmente sobre quais os modelos que produzem os resultados mais precisos, seria uma contribuição valiosa para melhorar este repositório em conjunto.

## O que inclui?

Os conjuntos de instruções estão disponíveis em 17 idiomas, tal como no site da AI-SDS. Cada idioma utiliza os mesmos ficheiros de conteúdo. (Por exemplo: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* O ficheiro `AGENTS.md`, que define regras sistemáticas para agentes de programação.
* O comando `commands/review.md`, que lhe permite examinar um projeto de código aberto e identificar as suas falhas.
* O comando `commands/docs.md`, que lhe permite gerar documentação para o seu projeto.
* O comando `commands/create-test` é utilizado para criar testes executáveis para os seus projetos.
* `commands/run-test` executa os testes disponíveis para os seus projetos e comunica os resultados.
* A pasta `agents/` inclui onze agentes: um agente principal `orchestrator` que planeia o trabalho e delega, um agente `ask` apenas de leitura (todas as permissões de ação negadas, responde apenas a perguntas) e nove subagentes especializados: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
* E competências concebidas para serem reutilizáveis para várias necessidades.

## Como o utilizo?

* Escolha a sua pasta de idioma: `instructions/tr/` para turco, `instructions/en/` para inglês, `instructions/de/` para alemão ou `instructions/fr/` para francês (como indicado no site da AI-SDS, está disponível em 17 idiomas diferentes).
* Se estiver a utilizar uma distribuição Linux, navegue até ao diretório ".config/opencode" e copie para lá o ficheiro `AGENTS.md` da pasta de idioma escolhida.
* Para comandos personalizados, navegue até ao diretório ".config/opencode/commands" e copie para lá os seus comandos personalizados.
* Para agentes e competências, copie as pastas `agents/` e `skills/` da pasta de idioma escolhida para ".config/opencode".

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Gráfico do histórico de estrelas" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
