#!/usr/bin/env python3
"""Build the static AI-SDS blog from Markdown posts.

Usage:
    python3 scripts/build_blog.py

Each file in blog/posts/ starts with a small front matter block:

    ---
    title: "Post title"
    description: "One sentence shown in listings and meta tags."
    date: 2026-12-05
    tags: AI-SDS, yapay zekâ
    author: OpenSoftware-World
    lang: tr
    draft: false
    ---

The script writes blog/index.html and one HTML page per post. It also refreshes
the latest-post cards inside index.html between the BLOG:LATEST markers.

Alongside the pages it refreshes the site's discovery files in the project root:
feed.xml (an RSS 2.0 feed for the blog only), sitemap.xml and robots.txt. Every
absolute URL comes from SITE_URL, so changing the deployment address is a
one-line edit.

The blog index gets a client-side search box and a tag filter. Filtering needs
no server or JS framework: each card on that page carries a normalized
`data-search` haystack (title, description, tags, body) and its `data-tags`
keys, and assets/js/main.js narrows the list as the visitor types or picks a
tag. Because the payload is built here, re-run this script after editing posts.

Only Python's standard library is used, so the site keeps its "no build
dependencies" property. Run it after adding, editing or removing a post.
"""

from __future__ import annotations

import html
import json
import re
import sys
import unicodedata
from dataclasses import dataclass, field
from datetime import date, datetime, time, timezone
from email.utils import format_datetime
from pathlib import Path
from xml.sax.saxutils import escape as xml_escape

ROOT = Path(__file__).resolve().parent.parent
BLOG_DIR = ROOT / "blog"
POSTS_DIR = BLOG_DIR / "posts"
DEFAULT_AUTHOR = "OpenSoftware-World"
WORDS_PER_MINUTE = 200

# Canonical public address of the deployed site. Used for SEO metadata, the
# RSS feed and the sitemap so every absolute URL stays in one place.
SITE_URL = "https://opensoftware-world.com/AI-SDS/"
BLOG_URL = SITE_URL + "blog/"
FEED_URL = SITE_URL + "feed.xml"
FEED_TITLE = "AI-SDS Blog"
FEED_DESCRIPTION = (
    "AI-SDS'nin mutfağından yazılım, yapay zekâ ve ürün tasarımı üzerine notlar."
)

TR_MONTHS = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
]
EN_MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
]

TURKISH_ASCII = str.maketrans({
    "ç": "c", "Ç": "c", "ğ": "g", "Ğ": "g", "ı": "i", "İ": "i",
    "ö": "o", "Ö": "o", "ş": "s", "Ş": "s", "ü": "u", "Ü": "u",
})


class BlogError(Exception):
    """Raised when a post cannot be built safely."""


@dataclass
class Post:
    title: str
    description: str
    date: date
    slug: str
    source: Path
    body: str
    tags: list[str] = field(default_factory=list)
    author: str = DEFAULT_AUTHOR
    lang: str = "tr"
    draft: bool = False
    updated: date | None = None

    @property
    def reading_minutes(self) -> int:
        words = re.findall(r"\w+", re.sub(r"```.*?```", " ", self.body, flags=re.S))
        return max(1, round(len(words) / WORDS_PER_MINUTE))

    @property
    def output_name(self) -> str:
        return f"{self.slug}.html"


# ---------- Front matter ----------


def parse_front_matter(text: str, source: Path) -> tuple[dict[str, str], str]:
    """Split a Markdown file into a flat front matter mapping and its body."""
    if not text.startswith("---"):
        raise BlogError(f"{source.name}: file must start with a '---' front matter block")

    end = text.find("\n---", 3)
    if end == -1:
        raise BlogError(f"{source.name}: front matter block is not closed with '---'")

    raw_front = text[3:end].strip("\n")
    body = text[end + 4:].lstrip("\n")
    meta: dict[str, str] = {}

    for number, line in enumerate(raw_front.splitlines(), start=1):
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        key, separator, value = stripped.partition(":")
        if not separator:
            raise BlogError(f"{source.name}: front matter line {number} is not 'key: value'")
        key = key.strip().lower()
        value = value.strip()
        if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
            value = value[1:-1]
        meta[key] = value

    return meta, body


def parse_bool(value: str, source: Path, key: str) -> bool:
    normalized = value.strip().lower()
    if normalized in ("true", "yes", "1"):
        return True
    if normalized in ("false", "no", "0", ""):
        return False
    raise BlogError(f"{source.name}: '{key}' must be true or false")


def parse_date(value: str, source: Path, key: str) -> date:
    try:
        return date.fromisoformat(value.strip())
    except ValueError as exc:
        raise BlogError(f"{source.name}: '{key}' must use YYYY-MM-DD, got '{value}'") from exc


def slugify(value: str) -> str:
    """Turn a filename or title into a URL-safe ASCII slug."""
    value = unicodedata.normalize("NFKC", value).translate(TURKISH_ASCII).lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return value.strip("-") or "yazi"


