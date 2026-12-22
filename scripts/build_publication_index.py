#!/usr/bin/env python3
"""Regenerate all Cycling Intelligence indexes from dated edition HTML files."""
from datetime import date, datetime, time, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path
import subprocess
from xml.etree.ElementTree import Element, SubElement, ElementTree
import re
import html

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://motleygravelcrew.com"
AWST = timezone(timedelta(hours=8))
EDITION_RE = re.compile(r"^20\d{2}-\d{2}-\d{2}\.html$")

class EditionParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.headings = []
        self.in_title = False
        self.in_h3 = False
        self.current_heading = ""
        self.summary = []
        self.in_blockquote = False
        self.in_summary_p = False
    def handle_starttag(self, tag, attrs):
        if tag == "title": self.in_title = True
        if tag == "h3":
            self.in_h3 = True
            self.current_heading = ""
        if tag == "blockquote": self.in_blockquote = True
        if tag == "p" and self.in_blockquote and not self.summary:
            self.in_summary_p = True
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
        if tag == "h3" and self.in_h3:
            self.headings.append(" ".join(self.current_heading.split()))
            self.in_h3 = False
        if tag == "p": self.in_summary_p = False
        if tag == "blockquote": self.in_blockquote = False
    def handle_data(self, data):
        value = " ".join(data.split())
        if not value: return
        if self.in_title: self.title += value
        if self.in_h3: self.current_heading += " " + value
        if self.in_summary_p: self.summary.append(value)

def editions():
    found = []
    for path in ROOT.iterdir():
        if not EDITION_RE.match(path.name): continue
        try: published = date.fromisoformat(path.stem)
        except ValueError: continue
        parser = EditionParser()
        parser.feed(path.read_text(encoding="utf-8"))
        found.append({
            "date": published, "path": path.name,
            "title": parser.title.strip() or f"MGC Cycling Intelligence — {published:%d %B %Y}",
            "lead": parser.headings[0] if parser.headings else "The Intelligence Edition",
            "summary": " ".join(parser.summary).strip() or "Read the latest MGC Cycling Intelligence edition."
        })
    return sorted(found, key=lambda item: item["date"], reverse=True)

def edition_card(item, featured=False):
    month = item["date"].strftime("%B %Y").upper()
    label = "LATEST EDITION" if featured else ("SATURDAY SPECIAL EDITION" if "Saturday Special" in item["title"] else month)
    klass = "edition-item edition-item-featured" if featured else "edition-item"
    lead = item["lead"]
    return (f'<a class="{klass}" href="{item["path"]}">'
            f'<span class="category {"cyan" if featured else "purple"}">{label}</span>'
            f'<strong>{item["date"]:%d %B %Y}</strong>'
            f'<small>{lead}</small><b>{"READ EDITION" if featured else "OPEN EDITION"} ↗</b></a>')

def replace_list_page(path, heading, items, empty):
    doc = path.read_text(encoding="utf-8")
    if heading == "ARCHIVE":
        entries = []
        for i, item in enumerate(items):
            label = "LATEST" if i == 0 else ("SPECIAL" if "Saturday Special" in item["title"] else "")
            label_html = f'<em>{label}</em>' if label else ""
            summary = html.escape(item["summary"] or item["lead"])
            entries.append(
                f'<a class="archive-entry{" archive-latest" if i == 0 else ""}" href="{item["path"]}">'
                f'<span class="archive-date">{item["date"]:%d %b %Y}</span>'
                f'<span class="archive-copy">{label_html}<small>{summary}</small></span>'
                f'<b>READ ↗</b></a>'
            )
        cards = "".join(entries) or f'<p class="muted-note">{empty}</p>'
        pattern = r'(<div class="archive-list">).*?(</div>)'
    else:
        cards = "".join(edition_card(item, i == 0 and heading == "LATEST INTELLIGENCE EDITIONS")
                        for i, item in enumerate(items))
        if not cards: cards = f'<p class="muted-note">{empty}</p>'
        pattern = r'(<h2 class="subheading">' + re.escape(heading) + r'</h2>\s*<div class="edition-list">).*?(</div>)'
    updated, count = re.subn(pattern, lambda m: m.group(1) + cards + m.group(2), doc, count=1, flags=re.S)
    if count != 1: raise RuntimeError(f"Could not safely locate edition list in {path.name}")
    path.write_text(updated, encoding="utf-8")

def update_latest_edition_page(latest):
    """Update the current-edition feature without reintroducing an old edition list."""
    if not latest:
        return
    path = ROOT / "editions.html"
    doc = path.read_text(encoding="utf-8")
    date_label = latest["date"].strftime("%d %B %Y").upper()
    summary = latest["summary"] or latest["lead"]
    section = (
        '<div class="latest-intelligence-label">'
        f'<span class="category cyan">LATEST EDITION · {date_label}</span>'
        '<span class="latest-live-dot">LATEST BRIEFING</span></div>'
        f'<h2 id="latest-intelligence-heading">{html.escape(latest["lead"].upper())}</h2>'
        f'<p>{html.escape(summary)}</p>'
        f'<a class="button button-gradient" href="{latest["path"]}">'
        'READ THE LATEST EDITION <span>↗</span></a>'
    )
    pattern = r'(<section class="latest-intelligence"[^>]*>).*?(</section>)'
    updated, count = re.subn(
        pattern, lambda match: match.group(1) + section + match.group(2),
        doc, count=1, flags=re.S
    )
    if count != 1:
        raise RuntimeError("Could not safely locate latest-edition feature in editions.html")
    path.write_text(updated, encoding="utf-8")

