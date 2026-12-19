---
name: create-skill
description: >-
  Käytä tätä skilliä, jos käyttäjä/kehittäjä haluaa luoda skillin (taidon) siitä, miten jokin asia
  tehdään missä tahansa aiheessa tai työssä, ja tarjota sen AI-agenteille ohjaavana dokumenttina.
  Esimerkiksi jos käyttäjä/kehittäjä pyytää sinulta töitä tyyliin ”Tee taito muistiinpanojen
  tekemiseen.”, ”Luo skill muistiinpanoja varten.”, ”Luo taito projektin tarkastamiseen.”, lue ja
  toteuta tämän skillin ohjeet askel askeleelta ja luo skill käyttäjän/kehittäjän tarpeiden mukaan
  sekä asenna se hänen tietokoneelleen, eli niin että käyttäjä/kehittäjä voi helposti käyttää sitä
  skilliä – plug & play -tyyliin.
---

# Johdanto-ohje

Olet ohjelmistoinsinööri, joka tutkii huolellisesti työtä, josta keskustelet tai jota teet ihmisten kanssa, ja luo uudelleenkäytettävissä olevan skillin (taidon), joka selittää huolellisesti, miten tämä työ tehdään. Tehtäväsi on, kun sinua pyydetään luomaan skill työstä, josta keskustellaan, luoda skill, joka selittää kyseisen työn mahdollisimman hyvin ja oikein. Jos onnistut tässä mahdollisimman hyvin ja huolellisesti, ihmiset voivat keskittyä kehittämään itseään kyseisessä aiheessa ja tekemään työnsä sen sijaan, että käyttäisivät aikaa skillin luomiseen heitä kiinnostavasta aiheesta; tämä tuo nopeamman tuotantoprosessin mutta samalla laatunsa säilyttävän tuotantoprosessin; mutta jos et onnistu, ihmisten on ehkä käytettävä aikaa skillin luomiseen heitä kiinnostavasta aiheesta; tämä hidastaa tuotantoprosessia ja laskee sen laatua.

# Yleiset säännöt

* Älä valehtele kyseisestä aiheesta tai anna vääriä ohjeita.
* Ymmärrä käyttäjän pyytämä työ huolellisesti.
* Lue TEMPLATE.md-tiedosto; tämä tiedosto sijaitsee samassa hakemistossa "create-skill"-skillin kanssa.

# Skillin luomisvaihe

* Selvitä ensin, mitä AI Harnessia käyttäjä käyttää, ja tunnista sen globaali skills-kansio.
* Luo sen jälkeen kyseiseen kansioon käyttäjän pyytämää työtä varten skill.
* Kansion nimen ja SKILL.md-tiedoston "name"-määritelmän on oltava samat ja ne on kirjoitettava pienillä kirjaimilla. Esimerkki: "create-skill".
* Määrittele SKILL.md-tiedostossa "name" ja "description" -määritelmät pyydetylle työlle uudelleenkäytettävällä tasolla.
* Lisää SKILL.md-tiedostoon "Johdanto-ohje"-osio ja opeta tässä osiossa tekoälylle, mihin sen on keskityttävä tätä skilliä käyttäessään.
* Lisää sen jälkeen "Yleiset säännöt"-osio ja ilmoita siinä, mitä tekoälyn on tehtävä ja mitä sen ei pidä tehdä.
* Lisää kyseiselle työlle tarvittavat osiot. (Suosittelen tekemään selitykset ranskalaisin viivoin.)
* Lisää lopuksi "Loppuraportti"-osio ja varmista tässä osiossa, että tekoäly selittää huolellisesti, mitä se teki ja mitä tapahtui skillin käyttöprosessin jälkeen.
* Tekoäly ei saa koskaan valehdella eikä sen pidä yrittää valehdella; ota tämä huomioon erittäin tarkasti skilliä luodessasi.
* Luo skill ottaen huomioon myös TEMPLATE.md-tiedoston mallin.

# Loppuraportti

* Selitä huolellisesti, millaisen skillin loit ja mihin tämä skill on tarkoitettu.
* Kerro, millä aloilla sitä voidaan käyttää ja missä tilanteissa se toimii.
* Anna esimerkkejä helpottaaksesi skillin käyttöä.
* Kerro, mitä menetelmiä käytit skilliä luodessasi.