# Journal des modifications court d'AI-SDS

Décrit brièvement les améliorations apportées aux instructions d'AI-SDS ou au site web d'AI-SDS.

## 2026-12-13 — Neuf sous-agents spécialisés et un orchestrator

- L'ensemble d'agents est passé d'un à onze : un `orchestrator` qui planifie le travail et délègue, l'agent `ask` en lecture seule et neuf spécialistes.
- Nouveaux sous-agents : `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` et `tester`.
- L'ensemble d'instructions en anglais contient désormais les mêmes agents que le turc ; les deux langues livrent donc onze fichiers d'agent.
- Le catalogue et la documentation du site web listent chaque agent avec son mode et sa tâche.

## 2026-12-12 — Drapeaux des pays ajoutés au menu des langues

- Le menu de sélection de la langue affiche désormais le drapeau du pays devant chaque nom de langue ; par exemple le drapeau turc devant « Türkçe ».
- Les drapeaux sont dessinés en graphiques vectoriels intégrés plutôt qu’en emoji, afin d’apparaître de la même façon sur tous les systèmes d’exploitation et navigateurs.
- Le menu a été légèrement élargi pour que les noms longs comme « Português (Brasil) » ne soient plus tronqués.

## 2026-12-12 — Le dépôt GitHub d'AI-SDS est désormais plus minimaliste, une section Mises à jour a été ajoutée

- Le dépôt GitHub d'AI-SDS a été réparti en 2 dossiers afin de séparer les instructions et le site web. (instructions/ et site/) Travailler sur AI-SDS en devient plus confortable.
- Une section Mises à jour a été ajoutée au site web d'AI-SDS, ce qui permet de suivre plus facilement les améliorations apportées aux instructions d'AI-SDS comme au site web.
- Les erreurs visuelles qui apparaissaient sur le site web d'AI-SDS lors du choix d'une langue autre que l'anglais, ainsi que le changement de taille de la barre de navigation lors du défilement vers le bas, ont été corrigés.

## 2026-12-08 — Chargement des langues plus rapide

- Les packs de langues ne sont désormais téléchargés que lorsqu'ils sont nécessaires plutôt que tous en même temps, ce qui allège la première visite.
- Le changement de thème et de langue a été retravaillé pour que l'interface ne saute plus pendant le chargement d'une traduction.

## 2026-12-08 — 15 langues et un flux RSS

- L'interface du site prend désormais en charge 15 langues.
- Un nouveau flux RSS permet aux lecteurs de suivre le blog depuis n'importe quel lecteur de flux.

## 2026-12-07 — Recherche du blog et menu de langue

- Le blog a gagné une recherche par mots-clés et des filtres par étiquette.
- Un menu déroulant a été ajouté pour choisir la langue de l'interface.

## 2026-12-06 — Compétence de traduction et instructions en anglais

- La compétence `translation-specialist` a été ajoutée pour traduire des documents.
- Les instructions d'AI-SDS sont désormais disponibles en anglais ainsi qu'en turc.

## 2026-12-05 — Section blog

- La section blog a été lancée avec ses premiers articles.

## 2026-12-03 — Nouveau site web

- Le site web d'AI-SDS a été lancé avec de la documentation, un catalogue et des guides d'installation.
- Un agent `Ask` personnalisé utilisable pour les situations de question/réponse et six nouvelles compétences pour des cas spécifiques ont été ajoutés à l'ensemble d'instructions.
