import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch();
for (const [n,u] of [['b1','file:///tmp/wp1/word-power-play/index.html'],['b2','file:///tmp/wp2/out/word-power-ii/index.html']]){
const p=await (await b.newContext({viewport:{width:1024,height:768}})).newPage();
await p.goto(u); await p.waitForTimeout(600); await p.evaluate(()=>COACH.close()); await p.waitForTimeout(300);
await p.screenshot({path:`/tmp/wp2/shots/${n}-cover.png`, clip:{x:140,y:40,width:380,height:330}});
await p.evaluate(()=>ST.open()); await p.waitForTimeout(800);
console.log(n, await p.evaluate(()=>[...document.querySelectorAll('#story *')].filter(e=>e.scrollTop>0).map(e=>e.id||e.className+':'+e.scrollTop)));
await p.screenshot({path:`/tmp/wp2/shots/${n}-story.png`});
}
await b.close();
