"""Build src/sr-icons.woff: an icon font that draws the site's emoji as Phosphor line icons.

Each mapped emoji (including ZWJ sequences and VS16 variants) gets a glyph; the font is put
first in the font stack with a unicode-range, so every emoji on the site shows as a
matching line icon without touching any text or code. Colour-coded emoji (🟢🔴🥇…) are not
mapped on purpose: their colour carries meaning.

Icons: Phosphor Icons 2.1.1 (regular weight), MIT License — https://phosphoricons.com
Usage: python3 tools/build-icons.py   (needs fonttools; downloads missing SVGs into src/icons)
"""
import json, os, re, sys, urllib.request
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICONS = os.path.join(root, "src", "icons")
MAP = json.load(open(os.path.join(root, "src", "icon-map.json"), encoding="utf-8"))
CDN = "https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/{}.svg"
os.makedirs(ICONS, exist_ok=True)

UPM, ADV = 1000, 1000
SCALE = 920 / 256          # icon box 0.92em
DX, DY = (ADV - 920) / 2, 790   # icon spans about -130..790 around the Arabic x-height

def svg_path(name):
    f = os.path.join(ICONS, name + ".svg")
    if not os.path.exists(f):
        with urllib.request.urlopen(CDN.format(name)) as r:
            open(f, "wb").write(r.read())
    s = open(f, encoding="utf-8").read()
    ds = re.findall(r'<path d="([^"]+)"', s)
    if not ds or re.search(r"<(circle|rect|line|polyline|polygon|ellipse)\b", s):
        sys.exit(f"{name}: unsupported SVG shape")
    return ds

glyph_order, glyphs, cmap, ligs = [".notdef", "space", "zwj", "vs16"], {}, {}, []
def empty():
    p = TTGlyphPen(None); return p.glyph()
glyphs[".notdef"] = empty(); glyphs["space"] = empty(); glyphs["zwj"] = empty(); glyphs["vs16"] = empty()
cmap[0x20], cmap[0x200D], cmap[0xFE0F] = "space", "zwj", "vs16"

def icon(name):
    g = "i_" + name.replace("-", "_")
    if g not in glyphs:
        pen = TTGlyphPen(None)
        tp = TransformPen(Cu2QuPen(pen, 1.0, reverse_direction=True), (SCALE, 0, 0, -SCALE, DX, DY))
        for d in svg_path(name):
            parse_path(d, tp)
        glyphs[g] = pen.glyph(); glyph_order.append(g)
    return g

icon_glyph = {}
singles = [(e, n) for e, n in MAP.items() if len([c for c in e if c != "️"]) == 1]
seqs = [(e, n) for e, n in MAP.items() if len([c for c in e if c != "️"]) > 1]
for emoji, name in singles:
    g = icon(name); icon_glyph[emoji] = g
    cmap[ord([c for c in emoji if c != "️"][0])] = g
for emoji, name in seqs:                    # ZWJ sequence → ligature of its parts
    g = icon(name); icon_glyph[emoji] = g
    parts = []
    for c in (ord(ch) for ch in emoji if ch != "️"):
        if c == 0x200D: parts.append("zwj"); continue
        if c not in cmap: cmap[c] = icon("user")      # a lone person emoji still shows as a person
        parts.append(cmap[c])
    ligs.append((parts, g))

fb = FontBuilder(UPM, isTTF=True)
fb.setupGlyphOrder(glyph_order)
fb.setupCharacterMap(cmap)
fb.setupGlyf(glyphs)
glyf = fb.font["glyf"]
def lsb(g):
    gl = glyf[g]
    if not gl.numberOfContours: return 0
    gl.recalcBounds(glyf); return gl.xMin
adv = {g: 0 if g in ("zwj", "vs16", ".notdef") else 250 if g == "space" else ADV for g in glyph_order}
fb.setupHorizontalMetrics({g: (adv[g], lsb(g)) for g in glyph_order})
fb.setupHorizontalHeader(ascent=900, descent=-200)
fb.setupNameTable({"familyName": "SR Icons", "styleName": "Regular"})
fb.setupOS2(sTypoAscender=900, sTypoDescender=-200, usWinAscent=900, usWinDescent=200)
fb.setupPost()
if ligs:
    fea = "languagesystem DFLT dflt;\nlanguagesystem arab dflt;\nfeature ccmp {\n" + \
        "".join("  sub %s by %s;\n" % (" ".join(p), g) for p, g in ligs) + "} ccmp;\n" + \
        "feature liga {\n" + "".join("  sub %s by %s;\n" % (" ".join(p), g) for p, g in ligs) + "} liga;\n"
    addOpenTypeFeaturesFromString(fb.font, fea)
fb.font.flavor = "woff"
out = os.path.join(root, "src", "sr-icons.woff")
fb.save(out)
ranges = sorted(set(cmap) - {0x20})
print(f"{len(icon_glyph)} emoji → {len([g for g in glyph_order if g.startswith('i_')])} icons, {os.path.getsize(out)//1024} KB")
json.dump(["U+%X" % c for c in ranges], open(os.path.join(root, "src", "icon-ranges.json"), "w"))
