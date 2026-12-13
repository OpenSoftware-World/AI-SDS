# Kort changelog for AI-SDS

Beskriver kort forbedringerne af AI-SDS-instruktionerne eller AI-SDS-webstedet.

## 2026-12-13 — Ni specialiserede underagenter og en orchestrator

- Agentsættet voksede fra én til elleve: en `orchestrator`, der planlægger arbejdet og delegerer, den skrivebeskyttede `ask`-agent og ni specialister.
- Nye underagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` og `tester`.
- Det engelske instruktionssæt indeholder nu de samme agenter som det tyrkiske, så begge sprog leverer elleve agentfiler.
- Webstedets katalog og dokumentation viser hver agent med dens tilstand og opgave.

## 2026-12-12 — Landets flag tilføjet til sprogmenuen

- I sprogvalgmenuen vises nu landets flag foran hvert sprognavn, for eksempel det tyrkiske flag foran “Türkçe”.
- Flagene tegnes som indlejret vektorgrafik i stedet for emoji, så de ser ens ud på alle styresystemer og browsere.
- Menuen er gjort lidt bredere, så lange navne som “Português (Brasil)” ikke længere bliver afkortet.

## 2026-12-12 — AI-SDS GitHub-repositoriet er gjort mere minimalistisk, og en opdateringssektion er tilføjet

- AI-SDS GitHub-repositoriet blev opdelt i 2 mapper, så instruktionerne og webstedet holdes adskilt. (instructions/ og site/) Det gør det mere behageligt at arbejde på AI-SDS.
- Der blev tilføjet en opdateringssektion på AI-SDS-webstedet, så det nu er lettere at følge forbedringerne af både AI-SDS-instruktionerne og webstedet.
- De visuelle fejl, der opstod på AI-SDS-webstedet, når man valgte et andet sprog end engelsk, samt problemet med, at navigationslinjens størrelse ændrede sig, når man rullede ned, er blevet rettet.

## 2026-12-08 — Hurtigere sprogindlæsning

- Sprogpakker downloades nu kun, når de er nødvendige, i stedet for alle på én gang, så det første besøg er lettere.
- Tema- og sprogskift er blevet omarbejdet, så grænsefladen ikke længere hopper, mens en oversættelse indlæses.

## 2026-12-08 — 15 sprog og et RSS-feed

- Webstedets grænseflade understøtter nu 15 sprog.
- Et nyt RSS-feed giver læserne mulighed for at følge bloggen fra enhver feed-læser.

## 2026-12-07 — Blogsøgning og sprogmenu

- Bloggen har fået søgning på nøgleord og tagfiltre.
- Der er tilføjet en rullemenu til at vælge grænsefladesproget.

## 2026-12-06 — Oversættelses-skill og engelske instruktioner

- `translation-specialist`-skillen er tilføjet til oversættelse af dokumenter.
- AI-SDS-instruktionerne er nu tilgængelige på både engelsk og tyrkisk.

## 2026-12-05 — Blogsektion

- Blogsektionen blev lanceret med sine første indlæg.

## 2026-12-03 — Nyt websted

- AI-SDS-webstedet blev lanceret med dokumentation, et katalog og installationsvejledninger.
- En tilpasset `Ask`-agent, som du kan bruge i spørgsmål/svar-situationer, og seks nye skills til specifikke tilfælde blev føjet til instruktionssættet.
