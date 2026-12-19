# AI-SDS (Sistema de Desarrollo de Software con IA)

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

## ¿Qué es este proyecto?

Se trata de conjuntos de instrucciones diseñados para ayudar a las personas, ya sea que estén desarrollando (o quieran desarrollar) aplicaciones utilizando el enfoque de "vibe coding" con la ayuda de diversas herramientas de programación impulsadas por IA, o que sean desarrolladores que buscan aprovechar la IA para tareas específicas dentro de sus propios proyectos, a utilizar estas herramientas de IA con facilidad.

## El propósito del proyecto

El desarrollo de software mediante herramientas de programación impulsadas por IA, caracterizado por decisiones arquitectónicas más sistemáticas y precisas.

## ¿Cuál es mi objetivo con este proyecto?

Facilitar el trabajo de los desarrolladores y de las personas que desean dedicarse al desarrollo de software utilizando herramientas de programación impulsadas por IA, y, al mismo tiempo, establecer un sistema que anime a las personas a contribuir a este proyecto y a elegirlo.

## ¿Cuál es su valor desde mi perspectiva?

Hace unos meses, yo era alguien que no aceptaba realmente el uso de la IA en los procesos de desarrollo de software y, en cierta medida, todavía me siento así. No obstante, quería desarrollar un proyecto para abordar este desafío. Mi objetivo era crear conjuntos de instrucciones más sistemáticos y mejor alineados con los flujos de trabajo del desarrollo de software, que ayudaran a los modelos de IA a comprender más profundamente el desarrollo de software y, en última instancia, condujeran a la creación de productos de software de mayor calidad.

## ¿Con qué herramientas hice pruebas?

Puedo decir que, hasta ahora, solo he realizado pruebas con "opencode" y he comenzado a ver mejores resultados de lo habitual.

## Puntos a tener en cuenta / riesgos potenciales

* Antes de empezar a utilizar estos conjuntos de instrucciones, verifique si se alinean con sus propios procesos de desarrollo y satisfacen sus necesidades específicas. Si este proyecto no se adapta actualmente a su flujo de trabajo, podría considerar contribuir a su desarrollo posterior.
* No debe asumir que estas instrucciones siempre producirán resultados 100 % precisos; le recomiendo verificar la salida proporcionada por la IA.
* También puede probar estas instrucciones con diferentes modelos de IA. Compartir sus hallazgos, en particular qué modelos producen los resultados más precisos, sería una valiosa contribución para mejorar este repositorio entre todos.

## ¿Qué incluye?

Los conjuntos de instrucciones están disponibles en 17 idiomas, tal como en el sitio web de AI-SDS. Cada idioma utiliza los mismos archivos de contenido. (Por ejemplo: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* El archivo `AGENTS.md`, que define reglas sistemáticas para los agentes de programación.
* El comando `commands/review.md`, que le permite examinar un proyecto de código abierto e identificar sus deficiencias.
* El comando `commands/docs.md`, que le permite generar documentación para su proyecto.
* El comando `commands/create-test` se utiliza para crear pruebas ejecutables para sus proyectos.
* `commands/run-test` ejecuta las pruebas disponibles para sus proyectos e informa los resultados.
* La carpeta `agents/` incluye once agentes: un agente principal `orchestrator` que planifica el trabajo y delega tareas, un agente `ask` de solo lectura (todos los permisos de acción denegados, solo responde preguntas) y nueve subagentes especializados: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` y `tester`.
* Y habilidades diseñadas para ser reutilizables para diversas necesidades.

## ¿Cómo se usa?

* Elija su carpeta de idioma: `instructions/tr/` para turco, `instructions/en/` para inglés, `instructions/de/` para alemán o `instructions/fr/` para francés (como se indica en el sitio web de AI-SDS, está disponible en 17 idiomas diferentes).
* Si utiliza una distribución de Linux, diríjase al directorio ".config/opencode" y copie allí el archivo `AGENTS.md` de la carpeta del idioma elegido.
* Para comandos personalizados, diríjase al directorio ".config/opencode/commands" y copie allí sus comandos personalizados.
* Para agentes y habilidades, copie las carpetas `agents/` y `skills/` de la carpeta del idioma elegido en ".config/opencode".

## Historial de estrellas

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Gráfico del historial de estrellas" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
