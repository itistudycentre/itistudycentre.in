import glob, html, os, re, subprocess

STYLE = """<style>
.post-list{display:grid;gap:14px;margin:16px 0}
.post-box{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:20px;border:1px solid #c9d6ea;border-left:8px solid #003366;border-radius:12px;background:#f4f8ff;color:#003366;font-size:1.15rem;font-weight:700;text-decoration:none;box-shadow:0 3px 8px rgba(0,51,102,.12)}
.post-box:hover,.post-box:focus-visible{background:#fff6cc;border-left-color:#ffaa00}
</style>"""

def added(path):
    out = subprocess.run(["git", "log", "--diff-filter=A", "--format=%ct", "--", path],
                         capture_output=True, text=True).stdout.split()
    return int(out[0]) if out else 10**10

for folder in ["future-tech", "auto-ev", "gadgets-web", "other"]:
    base = "engineering/" + folder
    index = base + "/index.html"
    if not os.path.exists(index):
        continue
    pages = [p for p in glob.glob(base + "/*.html") if os.path.basename(p) != "index.html"]
    items = []
    for p in sorted(pages, key=added, reverse=True):
        text = open(p, encoding="utf-8").read()
        m = re.search(r"<title>(.*?)</title>", text, re.S | re.I)
        title = html.unescape(m.group(1).split("|")[0].strip()) if m else ""
        title = title or os.path.basename(p)[:-5]
        items.append(f'<a class="post-box" href="{os.path.basename(p)}"><span>{html.escape(title)}</span><span aria-hidden="true">➜</span></a>')
    body = STYLE + '\n<div class="post-list">\n' + "\n".join(items) + "\n</div>" if items else "<p>अभी कोई पेज उपलब्ध नहीं है। जल्द ही जोड़े जाएंगे।</p>"
    old = open(index, encoding="utf-8").read()
    new = re.sub(r"(<!-- LIST:START -->).*?(<!-- LIST:END -->)",
                 lambda m: m.group(1) + "\n" + body + "\n" + m.group(2), old, flags=re.S)
    if new != old:
        open(index, "w", encoding="utf-8").write(new)
