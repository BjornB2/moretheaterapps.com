"""Expand shared PHP includes into a static GitHub Pages site."""
from pathlib import Path
import re
import shutil

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public_html"
OUTPUT = ROOT / "_site"
INCLUDE = re.compile(r"<\?php include\('([^']+)'\); \?>")


def render(path):
    text = INCLUDE.sub(lambda match: render(SOURCE / match[1]), path.read_text())
    if "<?" in text:
        raise ValueError(f"Unprocessed PHP in {path}")
    return text


if OUTPUT.exists():
    shutil.rmtree(OUTPUT)
OUTPUT.mkdir()
shutil.copytree(SOURCE / "images", OUTPUT / "images")
shutil.copytree(SOURCE / "assets", OUTPUT / "assets")
for name in ("index", "url", "donate"):
    (OUTPUT / f"{name}.html").write_text(render(SOURCE / f"{name}.php"))
shutil.copyfile(SOURCE / "404.html", OUTPUT / "404.html")
(OUTPUT / ".nojekyll").touch()
print(f"Built static site in {OUTPUT}")
