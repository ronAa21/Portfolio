import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9335;
const OUT = ".shots";
mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  "--no-first-run",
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
await send("Emulation.setDeviceMetricsOverride", {
  width: 1440,
  height: 900,
  deviceScaleFactor: 1,
  mobile: false,
});
await send("Page.navigate", { url: "http://localhost:4173/" });
await sleep(3400);

console.log(
  "lenis:",
  await ev(`document.documentElement.className.includes('lenis')`)
);

// --- wheel glide -------------------------------------------------------
await send("Input.dispatchMouseEvent", {
  type: "mouseWheel",
  x: 720,
  y: 500,
  deltaX: 0,
  deltaY: 600,
});
const samples = [];
for (const wait of [60, 120, 200, 320, 500, 800]) {
  await sleep(wait);
  samples.push(await ev("Math.round(window.scrollY)"));
}
console.log("wheel glide:", samples.join(" → "));

// --- anchor jump -------------------------------------------------------
await ev(`document.querySelector('a[href="#work"]').click()`);
await sleep(1400);
console.log(
  "anchor #work:",
  await ev(`(() => {
    const el = document.querySelector('#work');
    return JSON.stringify({
      top: Math.round(el.getBoundingClientRect().top),
      hash: window.location.hash,
      focused: document.activeElement === el,
      y: Math.round(window.scrollY),
    });
  })()`)
);

// --- back to top -------------------------------------------------------
await ev(`document.querySelector('a[href="#top"]').click()`);
await sleep(1500);
console.log("anchor #top:", await ev("Math.round(window.scrollY)"));

// --- scrollbar render --------------------------------------------------
await ev("window.scrollTo(0, 1200)");
await sleep(600);
const shot = await send("Page.captureScreenshot", { format: "png" });
writeFileSync(`${OUT}/scrollbar.png`, Buffer.from(shot.data, "base64"));

// --- reduced motion ----------------------------------------------------
await send("Emulation.setEmulatedMedia", {
  features: [{ name: "prefers-reduced-motion", value: "reduce" }],
});
await send("Page.navigate", { url: "http://localhost:4173/" });
await sleep(3000);
console.log(
  "reduced motion lenis:",
  await ev(`document.documentElement.className.includes('lenis')`)
);
await ev(`document.querySelector('a[href="#contact"]').click()`);
await sleep(400);
console.log(
  "reduced anchor:",
  await ev(
    `Math.round(document.querySelector('#contact').getBoundingClientRect().top)`
  )
);

ws.close();
chrome.kill();
process.exit(0);
