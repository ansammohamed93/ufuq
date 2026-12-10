import puppeteer from "puppeteer-core";
import fs from "node:fs";

// usage: node frames.mjs <outdir> <count> [fps]
const [, , outdir, countArg, fpsArg, startArg] = process.argv;
const START = Number(startArg || 0);
const FPS = Number(fpsArg || 30);
const COUNT = Number(countArg || 360);

fs.mkdirSync(outdir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
  ],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
page.on("pageerror", (e) => console.log("PAGEERROR:", String(e).slice(0, 300)));
await page.goto("http://localhost:4173/ufuq/?q=0.8&cap=1", { waitUntil: "networkidle2", timeout: 60000 });
await page.waitForFunction(() => document.querySelector(".stage__canvas.is-ready"), { timeout: 60000 });
await page.waitForFunction(() => typeof window.__heroSetProgress === "function", { timeout: 20000 });

// one warm-up frame so the shaders compile before timing starts
await page.evaluate(() => window.__heroSetProgress(0, 3, 0));
await new Promise((r) => setTimeout(r, 1500));

const INTRO = 2.6; // seconds of arrival build
const HOLD_A = 0.8; // hold at p=0 before the scroll
const SCROLL = 7.4; // seconds the scroll takes
const smooth = (t) => t * t * (3 - 2 * t);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function state(frame) {
  const t = frame / FPS;
  let p = 0;
  if (t <= INTRO + HOLD_A) p = 0;
  else if (t >= INTRO + HOLD_A + SCROLL) p = 1;
  else p = easeInOut((t - INTRO - HOLD_A) / SCROLL);
  return { p, intro: Math.min(t, INTRO), clock: t };
}

const t0 = Date.now();
for (let i = START; i < START + COUNT; i += 1) {
  const s = state(i);
  await page.evaluate(
    (p, intro, clock) => window.__heroSetProgress(p, intro, clock),
    s.p,
    s.intro,
    s.clock
  );
  // capture mode renders inside the hook, so no frame wait is needed
  await page.screenshot({
    path: `${outdir}/f${String(i).padStart(4, "0")}.jpg`,
    type: "jpeg",
    quality: 95,

  });
  if (i % 30 === 0) console.log("frame", i, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
console.log("done", COUNT, "frames in", ((Date.now() - t0) / 1000).toFixed(1) + "s");
await browser.close();
