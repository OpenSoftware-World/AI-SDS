# AI-SDS (AI-drevet softwareudviklingssystem)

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

## Hvad er dette projekt?

Det er sæt af instruktioner designet til at hjælpe personer, hvad enten de udvikler (eller ønsker at udvikle) applikationer ved hjælp af "vibe coding"-tilgangen med hjælp fra forskellige AI-drevne kodningsværktøjer, eller er udviklere, der søger at udnytte AI til specifikke opgaver i deres egne projekter, med nemt at bruge disse AI-værktøjer.

## Projektets formål

Udvikling af software ved hjælp af AI-drevne kodningsværktøjer, kendetegnet ved mere systematiske og præcise arkitekturbeslutninger.

## Hvad er mit mål med dette projekt?

At lette arbejdet for udviklere og personer, der ønsker at beskæftige sig med softwareudvikling ved at bruge AI-drevne kodningsværktøjer, samtidig med at der etableres et system, der tilskynder folk til at bidrage til og vælge dette projekt.

## Hvad er dets værdi fra mit perspektiv?

For et par måneder siden var jeg en person, der ikke rigtig omfavnede brugen af AI i softwareudviklingsprocesser, og til en vis grad føler jeg stadig sådan. Ikke desto mindre ønskede jeg at udvikle et projekt for at tackle denne udfordring. Mit mål var at skabe sæt af instruktioner, der er mere systematiske og bedre tilpasset softwareudviklingsarbejdsgange, hvilket hjælper AI-modeller med at få en dybere forståelse af softwareudvikling og i sidste ende fører til skabelsen af softwareprodukter af højere kvalitet.

## Hvilke værktøjer testede jeg på?

Jeg kan sige, at jeg indtil videre kun har udført tests på "opencode", og jeg er begyndt at se bedre resultater end sædvanligt.

## Punkter at overveje / potentielle risici

* Før du begynder at bruge disse sæt af instruktioner, skal du kontrollere, om de stemmer overens med dine egne udviklingsprocesser og opfylder dine specifikke behov. Hvis dette projekt i øjeblikket ikke passer til din arbejdsgang, kan du overveje at bidrage til dets videre udvikling.
* Du bør ikke antage, at disse instruktioner altid giver 100 % nøjagtige resultater; jeg anbefaler at verificere det output, som AI'en leverer.
* Du kan også teste disse instruktioner på forskellige AI-modeller. Det ville være et værdifuldt bidrag til at forbedre dette arkiv sammen at dele dine resultater, især hvilke modeller der producerer de mest nøjagtige resultater.

## Hvad indeholder det?

Instruktionssættene findes på 17 sprog, ligesom på AI-SDS-webstedet. Hvert sprog bruger de samme indholdsfiler. (For eksempel: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/` osv.)

* Filen `AGENTS.md`, som definerer systematiske regler for kodningsagenter.
* Kommandoen `commands/review.md`, som giver dig mulighed for at undersøge et open source-projekt og identificere dets mangler.
* Kommandoen `commands/docs.md`, som gør det muligt for dig at generere dokumentation til dit projekt.
* `commands/create-test` bruges til at oprette kørbare tests til dine projekter.
* `commands/run-test` kører de tilgængelige tests til dine projekter og rapporterer resultaterne.
* Mappen `agents/` indeholder elleve agenter: én primær `orchestrator`-agent, der planlægger arbejde og delegerer, én skrivebeskyttet `ask`-agent (alle handlingstilladelser afvist, den besvarer kun spørgsmål), og ni specialiserede underagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` og `tester`.
* Og færdigheder designet til at kunne genbruges til forskellige behov.

## Hvordan bruger jeg det?

* Vælg din sprogmappe: `instructions/tr/` til tyrkisk, `instructions/en/` til engelsk, `instructions/de/` til tysk eller `instructions/fr/` til fransk (som nævnt på AI-SDS-webstedet er det tilgængeligt på 17 forskellige sprog).
* Hvis du bruger en Linux-distribution, skal du gå til mappen ".config/opencode" og kopiere filen `AGENTS.md` fra den valgte sprogmappe dertil.
* For brugerdefinerede kommandoer skal du gå til mappen ".config/opencode/commands" og kopiere dine brugerdefinerede kommandoer dertil.
* For agenter og færdigheder skal du kopiere mapperne `agents/` og `skills/` fra den valgte sprogmappe til ".config/opencode".

## Stjernehistorik

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Stjernehistorik-diagram" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
