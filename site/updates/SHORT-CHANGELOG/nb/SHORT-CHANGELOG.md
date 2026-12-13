# Kort endringslogg for AI-SDS

Beskriver kort forbedringene som gjøres i AI-SDS-instruksjonene eller på AI-SDS-nettstedet.

## 2026-12-13 — Ni spesialiserte subagenter og en orchestrator

- Agentsettet vokste fra én til elleve: en `orchestrator` som planlegger arbeid og delegerer, den skrivebeskyttede `ask`-agenten og ni spesialister.
- Nye subagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` og `tester`.
- Det engelske instruksjonssettet har nå de samme agentene som det tyrkiske, slik at begge språk leverer elleve agentfiler.
- Nettstedets katalog og dokumentasjon viser hver agent med modus og oppgave.

## 2026-12-12 — Nasjonalflagg lagt til i språkmenyen

- I språkvelgermenyen vises nå landets flagg foran hvert språknavn, for eksempel det tyrkiske flagget foran «Türkçe».
- Flaggene tegnes som innebygd vektorgrafikk i stedet for emoji, slik at de ser like ut på alle operativsystemer og nettlesere.
- Menyen ble gjort litt bredere slik at lange navn som «Português (Brasil)» ikke lenger blir kuttet.

## 2026-12-12 — AI-SDS GitHub-repositoriet er gjort mer minimalistisk, og en oppdateringsseksjon er lagt til

- AI-SDS GitHub-repositoriet ble delt inn i 2 mapper slik at instruksjonene og nettstedet holdes atskilt. (instructions/ og site/) Dette gjør det mer behagelig å jobbe med AI-SDS.
- Det ble lagt til en oppdateringsseksjon på AI-SDS-nettstedet, slik at det er lettere å følge forbedringene som gjøres både i AI-SDS-instruksjonene og på nettstedet.
- De visuelle feilene som oppstod på AI-SDS-nettstedet når man valgte et annet språk enn engelsk, og problemet med at navigasjonslinjen endret størrelse når man rullet ned, er rettet.

## 2026-12-08 — Raskere innlasting av språk

- Språkpakker lastes nå ned bare når de trengs i stedet for alle på én gang, slik at det første besøket blir lettere.
- Bytte av tema og språk ble gjort om, slik at grensesnittet ikke lenger hopper mens en oversettelse lastes.

## 2026-12-08 — 15 språk og en RSS-feed

- Nettstedets grensesnitt støtter nå 15 språk.
- En ny RSS-feed lar leserne følge bloggen fra hvilken som helst feedleser.

## 2026-12-07 — Bloggsøk og språkmeny

- Bloggen fikk nøkkelordssøk og taggfiltre.
- Det ble lagt til en rullegardinmeny for å velge grensesnittspråk.

## 2026-12-06 — Oversettelsesferdighet og engelske instruksjoner

- Ferdigheten `translation-specialist` ble lagt til for å oversette dokumenter.
- AI-SDS-instruksjonene er nå tilgjengelige på både engelsk og tyrkisk.

## 2026-12-05 — Bloggseksjon

- Bloggseksjonen ble lansert med sine første innlegg.

## 2026-12-03 — Nytt nettsted

- AI-SDS-nettstedet ble lansert med dokumentasjon, en katalog og installasjonsveiledninger.
- En tilpasset `Ask`-agent som du kan bruke i spørsmål/svar-situasjoner, og seks nye ferdigheter for spesifikke tilfeller ble lagt til instruksjonssettet.
