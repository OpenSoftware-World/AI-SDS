# Korte changelog van AI-SDS

Beschrijft kort de verbeteringen aan de AI-SDS-instructies of aan de AI-SDS-website.

## 2026-12-13 — Negen gespecialiseerde subagents en een orchestrator

- De agentset groeide van één naar elf: een `orchestrator` die het werk plant en delegeert, de alleen-lezen `ask`-agent en negen specialisten.
- Nieuwe subagents: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` en `tester`.
- De Engelse instructieset bevat nu dezelfde agents als de Turkse, dus beide talen leveren elf agentbestanden.
- De catalogus van de website en de documentatie vermelden elke agent met zijn modus en taak.

## 2026-12-12 — Landsvlaggen toegevoegd aan het taalkeuzemenu

- In het taalkeuzemenu staat nu de vlag van het land vóór elke taalnaam, bijvoorbeeld de Turkse vlag vóór ‘Türkçe’.
- De vlaggen worden getekend als inline vectorgrafiek in plaats van emoji, zodat ze er op elk besturingssysteem en in elke browser hetzelfde uitzien.
- Het menu is iets breder gemaakt zodat lange namen zoals ‘Português (Brasil)’ niet meer worden afgekapt.

## 2026-12-12 — AI-SDS GitHub-repository minimaler gemaakt, updates-sectie toegevoegd

- De AI-SDS GitHub-repository is opgesplitst in 2 mappen zodat de instructies en de website gescheiden blijven. (instructions/ en site/) Hierdoor is het prettiger werken aan AI-SDS.
- Aan de AI-SDS-website is een updates-sectie toegevoegd, zodat verbeteringen aan zowel de AI-SDS-instructies als de website gemakkelijker te volgen zijn.
- De visuele fouten die op de AI-SDS-website verschenen bij het kiezen van een andere taal dan Engels, en het probleem dat de navigatiebalk van grootte veranderde bij het naar beneden scrollen, zijn opgelost.

## 2026-12-08 — Sneller talen laden

- Taalpakketten worden nu alleen gedownload wanneer ze nodig zijn in plaats van allemaal tegelijk, waardoor het eerste bezoek lichter is.
- Het wisselen van thema en taal is herwerkt, zodat de interface niet meer verspringt terwijl een vertaling wordt geladen.

## 2026-12-08 — 15 talen en een RSS-feed

- De interface van de website ondersteunt nu 15 talen.
- Een nieuwe RSS-feed laat lezers de blog volgen vanuit elke feedlezer.

## 2026-12-07 — Blogzoeken en taalkeuzemenu

- De blog kreeg zoeken op trefwoord en tagfilters.
- Er is een vervolgkeuzemenu toegevoegd om de interfacetaal te kiezen.

## 2026-12-06 — Vertaalvaardigheid en Engelse instructies

- De vaardigheid `translation-specialist` is toegevoegd voor het vertalen van documenten.
- De AI-SDS-instructies zijn nu beschikbaar in zowel het Engels als het Turks.

## 2026-12-05 — Blogsectie

- De blogsectie is gelanceerd met de eerste berichten.

## 2026-12-03 — Nieuwe website

- De AI-SDS-website is gelanceerd met documentatie, een catalogus en installatiehandleidingen.
- Een aangepaste `Ask`-agent die je kunt gebruiken voor vraag-/antwoordsituaties en zes nieuwe vaardigheden voor specifieke gevallen zijn toegevoegd aan de instructieset.
