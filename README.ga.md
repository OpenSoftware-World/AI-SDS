# AI-SDS (Córas Forbartha Bogearraí le AI)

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

## Cad é an tionscadal seo?

Is tacair treoracha iad seo atá deartha chun cabhrú le daoine, cibé acu atá siad ag forbairt (nó ag iarraidh forbairt a dhéanamh ar) feidhmchláir ag baint úsáide as an gcur chuige "vibe coding" le cabhair ó uirlisí códúcháin éagsúla faoi thiomáint AI, nó is forbróirí iad atá ag iarraidh AI a ghiaráil le haghaidh tascanna sonracha laistigh dá dtionscadail féin, na huirlisí AI seo a úsáid go héasca.

## Cuspóir an tionscadail

Forbairt bogearraí trí úsáid a bhaint as uirlisí códúcháin faoi thiomáint AI, arb é saintréith di cinntí ailtireachta níos córasaí agus níos cruinne.

## Cad é mo sprioc don tionscadal seo?

Obair fhorbróirí agus daoine atá ag iarraidh dul i mbun forbairt bogearraí a éascú trí uirlisí códúcháin faoi thiomáint AI a úsáid, agus córas a bhunú san am céanna a spreagann daoine chun cur leis an tionscadal seo agus é a roghnú.

## Cad é a luach ó mo dhearcadh?

Cúpla mí ó shin, bhí mé i mo dhuine nár ghlac i ndáiríre le húsáid AI i bpróisis fhorbairt bogearraí agus, go pointe áirithe, is mar sin a mhothaím fós. Mar sin féin, theastaigh uaim tionscadal a fhorbairt chun dul i ngleic leis an dúshlán seo. Ba é mo sprioc tacair treoracha a chruthú a bheadh níos córasaí agus a bheadh ailínithe níos fearr le sreafaí oibre forbartha bogearraí, chun cabhrú le samhlacha AI tuiscint níos doimhne a fháil ar fhorbairt bogearraí agus, ar deireadh, chun táirgí bogearraí ar chaighdeán níos airde a chruthú.

## Cé na huirlisí ar thástáil mé orthu?

Is féidir liom a rá, go dtí seo, nár rinne mé tástálacha ach ar "opencode" agus go bhfuil torthaí níos fearr ná mar is gnách á bhfeiceáil agam.

## Pointí le breithniú / rioscaí féideartha

* Sula dtosaíonn tú ag baint úsáide as na tacair treoracha seo, fíoraigh le do thoil an bhfuil siad ag teacht le do phróisis fhorbartha féin agus an sásaíonn siad do riachtanais shonracha. Mura n-oireann an tionscadal seo do do shreabhadh oibre faoi láthair, b'fhéidir go mbreithneoidís cur lena fhorbairt bhreise.
* Níor cheart duit glacadh leis go mbeidh torthaí 100% cruinn ag na treoracha seo i gcónaí; molaim an t-aschur a sholáthraíonn an AI a fhíorú.
* Is féidir leat na treoracha seo a thástáil ar shamhlacha AI éagsúla freisin. Ba ranníocaíocht luachmhar é do do chuid torthaí a roinnt, go háirithe cé na samhlacha a thugann na torthaí is cruinne, chun an stór seo a fheabhsú le chéile.

## Cad atá ann?

Tá na tacair treoracha ar fáil i 17 dteanga, díreach mar atá ar shuíomh Gréasáin AI-SDS. Úsáideann gach teanga na comhaid ábhair chéanna. (Mar shampla: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* An comhad `AGENTS.md`, a shainíonn rialacha córasaí do ghníomhairí códúcháin.
* An t-ordú `commands/review.md`, a ligeann duit tionscadal foinse oscailte a scrúdú agus a easnaimh a aithint.
* An t-ordú `commands/docs.md`, a chuireann ar do chumas doiciméadú a ghiniúint do do thionscadal.
* Úsáidtear `commands/create-test` chun tástálacha infhíoraithe a chruthú do do thionscadail.
* Ritheann `commands/run-test` na tástálacha atá ar fáil do do thionscadail agus tuairiscíonn sé na torthaí.
* Sa mhappa `agents/` tá aon ghníomhaire déag: gníomhaire príomhúil `orchestrator` amháin a phleanálann obair agus a tharmligean, gníomhaire `ask` amháin inléite amháin (diúltaítear do gach cead gníomhaíochta, ní fhreagraíonn sé ach ceisteanna), agus naoi bhfo-ghníomhaire speisialta: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` agus `tester`.
* Agus scileanna atá deartha le bheith in-athúsáidte do riachtanas éagsúla.

## Conas a úsáidim é?

* Roghnaigh do mhappa teanga: `instructions/tr/` don Tuircis, `instructions/en/` don Bhéarla, `instructions/de/` don Ghearmáinis nó `instructions/fr/` don Fhraincis (Mar a thugtar faoi deara ar shuíomh Gréasáin AI-SDS, tá sé ar fáil in 17 dteanga éagsúla).
* Má tá tú ag úsáid dáileadh Linux, téigh chuig an eolaire ".config/opencode" agus cóipeáil an comhad `AGENTS.md` ón bhfillteán teanga roghnaithe ansin.
* Le haghaidh orduithe saincheaptha, téigh chuig an eolaire ".config/opencode/commands" agus cóipeáil do chuid orduithe saincheaptha ansin.
* Le haghaidh gníomhairí agus scileanna, cóipeáil na fillteáin `agents/` agus `skills/` ón bhfillteán teanga roghnaithe go ".config/opencode".

## Stair na Réaltaí

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Cairt Stair na Réaltaí" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
