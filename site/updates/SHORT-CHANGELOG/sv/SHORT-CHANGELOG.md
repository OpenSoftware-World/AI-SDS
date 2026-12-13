# Kort ändringslogg för AI-SDS

Beskriver kort förbättringarna som görs i AI-SDS-instruktionerna eller på AI-SDS-webbplatsen.

## 2026-12-13 — Nio specialiserade subagenter och en orchestrator

- Agentuppsättningen växte från en till elva: en `orchestrator` som planerar arbetet och delegerar, den skrivskyddade agenten `ask` och nio specialister.
- Nya subagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` och `tester`.
- Den engelska instruktionsuppsättningen innehåller nu samma agenter som den turkiska, så båda språken levererar elva agentfiler.
- Webbplatsens katalog och dokumentationen listar varje agent med dess läge och uppgift.

## 2026-12-12 — Landsflaggor har lagts till i språkmenyn

- I språkvalsmenyn visas nu landets flagga före varje språknamn, till exempel den turkiska flaggan före ”Türkçe”.
- Flaggorna ritas som inbäddad vektorgrafik i stället för emoji, så att de ser likadana ut på alla operativsystem och webbläsare.
- Menyn gjordes något bredare så att långa namn som ”Português (Brasil)” inte längre klipps av.

## 2026-12-12 — AI-SDS GitHub-förråd gjordes mer minimalistiskt och en uppdateringssektion lades till

- AI-SDS GitHub-förrådet delades upp i 2 mappar så att instruktionerna och webbplatsen hålls åtskilda. (instructions/ och site/) Det gör det bekvämare att arbeta med AI-SDS.
- En uppdateringssektion lades till på AI-SDS-webbplatsen, så det är nu lättare att följa förbättringarna som görs både i AI-SDS-instruktionerna och på webbplatsen.
- De visuella fel som uppstod på AI-SDS-webbplatsen när man valde ett annat språk än engelska, och problemet med att navigeringsfältets storlek ändrades när man scrollade ned, har åtgärdats.

## 2026-12-08 — Snabbare språkinläsning

- Språkpaket laddas nu bara ned när de behövs i stället för alla på en gång, så det första besöket blir lättare.
- Byte av tema och språk gjordes om så att gränssnittet inte längre hoppar medan en översättning laddas.

## 2026-12-08 — 15 språk och ett RSS-flöde

- Webbplatsens gränssnitt stöder nu 15 språk.
- Ett nytt RSS-flöde låter läsare följa bloggen från vilken flödesläsare som helst.

## 2026-12-07 — Bloggsökning och språkmeny

- Bloggen fick sökning på nyckelord och taggfilter.
- En rullgardinsmeny lades till för att välja gränssnittsspråk.

## 2026-12-06 — Översättningsfärdighet och engelska instruktioner

- Färdigheten `translation-specialist` lades till för att översätta dokument.
- AI-SDS-instruktionerna finns nu på både engelska och turkiska.

## 2026-12-05 — Bloggsektion

- Bloggsektionen lanserades med sina första inlägg.

## 2026-12-03 — Ny webbplats

- AI-SDS-webbplatsen lanserades med dokumentation, en katalog och installationsguider.
- En anpassad `Ask`-agent som du kan använda i fråga/svar-situationer och sex nya färdigheter för specifika fall lades till i instruktionsuppsättningen.
