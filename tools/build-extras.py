"""Patch hooks into app.<hash>.js, bundle src/extras.js (+ QR lib) into extras.<hash>.js,
and update index.html + assets.json. Safe to run again after editing src/extras.js.

Usage: python3 tools/build-extras.py   (from the site folder)
"""
import hashlib, json, os, re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(root, *a)
h10 = lambda s: hashlib.sha1(s.encode()).hexdigest()[:10]

idx = open(P("index.html"), encoding="utf-8").read()
app_name = re.search(r'<script src="(app\.[0-9a-f]{10}\.js)"></script>', idx).group(1)
app = open(P(app_name), encoding="utf-8").read()

# --- 1) Hooks in the app (idempotent) ---
MARK = "/*sr-hooks*/"
PAGES_FROM = 'r.forEach((d,m)=>{d.querySelector(".pgf").textContent=(B.settings.school?B.settings.school+"  ·  ":"")+"صفحة "+g(m+1)+" من "+g(r.length)+ac()}),'
PAGES_HOOK = '(function(){try{window.__srPages&&window.__srPages(r,A)}catch(_){}})(),'
if MARK in app and PAGES_HOOK not in app:
    assert app.count(PAGES_FROM) == 1
    app = app.replace(PAGES_FROM, PAGES_FROM + PAGES_HOOK)
if MARK not in app:
    # a) Read access to the app's internal state for extras.js (direct eval sees the closure).
    assert app.endswith("})();"), "unexpected end of app script"
    app = app[:-len("})();")] + MARK + ';window.__SR={get:function(n){try{return eval(n)}catch(e){}}};' + "})();"
    # b) Let extras.js adjust HTML before it becomes a PDF.
    a = "async function Ht(A,t,e){"
    assert app.count(a) == 1
    app = app.replace(a, a + 'try{(e||"html")==="html"&&window.__srPrint&&(t=window.__srPrint(A,t))}catch(_){}')
    b = "async function Ks(A,t,e){const s=!!(e&&e.landscape),a=s?Uo:Fo,o=s?Fo:Uo;if(t=To(t),"
    assert app.count(b) == 1
    app = app.replace(b, b + '(function(){try{window.__srPrint&&(t=window.__srPrint(A,t))}catch(_){}})(),')
    assert app.count(PAGES_FROM) == 1
    app = app.replace(PAGES_FROM, PAGES_FROM + PAGES_HOOK)

# d) No outside calls: analytics off, PDF libraries and the font served from this site.
GF = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;700&display=swap"
LOCAL = [
    ('function of(){if(!En)return;', 'function of(){return;if(!En)return;'),                  # GoatCounter loader
    ('},En&&Promise.all([1,2,3,4,5].map(s=>fetch("https://"+zo+".goatcounter.com', '},!1&&Promise.all([1,2,3,4,5].map(s=>fetch("https://"+zo+".goatcounter.com'),
    ('Cd("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js")', 'Cd(new URL("vendor/html2canvas-1.4.1.min.js",document.baseURI).href)'),
    ('Cd("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js")', 'Cd(new URL("vendor/jspdf-2.5.1.umd.min.js",document.baseURI).href)'),
    ('for(const e of["https://cdn.jsdelivr.net/npm/pdfjs-dist@"+A+"/build/","https://unpkg.com/pdfjs-dist@"+A+"/build/"])',
     'for(const e of[new URL("vendor/pdfjs-"+A+"/",document.baseURI).href])'),
    # The site's backup file also carries what was entered in «السجلات والنماذج» (src/pdfrec.js); restoring merges it in.
    ('extra:B.extra,done:ge,assets:A}', 'extra:B.extra,done:ge,assets:A,pdfrec:await(window.__srPdfBk?window.__srPdfBk().catch(()=>void 0):void 0)}'),
    ('if(!e||e.app!=="school-records")throw new Error("الملف ليس نسخة احتياطية من هذا الموقع");',
     'if(!e||e.app!=="school-records")throw new Error("الملف ليس نسخة احتياطية من هذا الموقع");try{e.pdfrec&&window.__srPdfRs&&await window.__srPdfRs(e.pdfrec)}catch(_){}'),
    # The principal's electronic signature (src/pdfrec.js, window.__srSig) on every document before it is shown, printed or saved.
    ('a.className="fill sig",a.textContent="……………",e.replaceWith(a)}),t.body.innerHTML}',
     'a.className="fill sig",a.textContent="……………",e.replaceWith(a)}),(function(){try{window.__srSig&&window.__srSig(t)}catch(_){}})(),t.body.innerHTML}'),
    # Wording that must match the 30-day trial + per-school subscription.
    ('"السجلات المدرسية · منصة مجانية لمدارس المملكة"', '"السجلات المدرسية · منصة لمدارس المملكة"'),
    ('<li>استخدام المنصة مجانًا في أعمال مدرستك.</li>', '<li>استخدام المنصة في أعمال مدرستك خلال الفترة التجريبية المجانية (٣٠ يومًا)، ثم باشتراك فعّال للمدرسة.</li>'),
    ('["هل الموقع مجاني؟","نعم، الموقع مجاني. وللاقتراحات والملاحظات استخدم زر التواصل عبر واتساب أعلى الصفحة."]',
     '["هل الموقع مجاني؟","يعمل الموقع مجانًا ٣٠ يومًا تجريبية على كل جهاز، ثم يُفعَّل باشتراك لكل مدرسة برمز واحد يعمل على أجهزة منسوبيها جميعًا، من «أدوات المدرسة» ← «الاشتراك والتفعيل». بعد انتهاء التجربة تبقى بياناتك محفوظة للاطلاع وتنزيل النسخة الاحتياطية."]'),
]
for old, new in LOCAL:
    if new not in app:
        assert app.count(old) == 1, old[:50]
        app = app.replace(old, new)
