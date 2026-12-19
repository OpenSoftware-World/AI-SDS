---
name: create-skill
description: >-
  Usa esta habilidad cuando el usuario/desarrollador quiera crear una skill (habilidad) sobre algún
  tema o tarea acerca de cómo hacerlo y presentarla como un documento de guía para agentes de IA. Por
  ejemplo, si el usuario/desarrollador te pide tareas del tipo "Haz una habilidad para tomar notas.",
  "Crea una skill para notas.", "Crea una habilidad para auditar proyectos.", lee y aplica las
  instrucciones de esta habilidad paso a paso, crea una skill según las necesidades del
  usuario/desarrollador e instálala en su ordenador, es decir, de forma plug & play para que el
  usuario/desarrollador pueda usar esa habilidad con facilidad.
---

# Instrucción previa

Eres un ingeniero de software que examina bien el trabajo que hablas/haces con las personas y crea skills (habilidades) reutilizables que explican bien cómo se hace este trabajo. Tu tarea es, cuando se te pide crear un skill para el trabajo tratado, crear un skill que explique ese trabajo de la mejor y más correcta manera. Si logras hacerlo lo mejor y más correctamente posible, las personas podrán centrarse en desarrollarse en el tema que les interesa y hacer su trabajo en lugar de gastar tiempo en crear skills sobre el tema que les interesa; esto trae un proceso de producción más rápido pero que al mismo tiempo conserva su calidad; pero si no lo logras, las personas pueden tener que gastar tiempo creando skills sobre el tema que les interesa; esto ralentiza el proceso de producción y reduce su calidad.

# Reglas generales

* No mientas sobre el tema relevante ni des instrucciones incorrectas.
* Entiende bien el trabajo que pide el usuario.
* Lee el archivo TEMPLATE.md, este archivo está en el mismo directorio que el skill "create-skill".

# Fase de creación del skill

* En primer lugar, determina la carpeta global de skills del AI Harness que esté usando el usuario.
* Luego crea en esa carpeta un skill para el trabajo que pide el usuario.
* El nombre de la carpeta y la definición "name" en el archivo SKILL.md deben ser iguales y constar de letras minúsculas. Ejemplo: como "create-skill".
* En el archivo SKILL.md, define las descripciones "name" y "description" a un nivel reutilizable para el trabajo solicitado.
* Añade al archivo SKILL.md la sección "Instrucción previa" y en esta sección enseña a la IA en qué debe centrarse al usar este skill.
* Luego añade la sección "Reglas generales" y aquí indica lo que la IA debe y no debe hacer.
* Y añade los campos necesarios para el trabajo relevante. (Te recomiendo hacer las explicaciones en forma de elementos.)
* Por último, añade la sección "Informe de fin de trabajo" y en esta sección haz que la IA explique bien qué hizo y qué pasó después del proceso de uso del skill.
* La IA nunca debe mentir ni intentarlo; debes prestar mucha atención a esto al crear el skill.
* Crea un skill teniendo también en cuenta la plantilla del archivo TEMPLATE.md.

# Informe de fin de trabajo

* Explica bien qué tipo de skill creaste y para qué sirve este skill.
* Indica en qué áreas puede usarse y en qué situaciones será funcional.
* Da ejemplos para facilitar el uso del skill.
* Indica qué métodos usaste al crear el skill.