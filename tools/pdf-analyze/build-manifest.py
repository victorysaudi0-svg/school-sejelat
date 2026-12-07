"""Turn the page analysis (run.mjs output) into pdf/manifest.json: files, pages, sizes, orientation and field
definitions. Usage: python3 tools/pdf-analyze/build-manifest.py <manifest-raw.json> [index.json]

Field = [x, y, w, h, type] in PDF points from the page's top-left corner. Types:
  t text in a table cell · dt a table cell printed with «/  /» (date) · d text on a dotted line · m multi-line text · c tick box · num / att / date  letterhead number, attachments, date
The letterhead school name / education administration are kept as `head` boxes: the viewer covers them with
the school's own data (settings) when that data is filled in; otherwise the original text shows.
Field ids are their position in the page's list (stable as long as the analysis is not changed).
"""
import json, sys, hashlib, os, re

raw = json.load(open(sys.argv[1], encoding="utf-8"))
index = json.load(open(sys.argv[2], encoding="utf-8")) if len(sys.argv) > 2 and os.path.exists(sys.argv[2]) else {}
root = os.path.join(os.path.dirname(__file__), "..", "..")

def overlaps(a, b):
    return not (a[0] + a[2] <= b[0] or b[0] + b[2] <= a[0] or a[1] + a[3] <= b[1] or b[1] + b[3] <= a[1])

def touches(a, b):
    """True when two cells share a side (they are parts of one table); a tick box stands alone."""
    near = 4
    side = (abs(a[0] - (b[0] + b[2])) < near or abs(b[0] - (a[0] + a[2])) < near) and min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1]) > 3
    stack = (abs(a[1] - (b[1] + b[3])) < near or abs(b[1] - (a[1] + a[3])) < near) and min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0]) > 3
    return side or stack

out = {"version": 1, "files": []}
tot_pages = tot_fields = 0
for f in raw["files"]:
    sha = hashlib.sha256(open(os.path.join(root, f["file"]), "rb").read()).hexdigest()
    pages = []
    for p in f["pages"]:
        fields = []
        head = p.get("head", {})
        for c in p["cells"]:
            x, y, w, h, empty, shade = c[:6]
            ink, txt = (c[6], c[7]) if len(c) > 7 else (0, "")
            if shade < 245:                     # grey cells are headers, not places to write…
                # …unless a light, empty one: shaded writing columns («ملاحظات»، «النشاط»، «المدرسة»).
                # Darker or small square ones are parts of pictures (coloured blocks in the lesson plans).
                if not (empty and shade >= 205 and w >= 18 and not (abs(w - h) < 4 and w < 30)):
                    continue
            if h < 10 and w > 16:               # thin strips between table rows: no room to write (tick boxes are small, not wide)
                continue
            bare = re.sub(r"[\s/\\.\-_\u2026:0-9\u0660-\u0669]|هـ|ه", "", txt)   # «/ /», «/ /١٤٤٨هـ»
            if not empty and not (txt and not bare and re.search(r"[/\\]", txt) and ink < 60):
                continue
            if not empty:                       # only «/  /» printed in it: a date cell
                fields.append([x + 1.5, y + 1.5, w - 3, h - 3, "dt"])
            elif w <= 16 and h <= 16 and abs(w - h) < 4 and not any(touches(c, o) for o in p["cells"] if o is not c):
                fields.append([x + 1, y + 1, w - 2, h - 2, "c"])
            else:
                fields.append([x + 1.5, y + 1.5, w - 3, h - 3, "m" if h >= 30 else "t"])
        for d in p["dots"]:
            x, y, w, h = d
            box = [x, y - 3, w, h + 4, "d"]
            if any(overlaps(box, g) for g in fields):
                continue
            fields.append(box)
        for gx, gy, gw, gh in p.get("gaps", []):   # «الفصل (        )»: written centred between the brackets
            box = [gx, gy - 1, gw, gh + 2, "t"]
            grey = any(c[5] < 245 and overlaps(box, c[:4]) for c in p["cells"])   # «(١) (٢)…» in a header row
            if gw >= 12 and not grey and not any(overlaps(box, g) for g in fields):
                fields.append(box)
        for k in ("num", "att", "date"):
            if k == "date" and "dateval" in head:   # written over the printed «\ \ ١٤٤٨», with room for a full date
                x, y, w, h = head["dateval"]
                fields.append([round(max(4, x - 22), 1), y - 1, round(w + 22, 1), h + 2, "date"])
            elif k in head:
                x, y, w, h = head[k]
                fields.append([round(max(4, x - 92), 1), y - 1, 88, h + 2, k])
        fields.sort(key=lambda g: (round(g[1] / 4), -g[0]))
        pages.append({
            "n": p["n"], "w": p["w"], "h": p["h"], "o": p["o"], "size": p["size"],
            "title": p["title"], "head": {k: head[k] for k in ("school", "region") if k in head},
            "fields": fields,
        })
        tot_fields += len(fields)
    tot_pages += len(pages)
    entry = {"id": f["id"], "name": f["name"], "file": f["file"], "sha256": sha,
             "pages": pages, "index": index.get(f["id"], [])}
    # the same pages with their text redrawn in IBM Plex Sans Arabic (tools/pdf-simplify): shown and filled;
    # the original stays for the «الملف الأصلي» export
    simple = os.path.join("pdf", "simple", f["id"] + ".pdf")
    if os.path.exists(os.path.join(root, simple)):
        entry["simple"] = simple
        entry["simple_sha256"] = hashlib.sha256(open(os.path.join(root, simple), "rb").read()).hexdigest()
    out["files"].append(entry)
out["totals"] = {"files": len(out["files"]), "pages": tot_pages, "fields": tot_fields}
json.dump(out, open(os.path.join(root, "pdf", "manifest.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print(json.dumps(out["totals"]))
