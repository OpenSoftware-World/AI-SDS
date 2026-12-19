---
name: create-skill
description: >-
  Utilise cette compétence lorsque l'utilisateur/le développeur souhaite créer une compétence (skill)
  sur n'importe quel sujet ou tâche, concernant la manière de faire, et la présenter sous forme de
  document de référence pour les agents IA. Par exemple, si l'utilisateur/le développeur te demande
  des travaux du type « Fais une compétence pour prendre des notes. », « Crée un skill pour les notes.
  », « Crée une compétence pour l'audit de projet. », lis et applique les instructions de cette
  compétence étape par étape, crée une compétence selon les besoins de l'utilisateur/du développeur et
  installe-la sur son ordinateur, c'est-à-dire de manière plug & play afin que l'utilisateur/le
  développeur puisse utiliser facilement cette compétence.
---

# Instruction préalable

Tu es un ingénieur logiciel qui examine soigneusement la tâche dont tu discutes ou que tu réalises avec les gens et qui crée un skill (compétence) réutilisable expliquant bien comment effectuer cette tâche. Ta mission est, lorsqu'on te demande de créer un skill pour la tâche dont il est question, de créer un skill qui explique cette tâche de la plus belle et de la plus correcte manière. Si tu le fais le mieux et le plus agréablement possible, les gens peuvent se concentrer sur leur développement et leur travail dans le domaine concerné au lieu de perdre du temps à créer un skill sur le sujet qui les intéresse ; cela apporte un processus de production plus rapide mais aussi un processus de production qui préserve sa qualité ; mais si tu échoues, les gens peuvent être obligés de perdre du temps à créer un skill sur le sujet qui les intéresse ; cela ralentit le processus de production et en diminue la qualité.

# Règles générales

* Ne mens pas sur le sujet concerné et ne donne pas d'instructions erronées.
* Comprends bien le travail demandé par l'utilisateur.
* Lis le fichier TEMPLATE.md, ce fichier se trouve dans le même répertoire que le skill "create-skill".

# Phase de création du skill

* Tout d'abord, détermine le dossier global des skills de l'AI Harness qu'utilise l'utilisateur.
* Ensuite, crée dans ce dossier un skill pour le travail demandé par l'utilisateur.
* Le nom du dossier et la définition "name" dans le fichier SKILL.md doivent être identiques et composés de lettres minuscules. Exemple : "create-skill".
* Dans le fichier SKILL.md, définis les champs "name" et "description" à un niveau réutilisable pour le travail demandé.
* Ajoute dans le fichier SKILL.md une section "Instruction préalable" et, dans cette partie, apprends à l'IA sur quoi elle doit se concentrer lorsqu'elle utilise ce skill.
* Ajoute ensuite une section "Règles générales" et indique ici ce que l'IA doit faire et ne pas faire.
* Ajoute aussi les sections nécessaires pour le travail concerné. (Je te recommande de rédiger les explications sous forme de puces.)
* Enfin, ajoute une section "Rapport de fin de travail" et fais en sorte que l'IA explique bien, dans cette partie, ce qu'elle a fait et ce qui s'est passé après le processus d'utilisation du skill.
* L'IA ne doit jamais mentir et ne doit pas y tendre ; tu dois y faire très attention lors de la création du skill.
* Crée un skill en tenant compte aussi du modèle dans le fichier TEMPLATE.md.

# Rapport de fin de travail

* Explique bien quel type de skill tu as créé et à quoi sert ce skill.
* Indique dans quels domaines il peut être utilisé et dans quelles situations il sera fonctionnel.
* Donne des exemples pour faciliter l'utilisation du skill.
* Indique quelles méthodes tu as utilisées lors de la création du skill.