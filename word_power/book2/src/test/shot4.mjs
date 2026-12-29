import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch();
for (const [w,h] of [[390,844],[1024,768]]){ const p=await (await b.newContext({viewport:{width:w,height:h}})).newPage();
await p.goto('file:///tmp/wp1/../wp2/out/word-power-ii/index.html'); await p.waitForTimeout(600); await p.evaluate(()=>COACH.close()); await p.waitForTimeout(400);
await p.screenshot({path:`/tmp/wp2/shots/cover-${w}x${h}.png`}); }
await b.close();
