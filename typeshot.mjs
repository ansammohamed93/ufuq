import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
for (const [w,h,out] of [[1440,900,"/downloads/live/u-types1440.png"],[390,844,"/downloads/live/u-types390.png"]]) {
  const p=await b.newPage();
  await p.setViewport({width:w,height:h});
  await p.evaluateOnNewDocument(()=>{localStorage.setItem("ufuq:lang","ar");localStorage.setItem("ufuq:theme","light")});
  await p.goto("https://ansammohamed93.github.io/ufuq/",{waitUntil:"networkidle2"});
  await p.evaluate(()=>document.fonts.ready);
  const el = await p.$(".types");
  await p.evaluate(()=>document.querySelector(".types").scrollIntoView({block:"center"}));
  await new Promise(r=>setTimeout(r,1200));
  await el.screenshot({path:out});
  console.log("saved",out);
  await p.close();
}
await b.close();
