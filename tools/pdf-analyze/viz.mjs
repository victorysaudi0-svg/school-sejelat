// node tools/pdf-analyze/viz.mjs <site-url> <manifest-raw.json> <fileId> <pages e.g. 1-12> <outdir>
import { spawn } from "node:child_process"; import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
const [base, mf, fid, range, outDir] = process.argv.slice(2); mkdirSync(outDir, { recursive: true });
const M = JSON.parse(readFileSync(mf, "utf8")), F = M.files.find((f) => f.id === fid);
const [a, b] = range.split("-").map(Number);
const CH = process.env.HOME + "/.cache/remotion-chrome/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const port = +(process.env.PORT || 9471), sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(CH, ["--remote-debugging-port=" + port, "--no-first-run", "--user-data-dir=/tmp/srx-viz-" + Date.now(), "about:blank"], { stdio: "ignore" });
let ws; for (let i = 0; i < 50 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = l.find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await sleep(200); }
if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const wait = new Map();
ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (e) => (await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send("Page.enable"); await send("Runtime.enable");
await send("Page.navigate", { url: base + "tools/pdf-analyze/page.html" }); await sleep(1200);
await ev(`(async()=>{window.D=await window.A.openDoc(${JSON.stringify(base + F.file)});return 1})()`);
for (let p = a; p <= (b || a); p++) {
  const d = F.pages[p - 1]; const url = await ev(`window.A.viz(D,${p},${JSON.stringify(d)}, ${process.env.SCALE || 1.25})`);
  writeFileSync(`${outDir}/${fid}-${String(p).padStart(3, "0")}.jpg`, Buffer.from(url.split(",")[1], "base64"));
}
ws.close(); chrome.kill();
