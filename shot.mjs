import puppeteer from "puppeteer-core";

// usage: node shot.mjs <out.png> <p> [w] [h] [waitMs]
// Uses capture mode so the camera is frozen at clock 0: every still is a known state.
const [, , out, p, w = "1440", h = "900", wait = "2500"] = process.argv;
const url = "http://localhost:4173/ufuq/?cap=1";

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
await page.setViewport({ width: Number(w), height: Number(h), deviceScaleFactor: 1 });
page.on("console", (m) => {
  const t = m.text();
  if (/error|Error|warn/.test(t)) console.log("CONSOLE:", t.slice(0, 300));
});
page.on("pageerror", (e) => console.log("PAGEERROR:", String(e).slice(0, 400)));
await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
try {
  await page.waitForFunction(() => typeof window.__heroSetProgress === "function", { timeout: 40000 });
} catch (e) {
  console.log("capture hook never appeared");
}
await page.evaluate((v) => window.__heroSetProgress(v, 3.0, 0), Number(p));
await new Promise((r) => setTimeout(r, Number(wait)));
await page.screenshot({ path: out });
console.log("saved", out);
await browser.close();
