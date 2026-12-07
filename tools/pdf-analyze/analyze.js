// Page analyser for the PDF records (runs in a browser page with pdf.js; driven by tools/pdf-analyze/run.mjs).
// For every page: size/orientation, title guess, table cells (empty ones become fields), tick boxes,
// dotted/underscore blanks, and the letterhead items (school, region, number, attachments, date).
// Coordinates are PDF points measured from the page's top-left corner (pdf.js viewport at scale 1).
import * as pdfjs from "../../vendor/pdfjs-4.10.38/pdf.min.mjs";
pdfjs.GlobalWorkerOptions.workerSrc = new URL("../../vendor/pdfjs-4.10.38/pdf.worker.min.mjs", import.meta.url).href;

const S = 2;                 // render scale (pixels per point)
const DARK = 150;            // luminance below this counts as ink
const RUN = 22;              // a straight ink run at least this long (px) is a table line

const nf = (s) => (s || "").normalize("NFKC").replace(/[‎‏‪-‮]/g, "");

export async function openDoc(url) { return pdfjs.getDocument({ url, isEvalSupported: false }).promise; }

export async function analyzePage(doc, n) {
  const pg = await doc.getPage(n);
  const v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: S });
  const W = Math.ceil(vp.width), H = Math.ceil(vp.height);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
  await pg.render({ canvasContext: ctx, viewport: vp }).promise;
  const px = ctx.getImageData(0, 0, W, H).data;
  const lum = new Uint8Array(W * H);
  for (let i = 0, j = 0; i < lum.length; i++, j += 4) lum[i] = (px[j] * 299 + px[j + 1] * 587 + px[j + 2] * 114) / 1000;

  // 1) line mask: long horizontal / vertical ink runs
  const line = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) { let s = -1; for (let x = 0; x <= W; x++) { const d = x < W && lum[y * W + x] < DARK; if (d && s < 0) s = x; if (!d && s >= 0) { if (x - s >= RUN) for (let k = s; k < x; k++) line[y * W + k] = 1; s = -1; } } }
  for (let x = 0; x < W; x++) { let s = -1; for (let y = 0; y <= H; y++) { const d = y < H && lum[y * W + x] < DARK; if (d && s < 0) s = y; if (!d && s >= 0) { if (y - s >= RUN) for (let k = s; k < y; k++) line[k * W + x] = 1; s = -1; } } }
  // close 1px gaps where lines meet
  const wall = new Uint8Array(W * H);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (line[i] || line[i - 1] || line[i + 1] || line[i - W] || line[i + W]) wall[i] = 1; }

  // 2) regions enclosed by lines = cells
  const lab = new Int32Array(W * H); let next = 0; const comps = []; const stack = new Int32Array(W * H);
  for (let st = 0; st < W * H; st++) {
    if (wall[st] || lab[st]) continue;
    next++; let sp = 0; stack[sp++] = st; lab[st] = next;
    let x0 = W, y0 = H, x1 = 0, y1 = 0, area = 0, border = false;
    while (sp) {
      const i = stack[--sp], x = i % W, y = (i / W) | 0; area++;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) border = true;
      if (x > 0 && !wall[i - 1] && !lab[i - 1]) { lab[i - 1] = next; stack[sp++] = i - 1; }
      if (x < W - 1 && !wall[i + 1] && !lab[i + 1]) { lab[i + 1] = next; stack[sp++] = i + 1; }
      if (y > 0 && !wall[i - W] && !lab[i - W]) { lab[i - W] = next; stack[sp++] = i - W; }
      if (y < H - 1 && !wall[i + W] && !lab[i + W]) { lab[i + W] = next; stack[sp++] = i + W; }
    }
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (border || bw < 14 || bh < 12 || area < 0.75 * bw * bh || bw * bh > 0.35 * W * H) continue;
    // ink inside (text) — excluding a 3px margin
    let ink = 0, tot = 0;
    for (let y = y0 + 3; y <= y1 - 3; y++) for (let x = x0 + 3; x <= x1 - 3; x++) { tot++; if (lum[y * W + x] < 170 && !wall[y * W + x]) ink++; }
    let fill = 0, cnt = 0;   // background shade (header cells are often grey)
    for (let y = y0 + 2; y <= y1 - 2; y += 3) for (let x = x0 + 2; x <= x1 - 2; x += 3) { cnt++; fill += lum[y * W + x]; }
    comps.push({ x: x0 / S, y: y0 / S, w: bw / S, h: bh / S, ink: tot ? ink / tot : 0, shade: cnt ? fill / cnt : 255 });
  }

  // 3) text: header items, dotted blanks, title
  const tc = await pg.getTextContent();
  const items = tc.items.filter((it) => it.str && it.str.trim()).map((it) => {
    const t = pdfjs.Util.transform(v1.transform, it.transform);
    const fs = Math.hypot(t[2], t[3]);
    return { s: nf(it.str), x: t[4], y: t[5] - fs, w: it.width, h: fs * 1.15, fs };
  });
  const top = v1.height * 0.19;
  // glyphs arrive one by one: build lines (same baseline), then phrases (split at wide gaps), right to left
  const rows = [];
  for (const it of items.slice().sort((a, b) => a.y - b.y)) {
    let row = rows.find((r) => Math.abs(r.y - it.y) < Math.max(2, it.fs * 0.35)); if (!row) rows.push(row = { y: it.y, its: [] });
    row.its.push(it);
  }
  const phrases = [], dots = [], gaps = [];
  const isPar = (t) => /^[\s()（）]*[()（）][\s()（）]*$/.test(t) || /^[()（）]|[()（）]$/.test(t.trim());
  const isDot = (t) => /^[.\u2026_\s]+$/.test(t);   /* tatweel (ـ) stretches words: not a blank */
  for (const row of rows) {
    const its = row.its.sort((a, b) => (b.x + b.w) - (a.x + a.w));
    let cur = null, run = null;
    const flushRun = () => { if (run && run.n >= 4) dots.push([r(run.x0), r(run.y), r(run.x1 - run.x0), r(run.h)]); run = null; };
    // «الفصل (            )»: a wide empty space between two brackets is a place to write
    for (let i = 0; i + 1 < its.length; i++) {
      const A = its[i], B = its[i + 1], gap = A.x - (B.x + B.w);
      if (gap > Math.max(A.fs, B.fs) * 2 && isPar(A.s) && isPar(B.s)) gaps.push([r(B.x + B.w + 1), r(Math.min(A.y, B.y)), r(gap - 2), r(Math.max(A.h, B.h))]);
    }
    for (const it of its) {
      const right = it.x + it.w;
      if (isDot(it.s)) {
        const n = it.s.replace(/[^.\u2026_]/g, "").length * (/\u2026/.test(it.s) ? 3 : 1);
        if (run && run.x0 - right < it.fs * 0.8) { run.x0 = Math.min(run.x0, it.x); run.n += n; run.h = Math.max(run.h, it.h); }
        else { flushRun(); run = { x0: it.x, x1: right, y: it.y, h: it.h, n }; }
      } else flushRun();
      if (cur && cur.x0 - right < it.fs * 2.2) { cur.s += (cur.x0 - right > it.fs * 0.12 ? " " : "") + it.s; cur.x0 = Math.min(cur.x0, it.x); cur.fs = Math.max(cur.fs, it.fs); cur.h = Math.max(cur.h, it.h); cur.its.push(it); }
      else { if (cur) phrases.push(cur); cur = { s: it.s, x0: it.x, x1: right, y: it.y, h: it.h, fs: it.fs, its: [it] }; }
    }
    flushRun(); if (cur) phrases.push(cur);
  }
  const pbox = (p) => [r(p.x0), r(p.y), r(p.x1 - p.x0), r(p.h)];
  const head = {};
  for (const p of phrases) {
    if (p.y > top) continue;
    const t = p.s.replace(/\s+/g, " ");
    if (/مدرس[ةه]|ثانوي|متوسط|ابتدائي/.test(t) && !head.school) head.school = pbox(p);
    else if (/الإدارة العامة|الادارة العامة|إدارة التعليم/.test(t) && !head.region) head.region = pbox(p);
    else if (/الرقم/.test(t) && !head.num) head.num = pbox(p);
    else if (/شفوعات|مرفقات/.test(t) && !head.att) head.att = pbox(p);   /* the files' text reads «املشفوعات» */
    else if (/التار.?خ/.test(t) && !head.date) {                           /* and «التارDخ» */
      head.date = pbox(p);
      // what is printed after the label on the same line («\ \ ١٤٤٨»): the date is written over it
      const colon = p.its.filter((it) => /[:：]/.test(it.s)).sort((a, b) => b.x - a.x)[0];
      const lab = colon ? colon.x : p.x0;
      const rest = p.its.filter((it) => it.x + it.w <= lab + 0.5 && it !== colon)
        .concat(...phrases.filter((q) => q !== p && Math.abs(q.y - p.y) < p.fs * 0.6 && q.x1 <= p.x0 + 1).map((q) => q.its));
      if (rest.length) { const x0 = Math.min(...rest.map((it) => it.x)); head.dateval = [r(x0), r(p.y), r(lab - 2 - x0), r(p.h)]; }
    }
  }
  let title = "";
  const body = phrases.filter((p) => p.y > top && p.s.replace(/[\s.\u2026_ـ:]/g, "").length > 2);
  if (body.length) {
    const max = Math.max(...body.map((b) => b.fs));
    title = body.filter((b) => b.fs >= max - 0.5).sort((a, b) => a.y - b.y || b.x1 - a.x1).slice(0, 3).map((b) => b.s.trim()).join(" ").replace(/\s+/g, " ").slice(0, 140);
  }
  const textChars = items.reduce((a, b) => a + b.s.replace(/\s/g, "").length, 0);
  const lines = phrases.filter((p) => p.y > top).map((p) => p.s.replace(/\s+/g, " ").trim()).filter((t) => t.length > 1 && !isDot(t)).slice(0, 40);
  pg.cleanup();
  return {
    n, w: r(v1.width), h: r(v1.height), o: v1.width > v1.height ? "L" : "P",
    size: Math.abs(Math.min(v1.width, v1.height) - 612) < 3 ? "Letter" : "A4", rot: pg.rotate || 0,
    title, chars: textChars, lines,
    // [x, y, w, h, empty(1/0), shade, ink ratio ×1000, text inside the cell]
    cells: comps.map((c) => {
      const t = items.filter((it) => { const cx = it.x + it.w / 2, cy = it.y + it.h / 2; return cx > c.x && cx < c.x + c.w && cy > c.y && cy < c.y + c.h; })
        .sort((a, b) => (b.x + b.w) - (a.x + a.w)).map((it) => it.s).join("").replace(/\s+/g, " ").trim();
      return [r(c.x), r(c.y), r(c.w), r(c.h), c.ink < 0.004 && !t ? 1 : 0, Math.round(c.shade), Math.round(c.ink * 1000), t];
    }),
    dots, gaps, head,
  };
}
const r = (v) => Math.round(v * 10) / 10;
const box = (it) => [r(it.x), r(it.y), r(it.w), r(it.h)];

