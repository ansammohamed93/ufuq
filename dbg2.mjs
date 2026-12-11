import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
await p.goto("http://localhost:4173/ufuq/", { waitUntil: "networkidle2" });
await new Promise(r=>setTimeout(r,600));
const out = await p.evaluate(() => {
  const h = document.querySelector(".budget .h2");
  const cs = getComputedStyle(h);
  return { lh: cs.lineHeight, fs: cs.fontSize, ff: cs.fontFamily, cls: h.className, txt: h.textContent.slice(0,40) };
});
console.log(JSON.stringify(out));
await b.close();
