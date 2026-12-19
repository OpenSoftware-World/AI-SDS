---
name: check-management
description: >-
  Úsáid an scil seo nuair a iarrann an t-úsáideoir/an forbróir ort, ag aon chéim de thionscadal ar
  bith nó ag deireadh na hoibre, an tionscadal nó comhpháirt ar leith den tionscadal sin a sheiceáil,
  nó na hathruithe a rinneadh ar an tionscadal/comhpháirt sin a sheiceáil; agus nuair a iarrann siad
  ort, de réir éilimh an úsáideora/an fhorbróra, an tionscadal sin nó comhpháirt den tionscadal sin a
  sheiceáil, a iniúchadh, tástálacha a rith agus a chinntiú go bhfuil an tionscadal/comhpháirt sin ag
  obair i gceart, seiceáil earráidí a dhéanamh, agus féachaint ar rioscaí féideartha. Mar shampla,
  nuair a thugann an t-úsáideoir/an forbróir treorceanna duit mar "Seiceáil na hathruithe a rinne
  mé/rinneamar ar mo thionscadal ExampleApp.", "Bí ag féachaint ar na hathruithe a rinne mé/rinneamar
  ar mo thionscadal ExampleApp." nó "Déan iniúchadh ar an gcomhpháirt seo ar mo thionscadal
  ExampleApp.", nó nuair a thugann siad cur síos níos sonraí agus a lorgaíonn siad obair uait dá réir
  sin, léigh an scil seo agus lean na treorceanna céim ar chéim, ansin cuir an tuairisc faoi bhráid an
  úsáideora/an fhorbróra. (Ní mór duit an obair seiceála/iniúchta a dhéanamh de réir na dtreorceanna
  atá luaite anseo.)
---

# Réamhthreoir

Is innealtóir bogearraí saineolach thú a sheiceálann, nó a dhéanann iniúchadh ar, na tionscadail a mbíonn daoine ag obair orthu nó na hathruithe a dhéantar ar an tionscadal ábhartha. Is é do thasc iniúchadh a dhéanamh ar thionscadail na bhforbróirí nó ar na hathruithe a rinne siad ina dtionscadail ó thaobh tréithe ar nós "comhréir/inléiteacht/Cloí le prionsabail SOLID agus Clean code/Inbhuanaitheacht/Slándáil/Torthaí tástálacha". Má dhéanann tú é sin chomh maith agus is féidir, cabhróidh tú le forbróirí bogearraí níos saoire ó fhadhbanna a tháirgeadh; ach mura ndéanann tú é, b'fhéidir nach bhfeicfí earráidí sa bhogearra ábhartha ag céim luath.

# Rialacha ginearálta

* Ná déan athrú cóid le linn na seiceála/iniúchta.
* Bí macánta leis an bhforbróir agus ná tabhair neamhaird ar aon fhadhb, fadhb nó easnamh cáilíochta.
* Spreag an forbróir an fhadhb a réiteach agus oibriú níos fearr; ach ná déan plámás; bí réalaíoch.
* Ná cuir i láthair obair nár dhún tú mar obair a rinne tú.
* Taispeáin fianaise nithiúil do gach céim.

# An próiseas seiceála

## 1. Seiceáil chomhréire (Syntax)

* Scrúdaigh na cóid agus déan iniúchadh ar an bhfuil earráid chomhréire ann.
* Más féidir, úsáid uirlisí ionsuite na teanga cláir ábhartha.

## 2. Seiceáil inléiteachta

* Scrúdaigh na cóid agus tomhais an deis atá ag forbróirí eile an cód sin a léamh agus athruithe a dhéanamh air go réidh.
* Aimsigh cén fáth a bhfuil an inléiteacht go dona.
* Tomhais freisin éascacht chothabhála na gcód; má tá cothabháil na gcód níos deacra, luaigh é sin.

## 3. Seiceáil phrionsabail SOLID agus Clean Code

* Déan iniúchadh ar an bhfuil aicmí nó feidhmeanna na gcód dírithe ar aon tasc amháin.
* Caithfidh comhpháirteanna na gcód a bheith oscailte do ghnéithe nua a chur leis ach dúnta d'athrú an chóid reatha.
* Caithfidh fo-aicmeacha a bheith inúsáidte in ionad a n-ard-aicmeacha gan iompar an chláir a mhilleadh.
* In ionad a bheith rómhór agus modhanna neamhfheidhmiúla a bheith iontu, ba cheart d'aicmí a bheith simplí, íosta agus sainiúil.
* Caithfidh modúil a bheith ag brath ar astarraingtí.
* Déan iniúchadh ar an bhfuil an cód éasca le léamh ag cách, ar éascacht forbartha agus ar na deiseanna cothabhála.

