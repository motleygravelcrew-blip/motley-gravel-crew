#!/usr/bin/env python3
"""Normalise MGC page-level search and social metadata without changing page copy."""
from __future__ import annotations
from datetime import date
from email.utils import parsedate_to_datetime
from xml.etree import ElementTree as ET
from html import escape
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://motleygravelcrew.com"
LOGO = SITE + "/assets/mgc-logo-512.webp"

def meta_value(doc, attr, key):
    pattern = rf'<meta\s+{attr}="{re.escape(key)}"\s+content="([^"]*)"'
    match = re.search(pattern, doc, re.I)
    if not match:
        pattern = rf'<meta\s+content="([^"]*)"\s+{attr}="{re.escape(key)}"'
        match = re.search(pattern, doc, re.I)
    return match.group(1) if match else ""

def set_meta(doc, attr, key, value):
    value = escape(value, quote=True)
    pattern = re.compile(
        rf'<meta\s+(?:{attr}="{re.escape(key)}"\s+content="[^"]*"|content="[^"]*"\s+{attr}="{re.escape(key)}")\s*/?>',
        re.I
    )
    tag = f'<meta {attr}="{key}" content="{value}">'
    if pattern.search(doc):
        return pattern.sub(lambda _: tag, doc, count=1)
    return re.sub(r'</head>', tag + '\n</head>', doc, count=1, flags=re.I)

def set_link(doc, rel, href):
    pattern = re.compile(r'<link\s+rel="' + re.escape(rel) + r'"\s+href="[^"]*"\s*/?>', re.I)
    tag = f'<link rel="{rel}" href="{escape(href, quote=True)}">'
    if pattern.search(doc):
        return pattern.sub(lambda _: tag, doc, count=1)
    return re.sub(r'</head>', tag + '\n</head>', doc, count=1, flags=re.I)

def publication_datetime(path):
    """Prefer the exact RSS publication timestamp; use 06:00 AWST only as fallback."""
    feed = ROOT / "feed.xml"
    if feed.is_file():
        try:
            root = ET.parse(feed).getroot()
            target = SITE + "/" + path.name
            for item in root.findall("./channel/item"):
                if (item.findtext("link") or "").strip() == target:
                    raw = (item.findtext("pubDate") or "").strip()
                    if raw:
                        return parsedate_to_datetime(raw).isoformat()
        except (ET.ParseError, TypeError, ValueError):
            pass
    return date.fromisoformat(path.stem).isoformat() + "T06:00:00+08:00"

def main():
    pages = sorted(ROOT.glob("*.html"))
    for path in pages:
        doc = path.read_text(encoding="utf-8")
        title_match = re.search(r'<title>(.*?)</title>', doc, re.I | re.S)
        if not title_match:
            print(f"SKIP no title: {path.name}")
            continue
        title = " ".join(title_match.group(1).split())
        description = meta_value(doc, "name", "description")
        if not description:
            description = title + " — cycling community, events and intelligence from Western Australia."
            doc = set_meta(doc, "name", "description", description)
        canonical = SITE + ("/" if path.name == "index.html" else "/" + path.name)
        doc = set_link(doc, "canonical", canonical)
        dated = bool(re.fullmatch(r"20\d{2}-\d{2}-\d{2}\.html", path.name))
        page_type = "article" if dated or path.name in {"our-story.html", "mgc-jarrahdale-loop.html"} else "website"
        for attr, key, value in [
            ("property", "og:type", page_type),
            ("property", "og:site_name", "Motley Gravel Crew"),
            ("property", "og:title", title),
            ("property", "og:description", description),
            ("property", "og:url", canonical),
            ("property", "og:image", LOGO),
            ("name", "twitter:card", "summary"),
            ("name", "twitter:title", title),
            ("name", "twitter:description", description),
            ("name", "twitter:image", LOGO),
        ]:
            doc = set_meta(doc, attr, key, value)
        if dated:
            published = publication_datetime(path)
            doc = set_meta(doc, "property", "article:published_time", published)
            schema = {
                "@context": "https://schema.org",
                "@type": "NewsArticle",
                "headline": title,
                "description": description,
                "datePublished": published,
                "mainEntityOfPage": {"@type": "WebPage", "@id": canonical},
                "publisher": {
                    "@type": "Organization",
                    "name": "Motley Gravel Crew",
                    "url": SITE + "/",
                    "logo": {"@type": "ImageObject", "url": LOGO}
                }
            }
            block = '<script type="application/ld+json">' + json.dumps(schema, ensure_ascii=False, separators=(",", ":")) + '</script>'
            if re.search(r'<script[^>]+application/ld\+json', doc, re.I):
                doc = re.sub(r'<script[^>]+application/ld\+json[^>]*>.*?</script>', lambda _: block, doc, count=1, flags=re.I | re.S)
            else:
                doc = re.sub(r'</head>', block + '\n</head>', doc, count=1, flags=re.I)
        path.write_text(doc, encoding="utf-8")
    print(f"Normalised metadata on {len(pages)} HTML pages.")

if __name__ == "__main__":
    main()
