#!/usr/bin/env python3

"""Build the Updates page from site/updates/SHORT-CHANGELOG/<language>/SHORT-CHANGELOG.md.

Each language keeps its own changelog under the SHORT-CHANGELOG folder. English
is the canonical language and the data source of the page: the generated HTML
contains the English entries so the page still works without JavaScript, while
``updates/updates-data.js`` carries every translation so the browser can swap the
entries when the visitor changes the interface language.

Each entry starts with a ``## YYYY-MM-DD — Title`` heading; everything until the
next heading becomes the entry body and is rendered with the blog's Markdown
renderer so both sections share the same formatting rules.

Run this script after editing a changelog:

    python3 site/scripts/build_updates.py
"""

from __future__ import annotations

import html
import json
import re
import sys
from dataclasses import dataclass
from datetime import date
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
# The script lives in site/scripts/, so the site root is its parent folder.
SITE_DIR = SCRIPTS_DIR.parent
UPDATES_DIR = SITE_DIR / "updates"
CHANGELOG_DIR = UPDATES_DIR / "SHORT-CHANGELOG"
CHANGELOG_NAME = "SHORT-CHANGELOG.md"
DEFAULT_CHANGELOG_LANG = "en"
OUTPUT = UPDATES_DIR / "index.html"
DATA_OUTPUT = UPDATES_DIR / "updates-data.js"

SITE_URL = "https://opensoftware-world.com/AI-SDS/"
UPDATES_URL = SITE_URL + "updates/"
FEED_URL = SITE_URL + "feed.xml"

# The changelog bodies use the blog's Markdown renderer. Keeping one renderer
# means lists, links and inline code look the same in both sections.
sys.path.insert(0, str(SCRIPTS_DIR))
from build_blog import CSP_META, format_date, render_markdown  # noqa: E402

HEADING_RE = re.compile(r"^##\s+(\d{4}-\d{2}-\d{2})\s*[—–-]\s*(.+?)\s*$")


class UpdateError(Exception):
    """Raised when the changelog cannot be parsed safely."""


@dataclass
class Entry:
    date: date
    title: str
    body: str


# ---------- Parsing ----------


def changelog_languages() -> list[str]:
    """Return the language codes that have a changelog folder, English first."""
    if not CHANGELOG_DIR.is_dir():
        raise UpdateError(f"{CHANGELOG_DIR.name} folder is missing")

    codes = sorted(
        folder.name
        for folder in CHANGELOG_DIR.iterdir()
        if folder.is_dir() and (folder / CHANGELOG_NAME).is_file()
    )
    if DEFAULT_CHANGELOG_LANG not in codes:
        raise UpdateError(
            f"{DEFAULT_CHANGELOG_LANG}/{CHANGELOG_NAME} is missing from "
            f"{CHANGELOG_DIR.name}"
        )
    codes.remove(DEFAULT_CHANGELOG_LANG)
    return [DEFAULT_CHANGELOG_LANG] + codes


def load_entries(code: str) -> list[Entry]:
    """Read one language's changelog and return its entries, newest first."""
    source = CHANGELOG_DIR / code / CHANGELOG_NAME
    if not source.is_file():
        raise UpdateError(f"{code}/{CHANGELOG_NAME} is missing")
    label = f"{code}/{CHANGELOG_NAME}"

    entries: list[Entry] = []
    current_date: date | None = None
    current_title = ""
    body_lines: list[str] = []

    def flush() -> None:
        if current_date is None:
            return
        entries.append(Entry(current_date, current_title, "\n".join(body_lines).strip()))

    for number, line in enumerate(source.read_text(encoding="utf-8").splitlines(), start=1):
        if line.startswith("## "):
            match = HEADING_RE.match(line)
            if not match:
                raise UpdateError(
                    f"{label}: line {number} must look like "
                    "'## YYYY-MM-DD — Title'"
                )
            flush()
            try:
                current_date = date.fromisoformat(match.group(1))
            except ValueError as error:
                raise UpdateError(
                    f"{label}: line {number} has an invalid date"
                ) from error
            current_title = match.group(2)
            body_lines = []
        elif current_date is not None:
            body_lines.append(line)

    flush()

    # Newest first, while keeping the file order for entries that share a date.
    entries.sort(key=lambda entry: entry.date, reverse=True)
    return entries


def load_translations() -> dict[str, list[Entry]]:
    """Read every available changelog, keyed by language code."""
    return {code: load_entries(code) for code in changelog_languages()}


