// node tools/pdf-simplify/build.mjs <file id>   (SITE_DIR = the folder served at BASE; default: this repository)
// 1) text layer: every corrected phrase as vector text in IBM Plex Sans Arabic (Chrome print-to-PDF shapes Arabic correctly)
// 2) the original pages with only their text-drawing operators removed (lines, shading, logo stay as they are)
// 3) the text layer stamped on top -> pdf/simple/<id>.pdf. The original file is not touched.
import { open } from "./cdp.mjs"; import { readFileSync, writeFileSync, rmSync } from "node:fs";
const fid = process.argv[2], D = new URL(".", import.meta.url).pathname, ROOT = D + "../../";
const SITE = (process.env.SITE_DIR || ROOT) + "/", BASE = process.env.BASE || "http://localhost:5320/";
const data = JSON.parse(readFileSync(D + "text/" + fid + ".json", "utf8"));
const missing = data.pages.flatMap((p) => p.lines.filter((l) => l.text === undefined).map((l) => p.n + ":" + l.i));
if (missing.length) { console.error("phrases without checked text:", missing.slice(0, 20).join(" ")); process.exit(1); }
// every page keeps its own size (some files mix portrait and landscape pages): one named @page per size
const sizes = [...new Set(data.pages.map((p) => p.w + "x" + p.h))], sz = (p) => "s" + sizes.indexOf(p.w + "x" + p.h);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// colour: "color" (from colors.mjs) for a coloured phrase, "spans" for a phrase in two colours; black otherwise
const BODY = 0.82, HEAD = 0.94;   /* Plex looks larger than Sakkal Majalla at the same size: match the visual size; headings a little bigger */
writeFileSync(SITE + "__simplify.html", `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link rel="stylesheet" href="fonts/plex.css">
<style>${sizes.map((s, k) => { const [w, h] = s.split("x"); return `@page s${k}{size:${w}pt ${h}pt;margin:0}.s${k}{page:s${k};width:${w}pt;height:${h}pt}`; }).join("")}
html,body{margin:0;padding:0}.pg{position:relative;overflow:hidden;break-after:page}
svg{position:absolute;inset:0}text{font-family:'IBM Plex Sans Arabic';fill:#000}</style></head><body>
${data.pages.map((p) => `<div class="pg ${sz(p)}"><svg width="${p.w}pt" height="${p.h}pt" viewBox="0 0 ${p.w} ${p.h}">${p.lines.filter((l) => l.text).map((l) => {
  const head = l.fs >= 15.5, size = l.fs * (head ? HEAD : BODY);
  // room: the phrase's own width; a heading may grow a little into free space, never into the next phrase on its line
  const left = Math.max(0, ...p.lines.filter((q) => q !== l && q.text !== undefined && Math.abs(q.y - l.y) < Math.max(q.fs, l.fs) * 0.6 && q.x1 <= l.x0 + 1).map((q) => q.x1 + 4));
  const room = head ? Math.min((l.x1 - l.x0) * 1.12, l.x1 - left) : l.x1 - l.x0;
  return `<text direction="rtl" x="${l.x1}" y="${(l.y + l.fs).toFixed(1)}" font-size="${size.toFixed(2)}" font-weight="${head ? 500 : 400}"${l.color ? ` style="fill:${l.color}"` : ""} data-room="${Math.max(room, l.x1 - l.x0).toFixed(1)}">${
    l.spans ? l.spans.map(([t, c]) => `<tspan${c ? ` style="fill:${c}"` : ""}>${esc(t)}</tspan>`).join("") : esc(l.text)}</text>`;
}).join("")}</svg></div>`).join("")}</body></html>`);
const { ev, send, close, sleep } = await open(BASE + "__simplify.html");
await sleep(800);
const fit = await ev(`(async () => {
  await document.fonts.ready;
  let shrunk = 0, changed = 0;
  const same = (x) => x.replace(/[.]+/g, '.');
  for (const t of document.querySelectorAll('text')) {
    const was = t.textContent;
    // never wider than the original phrase (+ a little for headings): the layout stays as it was
    const room = +t.dataset.room; let w = t.getComputedTextLength();
    if (w > room) { t.setAttribute('font-size', (+t.getAttribute('font-size') * room / w).toFixed(2)); shrunk++; }
    // a dotted line to write on keeps its full original length: lengthen its longest run of dots
    else if (/[.]{6,}/.test(t.textContent)) {
      for (let k = 0; k < 400 && w < room - 2; k++) {
        const runs = t.textContent.match(/[.]{6,}/g), longest = runs.sort((a, b) => b.length - a.length)[0];
        t.textContent = t.textContent.replace(longest, longest + '.'); w = t.getComputedTextLength();
      }
      if (w > room) { t.textContent = t.textContent.replace(/[.]([.]{5,})/, '$1'); }
    }
    if (same(t.textContent) !== same(was)) changed++;   // only dot runs may change
  }
  return { n: document.querySelectorAll('text').length, shrunk, changed, font: document.fonts.check("400 12px 'IBM Plex Sans Arabic'") };
})()`);
console.log("text layer", fit);
if (fit.changed || !fit.font) { console.error("text changed while fitting, or font missing: stopped"); close(); process.exit(1); }
const pdf = await send("Page.printToPDF", { printBackground: false, preferCSSPageSize: true, marginTop: 0, marginBottom: 0, marginLeft: 0, marginRight: 0 });
const textB64 = pdf.result.data;
await send("Page.navigate", { url: BASE + "tools/pdf-analyze/page.html" }); await sleep(1000);
const out = await ev(`(async () => {
  await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/vendor/pdf-lib-1.17.1/pdf-lib.min.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const { PDFDocument, PDFName, PDFArray, PDFRawStream, decodePDFRawStream } = PDFLib;
  const src = await PDFDocument.load(await (await fetch('/pdf/${fid}.pdf')).arrayBuffer());
  const txt = await PDFDocument.load(Uint8Array.from(atob('${textB64}'), (c) => c.charCodeAt(0)));
  // remove the text-showing operators (Tj TJ ' ") with their operands; everything else is kept byte for byte
  // sym: resource names of symbol fonts (Wingdings…) on this page; their glyphs are kept
  const strip = (s, sym) => {
    const out = []; let i = 0, ops = [], start = 0, removed = 0, name = '', font = '', stack = []; const n = s.length;
    const ws = (c) => c === 32 || c === 10 || c === 13 || c === 9 || c === 12 || c === 0;
    const delim = (c) => '()<>[]{}/%'.includes(String.fromCharCode(c));
    while (i < n) {
      const c = s.charCodeAt(i);
      if (ws(c)) { i++; continue; }
      if (c === 37) { while (i < n && s.charCodeAt(i) !== 10 && s.charCodeAt(i) !== 13) i++; continue; }   // comment
      if (c === 40) { let d = 0; do { const k = s[i]; if (k === '\\\\') i++; else if (k === '(') d++; else if (k === ')') d--; i++; } while (i < n && d > 0); continue; }   // (string)
      if (c === 60 && s[i + 1] === '<') { i += 2; continue; }
      if (c === 62 && s[i + 1] === '>') { i += 2; continue; }
      if (c === 60) { while (i < n && s[i] !== '>') i++; i++; continue; }   // <hex>
      if (c === 91 || c === 93 || c === 123 || c === 125) { i++; continue; }
      if (c === 47) { const b0 = ++i; while (i < n && !ws(s.charCodeAt(i)) && !delim(s.charCodeAt(i))) i++; name = s.slice(b0, i); continue; }   // /Name
      let j = i; while (j < n && !ws(s.charCodeAt(j)) && !delim(s.charCodeAt(j))) j++;
      const tok = s.slice(i, j); i = j;
      if (/^[+\\-.0-9]+$/.test(tok) || tok === 'true' || tok === 'false' || tok === 'null') continue;   // operand
      if (tok === 'BI') return null;   // inline image: leave this stream alone
      if (tok === 'Tf') font = name; else if (tok === 'q') stack.push(font); else if (tok === 'Q') font = stack.length ? stack.pop() : font;
      else if ((tok === 'Tj' || tok === 'TJ' || tok === "'" || tok === '"') && !sym.has(font)) { out.push(s.slice(start, ops)); removed++; start = i; }
      ops = i;   // end of the last operator: the next operands start after it
    }
    out.push(s.slice(start));
    return { s: out.join(''), removed };
  };
  const doc = src, ctx = doc.context; let removed = 0, skipped = 0;
  const pages = doc.getPages(), tpages = await doc.embedPdf(txt, txt.getPageIndices());
  pages.forEach((pg, k) => {
    let cs = pg.node.get(PDFName.of('Contents')); cs = ctx.lookup(cs);
    const refs = cs instanceof PDFArray ? cs.asArray() : [pg.node.get(PDFName.of('Contents'))];
    const parts = refs.map((r) => { const st = ctx.lookup(r); const b = st instanceof PDFRawStream ? decodePDFRawStream(st).decode() : st.getContents(); let s = ''; for (let q = 0; q < b.length; q++) s += String.fromCharCode(b[q]); return s; });
    const sym = new Set(), res = pg.node.Resources(), fd = res && res.lookup(PDFName.of('Font'));
    if (fd) for (const [k, v] of fd.entries()) { const f = ctx.lookup(v), bf = f && f.get(PDFName.of('BaseFont')); if (bf && /wingdings|webdings|symbol|dingbat/i.test(bf.toString())) sym.add(k.toString().slice(1)); }
    const whole = parts.join('\\n'), r = strip(whole, sym);
    if (!r) { skipped++; return; }
    removed += r.removed;
    const bytes = new Uint8Array(r.s.length); for (let q = 0; q < r.s.length; q++) bytes[q] = r.s.charCodeAt(q);
    pg.node.set(PDFName.of('Contents'), ctx.register(ctx.flateStream(bytes)));
    if (Math.abs(tpages[k].width - pg.getWidth()) > 1 || Math.abs(tpages[k].height - pg.getHeight()) > 1) throw new Error('text layer page ' + (k + 1) + ' has another size than the original');
    pg.drawPage(tpages[k], { x: 0, y: 0, width: pg.getWidth(), height: pg.getHeight() });
  });
  const b = await doc.save(); let bin = ''; for (let q = 0; q < b.length; q += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(q, q + 0x8000));
  return { removed, skipped, b64: btoa(bin) };
})()`);
writeFileSync(ROOT + "pdf/simple/" + fid + ".pdf", Buffer.from(out.b64, "base64"));
console.log("removed text ops", out.removed, "skipped streams", out.skipped, "-> pdf/simple/" + fid + ".pdf");
rmSync(SITE + "__simplify.html"); close();
