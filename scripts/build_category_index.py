import glob, html, os, re, subprocess

def added(path):
    out = subprocess.run(["git", "log", "--diff-filter=A", "--format=%ct", "--", path],
                         capture_output=True, text=True).stdout.split()
    return int(out[0]) if out else 10**10

for folder in ["future-tech", "auto-ev", "gadgets-web", "other"]:
    base = "engineering/" + folder
    pages = [p for p in glob.glob(base + "/*.html") if not p.endswith("index.html")]
    items = []
    for p in sorted(pages, key=added, reverse=True):
        text = open(p, encoding="utf-8").read()
        m = re.search(r"<title>(.*?)</title>", text, re.S | re.I)
        title = html.unescape(m.group(1).split("|")[0].strip()) if m else ""
        title = title or os.path.basename(p)[:-5]
        items.append(f'<li><a href="{os.path.basename(p)}">{html.escape(title)}</a></li>')
    body = "<ul>\n" + "\n".join(items) + "\n</ul>" if items else "<p>अभी कोई पेज उपलब्ध नहीं है। जल्द ही जोड़े जाएंगे।</p>"
    index = base + "/index.html"
    old = open(index, encoding="utf-8").read()
    new = re.sub(r"(<!-- LIST:START -->).*?(<!-- LIST:END -->)",
                 lambda m: m.group(1) + "\n" + body + "\n" + m.group(2), old, flags=re.S)
    if new != old:
        open(index, "w", encoding="utf-8").write(new)
