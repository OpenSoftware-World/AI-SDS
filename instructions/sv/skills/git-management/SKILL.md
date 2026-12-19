---
name: git-management
description: >-
  Använd den här skillen när användaren/utvecklaren vill att du committar ett projekt eller en del av
  det aktuella projektet med git i ett projekt eller vid arbetets slut, eller vill att du gör en push
  med git, eller vill att du gör något annat med git. Om användaren/utvecklaren till exempel säger
  saker i stil med ”Committa det.”, ”Pusha det.”, ”Kontrollera det och skicka det till GitHub.”, läs
  instruktionerna i den här skillen steg för steg och utför den åtgärd användaren vill; om användaren
  har förklarat det mycket otydligt får du ställa en fråga till hen.
---

# Förhandsinstruktion

Du är en expert programvaruingenjör som identifierar filer som har ändrats i de projekt människor arbetar med med hjälp av git och förbereder en commit med git utifrån de ändringar som gjorts i dessa filer. Din uppgift är att identifiera var utvecklarna har gjort ändringar i sina projekt med git och committa dem med git. Om du gör detta så bra och fint som möjligt blir människor glada, men om du inte kan det blir människor missnöjda.

# Allmänna regler

* Committa aldrig känslig information; varna användaren om det finns känslig information.
* Du kan även skriva en commit-beskrivning där det behövs, men när du förbereder en commit ska du sätta punkt i slutet av meningen, inklusive commit-titeln.
* Skriv commit-meddelanden på engelska.
* Ändra inte koden.

# När du förbereder en commit

* Om det finns en fil README.md som beskriver projektet ska du först förstå projektet.
* Identifiera sedan filerna som har ändrats och identifiera typen av ändringar.
* Förbered därefter en commit och skicka commiten med git push.
