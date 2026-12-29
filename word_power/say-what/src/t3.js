const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1024,height:768}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('wpMaster','1')});
await p.goto('file:///tmp/sw-work/idioms.html');await p.waitForTimeout(900);await p.click('#coClose');
console.log(await p.evaluate(()=>[IDIOMS.filter(c=>!SW_KEY[c.id]).map(c=>c.id), IDIOMS.filter(c=>swLocalLex(c.id,'d',c.meaning,1).assessment!=='correct').map(c=>c.id), swLocalLex('late','d','its good to do it even if you are slow',1).assessment, swLocalLex('bolt','d','something unexpected happens out of nowhere',1).assessment]));
await p.click('#gamesBtn');await p.click('[data-g="det"]');await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('#sPaper [data-ch]').click());await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.querySelector('#sPaper [data-check]'); if(b) b.click();});await p.waitForTimeout(300);
// answer all: first a wrong, then right
const out=await p.evaluate(()=>{const log=[];document.querySelectorAll('.chk-q').forEach((q,i)=>{const fb=q.querySelector('.chk-fb');const o=[...q.querySelectorAll('.chk-opt')];
  // find the right by trying: click a wrong one first = any whose click yields "Not quite"
  o[0].click(); if(/Not quite/.test(fb.textContent)){ log.push(i+': hint -> '+fb.textContent.slice(0,90)); const rest=o.filter(x=>!x.disabled); rest[0].click(); log.push('   then: '+fb.textContent.slice(0,60)); } else log.push(i+': first right'); }); return log;});
console.log(out.join('\n'));
await p.waitForTimeout(400);
await p.evaluate(()=>document.querySelector('#stEnd').scrollIntoView());
await p.screenshot({path:'/tmp/swshots/14-case-check.png'});
console.log('end',await p.$eval('#stEnd',e=>e.innerText));
await b.close();console.log('errors',errs);})();
