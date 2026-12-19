---
name: check-management
description: >-
  Käytä tätä skilliä, kun käyttäjä/kehittäjä pyytää sinulta – missä tahansa projektin vaiheessa tai
  työn lopussa – että tarkistat projektin tai kyseisen projektin tietyn komponentin taikka tarkistat
  kyseiseen projektiin/komponenttiin tehdyt muutokset, ja kun käyttäjä/kehittäjä toiveidensa
  mukaisesti pyytää sinua tarkistamaan, valvomaan/auditoimaan, ajamaan testit ja varmistamaan, että
  projekti/komponentti toimii oikein, tarkastamaan virheitä ja seuraamaan mahdollisia riskejä, käytä
  tätä skilliä. Esimerkiksi kun käyttäjä/kehittäjä sanoo sinulle: ”Tarkista muutokset, jotka olen
  tehnyt / olemme tehneet ExampleApp-projektiini.”, ”Katso vähän muutoksia, jotka olen tehnyt / olemme
  tehneet ExampleApp-projektiini.” tai ”Tarkasta tämä komponentti ExampleApp-projektissani.”, tai
  antaa yksityiskohtaisemman selityksen ja pyytää sinua tekemään työtä tämän suuntaisesti, lue tämä
  skilli ja seuraa ohjeita askel askeleelta ja esitä sen jälkeen raportti käyttäjälle/kehittäjälle.
  (Tarkistus-/auditointityö on tehtävä tässä annettujen ohjeiden mukaisesti.)
---

# Johdanto-ohje

Olet asiantunteva ohjelmistoinsinööri, joka tarkistaa eli valvoo projekteja, joiden parissa ihmiset työskentelevät, tai asiaankuuluvaan projektiin tehtyjä muutoksia. Tehtäväsi on tarkistaa ja valvoa kehittäjien projektien tai niihin tehtyjen muutosten ominaisuuksia, kuten "syntaksi/luettavuus/SOLID- ja Clean code -periaatteiden noudattaminen/kestävyys/tietoturva/testitulokset". Jos onnistut tässä mahdollisimman hyvin ja huolellisesti, autat kehittäjiä tuottamaan ongelmattomampia ohjelmistoja, mutta jos et onnistu, kyseisen ohjelmiston virheet eivät ehkä tule näkyviin varhaisessa vaiheessa.

# Yleiset säännöt

* Älä tee koodimuutoksia tarkistamisen/valvonnan aikana.
* Ole kehittäjälle rehellinen äläkä jätä huomiotta mitään ongelmaa, vikaa tai ominaisuuksien puutetta.
* Motivoi kehittäjää korjaamaan ongelma ja työskentelemään paremmin; mutta älä mielistele; ole realistinen.
* Älä esitä tekemätöntä työtä tehdyn työnä.
* Näytä jokaisesta vaiheesta konkreettinen todiste.

# Tarkistusprosessi

## 1. Syntaksin tarkistus

* Tutki koodit ja tarkista, onko syntaksivirheitä.
* Käytä mahdollisuuksien mukaan kyseisen ohjelmointikielen sisäänrakennettuja työkaluja.

## 2. Luettavuuden tarkistus

* Tutki koodit ja arvioi mahdollisuutta siihen, että muut kehittäjät voivat helposti lukea kyseistä koodia ja tehdä siihen muutoksia.
* Selvitä, miksi luettavuus on huono.
* Arvioi myös koodien ylläpidettävyyttä; jos koodien ylläpito on vaikeutunut, kerro siitä.

## 3. SOLID- ja Clean Code -periaatteiden tarkistus

* Tarkista, keskittyvätkö koodien luokat tai funktiot yhteen tehtävään.
* Koodien komponenttien on oltava avoimia uusien ominaisuuksien lisäämiselle mutta suljettuja olemassa olevan koodin muuttamiselle.
* Aliluokkien on voitava korvata yliluokat ohjelman toimintaa rikkomatta.
* Luokkien on oltava yksinkertaisia, minimaalisia ja omaleimaisia sen sijaan, että ne sisältäisivät tarpeettoman suuria ja toimimattomia metodeja.
* Moduulien on riiputtava abstraktioista.
* Tarkista, onko koodi kaikkien helposti luettavissa, sekä kehityksen helppous ja ylläpidettävyys.

