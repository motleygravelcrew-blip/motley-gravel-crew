#!/usr/bin/env python3
"""Build the MGC RSS feed from dated edition pages while preserving published item metadata."""
from datetime import date, datetime, time, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path
from xml.etree.ElementTree import Element, SubElement, ElementTree, parse, register_namespace, ParseError
import re

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://motleygravelcrew.com"
AWST = timezone(timedelta(hours=8))
ATOM_NS = "http://www.w3.org/2005/Atom"
register_namespace("atom", ATOM_NS)

class EditionParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ""
        self.in_title = False
        self.in_blockquote = False
        self.in_p = False
        self.summary_parts = []
        self.capture_summary = False
        self.published_time = ""
        self.keywords = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "meta":
            if attrs.get("property") == "article:published_time":
                self.published_time = attrs.get("content", "").strip()
            if attrs.get("name") == "keywords":
                self.keywords = [value.strip() for value in attrs.get("content", "").split(",") if value.strip()]
        if tag == "blockquote":
            self.in_blockquote = True
        if tag == "p" and self.in_blockquote and not self.summary_parts:
            self.in_p = True
            self.capture_summary = True
    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "p" and self.in_p:
            self.in_p = False
        if tag == "blockquote":
            self.in_blockquote = False
            self.capture_summary = False
    def handle_data(self, data):
        text = " ".join(data.split())
        if not text:
            return
        if self.in_title:
            self.title += text
        if self.capture_summary:
            self.summary_parts.append(text)

def parse_awst_datetime(value, fallback_date):
    if value:
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=AWST)
            return parsed.astimezone(AWST)
        except ValueError:
            pass
    return datetime.combine(fallback_date, time(6, 0), tzinfo=AWST)

def parse_existing_pubdate(value):
    if not value:
        return None
    try:
        parsed = datetime.strptime(value.strip(), "%a, %d %b %Y %H:%M:%S %z")
        return parsed.astimezone(AWST)
    except ValueError:
        return None

existing = {}
feed_path = ROOT / "feed.xml"
if feed_path.exists():
    try:
        old_root = parse(feed_path).getroot()
        for old_item in old_root.findall("./channel/item"):
            url = old_item.findtext("link")
            if not url:
                continue
            existing[url] = {
                "title": old_item.findtext("title") or "",
                "description": old_item.findtext("description") or "",
                "pubDate": old_item.findtext("pubDate") or "",
                "categories": [node.text for node in old_item.findall("category") if node.text],
            }
    except ParseError:
        existing = {}

items = []
for path in sorted(ROOT.glob("20??-??-??.html"), reverse=True):
    try:
        published = date.fromisoformat(path.stem)
    except ValueError:
        continue
    parser = EditionParser()
    parser.feed(path.read_text(encoding="utf-8"))
    url = f"{SITE}/{path.name}"
    old = existing.get(url, {})
    title = old.get("title") or parser.title.strip() or f"MGC Cycling Intelligence — The Intelligence Edition — {published:%d %B %Y}"
    summary = old.get("description") or " ".join(parser.summary_parts).strip()
    summary = re.sub(r"^THE MGC READ\\s*", "", summary, flags=re.I)
    if not summary:
        summary = "Read the latest Motley Gravel Crew cycling intelligence edition."
    pub_dt = parse_existing_pubdate(old.get("pubDate", "")) or parse_awst_datetime(parser.published_time, published)
    categories = old.get("categories") or parser.keywords or ["Cycling", "Western Australia"]
    items.append((pub_dt, title, summary[:1200], url, categories))

items.sort(key=lambda item: item[0], reverse=True)
rss = Element("rss", {"version": "2.0"})
channel = SubElement(rss, "channel")
for tag, value in [
    ("title", "MGC Cycling Intelligence — Motley Gravel Crew"),
    ("link", SITE + "/"),
    ("description", "Independent cycling journalism covering gravel, road, XCO/XCM, technology and the Western Australian cycling community."),
    ("language", "en-au"),
]:
    SubElement(channel, tag).text = value
SubElement(channel, f"{{{ATOM_NS}}}link", {
    "href": SITE + "/feed.xml", "rel": "self", "type": "application/rss+xml"
})
for pub_dt, title, summary, url, categories in items:
    item = SubElement(channel, "item")
    SubElement(item, "title").text = title
    SubElement(item, "link").text = url
    SubElement(item, "guid", {"isPermaLink": "true"}).text = url
    SubElement(item, "pubDate").text = pub_dt.strftime("%a, %d %b %Y %H:%M:%S %z")
    SubElement(item, "description").text = summary
    for category in categories:
        SubElement(item, "category").text = category

ElementTree(rss).write(feed_path, encoding="utf-8", xml_declaration=True)
print(f"Built RSS feed with {len(items)} dated editions.")
