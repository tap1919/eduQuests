const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1024,height:768}});p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
await p.goto('file:///tmp/sw-work/idioms.html');await p.waitForTimeout(1200);
await p.screenshot({path:'/tmp/swshots/01-coach.png'});
await p.click('#coClose');await p.waitForTimeout(300);
await p.screenshot({path:'/tmp/swshots/02-book.png'});
console.log('scrollW',await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]));
console.log('bar',await p.$$eval('.bar .tool',bs=>bs.filter(b=>b.offsetParent).map(b=>b.textContent.trim())));
const bar=await p.$eval('.bar',e=>{const r=e.getBoundingClientRect();return [r.width,e.scrollWidth]});console.log('bar w',bar);
await p.click('#gamesBtn');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/swshots/03-games.png'});
await p.click('[data-g="rebus"]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/swshots/04-rebus.png'});
// rebus: wrong twice
await p.fill('#rInput','pizza party');await p.click('#rForm button[type=submit]');
console.log('give disabled after 1 wrong',await p.$eval('#rGive',e=>e.disabled));
await p.fill('#rInput','dog house');await p.click('#rForm button[type=submit]');
console.log('pulse',await p.$eval('#rHint1',e=>e.className));
await p.click('#rHint1');await p.click('#rHint2');await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/swshots/05-rebus-hints.png'});
const ans=await p.evaluate(()=>RR._test.peek().idiom);
await p.click(`#rChoices .choice[data-c="${ans.replace(/"/g,'\\"')}"]`);await p.waitForTimeout(400);
// meaning wrong first
const m=await p.evaluate(()=>{const c=RR._test.peek();return [...document.querySelectorAll('#rMeanChoices .choice')].map(b=>b.dataset.m).find(x=>x!==c.meaning)});
await p.click(`#rMeanChoices .choice[data-m="${m.replace(/"/g,'\\"')}"]`);await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/swshots/06-rebus-meaning-hint.png'});
const good=await p.evaluate(()=>RR._test.peek().meaning);
await p.click(`#rMeanChoices .choice[data-m="${good.replace(/"/g,'\\"')}"]`);await p.waitForTimeout(1300);
console.log('rebus result',await p.$eval('#gMsg',e=>e.textContent), await p.$eval('#gScore',e=>e.textContent));
await p.screenshot({path:'/tmp/swshots/07-rebus-result.png'});
await p.click('#game .bk-btn');await p.waitForTimeout(200);
console.log('game hidden',await p.$eval('#game',e=>e.hidden));
// tests
await p.evaluate(()=>localStorage.setItem('wpMaster','1'));
await p.click('#testsBtn');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/swshots/08-tests.png',fullPage:false});
await p.click('[data-kind="practice"][data-start="1"]');await p.waitForTimeout(300);
const wrongK=await p.evaluate(()=>{const q=document.querySelectorAll('.ts-opt');const a=TS.__peek();return a===0?1:0});
await p.click(`.ts-opt[data-pick="${wrongK}"]`);await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/swshots/09-practice-hint.png'});
console.log('fb',await p.$eval('.ts-fb',e=>e.textContent));
for(let i=0;i<7;i++){ const a=await p.evaluate(()=>TS.__peek()); if(a==null)break; await p.click(`.ts-opt[data-pick="${a}"]`); await p.waitForTimeout(80); const n=await p.$('[data-nextq]'); if(n) await n.click(); await p.waitForTimeout(80);}
await p.waitForTimeout(300);await p.screenshot({path:'/tmp/swshots/10-practice-done.png'});
console.log('practice res',await p.$eval('.ts-res',e=>e.innerText.slice(0,120)));
await p.click('[data-home]');
await p.click('[data-kind="final"]');await p.waitForTimeout(200);
console.log('cul title',await p.$eval('.ts-name',e=>e.textContent), await p.$eval('.ts-n',e=>e.textContent));
await p.click('[data-quit]').catch(()=>{});
await b.close();console.log('errors',errs);})();
