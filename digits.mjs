import puppeteer from "puppeteer-core";
const AR = /[\u0660-\u0669\u066C\u066A]/;
for (const [name, url, routes] of [
  ["ufuq","http://localhost:4181/ufuq/",["","properties","properties/p3","areas","about","contact"]],
  ["elara","http://localhost:4190/elara/",["","treatments","treatments/laser","skinlab","about","contact"]],
]) {
  const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",headless:"new",args:["--no-sandbox"]});
  for (const lang of ["ar","en"]) {
    const p=await b.newPage();
    await p.setViewport({width:1440,height:900});
    await p.evaluateOnNewDocument((l)=>{localStorage.setItem(name+":lang",l)},lang);
    for (const r of routes) {
      await p.goto(url+r,{waitUntil:"networkidle2"});
      const bad=await p.evaluate((reStr)=>{
        const re=new RegExp(reStr);
        const hits=[];
        const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        while(walk.nextNode()){const t=walk.currentNode.nodeValue; if(re.test(t)) hits.push(t.trim().slice(0,40));}
        return hits.slice(0,5);
      }, AR.source);
      console.log(name, lang, r||"/", bad.length? "ARABIC DIGITS: "+JSON.stringify(bad) : "ok");
    }
    await p.close();
  }
  await b.close();
}
