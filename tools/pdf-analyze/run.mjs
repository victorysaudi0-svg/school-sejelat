// node tools/pdf-analyze/run.mjs <site-url> <out.json> [file ids…]
// Opens tools/pdf-analyze/page.html in headless Chrome and analyses every page of the seven PDFs.
import { spawn } from "node:child_process"; import { writeFileSync, readFileSync, existsSync } from "node:fs";
const [base, out, ...only] = process.argv.slice(2);
const FILES = [["admin", "مجال الإدارة المدرسية"], ["environment", "مجال البيئة المدرسية"], ["teaching", "مجال التعليم والتعلم"], ["outcomes", "مجال نواتج التعلم"],
  ["support", "سجلات ونماذج مساندة"], ["procedures", "سجلات ونماذج الدليل الإجرائي – الإصدار الثالث"], ["distance", "مهام المدرسة في التعليم عن بعد"]];
const CH = process.env.HOME + "/.cache/remotion-chrome/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const port = +(process.env.PORT || 9461), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(CH, ["--remote-debugging-port=" + port, "--no-first-run", "--user-data-dir=/tmp/srx-ana-" + Date.now(), "about:blank"], { stdio: "ignore" });
let ws; for (let i = 0; i < 50 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = l.find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await sleep(200); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const wait = new Map();
ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => { const r = await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400)); return r.result?.result?.value; };
await send("Page.enable"); await send("Runtime.enable");
await send("Page.navigate", { url: base + "tools/pdf-analyze/page.html" }); await sleep(1500);
const res = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : { files: [] };
for (const [fid, name] of FILES) {
  if (only.length && !only.includes(fid)) continue;
  const n = await ev(`(async()=>{window.D=await window.A.openDoc(${JSON.stringify(base + "pdf/" + fid + ".pdf")});return D.numPages})()`);
  const pages = [];
  for (let p = 1; p <= n; p++) { pages.push(await ev(`window.A.analyzePage(D,${p})`)); if (p % 20 === 0) console.error(fid, p, "/", n); }
  await ev("D.destroy()");
  const f = { id: fid, name, file: "pdf/" + fid + ".pdf", pages };
  res.files = res.files.filter((x) => x.id !== fid).concat([f]);
  res.files.sort((a, b) => FILES.findIndex((x) => x[0] === a.id) - FILES.findIndex((x) => x[0] === b.id));
  writeFileSync(out, JSON.stringify(res));
  console.error("done", fid, n);
}
ws.close(); chrome.kill();
