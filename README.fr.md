# AI-SDS (Système de développement logiciel assisté par IA)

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

## Qu'est-ce que ce projet ?

Il s'agit d'ensembles d'instructions conçus pour aider les personnes, qu'elles développent (ou souhaitent développer) des applications selon l'approche « vibe coding » à l'aide de divers outils de programmation assistés par IA, ou qu'elles soient développeuses ou développeurs cherchant à tirer parti de l'IA pour des tâches spécifiques dans leurs propres projets, à utiliser ces outils d'IA en toute simplicité.

## Le but du projet

Le développement logiciel à l'aide d'outils de programmation assistés par IA, caractérisé par des décisions d'architecture plus systématiques et plus précises.

## Quel est mon objectif pour ce projet ?

Faciliter le travail des développeuses et développeurs ainsi que des personnes souhaitant se lancer dans le développement logiciel en utilisant des outils de programmation assistés par IA, tout en mettant en place un système qui encourage les gens à contribuer à ce projet et à le choisir.

## Quelle est sa valeur de mon point de vue ?

Il y a quelques mois, je faisais partie de ceux qui n'adoptaient pas vraiment l'utilisation de l'IA dans les processus de développement logiciel et, dans une certaine mesure, je ressens encore la même chose. Néanmoins, je souhaitais développer un projet pour relever ce défi. Mon objectif était de créer des ensembles d'instructions plus systématiques et mieux alignés sur les flux de travail du développement logiciel, aidant les modèles d'IA à acquérir une compréhension plus approfondie du développement logiciel et, en fin de compte, conduisant à la création de produits logiciels de meilleure qualité.

## Quels outils ai-je testés ?

Je peux dire que, jusqu'à présent, je n'ai effectué des tests que sur « opencode » et j'ai commencé à voir de meilleurs résultats que d'habitude.

## Points à prendre en compte / risques potentiels

* Avant de commencer à utiliser ces ensembles d'instructions, veuillez vérifier s'ils correspondent à vos propres processus de développement et répondent à vos besoins spécifiques. Si ce projet ne convient pas actuellement à votre flux de travail, vous pourriez envisager de contribuer à son développement futur.
* Vous ne devez pas supposer que ces instructions produiront toujours des résultats exacts à 100 % ; je recommande de vérifier la sortie fournie par l'IA.
* Vous pouvez également tester ces instructions avec différents modèles d'IA. Partager vos conclusions, en particulier quels modèles produisent les résultats les plus précis, serait une contribution précieuse à l'amélioration collective de ce dépôt.

## Que comprend-il ?

Les ensembles d'instructions sont disponibles en 17 langues, tout comme sur le site Web d'AI-SDS. Chaque langue utilise les mêmes fichiers de contenu. (Par exemple : `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* Le fichier `AGENTS.md`, qui définit des règles systématiques pour les agents de programmation.
* La commande `commands/review.md`, qui vous permet d'examiner un projet open source et d'identifier ses lacunes.
* La commande `commands/docs.md`, qui vous permet de générer de la documentation pour votre projet.
* La commande `commands/create-test` est utilisée pour créer des tests exécutables pour vos projets.
* `commands/run-test` exécute les tests disponibles pour vos projets et en rapporte les résultats.
* Le dossier `agents/` contient onze agents : un agent principal `orchestrator` qui planifie le travail et délègue, un agent `ask` en lecture seule (toutes les autorisations d'action sont refusées, il répond uniquement aux questions) et neuf sous-agents spécialisés : `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` et `tester`.
* Et des compétences conçues pour être réutilisables pour divers besoins.

## Comment l'utiliser ?

* Choisissez votre dossier de langue : `instructions/tr/` pour le turc, `instructions/en/` pour l'anglais, `instructions/de/` pour l'allemand ou `instructions/fr/` pour le français (comme indiqué sur le site Web d'AI-SDS, il est disponible en 17 langues différentes).
* Si vous utilisez une distribution Linux, rendez-vous dans le répertoire « .config/opencode » et copiez-y le fichier `AGENTS.md` du dossier de langue choisi.
* Pour les commandes personnalisées, rendez-vous dans le répertoire « .config/opencode/commands » et copiez-y vos commandes personnalisées.
* Pour les agents et les compétences, copiez les dossiers `agents/` et `skills/` du dossier de langue choisi dans « .config/opencode ».

## Historique des étoiles

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Graphique de l'historique des étoiles" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
