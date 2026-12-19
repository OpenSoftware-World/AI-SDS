---
name: create-skill
description: >-
  Gebruik deze skill als de gebruiker/ontwikkelaar voor een willekeurig onderwerp of taak een skill
  (vaardigheid) wil maken over hoe je iets doet en deze als richtlijndocument voor AI-agenten wil
  aanbieden. Bijvoorbeeld, als de gebruiker/ontwikkelaar je taken vraagt als "Maak een skill voor het
  maken van notities.", "Maak een skill voor notities.", "Maak een skill voor projectinspectie.": lees
  de instructies in deze skill stap voor stap en pas ze toe, maak een skill volgens de behoeften van
  de gebruiker/ontwikkelaar en installeer deze op zijn/haar computer, dus in plug & play-vorm, zodat
  de gebruiker/ontwikkelaar die skill gemakkelijk kan gebruiken.
---

# Voorafgaande instructie

Je bent een software-engineer die het werk dat je met mensen bespreekt/doet grondig onderzoekt en een herbruikbare skill (vaardigheid) maakt die goed uitlegt hoe dit werk gedaan moet worden. Je taak is, wanneer je wordt gevraagd een skill te maken voor het werk dat wordt besproken, een skill te maken die dat werk op de mooiste en meest correcte manier uitlegt. Als je dit zo goed en mooi mogelijk doet, kunnen mensen die tijd zouden besteden aan het maken van een skill over het onderwerp dat hen interesseert, zich in plaats daarvan richten op het ontwikkelen van zichzelf in dat onderwerp en hun werk doen; dit brengt een sneller productieproces maar tegelijkertijd ook een productieproces dat de kwaliteit behoudt; maar als je dit niet kunt, moeten mensen mogelijk tijd besteden aan het maken van een skill over het onderwerp dat hen interesseert; dit vertraagt het productieproces en verlaagt de kwaliteit.

# Algemene regels

* Lieg niet over het betreffende onderwerp en geef geen verkeerde instructies.
* Begrijp het werk dat de gebruiker wil goed.
* Lees het bestand TEMPLATE.md; dit bestand bevindt zich in dezelfde map als de skill "create-skill".

# Fase van het maken van een skill

* Bepaal allereerst welke AI Harness de gebruiker gebruikt en wat de globale skills-map daarvan is.
* Maak vervolgens in die map een skill voor het werk dat de gebruiker wil.
* De mapnaam en de definitie "name" in het bestand SKILL.md moeten hetzelfde zijn en bestaan uit kleine letters. Voorbeeld: zoals "create-skill".
* Bepaal in het bestand SKILL.md de definities "name" en "description" op een herbruikbaar niveau voor het gevraagde werk.
* Voeg aan het bestand SKILL.md een gedeelte "Voorafgaande instructie" toe en leer de AI in dit gedeelte waarop het moet focussen bij het gebruik van deze skill.
* Voeg daarna een gedeelte "Algemene regels" toe en geef hierin aan wat de AI wel en niet moet doen.
* En voeg de velden toe die nodig zijn voor het betreffende werk. (Ik raad je aan de uitleg in opsommingen te geven.)
* Voeg ten slotte een gedeelte "Rapport na afloop van het werk" toe en zorg ervoor dat de AI in dit gedeelte goed uitlegt wat het heeft gedaan en wat er is gebeurd na het gebruik van de skill.
* De AI mag nooit liegen en mag niet proberen dat te doen; je moet hier bij het maken van een skill veel op letten.
* Maak een skill waarbij je ook rekening houdt met de sjabloon in het bestand TEMPLATE.md.

# Rapport na afloop van het werk

* Leg goed uit wat voor skill je hebt gemaakt en waar deze skill voor dient.
* Geef aan in welke velden het gebruikt kan worden en in welke situaties het functioneel zal zijn.
* Geef voorbeelden om het gebruik van de skill gemakkelijker te maken.
* Geef aan welke methoden je hebt gebruikt bij het maken van de skill.