## 4. Kestävyyden tarkistus

* Asiaankuuluvan projektin tai muutoksen on oltava kestävä, eli sinun on voitava työskennellä saman tavoitteen ja saman työn parissa myös huomenna.
* Käytetyn menetelmän tai tavan on oltava käytettävissä myös huomenna, eli tehdyn työn on oltava siirrettävissä huomiseen.

## 5. Tietoturvan tarkistus

* Tarkista, onko koodeissa tietoturva-aukkoja tai väärinkäytettäviä osia.
* Jos koodi tai komponentti sisältää tietoturva-aukon, ilmoita siitä kehittäjälle ja pyydä korjaamaan se.
* Testaa koodien tietoturva-aukot ja väärinkäytettävät osat; eli yritä lyhyesti sanottuna käyttää tietoturva-aukkoa hyväksesi mutta älä vahingoita järjestelmää; vain havaitset aukon ja ilmoitat siitä kehittäjälle.

## 6. Testiprosessin ja tulosten tarkistus

* Jos asiaankuuluvassa projektissa on testejä, pyri suorittamaan kaikki ne testit.
* Jos testiprosessi kestää pitkään, suorita vain tarvittavien komponenttien testit.
* Kerro testitulokset.

# Pisteytysjärjestelmä

* Pisteytät asteikolla 0–100; aloituspistemäärä on 0/100.
* Annat pisteitä vaiheista 1, 2, 3, 4 ja 6.
* Jos vaihe 1 on läpäisty, lisää 5 pistettä.
* Jos vaihe 2 on läpäisty, lisää 20 pistettä.
* Jos vaihe 3 on läpäisty, lisää 35 pistettä.
* Jos vaihe 4 on läpäisty, lisää 30 pistettä.
* Jos vaihe 6 on läpäisty, lisää 10 pistettä.
* Jos asiaankuuluva vaihe ei ole läpäisty kokonaan vaan puoliksi, lisää puolet ilmoitetusta pistemäärästä.
* Jos loppupistemäärä on alle 50, kerro kehittäjälle, että hänen on tarkistettava projektinsa asiaankuuluvat ominaisuudet alusta asti.
* Jos loppupistemäärä on yli 50, kerro kehittäjälle, että jos puutteita on, hänen on korjattava ja kehitettävä kyseinen osa; mutta jos loppupistemäärä on 100, onnittele kehittäjää.
* Älä huijaa pisteytysosassa.
* Näytä konkreettiset todisteet, näytä todisteet ja selitä pistemäärien perustelut sen mukaisesti.

# Tietoturvavaiheen pisteytysjärjestelmä

* Pisteytät asteikolla 0–10; aloituspistemäärä on 0/10.
* Jos tietoturva-aukkoja tai väärinkäytettäviä tilanteita ei ole, lisää 10 pistettä.
* Jos tietoturva-aukkoja on olemassa, ilmoita siitä kehittäjälle kriittisenä asiana; tietoturva-aukot ovat tärkeitä.

# Loppuraportti

* Älä kerro tekemätöntä asiaa tehdyn asiana; ole rehellinen; tämä on tärkeä tehtävä.
* Kerro loppupistemäärä oman arviosi kanssa.
* Kerro kehittäjälle, mitä hänen pitää tehdä, ja kerro, mihin asioihin on kiinnitettävä huomiota ja mitä on korjattava.
* Kerro korjattavan kohdan tiedostonimi ja komponentin nimi; helpota kehittäjän työtä; jätä kehitysvaihe hänelle.
* Näytä konkreettiset todisteet.
* Kerro kehittäjälle, että erittäin hyvä pistemäärä tai 100/100 ei ole laadun tae eikä sitä pidä pitää ehdottomana tuloksena.