def update_home(latest):
    path = ROOT / "index.html"
    doc = path.read_text(encoding="utf-8")
    if not latest: return
    date_label = latest["date"].strftime("%d %B %Y").upper()
    heading = latest["lead"].upper()
    summary = re.sub(r"^THE MGC READ\s*", "", latest["summary"], flags=re.I)[:240]
    edition_html = (ROOT / latest["path"]).read_text(encoding="utf-8")
    image_match = re.search(r'<figure[^>]*class="[^"]*story-feature-image[^"]*"[^>]*>.*?</figure>', edition_html, re.S)
    text_only = bool(re.search(r'<div class="feature-panel[^"]*feature-panel-text-only', doc))
    image_block = "" if text_only else '<div class="feature-image-wrap"><div class="feature-mark"><img src="assets/mgc-logo-transparent.png" alt="Motley Gravel Crew logo"></div></div>'
    if image_match:
        src = re.search(r'<img[^>]+src="([^"]+)"', image_match.group(0))
        alt = re.search(r'<img[^>]+alt="([^"]*)"', image_match.group(0))
        caption = re.search(r'<figcaption>(.*?)</figcaption>', image_match.group(0), re.S)
        if src:
            image_block = (f'<div class="feature-image-wrap"><img class="lead-story-image" src="{src.group(1)}" '
                           f'alt="{alt.group(1) if alt else heading}">'
                           f'<small>{caption.group(1) if caption else "Image credit recorded in the edition."}</small></div>')
    panel = (f'{image_block}<div><span class="category cyan">{date_label} · LEAD STORY</span>'
             f'<h3>{heading}</h3><p>{summary}</p>'
             f'<a class="text-link" href="{latest["path"]}">READ THE INTELLIGENCE EDITION <span>↗</span></a></div></div>')
    pattern = r'(<section class="section">.*?<div class="feature-panel[^"]*">).*?(</section>)'
    updated, count = re.subn(pattern, lambda m: m.group(1) + panel + m.group(2), doc, count=1, flags=re.S)
    if count != 1: raise RuntimeError("Could not safely locate homepage Cycling Intelligence feature section")
    path.write_text(updated, encoding="utf-8")

def git_lastmod(path, fallback):
    """Return the last commit date that changed this page, not today's build date."""
    result = subprocess.run(
        ["git", "log", "-1", "--format=%cs", "--", str(path)],
        cwd=ROOT, capture_output=True, text=True, check=False
    )
    value = result.stdout.strip()
    try:
        return date.fromisoformat(value).isoformat()
    except ValueError:
        return fallback


def update_sitemap(items):
    path = ROOT / "sitemap.xml"
    core = ["", "editions.html", "archive.html", "news.html", "events.html",
            "links.html", "routes.html", "about.html", "our-story.html"]
    fallback = date.today().isoformat()
    names = list(core)
    excluded = set(core) | {item["path"] for item in items} | {"index.html"}
    # Include every other public HTML page (e.g. individual route pages).
    names += sorted(p.name for p in ROOT.glob("*.html")
                    if p.name not in excluded and not EDITION_RE.match(p.name))
    blocks = []
    seen = set()
    for name in names:
        if name in seen:
            continue
        seen.add(name)
        file_path = ROOT / ("index.html" if name == "" else name)
        if not file_path.is_file():
            continue
        lastmod = git_lastmod(file_path, fallback)
        blocks.append(
            f"<url><loc>{SITE}/{name}</loc><lastmod>{lastmod}</lastmod></url>"
        )
    for item in items:
        file_path = ROOT / item["path"]
        lastmod = git_lastmod(file_path, item["date"].isoformat())
        blocks.append(
            f"<url><loc>{SITE}/{item['path']}</loc><lastmod>{lastmod}</lastmod></url>"
        )
    path.write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  '
        + "\n  ".join(blocks) + '\n</urlset>\n',
        encoding="utf-8"
    )

def main():
    items = editions()
    latest = items[0] if items else None
    replace_list_page(ROOT / "archive.html", "ARCHIVE", items, "No editions have been published yet.")
    update_latest_edition_page(latest)
    update_home(latest)
    update_sitemap(items)
    # Keep the existing RSS builder as the single feed implementation.
    import subprocess, sys
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_rss_feed.py")], check=True)
    print(f"Publication indexes regenerated for {len(items)} editions.")

if __name__ == "__main__":
    main()
