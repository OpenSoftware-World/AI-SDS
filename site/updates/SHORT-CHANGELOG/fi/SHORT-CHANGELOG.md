# AI-SDS:n lyhyt muutosloki

Kuvaa lyhyesti AI-SDS-ohjeisiin tai AI-SDS-verkkosivustoon tehdyt parannukset.

## 2026-12-13 — Yhdeksän erikoistunutta alaagenttia ja orchestrator

- Agenttijoukko kasvoi yhdestä yhteentoista: `orchestrator`, joka suunnittelee työn ja delegoi, vain luku -`ask`-agentti ja yhdeksän asiantuntijaa.
- Uudet alaagentit: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` ja `tester`.
- Englanninkielinen ohjekokoelma sisältää nyt samat agentit kuin turkinkielinen, joten molemmat kielet toimittavat yksitoista agenttitiedostoa.
- Verkkosivuston luettelo ja dokumentaatio listaavat jokaisen agentin tilan ja tehtävän.

## 2026-12-12 — Maiden liput lisätty kielivalikkoon

- Kielivalintavalikossa näkyy nyt maan lippu ennen jokaista kielen nimeä, esimerkiksi Turkin lippu ennen nimeä ”Türkçe”.
- Liput piirretään upotettuna vektorigrafiikkana emojin sijaan, joten ne näyttävät samalta kaikissa käyttöjärjestelmissä ja selaimissa.
- Valikkoa levennettiin hieman, jotta pitkät nimet kuten ”Português (Brasil)” eivät enää katkea.

## 2026-12-12 — AI-SDS:n GitHub-varasto muutettiin minimalistisemmaksi, päivitysosio lisättiin

- AI-SDS:n GitHub-varasto jaettiin kahteen kansioon, jotta ohjeet ja verkkosivusto ovat erillään. (instructions/ ja site/) Näin AI-SDS:n parissa työskentely on mukavampaa.
- AI-SDS-verkkosivustolle lisättiin päivitysosio, joten sekä AI-SDS-ohjeisiin että verkkosivustoon tehtyjä parannuksia on nyt helpompi seurata.
- Korjattiin AI-SDS-verkkosivustolla ilmenneet visuaaliset virheet, kun valittiin muu kieli kuin englanti, sekä ongelma, jossa navigaatiopalkin koko muuttui alaspäin vieritettäessä.

## 2026-12-08 — Nopeampi kielten lataus

- Kielipaketit ladataan nyt vain tarvittaessa sen sijaan, että ne ladattaisiin kaikki kerralla, joten ensikäynti on kevyempi.
- Teeman ja kielen vaihto uudistettiin, joten käyttöliittymä ei enää hyppää käännöksen latautuessa.

## 2026-12-08 — 15 kieltä ja RSS-syöte

- Verkkosivuston käyttöliittymä tukee nyt 15 kieltä.
- Uusi RSS-syöte antaa lukijoiden seurata blogia mistä tahansa syötteenlukijasta.

## 2026-12-07 — Blogihaku ja kielivalikko

- Blogi sai avainsanahaun ja tagisuodattimet.
- Käyttöliittymän kielen valintaan lisättiin pudotusvalikko.

## 2026-12-06 — Käännöstaito ja englanninkieliset ohjeet

- Asiakirjojen kääntämiseen lisättiin `translation-specialist`-taito.
- AI-SDS-ohjeet ovat nyt saatavilla sekä englanniksi että turkiksi.

## 2026-12-05 — Blogiosio

- Blogiosio julkaistiin ensimmäisten kirjoitustensa kanssa.

## 2026-12-03 — Uusi verkkosivusto

- AI-SDS-verkkosivusto julkaistiin dokumentaation, luettelon ja asennusohjeiden kanssa.
- Ohjeistoon lisättiin mukautettu `Ask`-agentti, jota voit käyttää kysymys/vastaus-tilanteissa, sekä kuusi uutta taitoa erityistapauksiin.
