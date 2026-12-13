# Registro de cambios breve de AI-SDS

Describe brevemente las mejoras realizadas en las instrucciones de AI-SDS o en el sitio web de AI-SDS.

## 2026-12-13 — Nueve subagentes especializados y un orchestrator

- El conjunto de agentes creció de uno a once: un `orchestrator` que planifica el trabajo y delega, el agente `ask` de solo lectura y nueve especialistas.
- Nuevos subagentes: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` y `tester`.
- El conjunto de instrucciones en inglés ahora incluye los mismos agentes que el turco, de modo que ambos idiomas se distribuyen con once archivos de agente.
- El catálogo y la documentación del sitio web enumeran cada agente con su modo y su tarea.

## 2026-12-12 — Banderas de países añadidas al menú de idiomas

- El menú de selección de idioma ahora muestra la bandera del país delante de cada nombre de idioma; por ejemplo, la bandera turca delante de «Türkçe».
- Las banderas se dibujan como gráficos vectoriales incrustados en lugar de emoji, por lo que se ven igual en todos los sistemas operativos y navegadores.
- El menú se ha ampliado ligeramente para que los nombres largos como «Português (Brasil)» ya no se corten.

## 2026-12-12 — El repositorio de GitHub de AI-SDS es ahora más minimalista y se añadió una sección de actualizaciones

- El repositorio de GitHub de AI-SDS se dividió en 2 carpetas para separar las instrucciones y el sitio web. (instructions/ y site/) Así resulta más cómodo trabajar en AI-SDS.
- Se añadió una sección de actualizaciones al sitio web de AI-SDS, de modo que ahora es más fácil seguir las mejoras realizadas tanto en las instrucciones como en el sitio web de AI-SDS.
- Se corrigieron los errores visuales que aparecían en el sitio web de AI-SDS al elegir un idioma distinto del inglés y el problema de que el tamaño de la barra de navegación cambiara al desplazarse hacia abajo.

## 2026-12-08 — Carga de idiomas más rápida

- Los paquetes de idioma ahora se descargan solo cuando se necesitan en lugar de todos a la vez, de modo que la primera visita es más ligera.
- Se renovó el cambio de tema e idioma para que la interfaz ya no se desplace mientras se carga una traducción.

## 2026-12-08 — 15 idiomas y un feed RSS

- La interfaz del sitio web ahora admite 15 idiomas.
- Un nuevo feed RSS permite a los lectores seguir el blog desde cualquier lector de feeds.

## 2026-12-07 — Búsqueda en el blog y menú de idiomas

- El blog incorporó búsqueda por palabras clave y filtros por etiquetas.
- Se añadió un menú desplegable para elegir el idioma de la interfaz.

## 2026-12-06 — Skill de traducción e instrucciones en inglés

- Se añadió la skill `translation-specialist` para traducir documentos.
- Las instrucciones de AI-SDS ahora están disponibles tanto en inglés como en turco.

## 2026-12-05 — Sección del blog

- La sección del blog se lanzó con sus primeras entradas.

## 2026-12-03 — Nuevo sitio web

- El sitio web de AI-SDS se lanzó con documentación, un catálogo y guías de instalación.
- Se añadieron al conjunto de instrucciones un agente `Ask` personalizado que puedes usar para situaciones de pregunta/respuesta y seis nuevas skills para casos específicos.
