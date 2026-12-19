# AI-SDS (Tekoälyavusteinen ohjelmistokehitysjärjestelmä)

[English](README.md) |
[Türkçe](README.tr.md) |
[Deutsch](README.de.md) |
[Español](README.es.md) |
[Français](README.fr.md) |
[Italiano](README.it.md) |
[Svenska](README.sv.md) |
[Nederlands](README.nl.md) |
[Dansk](README.da.md) |
[Suomi](README.fi.md) |
[Gaeilge](README.ga.md) |
[Norsk bokmål](README.nb.md) |
[Português](README.pt.md) |
[Português (Brasil)](README.pt-BR.md) |
[日本語](README.ja.md) |
[한국어](README.ko.md) |
[简体中文](README.zh-CN.md)

## Mikä tämä projekti on?

Nämä ovat ohjeistuksia, jotka on suunniteltu auttamaan ihmisiä, olivatpa he kehittämässä (tai aikeissa kehittää) sovelluksia "vibe coding" -lähestymistavalla erilaisten tekoälypohjaisten koodaustyökalujen avulla, tai kehittäjiä, jotka haluavat hyödyntää tekoälyä tiettyihin tehtäviin omissa projekteissaan, käyttämään näitä tekoälytyökaluja vaivattomasti.

## Projektin tarkoitus

Ohjelmistojen kehittäminen tekoälypohjaisten koodaustyökalujen avulla, leimallista ovat järjestelmällisemmät ja tarkemmat arkkitehtuuripäätökset.

## Mikä on tavoitteeni tässä projektissa?

Helpottamaan kehittäjien ja ohjelmistokehitykseen ryhtyä haluavien ihmisten työtä käyttämällä tekoälypohjaisia koodaustyökaluja ja samalla luomaan järjestelmän, joka kannustaa ihmisiä osallistumaan tähän projektiin ja valitsemaan sen.

## Mikä on sen arvo minun näkökulmastani?

Muutama kuukausi sitten olin ihminen, joka ei oikeastaan omaksunut tekoälyn käyttöä ohjelmistokehitysprosesseissa, ja jossain määrin tunnen vieläkin niin. Siitä huolimatta halusin kehittää projektin tämän haasteen ratkaisemiseksi. Tavoitteeni oli luoda ohjeistuksia, jotka ovat järjestelmällisempiä ja paremmin ohjelmistokehityksen työnkulkuihin sovitettuja, auttaen tekoälymalleja ymmärtämään ohjelmistokehitystä syvemmin ja johtaen lopulta korkealaatuisempien ohjelmistotuotteiden syntymiseen.

## Millä työkaluilla testasin?

Voin sanoa, että tähän mennessä olen tehnyt testejä vain "opencode"-työkalulla ja olen alkanut nähdä tavallista parempia tuloksia.

## Huomioitavia seikkoja / mahdollisia riskejä

* Ennen kuin alat käyttää näitä ohjeistuksia, varmista, että ne vastaavat omia kehitysprosessejasi ja täyttävät erityistarpeesi. Jos tämä projekti ei tällä hetkellä sovi työnkulkuusi, voit harkita osallistumista sen jatkokehitykseen.
* Sinun ei pidä olettaa, että nämä ohjeet tuottavat aina 100 % tarkkoja tuloksia; suosittelen varmistamaan tekoälyn tuottaman tulosteen.
* Voit myös testata näitä ohjeita eri tekoälymalleilla. Havaintojesi jakaminen, erityisesti se, mitkä mallit tuottavat tarkimmat tulokset, olisi arvokas panos tämän tietovaraston parantamiseen yhdessä.

## Mitä se sisältää?

Ohjeistukset ovat saatavilla 17 kielellä, aivan kuten AI-SDS-verkkosivustolla. Jokainen kieli käyttää samoja sisältötiedostoja. (Esimerkiksi: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/` jne.)

* Tiedosto `AGENTS.md`, joka määrittelee järjestelmälliset säännöt koodausagenteille.
* Komento `commands/review.md`, jonka avulla voit tarkastella avoimen lähdekoodin projektia ja tunnistaa sen puutteet.
* Komento `commands/docs.md`, jonka avulla voit luoda dokumentaatiota projektiisi.
* `commands/create-test` -komentoa käytetään ajettavien testien luomiseen projekteillesi.
* `commands/run-test` suorittaa projektiesi käytettävissä olevat testit ja raportoi tulokset.
* Kansio `agents/` sisältää yksitoista agenttia: yhden ensisijaisen `orchestrator`-agentin, joka suunnittelee työn ja delegoi, yhden vain luku -tilassa toimivan `ask`-agentin (kaikki toimintaoikeudet evätty, se vastaa vain kysymyksiin) ja yhdeksän erikoistunutta ala-agenttia: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` ja `tester`.
* Ja taitoja, jotka on suunniteltu uudelleenkäytettäviksi eri tarpeisiin.

## Miten käytän sitä?

* Valitse kielikansiosi: `instructions/tr/` turkiksi, `instructions/en/` englanniksi, `instructions/de/` saksaksi tai `instructions/fr/` ranskaksi (kuten AI-SDS-verkkosivustolla todetaan, se on saatavilla 17 eri kielellä).
* Jos käytät Linux-jakelua, siirry ".config/opencode"-hakemistoon ja kopioi valitun kielikansion `AGENTS.md`-tiedosto sinne.
* Mukautettuja komentoja varten siirry ".config/opencode/commands"-hakemistoon ja kopioi mukautetut komentosi sinne.
* Agenttien ja taitojen osalta kopioi valitun kielikansion `agents/`- ja `skills/`-kansiot ".config/opencode"-hakemistoon.

## Tähtihistoria

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Tähtihistoriakaavio" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
