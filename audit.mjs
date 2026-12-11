import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox","--hide-scrollbars"]});
const routes = ["", "properties", "properties/p3", "areas", "about", "contact"];
for (const lang of ["ar","en"]) {
  for (const w of [360, 390]) {
    const p = await b.newPage();
    await p.setViewport({width:w,height:800});
    await p.evaluateOnNewDocument((l)=>{localStorage.setItem("ufuq:lang",l);localStorage.setItem("ufuq:theme","light")},lang);
    for (const r of routes) {
      await p.goto("http://localhost:4179/ufuq/"+r,{waitUntil:"networkidle2"});
      await p.evaluate(()=>document.fonts.ready);
      const res = await p.evaluate(() => {
        const de=document.documentElement;
        const over=[];
        document.querySelectorAll("body *").forEach(el=>{
          const rect=el.getBoundingClientRect();
          if (rect.width>0 && (rect.right>window.innerWidth+1 || rect.left<-1)) {
            const cs=getComputedStyle(el);
            if (cs.position==="fixed" || cs.visibility==="hidden" || cs.opacity==="0") return;
            over.push(el.tagName.toLowerCase()+"."+(el.className||"").toString().split(" ")[0]+" L"+Math.round(rect.left)+" R"+Math.round(rect.right));
          }
        });
        return {sw:de.scrollWidth, iw:window.innerWidth, over:[...new Set(over)].slice(0,6)};
      });
      console.log(lang, w, r||"/", "scrollW",res.sw,"inner",res.iw, res.sw>res.iw+1?"OVERFLOW":"ok", JSON.stringify(res.over));
    }
    await p.close();
  }
}
await b.close();