def render_data(translations: dict[str, list[Entry]]) -> str:
    """Serialize the entries as a small script the browser can read directly."""
    blocks = []
    for code, entries in translations.items():
        items = [
            {
                "date": entry.date.isoformat(),
                "title": entry.title,
                "html": render_markdown(entry.body)[0],
            }
            for entry in entries
        ]
        payload = json.dumps(items, ensure_ascii=False, indent=2)
        blocks.append(f"window.AI_SDS_UPDATES[{json.dumps(code)}] = {payload};")

    return (
        "/* Generated by site/scripts/build_updates.py — do not edit by hand.\n"
        "   Changelog translations, consumed by assets/js/main.js. */\n"
        "window.AI_SDS_UPDATES = window.AI_SDS_UPDATES || {};\n\n"
        + "\n\n".join(blocks)
        + "\n"
    )


# ---------- Shared page chrome ----------


def page_header() -> str:
    """Navigation shared by the generated pages (paths relative to /updates/)."""
    return """  <header class="site-header">
    <nav class="nav" aria-label="Main menu" data-i18n-attr="aria-label:nav.label">
      <a class="brand" href="../index.html" aria-label="AI-SDS home" data-i18n-attr="aria-label:brand.home">
        <span class="brand-mark" aria-hidden="true">A</span>
        <span class="brand-text">
          <span class="brand-name">AI-SDS</span>
          <span class="brand-sub" data-i18n="brand.sub">for everyone</span>
        </span>
      </a>

      <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="navLinks" aria-label="Open menu">
        <span class="nav-toggle-bars" aria-hidden="true"><span></span><span></span></span>
      </button>

      <div class="nav-links" id="navLinks">
        <a href="../index.html#why" data-i18n="nav.about">Why</a>
        <a href="../index.html#content" data-i18n="nav.content">Content</a>
        <a href="../index.html#catalog" data-i18n="nav.catalog">Catalog</a>
        <a href="../index.html#install" data-i18n="nav.install">Install</a>
        <a href="../index.html#faq" data-i18n="nav.faq">FAQ</a>
        <a href="../docs.html" data-i18n="nav.docs">Docs</a>
        <a href="../blog/index.html" data-i18n="nav.blog">Blog</a>
        <a href="index.html" aria-current="page" data-i18n="nav.updates">Updates</a>
      </div>

      <div class="nav-actions">
        <div class="lang-menu" id="langMenu">
          <button class="icon-btn lang-btn" id="langToggle" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="langList" aria-label="Choose language">
            <svg class="lang-globe" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>
            </svg>
            <span class="lang-label" id="langLabel" aria-hidden="true">EN</span>
            <svg class="lang-chevron" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <div class="lang-list" id="langList" role="menu" aria-label="Choose language"></div>
        </div>
        <button class="icon-btn theme-btn" id="themeToggle" type="button" aria-label="Switch to dark theme" data-i18n-attr="aria-label:theme.toDark">
          <svg class="icon-sun" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
          </svg>
          <svg class="icon-moon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>
          </svg>
        </button>
        <a class="icon-btn github-btn" href="https://github.com/OpenSoftware-World/AI-SDS" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="M12 .5C5.6.5.5 5.7.5 12.1c0 5.1 3.3 9.5 7.9 11 .6.1.8-.2.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.9 4 18.9 4.3 18.9 4.3c.6 1.6.2 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .4.2.7.8.6a11.6 11.6 0 0 0 7.9-11C23.5 5.7 18.4.5 12 .5Z"/>
          </svg>
        </a>
      </div>
    </nav>
  </header>
"""


def page_footer() -> str:
    return """  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand" href="../index.html">
          <span class="brand-mark" aria-hidden="true">A</span>
          <span class="brand-text"><span class="brand-name">AI-SDS</span><span class="brand-sub" data-i18n="brand.sub">for everyone</span></span>
        </a>
        <p data-i18n="footer.tagline">An open-source instruction set that aims to systematize AI-assisted software development and offer a higher-quality experience.</p>
      </div>
      <nav class="footer-col" aria-label="Site links" data-i18n-attr="aria-label:footer.siteNav">
        <h3 data-i18n="footer.site">Site</h3>
        <a href="../index.html" data-i18n="nav.home">Home</a>
        <a href="../blog/index.html" data-i18n="nav.blog">Blog</a>
        <a href="index.html" data-i18n="nav.updates">Updates</a>
        <a href="../index.html#catalog" data-i18n="nav.catalog">Catalog</a>
        <a href="../index.html#install" data-i18n="nav.install">Install</a>
        <a href="../docs.html" data-i18n="nav.docs">Docs</a>
        <a href="../feed.xml" type="application/rss+xml">RSS</a>
      </nav>
      <nav class="footer-col" aria-label="Project links" data-i18n-attr="aria-label:footer.projectNav">
        <h3 data-i18n="footer.project">Project</h3>
        <a href="https://github.com/OpenSoftware-World/AI-SDS" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" data-i18n="footer.license">License (GPL-2.0)</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/issues" target="_blank" rel="noopener noreferrer" data-i18n="footer.issues">Issues</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/pulls" target="_blank" rel="noopener noreferrer" data-i18n="footer.prs">Pull requests</a>
      </nav>
      <div class="footer-col">
        <h3 data-i18n="footer.about">About</h3>
        <p class="footer-note" data-i18n="updates.footerNote">This page tracks every change to AI-SDS: new features, fixes and release notes.</p>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© <span id="year">2026</span> AI-SDS · OpenSoftware-World</span>
      <span data-i18n="footer.built">This site was built using the AI-SDS system.</span>
    </div>
  </footer>
"""


