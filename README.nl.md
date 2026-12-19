# AI-SDS (AI-ondersteund softwareontwikkelingssysteem)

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

## Wat is dit project?

Dit zijn reeksen instructies die zijn ontworpen om mensen te helpen, of ze nu applicaties ontwikkelen (of willen ontwikkelen) met de "vibe coding"-aanpak met behulp van verschillende AI-aangedreven codeertools, of ontwikkelaars zijn die AI willen inzetten voor specifieke taken binnen hun eigen projecten, om deze AI-tools met gemak te gebruiken.

## Het doel van het project

Het ontwikkelen van software met AI-aangedreven codeertools, gekenmerkt door systematischere en nauwkeurigere architectuurbeslissingen.

## Wat is mijn doel met dit project?

Het vergemakkelijken van het werk van ontwikkelaars en mensen die zich met softwareontwikkeling willen bezighouden door AI-aangedreven codeertools te gebruiken, terwijl tegelijkertijd een systeem wordt opgezet dat mensen aanmoedigt om aan dit project bij te dragen en voor dit project te kiezen.

## Wat is de waarde ervan vanuit mijn perspectief?

Een paar maanden geleden was ik iemand die het gebruik van AI in softwareontwikkelingsprocessen niet echt omarmde, en tot op zekere hoogte voel ik dat nog steeds. Desalniettemin wilde ik een project ontwikkelen om deze uitdaging aan te pakken. Mijn doel was om reeksen instructies te creëren die systematischer en beter afgestemd zijn op softwareontwikkelingsworkflows, die AI-modellen helpen een dieper begrip van softwareontwikkeling te krijgen en uiteindelijk leiden tot het creëren van softwareproducten van hogere kwaliteit.

## Op welke tools heb ik getest?

Ik kan zeggen dat ik tot nu toe alleen tests heb uitgevoerd op "opencode" en dat ik betere resultaten dan gewoonlijk ben gaan zien.

## Punten om rekening mee te houden / mogelijke risico's

* Controleer voordat u deze reeksen instructies gaat gebruiken of ze aansluiten bij uw eigen ontwikkelingsprocessen en voldoen aan uw specifieke behoeften. Als dit project momenteel niet bij uw workflow past, kunt u overwegen bij te dragen aan de verdere ontwikkeling ervan.
* U moet niet aannemen dat deze instructies altijd 100% nauwkeurige resultaten opleveren; ik raad u aan de door de AI geleverde uitvoer te verifiëren.
* U kunt deze instructies ook testen op verschillende AI-modellen. Het delen van uw bevindingen, met name welke modellen de meest nauwkeurige resultaten opleveren, zou een waardevolle bijdrage zijn aan het samen verbeteren van deze repository.

## Wat bevat het?

De instructiesets zijn beschikbaar in 17 talen, precies zoals op de AI-SDS-website. Elke taal gebruikt dezelfde inhoudsbestanden. (Bijvoorbeeld: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, enz.)

* Het bestand `AGENTS.md`, dat systematische regels voor codeeragents definieert.
* De opdracht `commands/review.md`, waarmee u een open-sourceproject kunt onderzoeken en de tekortkomingen ervan kunt identificeren.
* De opdracht `commands/docs.md`, waarmee u documentatie voor uw project kunt genereren.
* `commands/create-test` wordt gebruikt om uitvoerbare tests voor uw projecten te maken.
* `commands/run-test` voert de beschikbare tests voor uw projecten uit en rapporteert de resultaten.
* De map `agents/` bevat elf agents: één primaire `orchestrator`-agent die werk plant en delegeert, één `ask`-agent met alleen-lezenrechten (alle actiemachtigingen geweigerd, deze beantwoordt alleen vragen) en negen gespecialiseerde subagents: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` en `tester`.
* En skills die zijn ontworpen om herbruikbaar te zijn voor verschillende behoeften.

## Hoe gebruik ik het?

* Kies uw taalmap: `instructions/tr/` voor Turks, `instructions/en/` voor Engels, `instructions/de/` voor Duits of `instructions/fr/` voor Frans (zoals vermeld op de AI-SDS-website is het beschikbaar in 17 verschillende talen).
* Als u een Linux-distributie gebruikt, ga dan naar de map ".config/opencode" en kopieer daar het bestand `AGENTS.md` uit de gekozen taalmap naartoe.
* Ga voor aangepaste opdrachten naar de map ".config/opencode/commands" en kopieer uw aangepaste opdrachten daar naartoe.
* Kopieer voor agents en skills de mappen `agents/` en `skills/` uit de gekozen taalmap naar ".config/opencode".

## Sterrengeschiedenis

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Grafiek van sterrengeschiedenis" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
