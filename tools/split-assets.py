"""Split school-sejelat index.html: embedded JPEGs -> img/<hash>.jpg, main script -> app.<hash>.js."""
import base64, hashlib, json, os, re, sys

root = sys.argv[1]
src = open(os.path.join(root, "index.html"), encoding="utf-8").read()

DATA_OPEN = '<script type="application/json" id="data">'
d0 = src.index(DATA_OPEN) + len(DATA_OPEN)
d1 = src.index("</script>", d0)
data = src[d0:d1]

APP_OPEN = "<script>"
a_tag = src.index(APP_OPEN, d1)
assert src[d1 + len("</script>"):a_tag].strip() == "", "unexpected content between data and app script"
a0 = a_tag + len(APP_OPEN)
a1 = src.index("</script>", a0)
app = src[a0:a1]
assert "currentScript" not in app

os.makedirs(os.path.join(root, "img"), exist_ok=True)
saved = {}

def store(b64):
    raw = base64.b64decode(b64)
    h = hashlib.sha1(raw).hexdigest()[:12]
    name = f"img/{h}.jpg"
    if name not in saved:
        open(os.path.join(root, name), "wb").write(raw)
        saved[name] = len(raw)
    return name

URI = r"data:image/jpeg;base64,([A-Za-z0-9+/=]+)"

# 1) Record page images inside the JSON (HTML strings with escaped quotes).
n_json = 0
def json_sub(m):
    global n_json
    n_json += 1
    return 'src=\\"' + store(m.group(1)) + '\\" loading=\\"lazy\\" decoding=\\"async\\"'
data = re.sub(r'src=\\"' + URI + r'\\"', json_sub, data)
assert "data:image/jpeg" not in data
json.loads(data)  # still valid JSON

# 2) Certificate/decision template images inside the app script (plain "..." literals).
n_js = 0
def js_sub(m):
    global n_js
    n_js += 1
    return 'new URL("' + store(m.group(1)) + '",document.baseURI).href'
app = re.sub('"' + URI + '"', js_sub, app)
assert "data:image/jpeg" not in app

# Make the JSON's relative img/ paths absolute at load time, so pages copied into
# blob: print tabs and the Word/PDF exporters still resolve them.
PARSE = 'JSON.parse(document.getElementById("data").textContent)'
assert app.count(PARSE) == 1
app = app.replace(
    PARSE,
    'JSON.parse(document.getElementById("data").textContent.split(\'src=\\\\"img/\').join(\'src=\\\\"\'+new URL("img/",document.baseURI).href))',
)

app_name = "app." + hashlib.sha1(app.encode()).hexdigest()[:10] + ".js"
for f in os.listdir(root):
    if re.fullmatch(r"app\.[0-9a-f]{10}\.js", f):
        os.remove(os.path.join(root, f))
open(os.path.join(root, app_name), "w", encoding="utf-8").write(app)

out = src[:d0] + data + src[d1:a_tag] + f'<script src="{app_name}"></script>' + src[a1 + len("</script>"):]
open(os.path.join(root, "index.html"), "w", encoding="utf-8").write(out)

# Asset list for the service worker.
json.dump({"app": app_name, "img": sorted(saved)}, open(os.path.join(root, "assets.json"), "w"), indent=0)
print(f"images: {n_json} in records + {n_js} in app -> {len(saved)} files, {sum(saved.values())//1024} KB")
print(f"index.html {len(out.encode())//1024} KB, {app_name} {len(app.encode())//1024} KB")