def document_head() -> str:
    """Head for the Updates page, mirroring the blog's metadata setup."""
    title = "Updates — AI-SDS"
    description = "AI-SDS changelog: what changed and why."
    return f"""<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8">
{CSP_META}
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#f6f6f4">
  <link rel="canonical" href="{html.escape(UPDATES_URL)}">
  <link rel="alternate" type="application/rss+xml" title="AI-SDS Blog" href="{html.escape(FEED_URL)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AI-SDS">
  <meta property="og:url" content="{html.escape(UPDATES_URL)}">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(description)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{html.escape(title)}">
  <meta name="twitter:description" content="{html.escape(description)}">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230c0c0c'/%3E%3Ctext x='32' y='44' font-family='Georgia,serif' font-size='34' fill='%23f6f6f4' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="../assets/css/style.css">
  <script src="../assets/js/user-preferences.js"></script>
</head>
"""


# ---------- Rendering ----------


def render_entry(entry: Entry, is_latest: bool) -> str:
    body_html, _ = render_markdown(entry.body)
    badge = (
        '\n            <span class="updates-badge" data-i18n="updates.latest">Latest</span>'
        if is_latest else ""
    )
    body = (
        f'\n            <div class="updates-entry-body">{body_html}</div>'
        if body_html else ""
    )
    return f"""        <article class="updates-entry reveal">
          <div class="updates-entry-side">
            <time datetime="{entry.date.isoformat()}" data-format-date>{format_date(entry.date, "en")}</time>{badge}
          </div>
          <div class="updates-entry-main">
            <h2>{html.escape(entry.title)}</h2>{body}
          </div>
        </article>"""


def render_page(entries: list[Entry]) -> str:
    if entries:
        timeline = "\n".join(
            render_entry(entry, index == 0) for index, entry in enumerate(entries)
        )
        listing = f'      <div class="updates-timeline">\n{timeline}\n      </div>'
    else:
        listing = """      <div class="blog-empty reveal">
        <span class="blog-empty-mark" aria-hidden="true">∅</span>
        <h2 data-i18n="updates.empty.title">No updates yet.</h2>
        <p data-i18n="updates.empty.text">New entries appear here when they are added to the updates/SHORT-CHANGELOG.md file.</p>
      </div>"""

    return f"""{document_head()}<body class="updates-page">
  <a class="skip-link" href="#main" data-i18n="a11y.skip">Skip to content</a>

{page_header()}
  <main id="main" tabindex="-1" class="docs-main blog-main">
    <section class="docs-hero blog-hero">
      <div class="container">
        <p class="eyebrow reveal"><span class="pulse" aria-hidden="true"></span><span data-i18n="updates.hero.eyebrow">Updates</span></p>
        <h1 class="display reveal" data-i18n-html="updates.hero.title">What<br><em>changed.</em></h1>
        <p class="lede reveal" data-i18n="updates.hero.lede">Every change to AI-SDS — new features, fixes and release notes — in one place.</p>
      </div>
    </section>

    <section class="container blog-listing" aria-label="Updates" data-i18n-attr="aria-label:nav.updates">
{listing}
    </section>
  </main>

{page_footer()}
  <script src="../assets/js/i18n.js"></script>
  <script src="updates-data.js"></script>
  <script src="../assets/js/main.js"></script>
</body>
</html>
"""


def main() -> int:
    try:
        translations = load_translations()
    except UpdateError as error:
        print(f"updates build failed: {error}", file=sys.stderr)
        return 1

    UPDATES_DIR.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(render_page(translations[DEFAULT_CHANGELOG_LANG]), encoding="utf-8")
    DATA_OUTPUT.write_text(render_data(translations), encoding="utf-8")
    print(
        f"updates built: {len(translations[DEFAULT_CHANGELOG_LANG])} entries, "
        f"{len(translations)} languages"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
