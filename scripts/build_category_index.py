import glob, html, os, re, subprocess

STYLE = """<style>
.post-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:16px 0}
.post-box{display:block;padding:14px;border:1px solid #c9d6ea;border-top:5px solid #003366;border-radius:10px;background:#f4f8ff;color:#003366;font-weight:700;text-align:center;text-decoration:none}
.post-box small{display:block;margin-bottom:4px;color:#8a5a00}
.post-box:hover,.post-box:focus-visible{background:#fff6cc;border-top-color:#ffaa00}
</style>"""

# पढ़ने का क्रम (फ़ाइल के नाम)। सूची से बाहर वाले नए पेज आख़िर में जुड़ेंगे।
ORDER = ["ai-kya-hai", "machine-learning-kya-hai", "neural-network-kya-hai", "deep-learning-kya-hai",
         "nlp-kya-hai", "generative-ai-kya-hai", "ai-agent-kya-hai"]

# बॉक्स के नाम: English / हिंदी. नए पेज के <title> में भी "English / हिंदी | ITI" लिखें।
TITLES = {
    "ai-kya-hai": "What is AI? / AI क्या है?",
    "machine-learning-kya-hai": "What is Machine Learning? / मशीन लर्निंग क्या है?",
    "neural-network-kya-hai": "What is a Neural Network? / न्यूरल नेटवर्क क्या है?",
    "deep-learning-kya-hai": "What is Deep Learning? / डीप लर्निंग क्या है?",
    "nlp-kya-hai": "What is NLP? / NLP क्या है?",
    "generative-ai-kya-hai": "What is Generative AI? / जनरेटिव AI क्या है?",
    "ai-agent-kya-hai": "What is an AI Agent? / AI एजेंट क्या है?",
}

def rank(path):
    name = os.path.basename(path)[:-5]
    return (ORDER.index(name), 0) if name in ORDER else (len(ORDER), added(path))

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
    for number, p in enumerate(sorted(pages, key=rank), 1):
        text = open(p, encoding="utf-8").read()
        m = re.search(r"<title>(.*?)</title>", text, re.S | re.I)
        title = html.unescape(m.group(1).split("|")[0].strip()) if m else ""
        title = title or os.path.basename(p)[:-5]
        title = TITLES.get(os.path.basename(p)[:-5], title)
        label = "<br>".join(html.escape(x) for x in title.split(" / "))
        items.append(f'<a class="post-box" href="{os.path.basename(p)}"><small>टॉपिक {number}</small>{label}</a>')
    body = STYLE + '\n<div class="post-list">\n' + "\n".join(items) + "\n</div>" if items else "<p>अभी कोई पेज उपलब्ध नहीं है। जल्द ही जोड़े जाएंगे।</p>"
    old = open(index, encoding="utf-8").read()
    new = re.sub(r"(<!-- LIST:START -->).*?(<!-- LIST:END -->)",
                 lambda m: m.group(1) + "\n" + body + "\n" + m.group(2), old, flags=re.S)
    new = new.replace("<h2>नवीनतम पेज</h2>", "<h2>उपलब्ध आर्टिकल</h2>")
    if new != old:
        open(index, "w", encoding="utf-8").write(new)
