#!/usr/bin/env python3
"""Generate designed remade-book PDFs from lib/books/*.json using WeasyPrint."""
import json, html, os, sys
from weasyprint import HTML

ROOT = os.path.expanduser("~/workspace/study-hub")
OUT = os.path.expanduser("~/workspace/your_files")

SUBJECTS = {
    "macro":           {"icon": "📈", "grad": "linear-gradient(135deg,#0071e3,#42a5f5)", "color": "#0071e3", "file": "remake-macroeconomics.pdf"},
    "java":            {"icon": "☕", "grad": "linear-gradient(135deg,#e76f00,#f5a623)", "color": "#e76f00", "file": "remake-java.pdf"},
    "sql":             {"icon": "🗄️", "grad": "linear-gradient(135deg,#7b2ff7,#f107a3)", "color": "#7b2ff7", "file": "remake-sql.pdf"},
    "public-services": {"icon": "🏛️", "grad": "linear-gradient(135deg,#0ba360,#3cba92)", "color": "#0ba360", "file": "remake-public-services.pdf"},
    "investment":      {"icon": "💹", "grad": "linear-gradient(135deg,#f7971e,#ffd200)", "color": "#e8890c", "file": "remake-investment.pdf"},
}

CSS = """
@page { size: A4; margin: 18mm 16mm 20mm;
  @bottom-center { content: counter(page); font-family:'Noto Kufi Arabic'; font-size:10pt; color:#888; }
  @top-center { content: string(booktitle); font-family:'Noto Kufi Arabic'; font-size:9pt; color:#aaa; } }
@page cover { margin:0; @bottom-center{content:none} @top-center{content:none} }
*{box-sizing:border-box}
body{font-family:'Noto Naskh Arabic',serif;color:#1d1d1f;line-height:1.95;font-size:12.5pt;direction:rtl}
h1,h2,h3,.kufi{font-family:'Noto Kufi Arabic',sans-serif}
.cover{page:cover;height:297mm;background:GRAD;color:#fff;text-align:center;padding:70mm 20mm 0}
.cover .icon{font-size:90pt}
.cover .badge{display:inline-block;margin-top:8mm;padding:2mm 8mm;border-radius:99mm;font-family:'Noto Kufi Arabic';
  font-weight:700;background:rgba(255,255,255,.25);border:1px solid rgba(255,255,255,.5)}
.cover h1{font-size:40pt;font-weight:800;margin:8mm 0 3mm;line-height:1.35;string-set:booktitle content()}
.cover .sub{font-size:17pt;opacity:.95}
.cover .author{margin-top:14mm;font-size:12pt;opacity:.9}
.toc h2{color:COLOR;font-size:22pt;border-bottom:3px solid COLOR;padding-bottom:3mm}
.toc ol{font-size:13pt;line-height:2.2}
.chapter{page-break-before:always}
.band{background:GRAD;color:#fff;font-family:'Noto Kufi Arabic';font-weight:800;
  padding:3.5mm 7mm;border-radius:4mm;margin-bottom:6mm}
.chapter h2{font-size:24pt;color:COLOR;line-height:1.5;margin:0 0 3mm}
.intro{color:#555;font-size:13pt}
.block{margin-top:7mm;page-break-inside:avoid}
.block h3{font-size:16pt;margin:0 0 3mm}
.formal{background:#f5f5f7;border:1px solid #e3e3e8;border-right:5px solid COLOR;border-radius:4mm;padding:4mm 6mm}
.formal b{color:COLOR;font-family:'Noto Kufi Arabic'}
.simple{margin-top:3mm}.simple b{color:#1a9e46;font-family:'Noto Kufi Arabic'}
ul{margin:2mm 0;padding-right:7mm}li{margin:1mm 0}li::marker{color:COLOR}
"""

def esc(s): return html.escape(s or "")

def render(slug):
    meta = SUBJECTS[slug]
    with open(f"{ROOT}/lib/books/{slug}.json", encoding="utf-8") as f:
        book = json.load(f)
    css = CSS.replace("GRAD", meta["grad"]).replace("COLOR", meta["color"])
    parts = [f"<style>{css}</style>"]
    parts.append(f"""<div class="cover"><div class="icon">{meta['icon']}</div>
      <div class="badge">📕 الكتاب المعاد صياغته</div>
      <h1>{esc(book['title'])}</h1><div class="sub">{esc(book.get('subtitle',''))}</div>
      <div class="author">{esc(book.get('author',''))}</div></div>""")
    toc = "".join(f"<li>{esc(ch['title'])}</li>" for ch in book["chapters"])
    parts.append(f'<div class="toc"><h2>📑 فهرس الكتاب</h2><ol>{toc}</ol></div>')
    for i, ch in enumerate(book["chapters"], 1):
        parts.append(f'<div class="chapter"><div class="band">الفصل {i}</div><h2>{esc(ch["title"])}</h2>')
        if ch.get("intro"):
            parts.append(f'<p class="intro">{esc(ch["intro"])}</p>')
        for b in ch["blocks"]:
            pts = "".join(f"<li>{esc(p)}</li>" for p in b.get("points", []))
            parts.append(f"""<div class="block"><h3>{esc(b['h'])}</h3>
              <div class="formal"><b>التعريف الرسمي: </b>{esc(b['formal'])}</div>
              <p class="simple"><b>ببساطة: </b>{esc(b['simple'])}</p>
              {f'<ul>{pts}</ul>' if pts else ''}</div>""")
        parts.append("</div>")
    doc = f'<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"></head><body>{"".join(parts)}</body></html>'
    out = os.path.join(OUT, meta["file"])
    HTML(string=doc).write_pdf(out)
    print(out)

if __name__ == "__main__":
    slugs = sys.argv[1:] or list(SUBJECTS)
    for s in slugs:
        render(s)