def normalize_search_text(value: str) -> str:
    """Fold Turkish and accented letters so search is forgiving.

    The blog front end mirrors this function, so 'zeka' finds 'zekâ',
    'yapay zeka' finds 'yapay zekâ' and casing never matters.
    """
    value = unicodedata.normalize("NFKD", value)
    value = "".join(char for char in value if not unicodedata.combining(char))
    value = value.translate(TURKISH_ASCII).casefold()
    value = re.sub(r"[^a-z0-9]+", " ", value)
    return " ".join(value.split())


def searchable_text(post: Post) -> str:
    """Build the lowercase haystack stored on each card for client-side search."""
    body = re.sub(r"```.*?```", " ", post.body, flags=re.S)
    body = re.sub(r"!\[([^\]]*)\]\([^)]+\)", r"\1", body)
    body = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", body)
    body = re.sub(r"^#{1,6}\s+", "", body, flags=re.M)
    body = re.sub(r"[*_`>#|~]+", " ", body)
    body = re.sub(r"\s+", " ", body).strip()[:4000]
    return normalize_search_text(
        " ".join([post.title, post.description, " ".join(post.tags), body])
    )


def collect_tags(posts: list[Post]) -> list[tuple[str, str, int]]:
    """Return unique tags as (normalized key, display label, post count)."""
    counts: dict[str, int] = {}
    labels: dict[str, str] = {}
    for post in posts:
        for tag in post.tags:
            key = normalize_search_text(tag)
            if not key:
                continue
            counts[key] = counts.get(key, 0) + 1
            labels.setdefault(key, tag)
    return sorted(
        ((key, labels[key], counts[key]) for key in labels),
        key=lambda item: (-item[2], item[1].casefold()),
    )


def plain_excerpt(text: str, limit: int = 180) -> str:
    """Fallback card description when a post omits 'description'."""
    body = re.sub(r"```.*?```", " ", text, flags=re.S)
    body = re.sub(r"^#{1,4}\s+.*$", " ", body, flags=re.M)
    body = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", body)
    body = re.sub(r"[*_`>#|~-]", " ", body)
    body = re.sub(r"\s+", " ", body).strip()
    if len(body) > limit:
        body = body[:limit].rsplit(" ", 1)[0].rstrip() + "…"
    return body


def load_posts() -> list[Post]:
    """Read every post file and return the published ones, newest first."""
    if not POSTS_DIR.is_dir():
        raise BlogError(f"missing posts directory: {POSTS_DIR}")

    posts: list[Post] = []
    seen_slugs: dict[str, Path] = {}

    for source in sorted(POSTS_DIR.glob("*.md")):
        if source.name.startswith("_"):
            continue
        meta, body = parse_front_matter(source.read_text(encoding="utf-8"), source)

        title = meta.get("title", "").strip()
        if not title:
            raise BlogError(f"{source.name}: 'title' is required")

        raw_date = meta.get("date", "").strip()
        if not raw_date:
            raise BlogError(f"{source.name}: 'date' is required")

        slug = slugify(meta.get("slug", "").strip() or source.stem)
        if slug in seen_slugs:
            raise BlogError(
                f"{source.name}: slug '{slug}' is already used by {seen_slugs[slug].name}"
            )
        seen_slugs[slug] = source

        lang = meta.get("lang", "tr").strip().lower()
        if lang not in ("tr", "en"):
            raise BlogError(f"{source.name}: 'lang' must be tr or en")

        tags = [tag.strip() for tag in meta.get("tags", "").split(",") if tag.strip()]
        updated = parse_date(meta["updated"], source, "updated") if meta.get("updated") else None

        posts.append(Post(
            title=title,
            description=meta.get("description", "").strip() or plain_excerpt(body),
            date=parse_date(raw_date, source, "date"),
            slug=slug,
            source=source,
            body=body,
            tags=tags,
            author=meta.get("author", DEFAULT_AUTHOR).strip() or DEFAULT_AUTHOR,
            lang=lang,
            draft=parse_bool(meta.get("draft", "false"), source, "draft"),
            updated=updated,
        ))

    published = [post for post in posts if not post.draft]
    published.sort(key=lambda post: (post.date, post.slug), reverse=True)
    return published


# ---------- Inline Markdown ----------


def render_inline(text: str) -> str:
    """Render inline Markdown after escaping HTML, so posts cannot inject markup."""
    code_spans: list[str] = []

    def stash_code(match: re.Match[str]) -> str:
        code_spans.append(f"<code>{html.escape(match.group(1))}</code>")
        return f"\x00{len(code_spans) - 1}\x00"

    text = re.sub(r"`([^`]+)`", stash_code, text)
    text = html.escape(text)

    text = re.sub(
        r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)",
        lambda m: (
            f'<img src="{_safe_url(m.group(2))}" alt="{m.group(1)}" loading="lazy">'
        ),
        text,
    )
    text = re.sub(
        r"\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)",
        lambda m: (
            f'<a href="{_safe_url(m.group(2))}"'
            f"{_external_attrs(m.group(2))}>{m.group(1)}</a>"
        ),
        text,
    )
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![*\w])\*([^*\n]+)\*(?![*\w])", r"<em>\1</em>", text)
    text = re.sub(r"~~(.+?)~~", r"<del>\1</del>", text)

    for index, span in enumerate(code_spans):
        text = text.replace(f"\x00{index}\x00", span)
    return text


