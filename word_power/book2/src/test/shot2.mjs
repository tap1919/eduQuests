import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch(); const p=await (await b.newContext({viewport:{width:1024,height:768}})).newPage();
await p.goto('file:///tmp/wp2/out/word-power-ii/index.html'); await p.waitForTimeout(600); await p.evaluate(()=>COACH.close());
await p.evaluate(()=>ST.open()); await p.waitForTimeout(800); await p.evaluate(()=>{document.getElementById('sPaper').scrollTop=0; const s=document.querySelector('#story .s-scroll, #story [class*=scroll]'); if(s) s.scrollTop=0;}); 
await p.screenshot({path:'/tmp/wp2/shots/story-top.png'}); await p.evaluate(()=>ST.close()); await p.waitForTimeout(400);
await p.screenshot({path:'/tmp/wp2/shots/cover-full.png', clip:{x:100,y:20,width:420,height:360}});
await b.close();