# print templates are single-quoted strings: '<!doctype html>…<link rel="stylesheet" href="GF">…'
while GF in app:
    i = app.index(GF)
    assert app[:i].endswith('<link rel="stylesheet" href="') and app.rfind("'", 0, i) > app.rfind("`", 0, i), "font link not in a single-quoted template"
    app = app[:i] + "'+new URL(\"fonts/plex.css\",document.baseURI).href+'" + app[i + len(GF):]

new_app = "app." + h10(app) + ".js"
if new_app != app_name:
    open(P(new_app), "w", encoding="utf-8").write(app)
    os.remove(P(app_name))
    idx = idx.replace(app_name, new_app)

# --- 2) Bundle extras ---
qr = open(P("src", "qrcode.min.js"), encoding="utf-8").read()
ex = open(P("src", "extras.js"), encoding="utf-8").read()
# The app shell (sidebar, top bar, service registry, command palette, hub pages) lives in its own file
# and is placed inside the extras closure so it shares its helpers.
assert ex.count("/*__SHELL__*/") == 1
ex = ex.replace("/*__SHELL__*/", open(P("src", "pdfrec.js"), encoding="utf-8").read() + "\n" + open(P("src", "shell.js"), encoding="utf-8").read())

# jsQR (Apache-2.0) is only loaded by the scanner on browsers without BarcodeDetector (iPhone).
jsqr = "/* jsQR 1.4.0 — Cosmo Wolfe — Apache License 2.0 */\n" + open(P("src", "jsQR.js"), encoding="utf-8").read()
jsqr_name = "jsqr." + h10(jsqr) + ".js"
for f in os.listdir(root):
    if re.fullmatch(r"jsqr\.[0-9a-f]{10}\.js", f) and f != jsqr_name:
        os.remove(P(f))
open(P(jsqr_name), "w", encoding="utf-8").write(jsqr)
assert ex.count('"__JSQR__"') == 1
ex = ex.replace('"__JSQR__"', '"' + jsqr_name + '"')

# Icon font (tools/build-icons.py) — hashed file name + the code points it covers.
font = open(P("src", "sr-icons.woff"), "rb").read()
font_name = "sr-icons." + hashlib.sha1(font).hexdigest()[:10] + ".woff"
for f in os.listdir(root):
    if re.fullmatch(r"sr-icons\.[0-9a-f]{10}\.woff", f) and f != font_name:
        os.remove(P(f))
open(P(font_name), "wb").write(font)
ranges = json.load(open(P("src", "icon-ranges.json")))
singles = sorted({ord(c) for e in json.load(open(P("src", "icon-map.json"), encoding="utf-8"))
                  for c in e if len([x for x in e if x not in "️"]) == 1 and c != "️"})
for ph, val in (("__ICONFONT__", font_name), ("__ICONRANGE__", ",".join(ranges)),
                ("__ICONCHARS__", "".join("\\\\u{%X}" % c for c in singles))):
    assert ex.count('"%s"' % ph) == 1, ph
    ex = ex.replace('"%s"' % ph, '"' + val + '"')
bundle = ("/* qrcode-generator 1.4.4 — Kazuhiko Arase — MIT License */\n" + qr +
          "\n/* السجلات المدرسية — extras */\n" + ex)