def _external_attrs(url: str) -> str:
    if url.startswith(("http://", "https://")):
        return ' target="_blank" rel="noopener noreferrer"'
    return ""


def _safe_url(url: str) -> str:
    """Allow normal web and relative URLs; reject script-like schemes."""
    lowered = url.lower()
    if lowered.startswith(("http://", "https://", "mailto:", "data:image/", "#", "/")):
        return url
    if re.match(r"^[a-z][a-z0-9+.-]*:", lowered):
        return "#"
    return url


# ---------- Block Markdown ----------


def split_table_row(line: str) -> list[str]:
    line = line.strip().strip("|")
    return [cell.strip() for cell in line.split("|")]


def is_table_separator(line: str) -> bool:
    cells = split_table_row(line)
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells)


def render_markdown(text: str) -> tuple[str, list[tuple[str, str, int]]]:
    """Convert the supported Markdown subset to HTML and collect the table of contents."""
    lines = text.replace("\r\n", "\n").replace("\r", "\n").split("\n")
    output: list[str] = []
    toc: list[tuple[str, str, int]] = []
    used_ids: dict[str, int] = {}
    paragraph: list[str] = []
    code_index = 0
    index = 0

    def flush_paragraph() -> None:
        if not paragraph:
            return
        joined = " ".join(part.strip() for part in paragraph)
        output.append(f"<p>{render_inline(joined)}</p>")
        paragraph.clear()

    def unique_heading_id(raw: str) -> str:
        base = slugify(raw)
        count = used_ids.get(base, 0)
        used_ids[base] = count + 1
        return base if count == 0 else f"{base}-{count + 1}"

    while index < len(lines):
        line = lines[index]
        stripped = line.strip()

        if not stripped:
            flush_paragraph()
            index += 1
            continue

        if stripped.startswith("```"):
            flush_paragraph()
            language = stripped[3:].strip() or "text"
            code_lines: list[str] = []
            index += 1
            while index < len(lines) and not lines[index].strip().startswith("```"):
                code_lines.append(lines[index])
                index += 1
            if index >= len(lines):
                raise BlogError("unclosed fenced code block")
            index += 1
            code_index += 1
            target = f"post-code-{code_index}"
            code = html.escape("\n".join(code_lines))
            output.append(
                '<div class="code-block">'
                '<div class="code-head">'
                f'<span class="code-lang">{html.escape(language)}</span>'
                f'<button class="copy-btn" type="button" data-copy-target="{target}">'
                '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" '
                'stroke="currentColor" stroke-width="1.7" aria-hidden="true">'
                '<rect x="9" y="9" width="11" height="11" rx="2"/>'
                '<path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>'
                '<span data-i18n="install.copy">Kopyala</span></button>'
                "</div>"
                f'<pre id="{target}"><code>{code}</code></pre>'
                "</div>"
            )
            continue

        heading = re.match(r"^(#{1,4})\s+(.+?)\s*#*$", stripped)
        if heading:
            flush_paragraph()
            level = len(heading.group(1))
            raw_title = heading.group(2)
            heading_id = unique_heading_id(raw_title)
            title_html = render_inline(raw_title)
            if level == 1:
                # The page title comes from front matter; a body H1 is demoted.
                level = 2
            output.append(f'<h{level} id="{heading_id}">{title_html}</h{level}>')
            if level in (2, 3):
                toc.append((heading_id, re.sub(r"[*`_~]", "", raw_title), level))
            index += 1
            continue

        if re.fullmatch(r"(-{3,}|\*{3,}|_{3,})", stripped):
            flush_paragraph()
            output.append("<hr>")
            index += 1
            continue

        if stripped.startswith(">"):
            flush_paragraph()
            quote_lines: list[str] = []
            while index < len(lines) and lines[index].strip().startswith(">"):
                quote_lines.append(lines[index].strip()[1:].strip())
                index += 1
            quote_text = " ".join(part for part in quote_lines if part)
            output.append(f"<blockquote><p>{render_inline(quote_text)}</p></blockquote>")
            continue

        if index + 1 < len(lines) and "|" in stripped and is_table_separator(lines[index + 1]):
            flush_paragraph()
            headers = split_table_row(stripped)
            index += 2
            rows: list[list[str]] = []
            while index < len(lines) and "|" in lines[index] and lines[index].strip():
                rows.append(split_table_row(lines[index]))
                index += 1
            head_html = "".join(f"<th>{render_inline(cell)}</th>" for cell in headers)
            body_html = "".join(
                "<tr>" + "".join(f"<td>{render_inline(cell)}</td>" for cell in row) + "</tr>"
                for row in rows
            )
            output.append(
                '<div class="table-wrap"><table>'
                f"<thead><tr>{head_html}</tr></thead>"
                f"<tbody>{body_html}</tbody></table></div>"
            )
            continue

        unordered = re.match(r"^[-*+]\s+(.+)$", stripped)
        ordered = re.match(r"^\d+[.)]\s+(.+)$", stripped)
        if unordered or ordered:
            flush_paragraph()
            tag = "ul" if unordered else "ol"
            pattern = r"^[-*+]\s+(.+)$" if unordered else r"^\d+[.)]\s+(.+)$"
            items: list[str] = []
            while index < len(lines):
                match = re.match(pattern, lines[index].strip())
                if not match:
                    break
                items.append(f"<li>{render_inline(match.group(1))}</li>")
                index += 1
            output.append(f"<{tag}>" + "".join(items) + f"</{tag}>")
            continue

        paragraph.append(line)
        index += 1

    flush_paragraph()
    return "\n".join(output), toc


