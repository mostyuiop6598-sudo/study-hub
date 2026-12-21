#!/usr/bin/env python3
"""Generate designed question-bank PDFs from lib/banks/*.json using WeasyPrint."""
import json, html, os, sys
from weasyprint import HTML
from pypdf import PdfReader

ROOT = os.path.expanduser("~/workspace/study-hub")
STAGE = "/tmp/banks/pdf"

SUBJECTS = {
    "macro":           {"icon": "📈", "grad": "linear-gradient(135deg,#0071e3,#42a5f5)", "color": "#0071e3", "folder": "الاقتصاد-الكلي"},
    "java":            {"icon": "☕", "grad": "linear-gradient(135deg,#e76f00,#f5a623)", "color": "#e76f00", "folder": "Java"},
    "sql":             {"icon": "🗄️", "grad": "linear-gradient(135deg,#7b2ff7,#f107a3)", "color": "#7b2ff7", "folder": "SQL"},
    "public-services": {"icon": "🏛️", "grad": "linear-gradient(135deg,#0ba360,#3cba92)", "color": "#0ba360", "folder": "اقتصاديات-الخدمات-العامة"},
    "investment":      {"icon": "💹", "grad": "linear-gradient(135deg,#f7971e,#ffd200)", "color": "#e8890c", "folder": "مبادئ-الاستثمار"},
}
LETTERS = ["أ", "ب", "ج", "د", "هـ", "و"]

CSS = """
@page { size: A4; margin: 18mm 16mm 20mm;
  @bottom-center { content: counter(page); font-family:'Noto Kufi Arabic'; font-size:10pt; color:#888; }
  @top-center { content: string(booktitle); font-family:'Noto Kufi Arabic'; font-size:9pt; color:#aaa; } }
@page cover { margin:0; @bottom-center{content:none} @top-center{content:none} }
*{box-sizing:border-box}
body{font-family:'Noto Naskh Arabic',serif;color:#1d1d1f;line-height:1.9;font-size:12pt;direction:rtl}
h1,h2,h3,.kufi{font-family:'Noto Kufi Arabic',sans-serif}
.cover{page:cover;height:297mm;background:GRAD;color:#fff;text-align:center;padding:64mm 20mm 0}
.cover .icon{font-size:84pt}
.cover .badge{display:inline-block;margin-top:8mm;padding:2mm 8mm;border-radius:99mm;font-family:'Noto Kufi Arabic';
  font-weight:700;background:rgba(255,255,255,.25);border:1px solid rgba(255,255,255,.5)}
.cover h1{font-size:36pt;font-weight:800;margin:8mm 0 3mm;line-height:1.35;string-set:booktitle content()}
.cover .sub{font-size:15pt;opacity:.95;line-height:1.8}
.cover .author{margin-top:12mm;font-size:12pt;opacity:.9}
.toc h2{color:COLOR;font-size:22pt;border-bottom:3px solid COLOR;padding-bottom:3mm}
.toc ol{font-size:12.5pt;line-height:2.1}
.section{page-break-before:always}
.band{background:GRAD;color:#fff;font-family:'Noto Kufi Arabic';font-weight:800;
  padding:3.5mm 7mm;border-radius:4mm;margin-bottom:5mm}
.section h2{font-size:20pt;color:COLOR;line-height:1.5;margin:0 0 4mm}
.q{margin-top:6mm;page-break-inside:avoid;border-bottom:1px solid #e8e8ec;padding-bottom:4mm}
.q h4{font-size:13pt;margin:0 0 2.5mm;line-height:1.8}
.qnum{display:inline-block;background:GRAD;color:#fff;font-family:'Noto Kufi Arabic';font-weight:800;
  border-radius:2.5mm;padding:0 3mm;margin-left:2mm}
.opts{margin-right:10mm}
.opt{padding:1.6mm 4mm;border:1px solid #e3e3e8;border-radius:3mm;margin:1.6mm 0;background:#fafafa}
.opt.correct{background:#e7f8ec;border-color:#28c840;font-weight:700}
.opt .letter{font-family:'Noto Kufi Arabic';font-weight:800;color:COLOR}
.opt.correct .letter{color:#1a9e46}
.check{color:#1a9e46;font-weight:900;float:left}
.tf{display:inline-block;margin-right:10mm;padding:1mm 6mm;border-radius:99mm;font-family:'Noto Kufi Arabic';font-weight:800}
.tf.true{background:#e7f8ec;color:#1a9e46;border:1.5px solid #28c840}
.tf.false{background:#ffecec;color:#d92d20;border:1.5px solid #ff3b30}
.answer{margin:2.5mm 10mm 0 0;background:#f5f5f7;border:1px solid #e3e3e8;border-right:5px solid COLOR;
  border-radius:4mm;padding:3.5mm 5mm;white-space:pre-wrap}
.answer b{color:COLOR;font-family:'Noto Kufi Arabic'}
.why{margin:2.5mm 10mm 0 0;color:#555;font-size:11pt}
.why b{color:#1a9e46;font-family:'Noto Kufi Arabic'}
"""

