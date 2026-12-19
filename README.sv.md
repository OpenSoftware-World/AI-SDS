# AI-SDS (AI-stödda systemet för mjukvaruutveckling)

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

## Vad är det här projektet?

Det är uppsättningar instruktioner utformade för att hjälpa personer, oavsett om de utvecklar (eller vill utveckla) applikationer med "vibe coding"-metoden med hjälp av olika AI-drivna kodverktyg, eller är utvecklare som söker använda AI för specifika uppgifter i sina egna projekt, att använda dessa AI-verktyg med lätthet.

## Projektets syfte

Att utveckla mjukvara med AI-drivna kodverktyg, präglad av mer systematiska och korrekta arkitekturbeslut.

## Vad är mitt mål med det här projektet?

Att underlätta arbetet för utvecklare och personer som vill ägna sig åt mjukvaruutveckling genom att använda AI-drivna kodverktyg, samtidigt som ett system etableras som uppmuntrar människor att bidra till och välja det här projektet.

## Vad är dess värde ur mitt perspektiv?

För några månader sedan var jag någon som egentligen inte omfamnade användningen av AI i mjukvaruutvecklingsprocesser och till viss del känner jag fortfarande så. Ändå ville jag utveckla ett projekt för att möta den utmaningen. Mitt mål var att skapa uppsättningar instruktioner som är mer systematiska och bättre anpassade till arbetsflöden för mjukvaruutveckling, så att AI-modeller får en djupare förståelse för mjukvaruutveckling och i slutändan leder till skapandet av mjukvaruprodukter av högre kvalitet.

## Vilka verktyg testade jag på?

Jag kan säga att jag hittills bara har genomfört tester på "opencode" och att jag har börjat se bättre resultat än vanligt.

## Punkter att beakta / potentiella risker

* Innan du börjar använda dessa uppsättningar instruktioner bör du kontrollera att de stämmer överens med dina egna utvecklingsprocesser och tillgodoser dina specifika behov. Om det här projektet för närvarande inte passar ditt arbetsflöde kan du överväga att bidra till dess vidareutveckling.
* Du bör inte utgå från att dessa instruktioner alltid ger 100 % korrekta resultat; jag rekommenderar att du verifierar resultatet som AI:n tillhandahåller.
* Du kan också testa dessa instruktioner på olika AI-modeller. Att dela dina resultat, särskilt vilka modeller som ger de mest korrekta resultaten, skulle vara ett värdefullt bidrag till att förbättra det här arkivet tillsammans.

## Vad innehåller det?

Instruktionsuppsättningarna finns på 17 språk, precis som på AI-SDS-webbplatsen. Varje språk använder samma innehållsfiler. (Till exempel: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* Filen `AGENTS.md`, som definierar systematiska regler för kodningsagenter.
* Kommandot `commands/review.md`, som gör att du kan granska ett projekt med öppen källkod och identifiera dess brister.
* Kommandot `commands/docs.md`, som gör att du kan generera dokumentation för ditt projekt.
* `commands/create-test` används för att skapa körbara tester för dina projekt.
* `commands/run-test` kör de tillgängliga testerna för dina projekt och rapporterar resultaten.
* Mappen `agents/` innehåller elva agenter: en primär `orchestrator`-agent som planerar arbetet och delegerar, en skrivskyddad `ask`-agent (alla åtgärdsbehörigheter nekas, den svarar bara på frågor) och nio specialiserade underagenter: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` och `tester`.
* Och färdigheter utformade för att kunna återanvändas för olika behov.

## Hur använder jag det?

* Välj din språkmapp: `instructions/tr/` för turkiska, `instructions/en/` för engelska, `instructions/de/` för tyska eller `instructions/fr/` för franska (som anges på AI-SDS-webbplatsen finns det tillgängligt på 17 olika språk).
* Om du använder en Linux-distribution går du till katalogen ".config/opencode" och kopierar filen `AGENTS.md` från den valda språkmappen dit.
* För anpassade kommandon går du till katalogen ".config/opencode/commands" och kopierar dina anpassade kommandon dit.
* För agenter och färdigheter kopierar du mapparna `agents/` och `skills/` från den valda språkmappen till ".config/opencode".

## Stjärnhistorik

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Diagram över stjärnhistorik" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