# ---------- Shared page chrome ----------


def format_date(value: date, lang: str) -> str:
    months = TR_MONTHS if lang == "tr" else EN_MONTHS
    return f"{value.day} {months[value.month - 1]} {value.year}"


def page_header() -> str:
    """Navigation shared by the generated blog pages (paths are relative to /blog/)."""
    return """  <header class="site-header">
    <nav class="nav" aria-label="Ana menü" data-i18n-attr="aria-label:nav.label">
      <a class="brand" href="../index.html" aria-label="AI-SDS ana sayfa" data-i18n-attr="aria-label:brand.home">
        <span class="brand-mark" aria-hidden="true">A</span>
        <span class="brand-text">
          <span class="brand-name">AI-SDS</span>
          <span class="brand-sub" data-i18n="brand.sub">talimat seti</span>
        </span>
      </a>

      <button class="nav-toggle" id="navToggle" type="button" aria-expanded="false" aria-controls="navLinks" aria-label="Menüyü aç">
        <span class="nav-toggle-bars" aria-hidden="true"><span></span><span></span></span>
      </button>

      <div class="nav-links" id="navLinks">
        <a href="../index.html#why" data-i18n="nav.about">Neden</a>
        <a href="../index.html#content" data-i18n="nav.content">İçerik</a>
        <a href="../index.html#catalog" data-i18n="nav.catalog">Katalog</a>
        <a href="../index.html#install" data-i18n="nav.install">Kurulum</a>
        <a href="../index.html#faq" data-i18n="nav.faq">SSS</a>
        <a href="../docs.html" data-i18n="nav.docs">Dokümanlar</a>
        <a href="index.html" aria-current="page" data-i18n="nav.blog">Blog</a>
      </div>

      <div class="nav-actions">
        <div class="lang-menu" id="langMenu">
          <button class="icon-btn lang-btn" id="langToggle" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="langList" aria-label="Dil seç">
            <svg class="lang-globe" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/>
            </svg>
            <span class="lang-label" id="langLabel" aria-hidden="true">TR</span>
            <svg class="lang-chevron" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <div class="lang-list" id="langList" role="menu" aria-label="Dil seç"></div>
        </div>
        <button class="icon-btn theme-btn" id="themeToggle" type="button" aria-label="Karanlık temaya geç" data-i18n-attr="aria-label:theme.toDark">
          <svg class="icon-sun" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
          </svg>
          <svg class="icon-moon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>
          </svg>
        </button>
        <a class="icon-btn github-btn" href="https://github.com/OpenSoftware-World/AI-SDS" target="_blank" rel="noopener noreferrer" aria-label="GitHub deposu">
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
          <span class="brand-text"><span class="brand-name">AI-SDS</span><span class="brand-sub" data-i18n="brand.sub">talimat seti</span></span>
        </a>
        <p data-i18n="footer.tagline">AI destekli yazılım geliştirme için sistematik, dürüst ve açık kaynak bir talimat seti.</p>
      </div>
      <nav class="footer-col" aria-label="Site bağlantıları" data-i18n-attr="aria-label:footer.siteNav">
        <h3 data-i18n="footer.site">Site</h3>
        <a href="../index.html" data-i18n="nav.home">Ana sayfa</a>
        <a href="index.html" data-i18n="nav.blog">Blog</a>
        <a href="../index.html#catalog" data-i18n="nav.catalog">Katalog</a>
        <a href="../index.html#install" data-i18n="nav.install">Kurulum</a>
        <a href="../docs.html" data-i18n="nav.docs">Dokümanlar</a>
        <a href="../feed.xml" type="application/rss+xml">RSS</a>
      </nav>
      <nav class="footer-col" aria-label="Proje bağlantıları" data-i18n-attr="aria-label:footer.projectNav">
        <h3 data-i18n="footer.project">Proje</h3>
        <a href="https://github.com/OpenSoftware-World/AI-SDS" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" data-i18n="footer.license">Lisans (GPL-2.0)</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/issues" target="_blank" rel="noopener noreferrer" data-i18n="footer.issues">Issue'lar</a>
        <a href="https://github.com/OpenSoftware-World/AI-SDS/pulls" target="_blank" rel="noopener noreferrer" data-i18n="footer.prs">Pull request'ler</a>
      </nav>
      <div class="footer-col">
        <h3 data-i18n="footer.about">Hakkında</h3>
        <p class="footer-note" data-i18n="blog.footerNote">Bu blogda AI-SDS'nin mutfağı, tasarım kararları ve yapay zekâ destekli geliştirme üzerine notlar paylaşılır.</p>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© <span id="year">2026</span> AI-SDS · OpenSoftware-World</span>
      <span data-i18n="footer.built">Bu blog, AI-SDS sisteminden faydalanılarak yapılmıştır.</span>
    </div>
  </footer>
"""


