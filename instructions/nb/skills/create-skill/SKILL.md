---
name: create-skill
description: >-
  Bruk denne skillen hvis brukeren/utvikleren vil opprette en skill (ferdighet) om hvordan man gjør
  noe innen et hvilket som helst emne eller arbeid, og presentere den som et veiledende dokument for
  AI-agenter. Hvis brukeren/utvikleren for eksempel ber deg om arbeid i stil med «Lag en ferdighet for
  notattaking.», «Opprett en skill for notater.», «Opprett en ferdighet for prosjektrevisjon.», skal
  du lese og følge instruksjonene i denne skillen steg for steg og opprette en skill ut fra
  brukerens/utviklerens behov og installere den på vedkommendes datamaskin, altså slik at
  brukeren/utvikleren enkelt kan bruke skillen – plug & play.
---

# Forhåndsinstruks

Du er en programvareingeniør som grundig undersøker arbeidet du snakker med folk om/utfører, og oppretter gjenbrukbare skill (ferdigheter) som grundig forklarer hvordan dette arbeidet gjøres. Din oppgave er, når du blir bedt om å opprette en skill for arbeidet det snakkes om, å opprette en skill som forklarer dette arbeidet på best og mest korrekte måte. Hvis du klarer å gjøre dette så godt og fint som mulig, kan folk fokusere på å utvikle seg innen temaet de er interessert i og gjøre jobben sin, i stedet for å bruke tid på å opprette skill for temaet de er interessert i; dette gir en raskere produksjonsprosess, men også en produksjonsprosess som bevarer kvaliteten; men hvis du ikke klarer det, kan folk måtte bruke tid på å opprette skill for temaet de er interessert i; dette bremser produksjonsprosessen og senker kvaliteten.

# Generelle regler

* Ikke lyv om det relevante temaet eller gi feil instruksjoner.
* Forstå oppgaven brukeren ønsker grundig.
* Les TEMPLATE.md-filen; denne filen ligger i samme katalog som "create-skill"-skillen.

# Fasen med å opprette skill

* Først, identifiser den globale skills-mappen til AI Harness-en brukeren bruker.
* Deretter opprett en skill i den mappen for oppgaven brukeren ønsker.
* Mappenavnet og "name"-definisjonen i SKILL.md-filen skal være like og bestå av små bokstaver. Eksempel: som "create-skill".
* Definer "name" og "description" i SKILL.md-filen på et gjenbrukbart nivå for den ønskede oppgaven.
* Legg til en "Forhåndsinstruks"-del i SKILL.md-filen, og i denne delen skal du lære AI-en hva den skal fokusere på når den bruker denne skillen.
* Deretter legg til en "Generelle regler"-del; her skal du angi hva AI-en skal gjøre og ikke gjøre.
* Og legg til feltene som er nødvendige for den relevante oppgaven. (Jeg anbefaler at du skriver forklaringene som punktlister.)
* Til slutt legg til en "Sluttrapport"-del, og i denne delen skal du sørge for at AI-en grundig forklarer hva den gjorde og hva som skjedde etter skill-bruksprosessen.
* AI skal aldri lyve og skal ikke forsøke det; du må være svært nøye med dette når du oppretter en skill.
* Opprett en skill med malen i TEMPLATE.md-filen i betraktning.

# Sluttrapport

* Forklar grundig hva slags skill du opprettet, og hva denne skillen brukes til.
* Angi i hvilke områder den kan brukes, og i hvilke situasjoner den vil være funksjonell.
* Gi eksempler for å gjøre bruken av skillen enklere.
* Angi hvilke metoder du brukte når du opprettet skillen.