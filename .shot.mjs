import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";

const CHROME =
  "C:/Program Files/Google/Chrome/Application/chrome.exe";
const URL = "http://localhost:4173/";
const PORT = 9333;
const OUT = ".shots";
mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=1440,900",
  "about:blank",
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getTarget() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("no chrome target");
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
}

const wsUrl = await getTarget();
const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
const cdp = new CDP(ws);
await cdp.send("Page.enable");
await cdp.send("Runtime.enable");

async function evalJS(expression) {
  const r = await cdp.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  return r.result.value;
}

async function shot(name, width, height, scrollTo) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 700,
  });
  await sleep(400);
  if (scrollTo !== undefined) {
    await evalJS(`(() => {
      const el = document.querySelector('${scrollTo}');
      if (!el) return 'missing';
      const y = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo(0, y);
      return y;
    })()`);
    await sleep(700);
  }
  const { data } = await cdp.send("Page.captureScreenshot", { format: "png" });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(data, "base64"));
  console.log("saved", name);
}

await cdp.send("Page.navigate", { url: URL });
await sleep(3200);

// metrics
const metrics = await evalJS(`(() => {
  const grid = document.querySelector('.gallery');
  const tile = document.querySelector('.tile');
  const info = document.querySelector('.tile-info');
  const imgs = [...document.querySelectorAll('.tile-media img')];
  const links = [...document.querySelectorAll('.tile-link')];
  return {
    cols: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').length : 0,
    tile: tile ? Math.round(tile.getBoundingClientRect().width) + 'x' + Math.round(tile.getBoundingClientRect().height) : null,
    infoHeight: info ? Math.round(info.getBoundingClientRect().height) : null,
    imgs: imgs.length,
    broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).length,
    noAlt: imgs.filter(i => !i.alt).length,
    links: links.length,
    noLabel: links.filter(a => !a.getAttribute('aria-label')).length,
    overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
    workHeight: Math.round(document.querySelector('#work').getBoundingClientRect().height),
  };
})()`);
console.log("1440", JSON.stringify(metrics));

await shot("g-d0", 1440, 900, "#work");
await shot("g-d1", 1440, 900, "#work");
await evalJS("window.scrollBy(0, 700)");
await sleep(500);
await shot("g-d2", 1440, 900);

await shot("g-t0", 900, 1000, "#work");
await shot("g-m0", 390, 844, "#work");
await evalJS("window.scrollBy(0, 620)");
await sleep(500);
await shot("g-m1", 390, 844);

ws.close();
chrome.kill();
process.exit(0);
