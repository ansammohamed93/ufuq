import puppeteer from "puppeteer-core";
const [w, h, lang, theme, prefix] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4] || "ar", process.argv[5] || "light", process.argv[6] || "sec"];
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox", "--hide-scrollbars"] });
const p = await b.newPage();
await p.setViewport({ width: w, height: h });
p.on("pageerror", (e) => console.log("ERR", String(e).slice(0, 200)));
await p.evaluateOnNewDocument((l, t) => { localStorage.setItem("ufuq:lang", l); localStorage.setItem("ufuq:theme", t); }, lang, theme);
await p.goto(process.env.URL || "http://localhost:4177/ufuq/", { waitUntil: "networkidle2" });
await p.evaluate(() => document.fonts.ready);
const sections = await p.evaluate(() => {
  const nodes = [...document.querySelectorAll("main section, main > div > section, .viewing")];
  return nodes.map((n, i) => ({ i, top: Math.round(n.getBoundingClientRect().top + window.scrollY), cls: n.className }));
});
console.log(JSON.stringify(sections));
for (const s of sections) {
  await p.evaluate((y) => window.scrollTo(0, y), s.top + 4);
  await new Promise((r) => setTimeout(r, 900));
  await p.screenshot({ path: `/downloads/caps/${prefix}-${String(s.i).padStart(2, "0")}.png` });
}
await b.close();
console.log("done", sections.length);