def json_ld(data: dict) -> str:
    """Serialise structured data so it can be embedded safely in a script tag."""
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    return payload.replace("</", "<\\/")


def document_head(title: str, description: str, *, is_post: bool = False, lang: str = "tr",
                  published: date | None = None, canonical: str | None = None,
                  post: Post | None = None, is_blog_index: bool = False) -> str:
    canonical = canonical or SITE_URL
    published_meta = ""
    if is_post and published:
        published_meta = (
            f'  <meta property="article:published_time" content="{published.isoformat()}">\n'
        )

    structured = ""
    if post is not None:
        article = {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "description": post.description,
            "datePublished": post.date.isoformat(),
            "dateModified": (post.updated or post.date).isoformat(),
            "inLanguage": post.lang,
            "author": {"@type": "Organization", "name": post.author},
            "publisher": {
                "@type": "Organization",
                "name": "AI-SDS",
                "url": SITE_URL,
            },
            "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
            "url": canonical,
            "keywords": ", ".join(post.tags),
        }
        structured = (
            '  <script type="application/ld+json">'
            f"{json_ld(article)}</script>\n"
        )
    elif is_blog_index:
        blog = {
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": FEED_TITLE,
            "description": FEED_DESCRIPTION,
            "url": canonical,
            "inLanguage": "tr",
            "publisher": {"@type": "Organization", "name": "AI-SDS", "url": SITE_URL},
        }
        structured = (
            '  <script type="application/ld+json">'
            f"{json_ld(blog)}</script>\n"
        )

    return f"""<!DOCTYPE html>
<html lang="{lang}" data-theme="light">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta name="theme-color" content="#f6f6f4">
  <link rel="canonical" href="{html.escape(canonical)}">
  <link rel="alternate" type="application/rss+xml" title="{html.escape(FEED_TITLE)}" href="{html.escape(FEED_URL)}">
  <meta property="og:type" content="{'article' if is_post else 'website'}">
  <meta property="og:site_name" content="AI-SDS">
  <meta property="og:url" content="{html.escape(canonical)}">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(description)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="{html.escape(title)}">
  <meta name="twitter:description" content="{html.escape(description)}">
{published_meta}{structured}  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230c0c0c'/%3E%3Ctext x='32' y='44' font-family='Georgia,serif' font-size='34' fill='%23f6f6f4' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
  <link rel="stylesheet" href="../assets/css/style.css">
  <script>
    (function () {{
      try {{
        var theme = localStorage.getItem('aisds-theme');
        var lang = localStorage.getItem('aisds-lang');
        if (!theme) theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        if (!lang || !/^[a-z]{{2}}(-[A-Za-z]{{2,}})?$/.test(lang)) lang = 'tr';
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.setAttribute('lang', lang);
      }} catch (e) {{ /* storage disabled: keep defaults */ }}
    }})();
  </script>
</head>
"""


# ---------- Cards ----------


def tag_list(tags: list[str]) -> str:
    if not tags:
        return ""
    items = "".join(f"<li>{html.escape(tag)}</li>" for tag in tags)
    return f'<ul class="blog-tags" aria-label="Etiketler" data-i18n-attr="aria-label:blog.tagsLabel">{items}</ul>'


def post_card(post: Post, href: str, *, featured: bool = False,
              searchable: bool = False) -> str:
    classes = "blog-card reveal" + (" blog-card-featured" if featured else "")
    featured_tag = (
        '<span class="blog-featured-label" data-i18n="blog.featured">Son yazı</span>'
        if featured else ""
    )
    featured_line = f"\n            {featured_tag}" if featured_tag else ""
    # Only the blog index needs the client-side search payload; the homepage
    # teaser stays lean.
    search_attrs = ""
    if searchable:
        tag_keys = [normalize_search_text(tag) for tag in post.tags]
        tag_keys = [key for key in dict.fromkeys(tag_keys) if key]
        search_attrs = (
            f' data-search="{html.escape(searchable_text(post))}"'
            f' data-tags="{html.escape("|".join(tag_keys))}"'
        )
    return f"""      <article class="{classes}" lang="{post.lang}"{search_attrs}>
        <a class="blog-card-link" href="{href}">
          <div class="blog-card-top">
            <time datetime="{post.date.isoformat()}" data-format-date>{format_date(post.date, post.lang)}</time>
            <span class="blog-card-dot" aria-hidden="true">·</span>
            <span><b>{post.reading_minutes}</b> <span data-i18n="blog.minRead">dk okuma</span></span>{featured_line}
          </div>
          <h2>{html.escape(post.title)}</h2>
          <p>{html.escape(post.description)}</p>
          <div class="blog-card-bottom">
            {tag_list(post.tags)}
            <span class="blog-card-arrow" aria-hidden="true">→</span>
          </div>
        </a>
      </article>"""


