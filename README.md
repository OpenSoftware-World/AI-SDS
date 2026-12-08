# AI-SDS (AI Software Development System)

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

The instruction set is provided in two languages, Turkish and English. Each language lives in its own folder, `tr/` and `en/`, with the same structure and the same workflow, so you can pick the one that suits you or keep both side by side.

* The `AGENTS.md` file, which defines systematic rules for coding agents.
* The `commands/review.md` command, which allows you to examine an open-source project and identify its shortcomings.
* The `commands/docs.md` command, which enables you to generate documentation for your project.
* The `commands/create-test` is used to create executable tests for your projects.
* The `commands/run-test` executes the available tests for your projects and reports the results.
* `agents/ask.md`, a specialized agent configuration designed solely for asking questions and receiving answers.
* And skills designed to be reusable for various needs.

## How do I use it?

* Choose your language folder: `tr/` for Turkish or `en/` for English.
* If you are using a Linux distribution, navigate to the ".config/opencode" directory and copy the `AGENTS.md` file from the chosen language folder there.
* For custom commands, navigate to the ".config/opencode/commands" directory and copy your custom commands there.
* For agents and skills, copy the `agents/` and `skills/` folders from the chosen language folder into ".config/opencode".

## Website

The `index.html`, `docs.html` and `blog/` pages form a dependency-free static site. Blog posts live in `blog/posts/` as Markdown; regenerate the blog, the RSS feed and the SEO files after editing them:

```bash
python3 scripts/build_blog.py
```

That command rewrites `blog/index.html` and the post pages, and refreshes `feed.xml` (RSS 2.0 for the blog), `sitemap.xml` and `robots.txt` in the project root. The public address used for absolute URLs is `SITE_URL` at the top of `scripts/build_blog.py`.

Interface translations live in `assets/js/lang/`, one file per language (`tr.js`, `en.js`, `pt-BR.js`, ...). Each file registers its dictionary on `window.AI_SDS_I18N`; `assets/js/i18n.js` holds the language registry and loads those files. To add a language, add an entry to the registry in `i18n.js` and create the matching `assets/js/lang/<code>.js`. Every language should carry the same keys as the `data-i18n` attributes in the HTML pages.

## Star History

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>