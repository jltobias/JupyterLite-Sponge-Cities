"""Build the Jupyter Book from the same Markdown files that supply the atlas guides."""

import re
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory

from jupyter_book.cli.main import main as jupyter_book


ROOT = Path(__file__).resolve().parents[1]
CHAPTERS = ("REFERENCES.md", "COASTAL_DATA.md", "INVESTMENT.md")


def build():
    with TemporaryDirectory(prefix="sponge-cities-book-") as temporary:
        source = Path(temporary) / "book"
        shutil.copytree(ROOT / "book", source)
        shutil.copy2(ROOT / "storymap" / "assets" / "atlas.svg", source)
        shutil.copy2(ROOT / "assets" / "sponge-cities-splash.svg", source)
        for filename in CHAPTERS:
            text = (ROOT / filename).read_text(encoding="utf-8-sig")
            # Keep atlas links outside Sphinx's internal document resolver.
            # Chapter and fragment references are resolved by MyST as usual.
            text = re.sub(r"\]\(((?:storymap|assets)/[^)]+)\)", r"](../\1){.external}", text)
            (source / filename).write_text(text, encoding="utf-8")
        jupyter_book(["build", "-W", str(source)], standalone_mode=False)
        html = source / "_build" / "html"
        # MyST 3 and docutils each escape '&' in query strings. Keep parameter
        # separators intact for the NOAA downloads and other linked data APIs.
        for page in html.glob("*.html"):
            content = page.read_text(encoding="utf-8")
            content = re.sub(r'href="[^"]*&amp;amp;[^"]*"', lambda m: m[0].replace("&amp;amp;", "&amp;"), content)
            page.write_text(content, encoding="utf-8")
        shutil.copytree(html, ROOT / "_site" / "book", dirs_exist_ok=True)


if __name__ == "__main__":
    build()
