import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9337;
const OUT = ".shots";
mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  "--no-first-run",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1440,900",
  "about:blank",
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("no target");
}

const ws = new WebSocket(await target());
await new Promise((r) => ws.addEventListener("open", r, { once: true }));

let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
  }
});
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
const ev = async (expression) =>
  (await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }))
    .result.value;

await send("Page.enable");
await send("Runtime.enable");

async function shot(name, width, height, scrollTo, extra = 0) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700,
  });
  await sleep(500);
  if (scrollTo) {
    await ev(`(() => {
      const el = document.querySelector('${scrollTo}');
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90 + ${extra});
    })()`);
    await sleep(2600);
  }
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, "base64"));
  console.log("saved", name);
}

await send("Page.navigate", { url: "http://localhost:4173/" });
await sleep(3600);

console.log(
  "certs:",
  await ev(`JSON.stringify({
    count: document.querySelectorAll('.cert').length,
    names: [...document.querySelectorAll('.cert-name')].map(n => n.textContent),
    broken: [...document.querySelectorAll('.cert-media img')].filter(i => !i.complete || !i.naturalWidth).length
  })`)
);

await shot("c-d0", 1440, 900, "#certifications");
await shot("c-m0", 390, 844, "#certifications");

// fresh mobile rail position
await shot("v-m0b", 390, 844, "#videos");

ws.close();
chrome.kill();
process.exit(0);
