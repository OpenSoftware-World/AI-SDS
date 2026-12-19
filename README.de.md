# AI-SDS (KI-gestütztes Softwareentwicklungssystem)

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

## Was ist dieses Projekt?

Dabei handelt es sich um Anleitungssätze, die Menschen dabei helfen sollen, entweder Anwendungen mit dem Ansatz „Vibe Coding“ mithilfe verschiedener KI-gestützter Programmierwerkzeuge zu entwickeln (oder entwickeln zu wollen) oder als Entwickler KI für bestimmte Aufgaben in ihren eigenen Projekten zu nutzen – und diese KI-Werkzeuge mühelos einzusetzen.

## Der Zweck des Projekts

Die Softwareentwicklung mit KI-gestützten Programmierwerkzeugen, geprägt von systematischeren und genaueren Architekturentscheidungen.

## Was ist mein Ziel mit diesem Projekt?

Die Arbeit von Entwicklern und Personen zu erleichtern, die mit KI-gestützten Programmierwerkzeugen Software entwickeln möchten, und zugleich ein System zu schaffen, das Menschen dazu ermutigt, zu diesem Projekt beizutragen und es zu wählen.

## Welchen Wert hat es aus meiner Sicht?

Vor einigen Monaten gehörte ich zu den Menschen, die den Einsatz von KI in der Softwareentwicklung nicht wirklich befürwortet haben, und bis zu einem gewissen Grad fühle ich immer noch so. Nichtsdestotrotz wollte ich ein Projekt entwickeln, um diese Herausforderung anzugehen. Mein Ziel war es, Anleitungssätze zu schaffen, die systematischer und besser auf Softwareentwicklungs-Workflows abgestimmt sind, damit KI-Modelle ein tieferes Verständnis für Softwareentwicklung entwickeln und letztlich qualitativ hochwertigere Softwareprodukte entstehen.

## Mit welchen Werkzeugen habe ich getestet?

Ich kann sagen, dass ich bisher nur Tests mit „opencode“ durchgeführt habe und begonnen habe, bessere Ergebnisse als üblich zu sehen.

## Zu beachtende Punkte / mögliche Risiken

* Bevor Sie diese Anleitungssätze verwenden, prüfen Sie bitte, ob sie zu Ihren eigenen Entwicklungsprozessen passen und Ihren spezifischen Anforderungen entsprechen. Wenn dieses Projekt derzeit nicht zu Ihrem Workflow passt, könnten Sie in Erwägung ziehen, zu seiner Weiterentwicklung beizutragen.
* Sie sollten nicht davon ausgehen, dass diese Anleitungen immer 100 % genaue Ergebnisse liefern; ich empfehle, die von der KI bereitgestellten Ausgaben zu überprüfen.
* Sie können diese Anleitungen auch mit verschiedenen KI-Modellen testen. Ihre Erkenntnisse dazu, welche Modelle die genauesten Ergebnisse liefern, wären ein wertvoller Beitrag zur gemeinsamen Verbesserung dieses Repositorys.

## Was beinhaltet es?

Die Anleitungssätze sind in 17 Sprachen verfügbar, genau wie auf der AI-SDS-Website. Jede Sprache verwendet dieselben Inhaltsdateien. (Zum Beispiel: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/` usw.)

* Die Datei `AGENTS.md`, die systematische Regeln für Coding-Agenten definiert.
* Der Befehl `commands/review.md`, mit dem Sie ein Open-Source-Projekt untersuchen und seine Mängel identifizieren können.
* Der Befehl `commands/docs.md`, mit dem Sie Dokumentation für Ihr Projekt erstellen können.
* `commands/create-test` wird verwendet, um ausführbare Tests für Ihre Projekte zu erstellen.
* `commands/run-test` führt die verfügbaren Tests für Ihre Projekte aus und meldet die Ergebnisse.
* Der Ordner `agents/` enthält elf Agenten: einen primären `orchestrator`-Agenten, der Arbeit plant und delegiert, einen schreibgeschützten `ask`-Agenten (alle Aktionsberechtigungen verweigert, er beantwortet nur Fragen) und neun spezialisierte Subagenten: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` und `tester`.
* Und Skills, die für verschiedene Bedürfnisse wiederverwendbar gestaltet sind.

## Wie verwende ich es?

* Wählen Sie Ihren Sprachordner: `instructions/tr/` für Türkisch, `instructions/en/` für Englisch, `instructions/de/` für Deutsch oder `instructions/fr/` für Französisch (wie auf der AI-SDS-Website angegeben, ist es in 17 verschiedenen Sprachen verfügbar).
* Wenn Sie eine Linux-Distribution verwenden, navigieren Sie zum Verzeichnis „.config/opencode“ und kopieren Sie die Datei `AGENTS.md` aus dem gewählten Sprachordner dorthin.
* Navigieren Sie für benutzerdefinierte Befehle zum Verzeichnis „.config/opencode/commands“ und kopieren Sie Ihre benutzerdefinierten Befehle dorthin.
* Kopieren Sie für Agenten und Skills die Ordner `agents/` und `skills/` aus dem gewählten Sprachordner nach „.config/opencode“.

## Sternenverlauf

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Sternenverlauf-Diagramm" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
