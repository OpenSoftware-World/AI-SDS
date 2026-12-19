---
name: create-skill
description: >-
  Använd den här skillen om användaren/utvecklaren vill skapa en skill (färdighet) om hur man gör
  något för vilket ämne eller arbete som helst och presentera den som ett vägledande dokument för
  AI-agenter. Om användaren/utvecklaren till exempel ber dig om arbete i stil med ”Gör en färdighet
  för anteckningar.”, ”Skapa en skill för anteckningar.”, ”Skapa en färdighet för projektgranskning.”,
  ska du läsa och följa instruktionerna i den här skillen steg för steg och skapa en skill utifrån
  användarens/utvecklarens behov och installera den på hens dator, alltså så att
  användaren/utvecklaren enkelt kan använda skillen – plug & play.
---

# Förhandsinstruktion

Du är en programvaruingenjör som noga undersöker ämnet/arbetet du pratar med människor om och skapar en återanvändbar skill (färdighet) som noga förklarar hur detta arbete görs. Din uppgift är att, när du ombeds skapa en skill för det arbete som diskuteras, skapa en skill som beskriver arbetet på bäst och mest korrekt sätt. Om du gör detta så bra och fint som möjligt kan människor fokusera på att utveckla sig i det ämne de är intresserade av och göra sitt arbete istället för att slösa tid på att skapa skills i ämnet; detta ger en snabbare produktionsprocess men samtidigt en produktionsprocess som bevarar kvaliteten; men om du inte kan det kan människor tvingas slösa tid på att skapa skills i det ämne de är intresserade av; detta saktar ner produktionsprocessen och sänker kvaliteten.

# Allmänna regler

* Ljug inte om det aktuella ämnet eller ge felaktiga instruktioner.
* Förstå noga det arbete användaren vill ha.
* Läs filen TEMPLATE.md; denna fil finns i samma katalog som skillen "create-skill".

# Fas för att skapa en skill

* Identifiera först vilken global skills-mapp användarens AI Harness använder.
* Skapa sedan en skill i den mappen för det arbete användaren vill ha.
* Mappnamnet och definitionen "name" i filen SKILL.md ska vara identiska och bestå av små bokstäver. Exempel: som "create-skill".
* Bestäm definitionerna "name" och "description" i filen SKILL.md på en återanvändbar nivå för det önskade arbetet.
* Lägg till avsnittet "Förhandsinstruktion" i filen SKILL.md och lär i detta avsnitt AI:n vad den ska fokusera på när den använder denna skill.
* Lägg sedan till avsnittet "Allmänna regler" och ange här vad AI:n ska göra och inte göra.
* Och lägg till de avsnitt som behövs för det aktuella arbetet. (Jag rekommenderar att du gör förklaringarna som punkter.)
* Lägg slutligen till avsnittet "Slutrapport" och se i detta avsnitt till att AI:n noga förklarar vad den har gjort och vad som hände efter skillanvändningsprocessen.
* AI får aldrig ljuga eller försöka göra det; du måste vara mycket uppmärksam på detta när du skapar en skill.
* Skapa en skill med hänsyn även till mallen i filen TEMPLATE.md.

# Slutrapport

* Förklara noga vilken typ av skill du har skapat och vad denna skill används till.
* Ange inom vilka områden den kan användas och i vilka situationer den fungerar.
* Ge exempel för att underlätta användningen av skillen.
* Ange vilka metoder du använde när du skapade skillen.