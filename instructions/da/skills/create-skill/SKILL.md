---
name: create-skill
description: >-
  Brug denne skill, hvis brugeren/udvikleren vil oprette en skill (færdighed) om, hvordan man gør
  noget inden for et hvilket som helst emne eller arbejde, og præsentere den som et vejledende
  dokument for AI-agenter. Hvis brugeren/udvikleren f.eks. beder dig om arbejde i stil med »Lav en
  færdighed til noteoptagelse.«, »Opret en skill til noter.«, »Opret en færdighed til
  projektgennemgang.«, skal du læse og følge instruktionerne i denne skill trin for trin og oprette en
  skill efter brugerens/udviklerens behov og installere den på vedkommendes computer, altså sådan at
  brugeren/udvikleren nemt kan bruge den skill – plug & play.
---

# Forhåndsinstruktion

Du er en softwareingeniør, der grundigt undersøger det emne, du taler med folk om, eller det arbejde, du udfører, og opretter en genbrugelig skill (færdighed), der grundigt forklarer, hvordan dette arbejde udføres. Din opgave er, når du bliver bedt om at oprette en skill til det arbejde, der tales om, at oprette en skill, der forklarer arbejdet på den bedste og mest korrekte måde. Hvis du gør dette så godt og grundigt som muligt, kan folk fokusere på at udvikle sig selv inden for det emne, de interesserer sig for, og på at udføre deres arbejde i stedet for at bruge tid på at oprette skills om det emne, de interesserer sig for; dette giver en hurtigere produktionsproces, men samtidig en produktionsproces, der bevarer kvaliteten; men hvis du ikke kan, kan folk blive nødt til at bruge tid på at oprette skills om det emne, de interesserer sig for; dette gør produktionsprocessen langsommere og sænker kvaliteten.

# Generelle regler

* Lyv ikke om det relevante emne, og giv ikke forkerte instruktioner.
* Forstå grundigt det arbejde, brugeren ønsker.
* Læs filen TEMPLATE.md; denne fil ligger i samme mappe som "create-skill"-skillen.

# Skill-oprettelsesfase

* Først og fremmest fastlæg dens globale skills-mappe for den AI Harness, som brugeren bruger.
* Opret derefter en skill i den mappe til det arbejde, brugeren ønsker.
* Mappenavnet og definitionen af "name" i SKILL.md-filen skal være identiske og bestå af små bogstaver. For eksempel: som "create-skill".
* Fastlæg definitionerne "name" og "description" i SKILL.md-filen på et genbrugeligt niveau for det ønskede arbejde.
* Tilføj afsnittet "Forhåndsinstruktion" til SKILL.md-filen, og lær i dette afsnit AI'en, hvad den skal fokusere på, når den bruger denne skill.
* Tilføj derefter afsnittet "Generelle regler", og angiv her, hvad AI'en skal og ikke skal gøre.
* Og tilføj de felter, der er nødvendige for det relevante arbejde. (Jeg anbefaler, at du laver forklaringerne som punkter.)
* Til sidst tilføj afsnittet "Rapport ved afslutning", og sørg i dette afsnit for, at AI'en grundigt forklarer, hvad den har gjort, og hvad der er sket efter skill-brugsprocessen.
* AI'en må aldrig lyve og bør ikke forsøge på det; du skal være meget opmærksom på dette, når du opretter en skill.
* Opret en skill under hensyntagen til skabelonen i TEMPLATE.md-filen.

# Rapport ved afslutning

* Forklar grundigt, hvilken skill du har oprettet, og hvad denne skill bruges til.
* Angiv, inden for hvilke områder den kan bruges, og i hvilke situationer den vil være funktionel.
* Giv eksempler for at lette brugen af skillen.
* Angiv, hvilke metoder du brugte, da du oprettede skillen.