def render_home_latest(posts: list[Post]) -> str:
    if not posts:
        return (
            '        <p class="blog-empty-line" data-i18n="home.blog.empty">'
            "İlk yazı yakında burada olacak.</p>"
        )
    return "\n".join(
        post_card(post, f"blog/{post.output_name}") for post in posts[:3]
    )


# ---------- Blog index ----------


def render_blog_toolbar(posts: list[Post]) -> str:
    chips = [
        '          <button class="blog-chip is-active" type="button" data-tag="" '
        'aria-pressed="true"><span data-i18n="blog.filter.all">Tümü</span></button>'
    ]
    for key, label, count in collect_tags(posts):
        chips.append(
            f'          <button class="blog-chip" type="button" '
            f'data-tag="{html.escape(key)}" aria-pressed="false">'
            f'{html.escape(label)}<span class="blog-chip-count" aria-hidden="true">{count}</span>'
            "</button>"
        )
    chip_html = "\n".join(chips)
    return f"""        <div class="blog-toolbar reveal" role="search">
          <div class="blog-search">
            <svg class="blog-search-icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>
            </svg>
            <input class="blog-search-input" id="blogSearch" type="search" autocomplete="off" spellcheck="false"
              placeholder="Yazılarda ara…" aria-label="Blog yazılarında ara"
              data-i18n-attr="placeholder:blog.search.placeholder,aria-label:blog.search.label">
            <button class="blog-search-clear" id="blogSearchClear" type="button"
              aria-label="Aramayı temizle" data-i18n-attr="aria-label:blog.search.clear" hidden>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18"/>
              </svg>
            </button>
          </div>
          <div class="blog-filter">
            <span class="blog-filter-label" data-i18n="blog.filter.label">Etikete göre filtrele</span>
            <div class="blog-filter-chips" id="blogTags" role="group" aria-label="Etiketler" data-i18n-attr="aria-label:blog.tagsLabel">
{chip_html}
            </div>
          </div>
          <p class="blog-result" id="blogResult" role="status" aria-live="polite"></p>
        </div>
"""


def render_blog_index(posts: list[Post]) -> str:
    post_count = len(posts)
    tag_count = len({tag for post in posts for tag in post.tags})
    toolbar = render_blog_toolbar(posts) if posts else ""
    no_results = "" if not posts else """        <div class="blog-empty blog-no-results" id="blogNoResults" hidden>
          <span class="blog-empty-mark" aria-hidden="true">∅</span>
          <h2 data-i18n="blog.noResults.title">Eşleşen yazı yok.</h2>
          <p data-i18n="blog.noResults.text">Farklı bir arama terimi deneyin veya etiket filtresini kaldırın.</p>
          <button class="btn btn-ghost blog-reset-btn" id="blogReset" type="button">
            <span data-i18n="blog.noResults.reset">Filtreleri temizle</span>
          </button>
        </div>"""

    if posts:
        featured = post_card(posts[0], posts[0].output_name, featured=True, searchable=True)
        other_cards = "\n".join(
            post_card(post, post.output_name, searchable=True) for post in posts[1:]
        )
        if other_cards:
            listing = f"""{toolbar}        <div class="blog-featured" id="blogFeatured">
{featured}
        </div>

        <div class="blog-section-head reveal" id="blogAllHead">
          <h2 data-i18n="blog.all">Tüm yazılar</h2>
          <span class="blog-count"><b>{post_count}</b> <span data-i18n="blog.stat.posts">yazı</span></span>
        </div>

        <div class="blog-grid" id="blogGrid">
{other_cards}
        </div>

{no_results}"""
        else:
            listing = f"""{toolbar}        <div class="blog-featured" id="blogFeatured">
{featured}
        </div>

{no_results}"""
    else:
        listing = """        <div class="blog-empty reveal">
          <span class="blog-empty-mark" aria-hidden="true">∅</span>
          <h2 data-i18n="blog.empty.title">İlk yazı yolda.</h2>
          <p data-i18n="blog.empty.text">Yeni yazılar blog/posts klasörüne eklendiğinde burada görünür.</p>
        </div>"""

    return f"""{document_head("Blog — AI-SDS", "AI-SDS'nin mutfağından yazılım, yapay zekâ ve ürün tasarımı üzerine notlar.", lang="tr", canonical=BLOG_URL, is_blog_index=True)}<body class="blog-page blog-index-page">
  <a class="skip-link" href="#main" data-i18n="a11y.skip">İçeriğe geç</a>

{page_header()}
  <main id="main" tabindex="-1" class="docs-main blog-main">
    <section class="docs-hero blog-hero">
      <div class="container">
        <p class="eyebrow reveal"><span class="pulse" aria-hidden="true"></span><span data-i18n="blog.hero.eyebrow">Blog</span></p>
        <h1 class="display reveal" data-i18n-html="blog.hero.title">Mutfağın<br><em>içinden.</em></h1>
        <p class="lede reveal" data-i18n="blog.hero.lede">AI-SDS'nin nasıl doğduğunu, hangi kararları neden aldığımızı ve yapay zekâ destekli yazılım geliştirmenin gerçek mutfağını burada anlatıyorum.</p>
        <div class="docs-meta reveal">
          <span><b>{post_count}</b> <span data-i18n="blog.stat.posts">yazı</span></span>
          <span><b>{tag_count}</b> <span data-i18n="blog.stat.topics">konu</span></span>
          <span data-i18n="blog.stat.lang">Yazılar kendi dilinde yayımlanır</span>
          <a class="blog-rss-link" href="../feed.xml" type="application/rss+xml" aria-label="RSS akışına abone ol">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
              <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/>
              <circle cx="5" cy="19" r="1.6" fill="currentColor" stroke="none"/>
            </svg>
            <span>RSS</span>
          </a>
        </div>
      </div>
    </section>

    <section class="container blog-listing" aria-label="Blog yazıları" data-i18n-attr="aria-label:blog.listLabel">
{listing}
    </section>
  </main>

{page_footer()}

  <script src="../assets/js/i18n.js"></script>
  <script src="../assets/js/main.js"></script>
</body>
</html>
"""