def esc(s): return html.escape(str(s or ""))

def render(slug):
    meta = SUBJECTS[slug]
    with open(f"{ROOT}/lib/banks/{slug}.json", encoding="utf-8") as f:
        bank = json.load(f)
    total = sum(len(s["questions"]) for s in bank["sections"])
    css = CSS.replace("GRAD", meta["grad"]).replace("COLOR", meta["color"])
    parts = [f"<style>{css}</style>"]
    parts.append(f"""<div class="cover"><div class="icon">📝</div>
      <div class="badge">📝 بنك الأسئلة — بالإجابات</div>
      <h1>{esc(bank['title'])}</h1><div class="sub">{esc(bank.get('subtitle',''))}</div>
      <div class="author">{total} سؤال · {esc(bank.get('source',''))}</div></div>""")
    toc = "".join(f"<li>{esc(s['title'])} ({len(s['questions'])} سؤال)</li>" for s in bank["sections"])
    parts.append(f'<div class="toc"><h2>📑 أقسام البنك</h2><ol>{toc}</ol></div>')
    for sec in bank["sections"]:
        kind = {"mcq": "اختيار من متعدد", "tf": "صواب وخطأ", "essay": "مقالي وتطبيقي"}[sec["type"]]
        parts.append(f'<div class="section"><div class="band">{kind} · {len(sec["questions"])} سؤال</div><h2>{esc(sec["title"])}</h2>')
        for j, q in enumerate(sec["questions"], 1):
            parts.append(f'<div class="q"><h4><span class="qnum">{j}</span>{esc(q["q"])}</h4>')
            if sec["type"] == "mcq":
                parts.append('<div class="opts">')
                for k, opt in enumerate(q["options"]):
                    cls = "opt correct" if k == q["answer"] else "opt"
                    check = '<span class="check">✓</span>' if k == q["answer"] else ""
                    parts.append(f'<div class="{cls}"><span class="letter">{LETTERS[k]}</span> {esc(opt)}{check}</div>')
                parts.append('</div>')
            elif sec["type"] == "tf":
                cls = "true" if q["answer"] == "صح" else "false"
                mark = "✓ صح" if q["answer"] == "صح" else "✗ خطأ"
                parts.append(f'<div class="tf {cls}">الإجابة: {mark}</div>')
            elif q.get("answer"):
                parts.append(f'<div class="answer"><b>الإجابة النموذجية:</b>\n{esc(q["answer"])}</div>')
            if q.get("why"):
                parts.append(f'<p class="why"><b>💡 </b>{esc(q["why"])}</p>')
            parts.append('</div>')
        parts.append('</div>')
    doc = f'<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"></head><body>{"".join(parts)}</body></html>'
    outdir = os.path.join(STAGE, meta["folder"])
    os.makedirs(outdir, exist_ok=True)
    out = os.path.join(outdir, "بنك-الأسئلة.pdf")
    HTML(string=doc).write_pdf(out)
    pages = len(PdfReader(out).pages)
    print(slug, total, "questions", pages, "pages", out)
    return pages

if __name__ == "__main__":
    slugs = sys.argv[1:] or list(SUBJECTS)
    result = {s: {"pages": render(s)} for s in slugs}
    # merge into lib/bank-pages.json
    path = f"{ROOT}/lib/bank-pages.json"
    existing = {}
    if os.path.exists(path):
        try: existing = json.load(open(path, encoding="utf-8"))
        except Exception: existing = {}
    existing.update(result)
    json.dump(existing, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("bank-pages.json", existing)
