import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
for (const lang of ["ar","en"]) {
  const p=await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.evaluateOnNewDocument((l)=>{localStorage.setItem("ufuq:lang",l)},lang);
  await p.goto("http://localhost:4181/ufuq/",{waitUntil:"networkidle2"});
  const r=await p.evaluate(()=>{
    const sels=[".eyebrow",".hero__kicker",".hero__cue",".marquee__item",".footer__title",".ucard__type",".spot__facts dt",".pano__cap",".budget__hint"];
    const out={};
    for (const s of sels){const el=document.querySelector(s); if(el) out[s]=getComputedStyle(el).letterSpacing;}
    return out;
  });
  console.log(lang, JSON.stringify(r));
  await p.close();
}
await b.close();