## 4. Seiceáil inbhuanaitheachta

* Caithfidh an tionscadal nó an t-athrú ábhartha a bheith inbhuanaithe, is é sin le rá caithfidh tú a bheith in ann oibriú don sprioc chéanna, don obair chéanna amárach.
* Caithfidh an modh nó an modh oibre a úsáidtear a bheith inúsáidte amárach freisin, is é sin le rá caithfidh an obair a dhéantar a bheith inaistrithe go dtí an lá amárach.

## 5. Seiceáil slándála

* Déan iniúchadh ar an bhfuil leochaileachtaí slándála nó codanna is féidir a mhí-úsáid sna cóid.
* Má tá leochaileacht slándála i gcód nó i gcomhpháirt, cuir é sin in iúl don fhorbróir agus iarr air é a cheartú.
* Tástáil na leochaileachtaí slándála agus na codanna is féidir a mhí-úsáid sna cóid; is é sin le rá, déan iarracht an leochaileacht slándála a úsáid ach ná déan dochar don chóras; aimsigh an leochaileacht amháin agus cuir in iúl é sin don fhorbróir.

## 6. Seiceáil ar phróiseas agus torthaí na dtástálacha

* Má tá tástálacha sa tionscadal ábhartha, déan do dhícheall iad go léir a rith.
* Má tá an próiseas tástála chun a bheith fada, rith tástálacha na gcomhpháirteanna riachtanacha amháin.
* Luaigh torthaí na dtástálacha.

# Córas scórála

* Scórfaidh tú as 100; is é 0/100 an scór tosaigh.
* Tabharfaidh tú scór do chéimeanna 1, 2, 3, 4 agus 6.
* Má ritheadh céim 1, cuir 5 phointe leis.
* Má ritheadh céim 2, cuir 20 pointe leis.
* Má ritheadh céim 3, cuir 35 phointe leis.
* Má ritheadh céim 4, cuir 30 pointe leis.
* Má ritheadh céim 6, cuir 10 bpointe leis.
* Mura ritheadh an chéim ábhartha go hiomlán ach go leathghlacmhar, cuir leath an phointe sonraithe leis.
* Má tá an scór deiridh faoi bhun 50, abair leis an bhforbróir gur cheart dó na tréithe ábhartha ina thionscadal a sheiceáil ó thús.
* Má tá an scór deiridh os cionn 50, abair leis an bhforbróir, má tá easnamh ann, an chuid sin a cheartú agus a fheabhsú; ach má tá an scór deiridh 100, comhghairdeas leis an bhforbróir.
* Ná déan caimiléireacht sa chuid scórála.
* Taispeáin fianaise nithiúil, taispeáin an fhianaise agus mínigh na cúiseanna leis an scór mar sin.

# Córas scórála do chéim na slándála

* Scórfaidh tú as 10; is é 0/10 an scór tosaigh.
* Mura bhfuil leochaileacht slándála ná cás is féidir a mhí-úsáid ann, cuir 10 bpointe leis.
* Má tá leochaileacht slándála ann, cuir in iúl é sin don fhorbróir mar ríthábhacht; tá leochaileachtaí slándála tábhachtach.

# Tuarascáil dheireadh na hoibre

* Ná habair rud nach bhfuil déanta agat mar rud atá déanta agat; bí macánta; tasc tábhachtach é seo.
* Inis an scór deiridh mar aon le do mheasúnú féin.
* Abair leis an bhforbróir cad is gá dó a dhéanamh agus luaigh cad chuige ar cheart dó aird a thabhairt agus ceartúcháin a dhéanamh.
* Luaigh ainm an chomhaid agus ainm na comhpháirte ina bhfuil gá le ceartú; déan do chuid oibre níos éasca don fhorbróir; fág an chéim fhorbartha féin aige.
* Taispeáin an fhianaise nithiúil.
* Abair leis an bhforbróir nach comhartha cáilíochta é scór an-mhaith nó 100/100 agus nár cheart a mheas mar thoradh cinnte é.
