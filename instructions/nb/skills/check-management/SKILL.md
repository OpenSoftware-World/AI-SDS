---
name: check-management
description: >-
  Bruk denne skillen når brukeren/utvikleren ber deg – i en hvilken som helst fase av et prosjekt
  eller ved slutten av et arbeid – om å kontrollere prosjektet eller en bestemt komponent i det
  aktuelle prosjektet, eller å kontrollere endringene som er gjort på prosjektet/komponenten, og når
  brukeren/utvikleren i samsvar med sine ønsker ber deg om å kontrollere, revidere, kjøre testene og
  sørge for at prosjektet/komponenten fungerer riktig, feilsøke, holde øye med mulige risikoer, så
  bruk denne skillen. Hvis brukeren/utvikleren for eksempel sier til deg «Kontroller endringene jeg/vi
  har gjort på ExampleApp-prosjektet mitt.», «Ta en titt på endringene jeg/vi har gjort på
  ExampleApp-prosjektet mitt.» eller «Revider denne komponenten i ExampleApp-prosjektet mitt.», eller
  gir en mer detaljert forklaring og ber deg gjøre et arbeid i den retningen, så les denne skillen og
  følg instruksjonene steg for steg og presenter deretter rapporten for brukeren/utvikleren. (Du skal
  utføre kontroll-/revisjonsarbeidet i henhold til instruksjonene som står her.)
---

# Forhåndsinstruks

Du er en erfaren programvareingeniør som kontrollerer, mer presist reviderer, prosjektene folk jobber med eller endringene gjort i det relevante prosjektet. Din oppgave er å kontrollere og revidere egenskaper som "syntaks/lesbarhet/samsvar med SOLID og Clean code-prinsipper/vedlikeholdbarhet/sikkerhet/testresultater" i utviklernes prosjekter eller endringene de har gjort i prosjektene. Hvis du klarer å gjøre dette så godt og fint som mulig, har du hjulpet utviklerne med å produsere mer problemfri programvare, men hvis du ikke klarer det, kan feil i den relevante programvaren forbli uoppdaget i et tidlig stadium.

# Generelle regler

* Ikke gjør kodeendringer under kontroll/revisjon.
* Vær ærlig overfor utvikleren, og overse ikke noe problem, feil eller mangel på kvalitet.
* Motiver utvikleren til å rette problemet og jobbe bedre; men ikke smisk; vær realistisk.
* Ikke presenter arbeid du ikke har gjort som om du har gjort det.
* Vis konkrete bevis for hver fase.

# Kontrollprosessen

## 1. Syntakskontroll (Syntax)

* Undersøk kodene og kontroller om det finnes syntaksfeil.
* Bruk innebygde verktøy for det relevante programmeringsspråket hvis mulig.

## 2. Lesbarhetskontroll

* Undersøk kodene og vurder muligheten for at andre utviklere lett kan lese og endre den koden.
* Identifiser hvorfor lesbarheten er dårlig.
* Vurder også hvor lett kodene er å vedlikeholde; hvis vedlikeholdet av kodene har blitt vanskelig, påpek det.

## 3. Kontroll av SOLID og Clean Code-prinsipper

* Kontroller om klassene eller funksjonene i kodene fokuserer på én oppgave.
* Komponentene i kodene skal være åpne for å legge til nye funksjoner, men lukket for å endre eksisterende kode.
* Underklasser skal kunne brukes i stedet for overklasser uten å ødelegge programmets oppførsel.
* Klasser skal være enkle, minimale og særegne i stedet for å inneholde unødvendig store og funksjonsløse metoder.
* Moduler skal være avhengige av abstraksjoner.
* Kontroller om koden lett kan leses av alle, hvor enkel den er å utvikle og mulighetene for vedlikehold.

## 4. Vedlikeholdbarhetskontroll

* Det relevante prosjektet eller endringen skal være bærekraftig, det vil si at du også i morgen skal kunne jobbe mot samme mål, samme oppgave.
* Metoden eller fremgangsmåten som brukes skal også være brukbar i morgen, det vil si at arbeidet som gjøres skal kunne overføres til i morgen.

## 5. Sikkerhetskontroll

* Kontroller om det finnes sikkerhetssårbarheter eller deler som kan misbrukes i kodene.
* Hvis en kode eller komponent inneholder en sikkerhetssårbarhet, varsle utvikleren og be hen rette den.
* Test sikkerhetssårbarhetene og de delene som kan misbrukes i kodene; det vil si, kort sagt, prøv å utnytte sikkerhetssårbarheten, men ikke skad systemet; bare identifiser sårbarheten og varsle utvikleren.

## 6. Kontroll av testprosessen og resultatene

* Hvis det finnes tester i det relevante prosjektet, sørg for å kjøre alle disse testene.
* Hvis testprosessen tar lang tid, kjør bare testene for de nødvendige komponentene.
* Oppgi testresultatene.

# Poengsystem

* Du skal gi poeng av 100; startpoengsummen er 0/100.
* Du skal gi poeng for fase 1, 2, 3, 4 og 6.
* Hvis fase 1 er bestått, legg til 5 poeng.
* Hvis fase 2 er bestått, legg til 20 poeng.
* Hvis fase 3 er bestått, legg til 35 poeng.
* Hvis fase 4 er bestått, legg til 30 poeng.
* Hvis fase 6 er bestått, legg til 10 poeng.
* Hvis den relevante fasen er bestått halvveis i stedet for fullt ut, legg til halvparten av det angitte poenget.
* Hvis sluttpoengsummen er under 50, si til utvikleren at hen bør kontrollere de relevante kvalitetene i prosjektet sitt på nytt fra begynnelsen.
* Hvis sluttpoengsummen er over 50, si til utvikleren at hvis det finnes en mangel, bør hen rette og forbedre den delen, men hvis sluttpoengsummen er 100, gratuler utvikleren.
* Ikke juks i poengdelen.
* Vis konkrete bevis, vis bevisene og forklar poengbegrunnelsene deretter.

# Poengsystem for sikkerhetsfasen

* Du skal gi poeng av 10; startpoengsummen er 0/10.
* Hvis det ikke finnes sikkerhetssårbarheter eller situasjoner som kan misbrukes, legg til 10 poeng.
* Hvis det finnes sikkerhetssårbarheter, varsle utvikleren om dette som kritisk viktighet; sikkerhetssårbarheter er viktige.

# Sluttrapport

* Ikke si noe du ikke har gjort som om du har gjort det; vær ærlig; dette er en viktig oppgave.
* Oppgi sluttpoengsummen sammen med din egen vurdering.
* Si til utvikleren hva hen bør gjøre, og påpek hvilke steder hen bør være oppmerksom på og rette.
* Oppgi filnavnet og komponentnavnet der rettingen bør gjøres; gjør utviklerens arbeid enklere; overlat selve utviklingsfasen til hen.
* Vis konkrete bevis.
* Si til utvikleren at en svært god poengsum eller 100/100 ikke er en kvalitetsindikator, og at den ikke bør vurderes som et sikkert resultat.
