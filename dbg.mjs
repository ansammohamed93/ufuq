import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 900 });
p.on("pageerror", (e) => console.log("ERR", String(e).slice(0,300)));
p.on("console", (m) => console.log("LOG", m.text().slice(0,200)));
await p.goto("http://localhost:4173/ufuq/", { waitUntil: "networkidle2" });
await new Promise(r=>setTimeout(r,1200));
const info = await p.evaluate(() => {
  const pick = (sel) => { const el = document.querySelector(sel); if(!el) return "MISSING"; const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return {rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)], op:cs.opacity, disp:cs.display, color:cs.color, z:cs.zIndex}; };
  return { copy: pick(".hero__copy"), inner: pick(".hero__inner"), title: pick(".hero__title"), veil: pick(".hero__veil"), pin: pick(".stage__pin"), stage: pick(".hero"), html: document.querySelector(".hero")?.outerHTML.slice(0,400) };
});
console.log(JSON.stringify(info, null, 1));
await b.close();
