import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
for (const lang of ["ar","en"]) {
  const p=await b.newPage();
  await p.setViewport({width:1440,height:900});
  await p.evaluateOnNewDocument((l)=>{localStorage.setItem("ufuq:lang",l)},lang);
  await p.goto("http://localhost:4180/ufuq/",{waitUntil:"networkidle2"});
  const r=await p.evaluate(()=>[...document.querySelectorAll(".type")].map(t=>t.innerText.replace(/\n/g," | ")));
  console.log(lang, JSON.stringify(r));
  await p.close();
}
await b.close();
