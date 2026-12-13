# Changelog breve di AI-SDS

Descrive brevemente i miglioramenti apportati alle istruzioni di AI-SDS o al sito web di AI-SDS.

## 2026-12-13 — Nove subagenti specializzati e un orchestrator

- L'insieme degli agenti è passato da uno a undici: un `orchestrator` che pianifica il lavoro e delega, l'agente `ask` in sola lettura e nove specialisti.
- Nuovi subagenti: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` e `tester`.
- Il set di istruzioni inglese ora contiene gli stessi agenti di quello turco, quindi entrambe le lingue distribuiscono undici file di agente.
- Il catalogo del sito e la documentazione elencano ogni agente con la sua modalità e il suo compito.

## 2026-12-12 — Aggiunte le bandiere dei paesi al menu delle lingue

- Il menu di selezione della lingua ora mostra la bandiera del paese prima di ogni nome di lingua; per esempio la bandiera turca prima di «Türkçe».
- Le bandiere sono disegnate come grafica vettoriale incorporata invece che come emoji, così appaiono identiche su ogni sistema operativo e browser.
- Il menu è stato leggermente allargato affinché i nomi lunghi come «Português (Brasil)» non vengano più troncati.

## 2026-12-12 — Il repository GitHub di AI-SDS è ora più minimale, aggiunta una sezione Aggiornamenti

- Il repository GitHub di AI-SDS è stato suddiviso in 2 cartelle per separare le istruzioni e il sito web. (instructions/ e site/) Così lavorare su AI-SDS è più comodo.
- È stata aggiunta una sezione Aggiornamenti al sito web di AI-SDS, così ora è più facile seguire i miglioramenti apportati sia alle istruzioni di AI-SDS sia al sito web.
- Sono stati corretti gli errori visivi che comparivano sul sito web di AI-SDS scegliendo una lingua diversa dall'inglese e il problema per cui la dimensione della barra di navigazione cambiava scorrendo verso il basso.

## 2026-12-08 — Caricamento delle lingue più rapido

- I pacchetti linguistici ora vengono scaricati solo quando servono invece che tutti insieme, così la prima visita è più leggera.
- Il cambio di tema e lingua è stato rielaborato affinché l'interfaccia non salti più mentre si carica una traduzione.

## 2026-12-08 — 15 lingue e un feed RSS

- L'interfaccia del sito ora supporta 15 lingue.
- Un nuovo feed RSS permette ai lettori di seguire il blog da qualsiasi lettore di feed.

## 2026-12-07 — Ricerca nel blog e menu delle lingue

- Il blog ha ottenuto la ricerca per parole chiave e i filtri per tag.
- È stato aggiunto un menu a tendina per scegliere la lingua dell'interfaccia.

## 2026-12-06 — Skill di traduzione e istruzioni in inglese

- È stata aggiunta la skill `translation-specialist` per tradurre documenti.
- Le istruzioni di AI-SDS sono ora disponibili sia in inglese che in turco.

## 2026-12-05 — Sezione blog

- La sezione blog è stata lanciata con i suoi primi articoli.

## 2026-12-03 — Nuovo sito web

- Il sito web di AI-SDS è stato lanciato con documentazione, un catalogo e guide all'installazione.
- Al set di istruzioni sono stati aggiunti un agente `Ask` personalizzato da usare per le situazioni di domanda/risposta e sei nuove skill per casi specifici.
