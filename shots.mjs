import puppeteer from "puppeteer-core";

// usage: node shots.mjs '[{"out":"/downloads/caps/x.png","p":0,"w":1440,"h":900,"lang":"ar","theme":"light"}]'
// One browser, many frozen frames: lang and theme are set in localStorage before the
// app boots, so a frame is a real state of the site, not a guess.
const jobs = JSON.parse(process.argv[2]);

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

for (const job of jobs) {
  const { out, p = 0, w = 1440, h = 900, lang = "ar", theme = "light", wait = 2500 } = job;
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => console.log("PAGEERROR:", String(e).slice(0, 300)));
  await page.evaluateOnNewDocument(
    (l, th) => {
      window.localStorage.setItem("ufuq:lang", l);
      window.localStorage.setItem("ufuq:theme", th);
    },
    lang,
    theme
  );
  await page.goto("http://localhost:4173/ufuq/?cap=1", { waitUntil: "networkidle2", timeout: 60000 });
  try {
    await page.waitForFunction(() => typeof window.__heroSetProgress === "function", { timeout: 40000 });
  } catch (e) {
    console.log("capture hook never appeared for", out);
  }
  await page.evaluate((v) => window.__heroSetProgress(v, 3.0, 0), Number(p));
  await new Promise((r) => setTimeout(r, Number(wait)));
  await page.screenshot({ path: out });
  console.log("saved", out);
  await page.close();
}

await browser.close();
