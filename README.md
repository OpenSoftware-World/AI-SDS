# AI-SDS (AI Software Development System)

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

## What is this project?

These are sets of instructions designed to help individuals whether they are developing (or looking to develop) applications using the "vibe coding" approach with the aid of various AI-powered coding tools, or are developers seeking to leverage AI for specific tasks within their own projects use these AI tools with ease.

## The purpose of the project

It is the development of software using AI-powered coding tools, characterized by more systematic and accurate architectural decisions.

## What is my goal for this project?

To facilitate the work of developers and individuals looking to engage in software development by using AI-powered coding tools, while also establishing a system that encourages people to contribute to and choose this project.

## What is its value from my perspective?

A few months ago, I was someone who didn’t really embrace the use of AI in software development processes and, to some extent, I still feel that way. Nevertheless, I wanted to develop a project to address this challenge. My goal was to create sets of instructions that are more systematic and better aligned with software development workflows, helping AI models gain a deeper understanding of software development and, ultimately, leading to the creation of higher-quality software products.

## Which tools did I test on?

I can say that, so far, I have only conducted tests on "opencode," and I have begun to see better results than usual.

## Points to consider / potential risks

* Before you begin using these sets of instructions, please verify whether they align with your own development processes and meet your specific needs. If this project does not currently suit your workflow, you might consider contributing to its further development.
* You should not assume that these instructions will always yield 100% accurate results; I recommend verifying the output provided by the AI.
* You can also test these instructions across different AI models. Sharing your findings specifically which models produce the most accurate results would be a valuable contribution toward improving this repository together.

## What does it include?

The instruction sets are available in 17 languages, just as they are on the AI-SDS website. Each language uses the same content files. (For example: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/`, etc.)

* The `AGENTS.md` file, which defines systematic rules for coding agents.
* The `commands/review.md` command, which allows you to examine an open-source project and identify its shortcomings.
* The `commands/docs.md` command, which enables you to generate documentation for your project.
* The `commands/create-test` is used to create executable tests for your projects.
* The `commands/run-test` executes the available tests for your projects and reports the results.
* The `agents/` folder ships eleven agents: one `orchestrator` primary agent that plans work and delegates, one read-only `ask` agent (all action permissions denied, it only answers questions), and nine specialist subagents: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` and `tester`.
* And skills designed to be reusable for various needs.

## How do I use it?

* Choose your language folder: `instructions/tr/` for Turkish or `instructions/en/` for English or `instructions/de/` for German or `instructions/fr/` for French (As noted on the AI-SDS website, it is available in 17 different languages.).
* If you are using a Linux distribution, navigate to the ".config/opencode" directory and copy the `AGENTS.md` file from the chosen language folder there.
* For custom commands, navigate to the ".config/opencode/commands" directory and copy your custom commands there.
* For agents and skills, copy the `agents/` and `skills/` folders from the chosen language folder into ".config/opencode".

## Star History

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
