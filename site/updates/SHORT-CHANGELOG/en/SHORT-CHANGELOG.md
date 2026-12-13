# AI-SDS short changelog

Briefly describes the improvements made to the AI-SDS instructions or to the AI-SDS website.

## 2026-12-13 — Nine specialist subagents and an orchestrator

- The agent set grew from one to eleven: an `orchestrator` that plans work and delegates, the read-only `ask` agent, and nine specialists.
- New subagents: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` and `tester`.
- The English instruction set now carries the same agents as the Turkish one, so both languages ship eleven agent files.
- The website catalog and documentation list every agent with its mode and job.

## 2026-12-12 — Country flags added to the language menu

- The country flag is now shown before each language name in the language selection menu; the Turkish flag sits before “Türkçe”, for example.
- Flags are drawn as inline vector graphics instead of emoji, so they look the same on every operating system and browser.
- The menu was widened slightly so that long names such as “Português (Brasil)” are no longer truncated.

## 2026-12-12 — AI-SDS GitHub repository made more minimal, Updates section added

- The AI-SDS GitHub repository was split into 2 folders so that the instructions and the website are kept apart. (instructions/ and site/) This makes working on AI-SDS more comfortable.
- An Updates section was added to the AI-SDS website, making it easier to follow the improvements made to both the AI-SDS instructions and the website.
- Fixed the visual errors that appeared on the AI-SDS website when choosing a language other than English, and the navbar size changing when scrolling down.

## 2026-12-08 — Faster language loading

- Language packs are now downloaded only when they are needed instead of all at once, so the first visit is lighter.
- Theme and language switching were reworked so the interface no longer jumps while a translation loads.

## 2026-12-08 — 15 languages and an RSS feed

- The website interface now supports 15 languages.
- A new RSS feed lets readers follow the blog from any feed reader.

## 2026-12-07 — Blog search and language menu

- The blog gained keyword search and tag filters.
- A dropdown menu was added for choosing the interface language.

## 2026-12-06 — Translation skill and English instructions

- The `translation-specialist` skill was added for translating documents.
- The AI-SDS instructions became available in English as well as Turkish.

## 2026-12-05 — Blog section

- The blog section launched with its first posts.

## 2026-12-03 — New website

- The AI-SDS website launched with documentation, a catalog and installation guides.
- A customized `Ask` agent that you can use for Question/Answer situations and six new skills for specific cases were added to the instruction set.
