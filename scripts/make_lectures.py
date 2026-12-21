#!/usr/bin/env python3
"""Generate per-lecture remade PDFs + full book PDFs, organized zip, page manifest."""
import json, html, os, shutil, zipfile
from weasyprint import HTML
from pypdf import PdfReader

ROOT = os.path.expanduser("~/workspace/study-hub")
OUT = os.path.expanduser("~/workspace/your_files")
REMAKES = os.path.join(OUT, "remakes")

SUBJECTS = {
    "macro":           {"icon":"📈","grad":"linear-gradient(135deg,#0071e3,#42a5f5)","color":"#0071e3","file":"remake-macroeconomics.pdf","folder":"الاقتصاد-الكلي"},
    "java":            {"icon":"☕","grad":"linear-gradient(135deg,#e76f00,#f5a623)","color":"#e76f00","file":"remake-java.pdf","folder":"Java"},
    "sql":             {"icon":"🗄️","grad":"linear-gradient(135deg,#7b2ff7,#f107a3)","color":"#7b2ff7","file":"remake-sql.pdf","folder":"SQL"},
    "public-services": {"icon":"🏛️","grad":"linear-gradient(135deg,#0ba360,#3cba92)","color":"#0ba360","file":"remake-public-services.pdf","folder":"اقتصاديات-الخدمات-العامة"},
    "investment":      {"icon":"💹","grad":"linear-gradient(135deg,#f7971e,#ffd200)","color":"#e8890c","file":"remake-investment.pdf","folder":"مبادئ-الاستثمار"},
}
ORDINALS = ["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة","الثامنة","التاسعة","العاشرة"]

import importlib.util
spec = importlib.util.spec_from_file_location("mb", os.path.join(ROOT,"scripts","make_books.py"))
mb = importlib.util.module_from_spec(spec); spec.loader.exec_module(mb)
CSS, esc = mb.CSS, mb.esc

def chapter_html(meta, book, ch, i, standalone=False):
    parts = []
    if standalone:
        parts.append(f"""<div class="cover"><div class="icon">{meta['icon']}</div>
          <div class="badge">📄 المحاضرة {ORDINALS[i-1]}</div>
          <h1>{esc(ch['title'])}</h1><div class="sub">{esc(book['title'])}</div>
          <div class="author">{esc(book.get('author',''))}</div></div>""")
    parts.append(f'<div class="chapter"><div class="band">المحاضرة {ORDINALS[i-1]}</div><h2>{esc(ch["title"])}</h2>')
    if ch.get("intro"):
        parts.append(f'<p class="intro">{esc(ch["intro"])}</p>')
    for b in ch["blocks"]:
        pts = "".join(f"<li>{esc(p)}</li>" for p in b.get("points", []))
        parts.append(f"""<div class="block"><h3>{esc(b['h'])}</h3>
          <div class="formal"><b>التعريف الرسمي: </b>{esc(b['formal'])}</div>
          <p class="simple"><b>ببساطة: </b>{esc(b['simple'])}</p>
          {f'<ul>{pts}</ul>' if pts else ''}</div>""")
    parts.append("</div>")
    return "".join(parts)

def doc(meta, body):
    css = CSS.replace("GRAD", meta["grad"]).replace("COLOR", meta["color"])
    return f'<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>{css}</style></head><body>{body}</body></html>'

def pages(path):
    return len(PdfReader(path).pages)

manifest = {}
if os.path.isdir(REMAKES):
    shutil.rmtree(REMAKES)
os.makedirs(REMAKES)

for slug, meta in SUBJECTS.items():
    book = json.load(open(f"{ROOT}/lib/books/{slug}.json", encoding="utf-8"))
    folder = os.path.join(REMAKES, meta["folder"])
    os.makedirs(folder)
    # full book
    cover = f"""<div class="cover"><div class="icon">{meta['icon']}</div>
      <div class="badge">📕 الكتاب المعاد صياغته</div>
      <h1>{esc(book['title'])}</h1><div class="sub">{esc(book.get('subtitle',''))}</div>
      <div class="author">{esc(book.get('author',''))}</div></div>"""
    toc = "".join(f"<li>{esc(ch['title'])}</li>" for ch in book["chapters"])
    body = cover + f'<div class="toc"><h2>📑 فهرس الكتاب</h2><ol>{toc}</ol></div>' + \
        "".join(chapter_html(meta, book, ch, i+1) for i, ch in enumerate(book["chapters"]))
    book_path = os.path.join(folder, "الكتاب.pdf")
    HTML(string=doc(meta, body)).write_pdf(book_path)
    shutil.copy(book_path, os.path.join(OUT, meta["file"]))
    entry = {"bookPages": pages(book_path), "lectures": []}
    for i, ch in enumerate(book["chapters"], 1):
        p = os.path.join(folder, f"المحاضرة-{i:02d}.pdf")
        HTML(string=doc(meta, chapter_html(meta, book, ch, i, standalone=True))).write_pdf(p)
        entry["lectures"].append({"n": i, "title": ch["title"], "pages": pages(p)})
        print(slug, i, entry["lectures"][-1]["pages"])
    manifest[slug] = entry
    print(slug, "book", entry["bookPages"], "lectures", len(entry["lectures"]))

json.dump(manifest, open(f"{ROOT}/lib/lecture-pages.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)

zip_path = os.path.join(OUT, "study-hub-remakes.zip")
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for dirpath, _, files in os.walk(REMAKES):
        for f in sorted(files):
            full = os.path.join(dirpath, f)
            z.write(full, os.path.relpath(full, REMAKES))
print("zip", zip_path, os.path.getsize(zip_path))