// Review image: the page with what was detected drawn on top (green = empty cell → field, grey = filled cell,
// orange = tick box, blue = dotted blank, red = letterhead item).
export async function viz(doc, n, d, scale = 1.25) {
  const pg = await doc.getPage(n), vp = pg.getViewport({ scale });
  const cv = document.createElement("canvas"); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
  const ctx = cv.getContext("2d"); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, cv.width, cv.height);
  await pg.render({ canvasContext: ctx, viewport: vp }).promise;
  const R = (b, c, f) => { ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.strokeRect(b[0] * scale, b[1] * scale, b[2] * scale, b[3] * scale); if (f) { ctx.fillStyle = f; ctx.fillRect(b[0] * scale, b[1] * scale, b[2] * scale, b[3] * scale); } };
  for (const c of d.cells) { const box = c.slice(0, 4), sq = Math.abs(c[2] - c[3]) < 3 && c[2] < 20; R(box, sq ? "#e67e22" : c[4] ? "#1a9b5a" : "#aaa", c[4] ? (sq ? "rgba(230,126,34,.25)" : "rgba(26,155,90,.18)") : null); }
  for (const b of d.dots) R(b, "#2a6fd6", "rgba(42,111,214,.18)");
  for (const b of d.gaps || []) R(b, "#9b27b0", "rgba(155,39,176,.25)");
  for (const k in d.head) R(d.head[k], "#d63a2a", "rgba(214,58,42,.12)");
  return cv.toDataURL("image/jpeg", 0.8);
}