# ---------- Post page ----------


def render_post(post: Post, previous: Post | None, next: Post | None) -> str:
    content, toc = render_markdown(post.body)
    toc_html = ""
    layout_class = "docs-layout blog-post-layout"
    if toc:
        links = "\n".join(
            f'          <a href="#{heading_id}" class="toc-level-{level}">{html.escape(title)}</a>'
            for heading_id, title, level in toc
        )
        toc_html = f"""      <aside class="toc blog-toc" aria-labelledby="tocTitle">
        <h2 id="tocTitle" data-i18n="blog.toc.title">İçindekiler</h2>
        <nav aria-label="Yazı içi gezinme" data-i18n-attr="aria-label:blog.toc.label">
{links}
        </nav>
      </aside>
"""
    else:
        layout_class += " no-toc"

    updated_html = ""
    if post.updated:
        updated_html = (
            f'<span class="blog-meta-item"><span data-i18n="blog.updated">Güncellendi</span> '
            f'<time datetime="{post.updated.isoformat()}" data-format-date>'
            f"{format_date(post.updated, post.lang)}</time></span>"
        )
    updated_line = f"\n          {updated_html}" if updated_html else ""

    post_nav = ""
    nav_items = []
    if previous:
        nav_items.append(
            f'        <a class="blog-post-nav-item" href="{previous.output_name}">'
            f'<span data-i18n="blog.newer">Daha yeni</span>'
            f"<strong>{html.escape(previous.title)}</strong></a>"
        )
    if next:
        nav_items.append(
            f'        <a class="blog-post-nav-item blog-post-nav-next" href="{next.output_name}">'
            f'<span data-i18n="blog.older">Daha eski</span>'
            f"<strong>{html.escape(next.title)}</strong></a>"
        )
    if nav_items:
        post_nav = (
            '      <nav class="blog-post-nav" aria-label="Diğer yazılar" '
            'data-i18n-attr="aria-label:blog.postNav">\n'
            + "\n".join(nav_items)
            + "\n      </nav>"
        )

    title = f"{post.title} — AI-SDS"
    body_attrs = (
        f' class="blog-page blog-post-page" data-page="post" '
        f'data-post-title="{html.escape(post.title)}" '
        f'data-post-desc="{html.escape(post.description)}"'
    )
    return f"""{document_head(title, post.description or post.title, is_post=True, lang=post.lang, published=post.date, canonical=BLOG_URL + post.output_name, post=post)}<body{body_attrs}>
  <a class="skip-link" href="#main" data-i18n="a11y.skip">İçeriğe geç</a>

{page_header()}
  <main id="main" tabindex="-1" class="docs-main blog-main">
    <section class="docs-hero blog-post-hero">
      <div class="container">
        <nav class="blog-breadcrumb" aria-label="Sayfa yolu" data-i18n-attr="aria-label:blog.breadcrumbLabel">
          <a href="index.html" data-i18n="nav.blog">Blog</a>
          <span aria-hidden="true">/</span>
          <span lang="{post.lang}">{html.escape(post.title)}</span>
        </nav>
        <div class="blog-post-meta reveal">
          <time datetime="{post.date.isoformat()}" data-format-date>{format_date(post.date, post.lang)}</time>
          <span class="blog-card-dot" aria-hidden="true">·</span>
          <span><b>{post.reading_minutes}</b> <span data-i18n="blog.minRead">dk okuma</span></span>
          <span class="blog-card-dot" aria-hidden="true">·</span>
          <span>{html.escape(post.author)}</span>{updated_line}
        </div>
        <h1 class="display reveal">{html.escape(post.title)}</h1>
        <p class="lede reveal">{html.escape(post.description)}</p>
        <div class="blog-post-tags reveal">{tag_list(post.tags)}</div>
      </div>
    </section>

    <div class="container {layout_class}">
{toc_html}      <article class="prose blog-prose" lang="{post.lang}">
{content}

        <div class="blog-post-end">
          <a class="btn btn-ghost" href="index.html">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
            <span data-i18n="blog.back">Tüm yazılara dön</span>
          </a>
        </div>
{post_nav}
      </article>
    </div>
  </main>

{page_footer()}

  <script src="../assets/js/i18n.js"></script>
  <script src="../assets/js/main.js"></script>
</body>
</html>
"""


