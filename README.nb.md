# AI-SDS (KI-drevet programvareutviklingssystem)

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

## Hva er dette prosjektet?

Dette er sett med instruksjoner utformet for å hjelpe personer, enten de utvikler (eller ønsker å utvikle) applikasjoner ved hjelp av "vibe coding"-tilnærmingen med hjelp av ulike KI-drevne kodeverktøy, eller er utviklere som ønsker å utnytte KI til spesifikke oppgaver i egne prosjekter, til å bruke disse KI-verktøyene med letthet.

## Formålet med prosjektet

Utvikling av programvare ved hjelp av KI-drevne kodeverktøy, preget av mer systematiske og nøyaktige arkitekturbeslutninger.

## Hva er mitt mål med dette prosjektet?

Å lette arbeidet for utviklere og personer som ønsker å engasjere seg i programvareutvikling ved å bruke KI-drevne kodeverktøy, samtidig som det etableres et system som oppmuntrer folk til å bidra til og velge dette prosjektet.

## Hva er verdien fra mitt perspektiv?

For noen måneder siden var jeg en person som egentlig ikke omfavnet bruken av KI i programvareutviklingsprosesser, og til en viss grad føler jeg fortsatt det. Likevel ønsket jeg å utvikle et prosjekt for å håndtere denne utfordringen. Målet mitt var å lage sett med instruksjoner som er mer systematiske og bedre tilpasset arbeidsflyter for programvareutvikling, noe som hjelper KI-modeller med å få en dypere forståelse av programvareutvikling og til slutt fører til opprettelsen av programvareprodukter av høyere kvalitet.

## Hvilke verktøy testet jeg på?

Jeg kan si at jeg så langt bare har gjennomført tester på "opencode", og jeg har begynt å se bedre resultater enn vanlig.

## Punkter å vurdere / potensielle risikoer

* Før du begynner å bruke disse settene med instruksjoner, må du kontrollere om de stemmer overens med dine egne utviklingsprosesser og oppfyller dine spesifikke behov. Hvis dette prosjektet for øyeblikket ikke passer arbeidsflyten din, kan du vurdere å bidra til videre utvikling av det.
* Du bør ikke anta at disse instruksjonene alltid gir 100 % nøyaktige resultater; jeg anbefaler å verifisere utdataene som KI-en gir.
* Du kan også teste disse instruksjonene på forskjellige KI-modeller. Å dele funnene dine, spesielt hvilke modeller som gir de mest nøyaktige resultatene, ville være et verdifullt bidrag til å forbedre dette repositoriet sammen.

## Hva inneholder det?

Instruksjonssettene er tilgjengelige på 17 språk, akkurat som på AI-SDS-nettstedet. Hvert språk bruker de samme innholdsfilene. (For eksempel: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* Filen `AGENTS.md`, som definerer systematiske regler for kodeagenter.
* Kommandoen `commands/review.md`, som lar deg undersøke et åpen kildekode-prosjekt og identifisere manglene.
* Kommandoen `commands/docs.md`, som gjør det mulig for deg å generere dokumentasjon for prosjektet ditt.
* `commands/create-test` brukes til å lage kjørbare tester for prosjektene dine.
* `commands/run-test` kjører de tilgjengelige testene for prosjektene dine og rapporterer resultatene.
* Mappen `agents/` inneholder elleve agenter: én primær `orchestrator`-agent som planlegger arbeid og delegerer, én skrivebeskyttet `ask`-agent (alle handlingstillatelser avslått, den svarer bare på spørsmål) og ni spesialiserte underagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` og `tester`.
* Og ferdigheter utformet for å kunne gjenbrukes til ulike behov.

## Hvordan bruker jeg det?

* Velg språkmappen din: `instructions/tr/` for tyrkisk, `instructions/en/` for engelsk, `instructions/de/` for tysk eller `instructions/fr/` for fransk (som nevnt på AI-SDS-nettstedet er det tilgjengelig på 17 forskjellige språk).
* Hvis du bruker en Linux-distribusjon, gå til katalogen ".config/opencode" og kopier `AGENTS.md`-filen fra den valgte språkmappen dit.
* For egendefinerte kommandoer, gå til katalogen ".config/opencode/commands" og kopier dine egendefinerte kommandoer dit.
* For agenter og ferdigheter, kopier mappene `agents/` og `skills/` fra den valgte språkmappen til ".config/opencode".

## Stjernehistorikk

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Stjernehistorikk-diagram" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
