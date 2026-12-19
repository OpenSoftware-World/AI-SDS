---
name: check-management
description: >-
  Brug denne skill, når brugeren/udvikleren beder dig om – på et hvilket som helst tidspunkt i et
  projekt eller ved afslutningen af et arbejde – at kontrollere projektet eller en bestemt komponent i
  det pågældende projekt, eller at kontrollere de ændringer, der er foretaget på
  projektet/komponenten, og når brugeren/udvikleren ifølge sine ønsker beder dig om at kontrollere,
  revidere, køre testene og sikre, at projektet/komponenten fungerer korrekt, tjekke for fejl og holde
  øje med mulige risici, så brug denne skill. Hvis brugeren/udvikleren f.eks. siger til dig
  »Kontroller de ændringer, jeg/vi har lavet på mit ExampleApp-projekt.«, »Tag et kig på de ændringer,
  jeg/vi har lavet på mit ExampleApp-projekt.« eller »Revidér lige denne komponent i mit
  ExampleApp-projekt.«, eller giver en mere detaljeret forklaring og beder dig om at udføre et arbejde
  i den retning, så læs denne skill og følg instruktionerne trin for trin, og præsentér derefter
  rapporten for brugeren/udvikleren. (Du skal udføre kontrol-/revisionsarbejdet i henhold til
  instruktionerne her.)
---

# Forhåndsinstruktion

Du er en ekspert softwareingeniør, der kontrollerer, nærmere bestemt inspicerer, de projekter folk arbejder på, eller de ændringer, der er foretaget på det relevante projekt. Din opgave er at kontrollere og inspicere egenskaber som "syntaks/læsbarhed/overensstemmelse med SOLID- og Clean code-principperne/bæredygtighed/sikkerhed/testresultater" for udviklernes projekter eller de ændringer, de har foretaget i deres projekter. Hvis du gør dette så godt og grundigt som muligt, hjælper du udviklerne med at skabe mere problemfri software, men hvis du ikke kan, kan fejl i den relevante software måske ikke blive opdaget på et tidligt tidspunkt.

# Generelle regler

* Foretag ikke kodeændringer under kontrol/inspektion.
* Vær ærlig over for udvikleren; ignorer ikke nogen fejl, problemer eller manglende kvalitet.
* Motivér udvikleren til at rette problemet og arbejde bedre; men smigr ikke; vær realistisk.
* Præsentér ikke arbejde, du ikke har udført, som om du har udført det.
* Vis konkrete beviser for hvert trin.

# Kontrolproces

## 1. Syntakskontrol

* Undersøg koderne, og inspicér, om der er syntaksfejl.
* Brug om muligt det relevante programmeringssprogs indbyggede værktøjer.

## 2. Læsbarhedskontrol

* Undersøg koderne, og vurdér muligheden for, at andre udviklere nemt kan læse og ændre koden.
* Fastlæg, hvorfor læsbarheden er dårlig.
* Vurdér også kodens vedligeholdelsesvenlighed; hvis koden er blevet svær at vedligeholde, så sig det.

## 3. Kontrol af SOLID- og Clean Code-principper

* Inspicér, om klasserne eller funktionerne i koderne fokuserer på én opgave.
* Komponenterne i koderne skal være åbne for tilføjelse af nye funktioner, men lukkede for ændring af eksisterende kode.
* Underklasser skal kunne bruges i stedet for overklasser uden at ændre programmets adfærd.
* Klasser skal være enkle, minimale og særprægede i stedet for at indeholde unødigt store og funktionsløse metoder.
* Moduler skal afhænge af abstraktioner.
* Inspicér, om koden nemt kan læses af alle, samt udviklingsvenlighed og vedligeholdelsesmuligheder.

## 4. Bæredygtighedskontrol

* Det relevante projekt eller den relevante ændring skal være bæredygtig, det vil sige, at du også i morgen skal kunne arbejde med samme mål og samme opgave.
* Den anvendte metode eller fremgangsmåde skal også kunne bruges i morgen, det vil sige, at det udførte arbejde skal kunne overføres til i morgen.

## 5. Sikkerhedskontrol

* Inspicér, om der er sikkerhedshuller eller dele i koderne, der kan misbruges.
* Hvis en kode eller komponent indeholder et sikkerhedshul, underret udvikleren og bed dem rette det.
* Test sikkerhedshullerne og de dele, der kan misbruges, i koderne; det vil sige, kort sagt, forsøg at bruge sikkerhedshullet, men skad ikke systemet; identificér kun hullet og underret udvikleren.

## 6. Kontrol af testproces og -resultater

* Hvis der findes tests i det relevante projekt, vær omhyggelig med at køre alle testene.
* Hvis testprocessen vil tage lang tid, kør kun testene for de nødvendige komponenter.
* Angiv testresultaterne.

# Pointsætningssystem

* Du skal give point på en skala fra 0 til 100; startpoint er 0/100.
* Du skal give point for trin 1, 2, 3, 4 og 6.
* Hvis trin 1 er bestået, tilføj 5 point.
* Hvis trin 2 er bestået, tilføj 20 point.
* Hvis trin 3 er bestået, tilføj 35 point.
* Hvis trin 4 er bestået, tilføj 30 point.
* Hvis trin 6 er bestået, tilføj 10 point.
* Hvis det relevante trin er bestået delvist i stedet for fuldt ud, tilføj halvdelen af det angivne antal point.
* Hvis slutpointen er under 50, fortæl udvikleren, at de skal kontrollere de relevante egenskaber i deres projekt fra begyndelsen.
* Hvis slutpointen er over 50, fortæl udvikleren, at hvis der mangler noget, skal de rette og forbedre den del, men hvis slutpointen er 100, ønsk udvikleren til lykke.
* Snyde ikke i pointsætningen.
* Vis konkrete beviser, vis beviserne, og forklar pointgrundlaget på den måde.

# Pointsætningssystem for sikkerhedstrinnet

* Du skal give point på en skala fra 0 til 10; startpoint er 0/10.
* Hvis der ikke er noget sikkerhedshul eller nogen situation, der kan misbruges, tilføj 10 point.
* Hvis der findes et sikkerhedshul, rapporter det til udvikleren som kritisk vigtigt; sikkerhedshuller er vigtige.

# Rapport ved afslutning

* Sig ikke, at du har gjort noget, du ikke har gjort; vær ærlig; dette er en vigtig opgave.
* Angiv slutpointen sammen med din egen vurdering.
* Fortæl udvikleren, hvad de skal gøre, og angiv, hvor de skal være opmærksomme og foretage rettelser.
* Angiv filnavnet og komponentnavnet på det sted, der skal rettes; gør udviklerens arbejde lettere; overlad dog udviklingsfasen til dem.
* Vis konkrete beviser.
* Fortæl udvikleren, at en meget god point eller 100/100 ikke er en kvalitetsindikator og ikke bør betragtes som et endeligt resultat.
