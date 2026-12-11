import puppeteer from "puppeteer-core";

// usage: node shot.mjs '[{"out":"/downloads/caps/a.png","w":1440,"h":900,"scroll":0,"lang":"ar","theme":"light"}]'
const jobs = JSON.parse(process.argv[2]);
const base = process.env.URL || "http://localhost:4173/ufuq/";

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars", "--force-device-scale-factor=1"],
});

for (const job of jobs) {
  const { out, w = 1440, h = 900, scroll = 0, lang = "ar", theme = "light", path = "", wait = 1400 } = job;
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
  page.on("pageerror", (e) => console.log("PAGEERROR:", String(e).slice(0, 200)));
  await page.evaluateOnNewDocument(
    (l, th) => {
      window.localStorage.setItem("ufuq:lang", l);
      window.localStorage.setItem("ufuq:theme", th);
    },
    lang,
    theme
  );
  await page.goto(base + path, { waitUntil: "networkidle2", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate((y) => window.scrollTo(0, y), scroll);
  await new Promise((r) => setTimeout(r, wait));
  await page.screenshot({ path: out });
  console.log("saved", out);
  await page.close();
}

await browser.close();
