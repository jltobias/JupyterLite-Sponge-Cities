"""Build the tour and its linked reading guides into _site for GitHub Pages."""

import json
import re
import shutil
from html import escape, unescape
from pathlib import Path

import mistune

from export_stops import read_stops


ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
GUIDES = ("README", "REFERENCES", "COASTAL_DATA", "INVESTMENT")


class GuideRenderer(mistune.HTMLRenderer):
    """Preserve section links when rendering the GitHub-flavored reading guides."""

    def heading(self, text, level, **attrs):
        plain = unescape(re.sub(r"<[^>]+>", "", text))
        slug = re.sub(r"[^\w -]", "", plain.lower()).replace(" ", "-")
        return f'<h{level} id="{escape(slug)}">{text}</h{level}>\n'

    def link(self, text, url, title=None):
        if url.split("#")[0] in {f"{name}.md" for name in GUIDES}:
            url = url.replace(".md", ".html", 1)
        return super().link(text, url, title)


def build():
    SITE.mkdir(exist_ok=True)
    shutil.copy2(ROOT / "index.html", SITE)
    for folder in ("assets", "storymap", "explore"):
        shutil.copytree(ROOT / folder, SITE / folder, dirs_exist_ok=True)
    (SITE / "explore" / "stops.json").write_text(
        json.dumps(read_stops(), ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    # The checkout works directly from disk using Markdown links. On Pages these
    # same links open typeset HTML editions produced from the canonical files.
    for path in (SITE / "storymap").iterdir():
        if path.suffix not in {".html", ".js"}:
            continue
        source = path.read_text(encoding="utf-8")
        for name in GUIDES:
            source = source.replace(f"../{name}.md", f"../{name}.html")
        path.write_text(source, encoding="utf-8")

    markdown = mistune.create_markdown(renderer=GuideRenderer(), plugins=["table", "strikethrough"])
    for name in GUIDES:
        source_file = ROOT / f"{name}.md"
        source = source_file.read_text(encoding="utf-8-sig")
        title = escape(source.splitlines()[0].lstrip("# "))
        body = markdown(source)
        page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Field Atlas</title><link rel="stylesheet" href="storymap/atlas.css">
<link rel="icon" href="storymap/assets/atlas.svg"></head><body>
<header class="mast"><div class="wrap mast-inner"><a class="brand" href="storymap/index.html"><img src="storymap/assets/atlas.svg" width="38" height="38" alt="">Field Atlas</a>
<nav aria-label="Project"><a href="storymap/index.html">Return to the storymap ↗</a></nav></div></header>
<main class="guide wrap">{body}</main>
<footer class="wrap"><span>Field Atlas / Sponge Cities</span><a href="{name}.md">Markdown source</a></footer></body></html>
"""
        (SITE / f"{name}.html").write_text(page, encoding="utf-8")
        shutil.copy2(source_file, SITE)


if __name__ == "__main__":
    build()
