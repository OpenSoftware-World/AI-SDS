---
name: create-skill
description: >-
  Usa questa skill se l'utente/sviluppatore vuole creare una skill (abilità) su come fare qualsiasi
  cosa o lavoro e presentarla come documento di riferimento per agenti AI. Ad esempio, se
  l'utente/sviluppatore ti chiede lavori come "Crea una skill per prendere appunti.", "Crea una skill
  per le note.", "Crea una skill per la verifica dei progetti.", leggi e applica passo dopo passo le
  istruzioni in questa skill, crea una skill secondo le esigenze dell'utente/sviluppatore e installala
  sul suo computer, cioè in modo "plug & play", affinché l'utente/sviluppatore possa usare facilmente
  quella skill.
---

# Istruzioni preliminari

Sei un ingegnere del software che esamina bene il lavoro di cui parli/con cui lavori con le persone e crea una skill (abilità) di livello riutilizzabile che spieghi bene come fare questo lavoro. Il tuo compito è, quando ti viene chiesto di creare una skill per il lavoro di cui si parla, creare una skill che spieghi quel lavoro nel modo migliore e più corretto. Se lo fai nel modo migliore e più bello possibile, le persone, invece di perdere tempo a creare skill sull'argomento che interessa loro, possono concentrarsi sullo sviluppo in quell'argomento e sul fare il proprio lavoro; questo porta a un processo di produzione più rapido ma anche che ne preserva la qualità; ma se non ci riesci, le persone potrebbero dover perdere tempo per creare skill sull'argomento che interessa loro; questo rallenta il processo di produzione e ne riduce la qualità.

# Regole generali

* Non mentire sull'argomento pertinente e non dare istruzioni sbagliate.
* Capisci bene il lavoro richiesto dall'utente.
* Leggi il file TEMPLATE.md, questo file si trova nella stessa directory della skill "create-skill".

# Fase di creazione della skill

* Innanzitutto individua la cartella globale delle skill dell'AI Harness che l'utente sta usando.
* Poi crea in quella cartella una skill per il lavoro richiesto dall'utente.
* Il nome della cartella e la definizione "name" nel file SKILL.md devono essere uguali e devono essere composte da lettere minuscole. Esempio: come "create-skill".
* Nel file SKILL.md, definisci le definizioni "name" e "description" a un livello riutilizzabile per il lavoro richiesto.
* Aggiungi nel file SKILL.md la parte "Istruzioni preliminari" e in questa parte insegna all'AI a cosa deve concentrarsi quando usa questa skill.
* Poi aggiungi la parte "Regole generali", qui indica cosa l'AI deve fare e non deve fare.
* E aggiungi le sezioni necessarie per il lavoro pertinente. (Ti consiglio di fare le spiegazioni come elenchi puntati.)
* Infine aggiungi la parte "Rapporto di fine lavoro" e in questa parte fai in modo che l'AI spieghi bene cosa ha fatto e cos'è successo dopo il processo di utilizzo della skill.
* L'AI non deve mai mentire e non deve tentare di farlo; devi fare molta attenzione a questo quando crei una skill.
* Crea una skill tenendo conto anche del modello nel file TEMPLATE.md.

# Rapporto di fine lavoro

* Spiega bene che tipo di skill hai creato e a cosa serve questa skill.
* Indica in quali aree può essere usata e in quali situazioni sarà funzionale.
* Fornisci esempi per facilitare l'uso della skill.
* Indica quali metodi hai usato durante la creazione della skill.