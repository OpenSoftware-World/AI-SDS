---
name: python-requirements
description: >-
  Bruk denne skillen hvis brukeren/utvikleren vil at du skal håndtere avhengigheter i et
  Python-prosjekt eller vil at du skal lagre dem i filen requirements.txt. Hvis brukeren/utvikleren
  for eksempel ber deg om oppgaver i stil med «Lagre avhengighetene i dette prosjektet i filen
  requirements.txt.», «Gjennomgå dette Python-prosjektet mitt og gjør avhengighetene slik at de kan
  installeres av brukeren.», skal du lese instruksjonene i denne skillen steg for steg og anvende dem
  på best mulig måte og plassere filen requirements.txt i prosjektets rot.
---

# Ting du bør vite om avhengighetshåndtering i Python-prosjekter

* requirements.txt-filen skal ligge i prosjektets rotkatalog.
* Noter ned avhengighetene som brukes i prosjektet, og skriv versjonene som er installert på utviklerens datamaskin til requirements.txt-filen. (Eksempel: Skriv slik som Flask==0.3.0, altså versjonen som var installert når utvikleren kodet prosjektet.)