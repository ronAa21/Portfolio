import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PORT = 9336;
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

async function shot(name, width, height, scrollTo) {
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
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90);
    })()`);
    await sleep(900);
  }
  const { data } = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, "base64"));
  console.log("saved", name);
}

await send("Page.navigate", { url: "http://localhost:4173/" });
await sleep(3600);

const metrics = await ev(`(() => {
  const rail = document.querySelector('.reel-rail');
  const card = document.querySelector('.reel');
  const frame = document.querySelector('.reel-frame');
  const btns = [...document.querySelectorAll('.rail-btn')];
  return {
    cards: document.querySelectorAll('.reel').length,
    railWidth: Math.round(rail.getBoundingClientRect().width),
    card: Math.round(card.getBoundingClientRect().width) + 'x' + Math.round(frame.getBoundingClientRect().height),
    scrollable: rail.scrollWidth > rail.clientWidth,
    scrollWidth: rail.scrollWidth,
    disabled: btns.map((b) => b.disabled),
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    sectionHeight: Math.round(document.querySelector('#videos').getBoundingClientRect().height),
  };
})()`);
console.log("1440", JSON.stringify(metrics));

await shot("v-d0", 1440, 900, "#videos");

// next page of the rail
await ev(`document.querySelectorAll('.rail-btn')[1].click()`);
await sleep(1200);
await shot("v-d1", 1440, 900);
console.log(
  "after next:",
  await ev(`JSON.stringify({
    left: Math.round(document.querySelector('.reel-rail').scrollLeft),
    disabled: [...document.querySelectorAll('.rail-btn')].map(b => b.disabled)
  })`)
);

await shot("v-t0", 900, 1000, "#videos");
await shot("v-m0", 390, 844, "#videos");
await ev("window.scrollBy(0, 520)");
await sleep(600);
await shot("v-m1", 390, 844);

ws.close();
chrome.kill();
process.exit(0);