ex_name = "extras." + h10(bundle) + ".js"
for f in os.listdir(root):
    if re.fullmatch(r"extras\.[0-9a-f]{10}\.js", f) and f != ex_name:
        os.remove(P(f))
open(P(ex_name), "w", encoding="utf-8").write(bundle)

tag = re.compile(r'<script src="extras\.[0-9a-f]{10}\.js" defer></script>')
new_tag = f'<script src="{ex_name}" defer></script>'
if tag.search(idx):
    idx = tag.sub(new_tag, idx)
else:
    m = re.search(r'<script src="app\.[0-9a-f]{10}\.js"></script>', idx)
    idx = idx[:m.end()] + "\n" + new_tag + idx[m.end():]

# Design system + shell stylesheet, linked in <head> so the layout is right on first paint,
# with a tiny inline script that applies the saved theme before anything is drawn.
shell_css = open(P("src", "shell.css"), encoding="utf-8").read()
shell_name = "shell." + h10(shell_css) + ".css"
for f in os.listdir(root):
    if re.fullmatch(r"shell\.[0-9a-f]{10}\.css", f) and f != shell_name:
        os.remove(P(f))
open(P(shell_name), "w", encoding="utf-8").write(shell_css)
EARLY = ('<script>/*srx-early*/(function(){try{var H=document.documentElement,r=JSON.parse(localStorage.getItem("sr-read")||"{}")||{},t=r.theme;'
         'if(t==="light"||t==="dark")H.setAttribute("data-theme",t);if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))H.classList.add("srx-dark");'
         'H.classList.add("srx-shell");if(localStorage.getItem("sr-x-side")==="col")H.classList.add("srx-col")}catch(e){}})();</script>')
idx = re.sub(r'<script>/\*srx-early\*/.*?</script>\n?', "", idx)
idx = re.sub(r'<link rel="stylesheet" href="shell\.[0-9a-f]{10}\.css">\n?', "", idx)
main_css = idx.index("<style>:root{")
head_end = idx.index("</style>", main_css) + len("</style>")   # right after the site's main stylesheet, still in <head>
idx = idx[:head_end] + "\n" + EARLY + "\n" + '<link rel="stylesheet" href="' + shell_name + '">' + idx[head_end:]
open(P("index.html"), "w", encoding="utf-8").write(idx)

# --- 3) Read-only viewer for shared links: view.html + hashed css/js ---
def hashed(prefix, ext, content):
    name = "%s.%s.%s" % (prefix, h10(content), ext)
    for f in os.listdir(root):
        if re.fullmatch(r"%s\.[0-9a-f]{10}\.%s" % (re.escape(prefix), ext), f) and f != name:
            os.remove(P(f))
    open(P(name), "w", encoding="utf-8").write(content)
    return name
head = idx[:idx.index('<script type="application/json" id="data">')]
site_css = max(re.findall(r"<style>(.*?)</style>", head, re.S), key=len)   # the site's main stylesheet
site_css_name = hashed("site", "css", site_css)
view_css_name = hashed("view", "css", open(P("src", "view.css"), encoding="utf-8").read())
view_js_name = hashed("view", "js", open(P("src", "view.js"), encoding="utf-8").read())
vh = open(P("src", "view.html"), encoding="utf-8").read()
for ph, val in (("__SITECSS__", site_css_name), ("__VIEWCSS__", view_css_name), ("__VIEWJS__", view_js_name)):
    assert vh.count(ph) == 1, ph
    vh = vh.replace(ph, val)
open(P("view.html"), "w", encoding="utf-8").write(vh)

assets = json.load(open(P("assets.json")))
assets["app"], assets["extras"], assets["shell"] = new_app, ex_name, shell_name
assets["more"] = ["fonts/plex.css"] + sorted("fonts/" + f for f in os.listdir(P("fonts")) if f.endswith(".woff2")) + ["vendor/html2canvas-1.4.1.min.js", "vendor/jspdf-2.5.1.umd.min.js", "vendor/pdfjs-4.10.38/pdf.min.mjs", "vendor/pdfjs-4.10.38/pdf.worker.min.mjs", "vendor/pdf-lib-1.17.1/pdf-lib.min.js", "pdf/manifest.json", jsqr_name, font_name, "view.html", site_css_name, view_css_name, view_js_name]   # fetched in the background for offline use
json.dump(assets, open(P("assets.json"), "w"), indent=0)
print("app:", new_app, "| extras:", ex_name, f"({len(bundle.encode())//1024} KB)")
