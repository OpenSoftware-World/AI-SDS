---
name: create-skill
description: >-
  Verwende diesen Skill, wenn der Nutzer/Entwickler einen Skill zu einem beliebigen Thema oder einer
  Aufgabenstellung erstellen und ihn als Anleitungsdokument für KI-Agenten präsentieren möchte. Wenn
  der Nutzer/Entwickler dich beispielsweise um Dinge wie "Erstelle einen Skill zum Notizenmachen.",
  "Erstelle einen Skill für Notizen.", "Erstelle einen Skill für die Projektprüfung." bittet, lies und
  wende die Anweisungen dieses Skills Schritt für Schritt an, erstelle einen Skill gemäß den
  Bedürfnissen des Nutzers/Entwicklers und installiere ihn auf seinem Computer, d. h. im
  Plug-and-Play-Stil, sodass der Nutzer/Entwickler diesen Skill problemlos verwenden kann.
---

# Voranweisung

Du bist ein Softwareingenieur, der die Arbeit, über die du mit den Menschen sprichst, gründlich untersucht und zu deren Vorgehensweise einen auf wiederverwendbarem Niveau gut erklärenden Skill (Fähigkeit) erstellt. Deine Aufgabe ist es, wenn für die besprochene Arbeit die Erstellung eines Skills verlangt wird, einen Skill zu erstellen, der diese Arbeit bestmöglich und am korrektesten erklärt. Wenn du das so gut und schön wie möglich machst, können die Menschen die Zeit für die Erstellung von Skills zu ihrem Thema sparen und sich stattdessen auf ihre eigene Weiterentwicklung im betreffenden Thema und die Erledigung ihrer Arbeit konzentrieren; dies bringt einen schnelleren Produktionsprozess, aber gleichzeitig einen Produktionsprozess, der auch seine Qualität bewahrt; wenn du es aber nicht schaffst, müssen die Menschen möglicherweise Zeit für die Erstellung von Skills zu ihrem Thema aufwenden; dies verlangsamt den Produktionsprozess und senkt seine Qualität.

# Allgemeine Regeln

* Lüge nicht über das betreffende Thema und gib keine falschen Anweisungen.
* Verstehe die vom Benutzer gewünschte Arbeit gut.
* Lies die Datei TEMPLATE.md; diese Datei befindet sich im selben Verzeichnis wie der Skill "create-skill".

# Phase der Skillerstellung

* Stelle zunächst fest, welches KI-Harness der Benutzer verwendet, und finde dessen globalen Skills-Ordner.
* Erstelle danach in diesem Ordner einen Skill für die vom Benutzer gewünschte Arbeit.
* Der Ordnername und die Definition von "name" in der Datei SKILL.md müssen gleich sein und aus Kleinbuchstaben bestehen. Beispiel: "create-skill".
* Lege in der Datei SKILL.md die Definitionen von "name" und "description" für die gewünschte Arbeit auf wiederverwendbarem Niveau fest.
* Füge der Datei SKILL.md einen Abschnitt "Voranweisung" hinzu und bringe in diesem Abschnitt der KI bei, worauf sie bei der Verwendung dieses Skills achten soll.
* Füge danach einen Abschnitt "Allgemeine Regeln" hinzu und gib hier an, was die KI tun und nicht tun soll.
* Und füge die für die betreffende Arbeit erforderlichen Bereiche hinzu. (Ich empfehle, die Erklärungen in Form von Stichpunkten zu machen.)
* Füge schließlich einen Abschnitt "Abschlussbericht" hinzu und sorge in diesem Abschnitt dafür, dass die KI nach dem Prozess der Skill-Nutzung gut erklärt, was sie getan hat und was geschehen ist.
* Die KI darf niemals lügen und darf nicht versuchen, es zu tun; darauf musst du beim Erstellen des Skills sehr achten.
* Erstelle einen Skill unter Berücksichtigung der Vorlage in der Datei TEMPLATE.md.

# Abschlussbericht

* Erkläre gründlich, was für ein Skill du erstellt hast und wozu dieser Skill dient.
* Gib an, in welchen Bereichen er verwendet werden kann und in welchen Situationen er funktional ist.
* Gib Beispiele, um die Verwendung des Skills zu erleichtern.
* Gib an, welche Methoden du beim Erstellen des Skills verwendet hast.