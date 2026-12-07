// node tools/pdf-simplify/extract.mjs <file id> [out dir for page images]
// Every text phrase of the original PDF with its position, size and weight -> text/<id>.json, plus numbered page
// images to read the right text from. The text pdf.js extracts is partly garbled (broken font encoding), so each
// phrase's "text" is written by hand from the images; "raw" and "auto" are kept for reference only.
import { open } from "./cdp.mjs"; import { writeFileSync, mkdirSync, existsSync } from "node:fs";
const fid = process.argv[2], D = new URL(".", import.meta.url).pathname, IMG = (process.argv[3] || D + "img") + "/";
const BASE = process.env.BASE || "http://localhost:5320/";
mkdirSync(IMG, { recursive: true });
if (existsSync(D + "text/" + fid + ".json")) { console.error("text/" + fid + ".json exists: not overwritten"); process.exit(1); }
const { ev, close } = await open(BASE + "tools/pdf-analyze/page.html");
const res = await ev(`(async () => {
  const pj = await import(new URL('/vendor/pdfjs-4.10.38/pdf.min.mjs', location.href).href);
  pj.GlobalWorkerOptions.workerSrc = new URL('/vendor/pdfjs-4.10.38/pdf.worker.min.mjs', location.href).href;
  const doc = await pj.getDocument({ url: '/pdf/${fid}.pdf', fontExtraProperties: true }).promise, pages = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const pg = await doc.getPage(n), vp = pg.getViewport({ scale: 1 });
    await pg.getOperatorList();
    const tc = await pg.getTextContent();
    const fontOf = (fn) => { try { const f = pg.commonObjs.get(fn); return { name: f.name || '', bold: !!f.bold || /bold|black|heavy/i.test(f.name || ''), } } catch (e) { return { name: fn, bold: false }; } };
    const SYM = /wingdings|webdings|symbol|dingbat/i;   // symbol fonts (ticks, bullets) stay as they are in the original
    const items = tc.items.filter((it) => it.str && it.str.trim() && !SYM.test(fontOf(it.fontName).name)).map((it) => {
      const t = pj.Util.transform(vp.transform, it.transform), fs = Math.hypot(t[2], t[3]), f = fontOf(it.fontName);
      return { s: it.str, x: t[4], y: t[5] - fs, w: it.width, fs, font: f.name, bold: f.bold };
    });
    const rows = [];
    for (const it of items.slice().sort((a, b) => a.y - b.y)) { let row = rows.find((r) => Math.abs(r.y - it.y) < Math.max(2, it.fs * 0.35)); if (!row) rows.push(row = { y: it.y, its: [] }); row.its.push(it); }
    const ph = [];
    for (const row of rows) {
      const its = row.its.sort((a, b) => (b.x + b.w) - (a.x + a.w)); let cur = null;
      for (const it of its) {
        const right = it.x + it.w;
        if (cur && cur.x0 - right < it.fs * 0.6) { cur.raw += (cur.x0 - right > it.fs * 0.12 ? ' ' : '') + it.s; cur.x0 = Math.min(cur.x0, it.x); cur.fs = Math.max(cur.fs, it.fs); cur.y = Math.min(cur.y, it.y); cur.bold = cur.bold || it.bold; }
        else { if (cur) ph.push(cur); cur = { raw: it.s, x0: it.x, x1: right, y: it.y, fs: it.fs, bold: it.bold, font: it.font }; }
      }
      if (cur) ph.push(cur);
    }
    const r1 = (v) => Math.round(v * 10) / 10;
    const lines = ph.map((p, i) => ({ i, raw: p.raw, x0: r1(p.x0), x1: r1(p.x1), y: r1(p.y), fs: r1(p.fs), bold: p.bold, font: p.font }));
    const sc = 2, v2 = pg.getViewport({ scale: sc }), c = document.createElement('canvas'); c.width = v2.width; c.height = v2.height;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    await pg.render({ canvasContext: g, viewport: v2 }).promise;
    g.font = 'bold 15px sans-serif'; g.lineWidth = 1;
    for (const l of lines) { g.strokeStyle = 'rgba(220,0,0,.6)'; g.strokeRect(l.x0 * sc, l.y * sc, (l.x1 - l.x0) * sc, l.fs * 1.15 * sc); g.fillStyle = '#c00'; g.fillText(String(l.i), l.x1 * sc + 2, l.y * sc + 13); }
    pages.push({ n, w: r1(vp.width), h: r1(vp.height), lines, img: c.toDataURL('image/jpeg', 0.85) });
  }
  return pages;
})()`);
for (const p of res) { writeFileSync(IMG + fid + "-" + p.n + ".jpg", Buffer.from(p.img.split(",")[1], "base64")); delete p.img; }
const nf = (t) => t.normalize("NFKC").replace(/امل/g, "الم").replace(/\s+/g, " ").trim();
for (const p of res) for (const l of p.lines) l.auto = nf(l.raw);   // "text" is added by hand: null = not drawn (school and region lines)
writeFileSync(D + "text/" + fid + ".json", JSON.stringify({ file: fid, pages: res }, null, 1));
console.log(res.map((p) => p.n + ":" + p.lines.length).join(" "), [...new Set(res.flatMap((p) => p.lines.map((l) => l.font + (l.bold ? "*" : ""))))].join(" | "));
close();
