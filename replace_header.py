"""
replace_header.py
------------------
Normalize headers on regular website HTML pages.
Advertisement and shared layout files are intentionally excluded.
"""

from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent

SKIP_DIRS = {
    ".git",
    ".github",
    "node_modules",
    "venv",
    "templates",
}

SKIP_FILES = {
    "ad-frame.html",
    "header.html",
    "footer.html",
}

LOADER_SNIPPET = (
    '\n<div id="header-container"></div>\n'
    '<script src="/js/header-loader.js" defer></script>\n'
)


def is_old_header(tag):
    if tag.name == "header":
        return True

    if tag.name == "div":
        classes = " ".join(tag.get("class", []))
        tag_id = tag.get("id", "")

        if "main-header" in classes or "main-header" in tag_id:
            return True

        if tag_id == "header-container":
            return True

    return False


def should_process(path: Path) -> bool:
    if path.name.lower() in SKIP_FILES:
        return False

    if any(part in SKIP_DIRS for part in path.parts):
        return False

    return path.suffix.lower() == ".html"


def process(path: Path) -> bool:
    raw = path.read_text(encoding="utf-8", errors="ignore")
    soup = BeautifulSoup(raw, "html.parser")

    if not soup.body:
        print(f"SKIP (no body): {path.relative_to(ROOT)}")
        return False

    changed = False

    # Remove legacy hard-coded header elements.
    for tag in soup.find_all(is_old_header):
        tag.decompose()
        changed = True

    # Remove any existing header-loader script to avoid duplicates.
    for script in soup.find_all("script"):
        src = script.get("src", "")
        if "header-loader.js" in src:
            script.decompose()
            changed = True

    # Add exactly one loader block if it is not already present.
    has_container = soup.find(id="header-container") is not None
    has_loader = any(
        "header-loader.js" in script.get("src", "")
        for script in soup.find_all("script")
    )

    if not (has_container and has_loader):
        # Clean up partial previous insertions.
        existing_container = soup.find(id="header-container")
        if existing_container:
            existing_container.decompose()

        snippet = BeautifulSoup(LOADER_SNIPPET, "html.parser")
        for node in reversed(list(snippet.contents)):
            soup.body.insert(0, node)

        changed = True

    if changed:
        path.write_text(str(soup), encoding="utf-8")

    return changed


def main():
    html_files = [
        p for p in ROOT.rglob("*.html")
        if should_process(p)
    ]

    print(f"कुल {len(html_files)} सामान्य HTML फाइलें जाँची जाएँगी।")
    print("ad-frame.html, header.html और footer.html सुरक्षित रखी गई हैं।")

    fixed = 0

    for path in html_files:
        try:
            if process(path):
                fixed += 1
                print(f"ठीक हुआ: {path.relative_to(ROOT)}")
        except Exception as error:
            print(f"त्रुटि {path.relative_to(ROOT)}: {error}")
            raise

    print(f"\nपूरा हुआ! {fixed}/{len(html_files)} फाइलें अपडेट की गईं।")


if __name__ == "__main__":
    main()
