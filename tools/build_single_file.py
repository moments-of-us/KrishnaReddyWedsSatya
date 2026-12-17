"""Bundle the site into one self-contained HTML file (CSS, JS and photos inlined).
Usage (from the project folder):  python tools/build_single_file.py
Output: single-file/padala-wedding-invitation.html
Run it again after any change so the single-file copy stays in sync.
"""
import base64, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(ROOT, p), encoding="utf-8").read()

def data_uri(path):
    with open(os.path.join(ROOT, path), "rb") as f:
        mime = "image/png" if path.lower().endswith(".png") else "image/jpeg"
        return f"data:{mime};base64," + base64.b64encode(f.read()).decode()

html, css = read("index.html"), read("css/style.css")
config, main = read("js/config.js"), read("js/main.js")

# Inline every "images/....jpg|png" path used in config.js
config = re.sub(r'"(images/[^"]+\.(?:jpe?g|png))"', lambda m: f'"{data_uri(m.group(1))}"', config)

html = html.replace('<link rel="stylesheet" href="css/style.css">', "<style>\n" + css + "</style>")
html = html.replace('<script src="js/config.js"></script>', "<script>\n" + config + "</script>")
html = html.replace('<script src="js/main.js"></script>', "<script>\n" + main + "</script>")
html = re.sub(r'\s*<meta property="og:image"[^>]*>', "", html)

out = os.path.join(ROOT, "single-file", "padala-wedding-invitation.html")
os.makedirs(os.path.dirname(out), exist_ok=True)
with open(out, "w", encoding="utf-8") as f:
    f.write(html)
print(f"Saved {out} ({len(html) // 1024} KB)")
