// shared headless-Chrome helper: const { ev, send, close } = await open(url)
import { spawn } from "node:child_process";
const CH = process.env.HOME + "/.cache/remotion-chrome/chrome-headless-shell-mac-arm64/chrome-headless-shell";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function open(url, port = +(process.env.PORT || 9491)) {
  const chrome = spawn(CH, ["--remote-debugging-port=" + port, "--no-first-run", "--user-data-dir=/tmp/srx-simplify-" + Date.now(), "about:blank"], { stdio: "ignore" });
  let ws; for (let i = 0; i < 50 && !ws; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); const p = l.find((t) => t.type === "page"); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} await sleep(200); }
  if (ws.readyState !== 1) await new Promise((r) => ws.addEventListener("open", r));
  let id = 0; const wait = new Map();
  ws.addEventListener("message", (m) => { const d = JSON.parse(m.data); if (d.id && wait.has(d.id)) { wait.get(d.id)(d); wait.delete(d.id); } });
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async (e) => { const r = await send("Runtime.evaluate", { expression: e, awaitPromise: true, returnByValue: true }); if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 600)); return r.result?.result?.value; };
  await send("Page.enable"); await send("Runtime.enable");
  await send("Page.navigate", { url }); await sleep(1500);
  return { ev, send, close: () => { ws.close(); chrome.kill(); }, sleep };
}
