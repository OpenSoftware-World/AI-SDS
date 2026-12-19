# AI-SDS (Sistema di sviluppo software con IA)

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

## Che cos'è questo progetto?

Si tratta di insiemi di istruzioni progettati per aiutare le persone, sia che stiano sviluppando (o desiderino sviluppare) applicazioni utilizzando l'approccio "vibe coding" con l'ausilio di vari strumenti di programmazione basati sull'IA, sia che siano sviluppatori che cercano di sfruttare l'IA per attività specifiche all'interno dei propri progetti, a utilizzare questi strumenti di IA con facilità.

## Lo scopo del progetto

Lo sviluppo di software mediante strumenti di programmazione basati sull'IA, caratterizzato da decisioni architetturali più sistematiche e accurate.

## Qual è il mio obiettivo per questo progetto?

Facilitare il lavoro di sviluppatori e persone che desiderano dedicarsi allo sviluppo software utilizzando strumenti di programmazione basati sull'IA, istituendo al contempo un sistema che incoraggi le persone a contribuire a questo progetto e a sceglierlo.

## Qual è il suo valore dal mio punto di vista?

Qualche mese fa ero una persona che non abbracciava davvero l'uso dell'IA nei processi di sviluppo software e, in una certa misura, lo penso ancora. Ciononostante, volevo sviluppare un progetto per affrontare questa sfida. Il mio obiettivo era creare insiemi di istruzioni più sistematici e meglio allineati ai flussi di lavoro dello sviluppo software, aiutando i modelli di IA a comprendere più a fondo lo sviluppo software e, in definitiva, portando alla creazione di prodotti software di qualità superiore.

## Su quali strumenti ho fatto test?

Posso dire che, finora, ho condotto test solo su "opencode" e ho iniziato a vedere risultati migliori del solito.

## Punti da considerare / rischi potenziali

* Prima di iniziare a utilizzare questi insiemi di istruzioni, verifica che siano in linea con i tuoi processi di sviluppo e soddisfino le tue esigenze specifiche. Se questo progetto attualmente non si adatta al tuo flusso di lavoro, potresti considerare di contribuire al suo ulteriore sviluppo.
* Non devi presumere che queste istruzioni producano sempre risultati accurati al 100%; ti consiglio di verificare l'output fornito dall'IA.
* Puoi anche testare queste istruzioni con diversi modelli di IA. Condividere i tuoi risultati, in particolare quali modelli producono i risultati più accurati, sarebbe un contributo prezioso per migliorare insieme questo repository.

## Cosa include?

Gli insiemi di istruzioni sono disponibili in 17 lingue, proprio come sul sito web di AI-SDS. Ogni lingua utilizza gli stessi file di contenuto. (Ad esempio: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, ecc.)

* Il file `AGENTS.md`, che definisce regole sistematiche per gli agenti di programmazione.
* Il comando `commands/review.md`, che ti consente di esaminare un progetto open source e identificarne le carenze.
* Il comando `commands/docs.md`, che ti consente di generare documentazione per il tuo progetto.
* Il comando `commands/create-test` viene utilizzato per creare test eseguibili per i tuoi progetti.
* `commands/run-test` esegue i test disponibili per i tuoi progetti e ne riporta i risultati.
* La cartella `agents/` include undici agenti: un agente principale `orchestrator` che pianifica il lavoro e delega, un agente `ask` in sola lettura (tutti i permessi di azione negati, risponde solo alle domande) e nove sotto-agenti specializzati: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
* E competenze progettate per essere riutilizzabili per diverse esigenze.

## Come si usa?

* Scegli la tua cartella di lingua: `instructions/tr/` per il turco, `instructions/en/` per l'inglese, `instructions/de/` per il tedesco o `instructions/fr/` per il francese (come indicato sul sito web di AI-SDS, è disponibile in 17 lingue diverse).
* Se utilizzi una distribuzione Linux, vai alla directory ".config/opencode" e copia lì il file `AGENTS.md` dalla cartella della lingua scelta.
* Per i comandi personalizzati, vai alla directory ".config/opencode/commands" e copia lì i tuoi comandi personalizzati.
* Per agenti e competenze, copia le cartelle `agents/` e `skills/` dalla cartella della lingua scelta in ".config/opencode".

## Cronologia delle stelle

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Grafico della cronologia delle stelle" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
