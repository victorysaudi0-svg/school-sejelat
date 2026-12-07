// node tools/pdf-simplify/colors.mjs <file id>
// The colour of each phrase in the original page (most text is black; some form codes and table labels are green):
// the ink pixels inside the phrase's box are averaged; a clearly coloured phrase gets "color" in text/<id>.json,
// which build.mjs uses instead of black. Nothing else in the file changes.
import { open } from "./cdp.mjs"; import { readFileSync, writeFileSync } from "node:fs";
const fid = process.argv[2], D = new URL(".", import.meta.url).pathname, P = D + "text/" + fid + ".json";
const BASE = process.env.BASE || "http://localhost:5320/";
const data = JSON.parse(readFileSync(P, "utf8"));
const boxes = data.pages.map((p) => p.lines.map((l) => [l.x0, l.y, l.x1, l.y + l.fs * 1.15]));
const { ev, close } = await open(BASE + "tools/pdf-analyze/page.html");
let res = await ev(`(async () => {
  const pj = await import('/vendor/pdfjs-4.10.38/pdf.min.mjs'); pj.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs-4.10.38/pdf.worker.min.mjs';
  const doc = await pj.getDocument('/pdf/${fid}.pdf').promise, B = ${JSON.stringify(boxes)}, out = [], mixed = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const pg = await doc.getPage(n), sc = 3, vp = pg.getViewport({ scale: sc }), c = document.createElement('canvas');
    c.width = vp.width; c.height = vp.height; const g = c.getContext('2d', { willReadFrequently: true });
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: g, viewport: vp }).promise;
    out.push(B[n - 1].map(([x0, y0, x1, y1], li) => {
      const X = Math.max(0, Math.floor(x0 * sc)), Y = Math.max(0, Math.floor(y0 * sc)), w = Math.max(1, Math.ceil((x1 - x0) * sc)), h = Math.max(1, Math.ceil((y1 - y0) * sc));
      const d = g.getImageData(X, Y, w, h).data; let r = 0, gg = 0, b = 0, k = 0, dark = 0;
      for (let i = 0; i < d.length; i += 4) {
        const mx = Math.max(d[i], d[i + 1], d[i + 2]), mn = Math.min(d[i], d[i + 1], d[i + 2]);
        if (mn > 170) continue;                 // background, shading, anti-aliased edges
        dark++; if (mx - mn > 20) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; k++; }
      }
      // coloured when most of the ink is clearly coloured (a black phrase over a coloured line stays black)
      const f = dark ? k / dark : 0; if (f > 0.01 && f <= 0.6) mixed.push(n + ':' + li + ':' + f.toFixed(2));
      return dark && f > 0.6 ? '#' + [r, gg, b].map((v) => Math.round(v / k).toString(16).padStart(2, '0')).join('') : null;
    }));
  }
  return { out, mixed };
})()`);
const mixed = res.mixed; res = res.out; let n = 0;
data.pages.forEach((p, pi) => p.lines.forEach((l, li) => { delete l.color; if (res[pi][li]) { l.color = res[pi][li]; n++; } }));
writeFileSync(P, JSON.stringify(data, null, 1));
if (mixed.length) console.log("partly coloured (kept black):", mixed.join(" "));
console.log(fid + ": " + n + " coloured phrases", [...new Set(res.flat().filter(Boolean))].slice(0, 12).join(" "));
close();