# ---------- Homepage teaser ----------


def update_home_latest(posts: list[Post]) -> None:
    """Replace the marked latest-post region of index.html, if present."""
    index_path = ROOT / "index.html"
    if not index_path.exists():
        return
    start_marker = "<!-- BLOG:LATEST:START -->"
    end_marker = "<!-- BLOG:LATEST:END -->"
    source = index_path.read_text(encoding="utf-8")
    start = source.find(start_marker)
    end = source.find(end_marker)
    if start == -1 or end == -1 or end < start:
        print("warning: BLOG:LATEST markers not found in index.html; skipping homepage update")
        return
    replacement = f"{start_marker}\n{render_home_latest(posts)}\n        {end_marker}"
    updated = source[:start] + replacement + source[end + len(end_marker):]
    index_path.write_text(updated, encoding="utf-8")


# ---------- Feed, sitemap and robots ----------


def rfc822(value: date) -> str:
    """Render a publication date as RFC 822 for RSS, in UTC."""
    return format_datetime(datetime.combine(value, time(12, 0), tzinfo=timezone.utc))


def render_feed(posts: list[Post]) -> str:
    """Build an RSS 2.0 feed for the blog only."""
    last_build = rfc822(posts[0].date) if posts else rfc822(date.today())
    items = []
    for post in posts:
        url = BLOG_URL + post.output_name
        categories = "".join(
            f"      <category>{xml_escape(tag)}</category>\n" for tag in post.tags
        )
        items.append(
            "    <item>\n"
            f"      <title>{xml_escape(post.title)}</title>\n"
            f"      <link>{xml_escape(url)}</link>\n"
            f'      <guid isPermaLink="true">{xml_escape(url)}</guid>\n'
            f"      <pubDate>{rfc822(post.date)}</pubDate>\n"
            f"      <description>{xml_escape(post.description)}</description>\n"
            f"{categories}"
            "    </item>"
        )
    item_block = "\n".join(items)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n'
        "  <channel>\n"
        f"    <title>{xml_escape(FEED_TITLE)}</title>\n"
        f"    <link>{xml_escape(BLOG_URL)}</link>\n"
        f"    <description>{xml_escape(FEED_DESCRIPTION)}</description>\n"
        "    <language>tr</language>\n"
        f"    <lastBuildDate>{last_build}</lastBuildDate>\n"
        f'    <atom:link href="{xml_escape(FEED_URL)}" rel="self" type="application/rss+xml"/>\n'
        f"{item_block}\n"
        "  </channel>\n"
        "</rss>\n"
    )


def render_sitemap(posts: list[Post]) -> str:
    """List the public pages for search engines, newest content first."""
    entries = [
        (SITE_URL, None),
        (SITE_URL + "docs.html", None),
        (BLOG_URL, posts[0].date if posts else None),
    ] + [
        (BLOG_URL + post.output_name, post.updated or post.date) for post in posts
    ]
    urls = []
    for loc, lastmod in entries:
        lastmod_tag = f"\n    <lastmod>{lastmod.isoformat()}</lastmod>" if lastmod else ""
        urls.append(
            f"  <url>\n    <loc>{xml_escape(loc)}</loc>{lastmod_tag}\n  </url>"
        )
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )


def render_robots() -> str:
    """Point crawlers at the sitemap."""
    return (
        "User-agent: *\n"
        "Allow: /\n"
        f"\nSitemap: {SITE_URL}sitemap.xml\n"
    )


# ---------- Entry point ----------


def main() -> int:
    try:
        posts = load_posts()
        BLOG_DIR.mkdir(parents=True, exist_ok=True)

        (BLOG_DIR / "index.html").write_text(render_blog_index(posts), encoding="utf-8")

        for position, post in enumerate(posts):
            previous = posts[position - 1] if position > 0 else None
            next_post = posts[position + 1] if position + 1 < len(posts) else None
            (BLOG_DIR / post.output_name).write_text(
                render_post(post, previous, next_post), encoding="utf-8"
            )

        (ROOT / "feed.xml").write_text(render_feed(posts), encoding="utf-8")
        (ROOT / "sitemap.xml").write_text(render_sitemap(posts), encoding="utf-8")
        (ROOT / "robots.txt").write_text(render_robots(), encoding="utf-8")

        update_home_latest(posts)

        generated = {"index.html"} | {post.output_name for post in posts}
        existing = {path.name for path in BLOG_DIR.glob("*.html")}
        stale = sorted(existing - generated)
        if stale:
            print(
                "warning: old generated page(s) no longer match a post: "
                + ", ".join(stale)
                + " (remove them if they are not needed)"
            )
    except BlogError as error:
        print(f"blog build failed: {error}", file=sys.stderr)
        return 1

    print(f"blog built: {len(posts)} post(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
