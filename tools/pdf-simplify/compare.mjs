// node tools/pdf-simplify/compare.mjs <file id> <pages e.g. 1,2,6> <out dir> -> <out>/cmp-<id>-<n>.png (simple | original) — FRAC=1 for the whole page (default: top 62%)
import { open } from "./cdp.mjs"; import { writeFileSync } from "node:fs";
const fid = process.argv[2], pages = (process.argv[3] || "1").split(",").map(Number), OUT = (process.argv[4] || ".") + "/";
const BASE = process.env.BASE || "http://localhost:5320/";
const { ev, close } = await open(BASE + "tools/pdf-analyze/page.html");
const res = await ev(`(async () => {
  const pj = await import('/vendor/pdfjs-4.10.38/pdf.min.mjs'); pj.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs-4.10.38/pdf.worker.min.mjs';
  const a = await pj.getDocument('/pdf/${fid}.pdf').promise, b = await pj.getDocument('/pdf/simple/${fid}.pdf?' + Date.now()).promise;
  const out = { numPages: [a.numPages, b.numPages], imgs: {}, text: {} };
  for (const n of ${JSON.stringify(pages)}) {
    const cv = [];
    for (const d of [a, b]) {
      const pg = await d.getPage(n), vp = pg.getViewport({ scale: 1.6 }), c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); await pg.render({ canvasContext: g, viewport: vp }).promise; cv.push(c);
    }
    const H = Math.round(cv[0].height * ${+(process.env.FRAC || 0.62)}), k = document.createElement('canvas'); k.width = cv[0].width * 2 + 16; k.height = H;
    const g = k.getContext('2d'); g.fillStyle = '#888'; g.fillRect(0, 0, k.width, k.height);
    g.drawImage(cv[0], 0, 0, cv[0].width, H, cv[0].width + 16, 0, cv[0].width, H); g.drawImage(cv[1], 0, 0, cv[1].width, H, 0, 0, cv[1].width, H);
    out.imgs[n] = k.toDataURL('image/png');
    out.text[n] = (await (await b.getPage(n)).getTextContent()).items.map((x) => x.str).join(' ').slice(0, 300);
  }
  return out;
})()`);
for (const n in res.imgs) writeFileSync(OUT + "cmp-" + fid + "-" + n + ".png", Buffer.from(res.imgs[n].split(",")[1], "base64"));
console.log(JSON.stringify({ numPages: res.numPages, text: res.text }, null, 1));
close();
