# python3 tools/pdf-simplify/suggest.py <file id>
# First draft of the "text" of each phrase of text/<id>.json, from the files already checked by hand:
# a garbled word seen before is replaced by its checked spelling; brackets come back to their logical side;
# reversed years (٨١٤٤ → ١٤٤٨) are put right. The draft goes to "draft" — never to "text":
# every page is still read against its image, and "text" is written only after that check.
import json, os, re, sys, glob, collections
D = os.path.dirname(os.path.abspath(__file__))
fid = sys.argv[1]
JUNK = re.compile(r"[A-Za-z\[\]\^\\{}|~¢£¤¥¦§¨©ª«¬®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿ⁄`'\"=;<>@#$%&*+_]|[0-9]")
def toks(s): return s.split()
def fixed(w): return w.replace("(", "\0").replace(")", "(").replace("\0", ")")
NORM = str.maketrans({"ی": "ي", "ھ": "ه", "ک": "ك"})
# word map from every checked file
votes = collections.defaultdict(collections.Counter)
for f in glob.glob(os.path.join(D, "text", "*.json")):
    if os.path.basename(f) in (fid + ".json", "words.json"): continue
    for p in json.load(open(f))["pages"]:
        for l in p["lines"]:
            t = l.get("text")
            if not t: continue
            a, b = toks(l["auto"]), toks(t)
            if len(a) == len(b):
                for x, y in zip(a, b): votes[x][y] += 1
wm = {x: c.most_common(1)[0][0] for x, c in votes.items()}
# garbled word → right word, written by hand while reading the pages (shared by all files)
WP = os.path.join(D, "text", "words.json")
manual = json.load(open(WP)) if os.path.exists(WP) else {}
wm.update(manual)
# every word of checked text (other files): a draft word outside this list is flagged for reading against the image
vocab = set()   # hand-mapped words stay flagged: the same garbled letters can stand for other words in another font subset
for f in glob.glob(os.path.join(D, "text", "*.json")):
    if os.path.basename(f) in (fid + ".json", "words.json"): continue
    for p in json.load(open(f))["pages"]:
        for l in p["lines"]:
            if l.get("text"): vocab.update(toks(l["text"]))
def year(w):   # ٨١٤٤ / ٦١٤٤ → ١٤٤٨ / ١٤٤٦ (the original stores some numbers backwards)
    m = re.fullmatch(r"([٠-٩])(١٤٤)(ه|هـ|lـ)?", w)
    return ("١٤٤" + m.group(1) + ("هـ" if m.group(3) else "")) if m else None
p = os.path.join(D, "text", fid + ".json"); d = json.load(open(p))
left = 0; total = 0
for pg in d["pages"]:
    for l in pg["lines"]:
        total += 1
        out = []
        for w in toks(l["auto"]):
            out.append(wm.get(w) or wm.get(fixed(w)) or year(w) or fixed(w.translate(NORM)))
        l["draft"] = " ".join(out)
        l["new"] = [w for w in toks(l["draft"]) if w not in vocab and not re.fullmatch(r"[.\\/\-_:،,()0-9\u0660-\u0669هـ]+", w)]
        l["unsure"] = bool(JUNK.search(l["draft"].replace("\\", ""))) or bool(l["new"])
        left += l["unsure"]
json.dump(d, open(p, "w"), ensure_ascii=False, indent=1)
new = collections.Counter(w for pg in d["pages"] for l in pg["lines"] for w in l["new"])
print(f"{len(wm)} known words; {left} of {total} phrases to read; {len(new)} distinct unchecked words")
