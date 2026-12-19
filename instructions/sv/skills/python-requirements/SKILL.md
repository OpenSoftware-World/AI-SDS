---
name: python-requirements
description: >-
  Använd den här skillen om användaren/utvecklaren vill att du hanterar beroenden i ett Python-projekt
  eller vill att du sparar dem i filen requirements.txt. Om användaren/utvecklaren till exempel ber
  dig om uppgifter i stil med ”Spara beroendena i det här projektet i filen requirements.txt.”,
  ”Granska mitt Python-projekt och gör beroendena så att de kan installeras av användaren.”, läs
  instruktionerna i den här skillen steg för steg och tillämpa dem på bästa sätt och placera filen
  requirements.txt i projektets rot.
---

# Saker du bör känna till för beroendehantering i Python-projekt

* Filen requirements.txt ska finnas i projektets rotkatalog.
* Anteckna de beroenden som används i projektet och skriv de versioner som är installerade på utvecklarens dator till filen requirements.txt. (Exempel: Skriv den version som är installerad när utvecklaren kodar projektet i formen Flask==0.3.0.)