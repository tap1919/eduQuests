const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await b.newPage({viewport:{width:1024,height:768}});p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('wpMaster','1')});
await p.goto('file:///tmp/sw-work/idioms.html');await p.waitForTimeout(1000);
await p.click('#coClose');
// offline Lex unit checks
const r=await p.evaluate(()=>{const t=(id,f,x,a)=>{const r=swLocalLex(id,f,x,a||1);return r.assessment+'/'+(r.misconception||'')+(r.flag?'/FLAG':'')};
 return {
  court_good:t('court','d','it is your turn to decide what to do'),
  court_literal:t('court','d','the basketball is on your side of the court'),
  cake_good:t('cake','d','something that is really easy to do'),
  cloud_good:t('cloud','d','you are super happy about something'),
  bark_good:t('bark','d','you are blaming the wrong person for it'),
  rain_literal:t('rain','d','cats and dogs fall out of the sky'),
  nonsense:t('cake','d','asdf qwer zxcv bnmm'),
  flag3:t('cake','d','the dog ran outside fast',3),
  sent:t('cake','s','The math quiz today was a piece of cake for me because I studied'),
  x:t('ship','x','she waited too long and the chance is gone now'),
  missingKeys:IDIOMS.filter(c=>!SW_KEY[c.id]).map(c=>c.id)
 }});
console.log(r);
// every idiom: its own meaning text in student words should pass 'd' (sanity)
console.log('meaning-pass',await p.evaluate(()=>IDIOMS.filter(c=>swLocalLex(c.id,'d',c.meaning,1).assessment!=='correct').map(c=>c.id)));
// story check retry
await p.click('#storyBtn');await p.waitForTimeout(400);
await p.evaluate(()=>{document.querySelector('#sPaper [data-ch]').click()});await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.querySelector('#sPaper [data-check]'); if(b) b.click();});await p.waitForTimeout(300);
const qn=await p.$$eval('.chk-q',q=>q.length);console.log('story qs',qn);
// click a wrong option of q1
const res=await p.evaluate(()=>{const q=document.querySelector('.chk-q');const opts=[...q.querySelectorAll('.chk-opt')];return opts.map(o=>o.dataset.o)});
await p.evaluate(()=>{const q=document.querySelector('.chk-q');const fb=q.querySelector('.chk-fb');const o=[...q.querySelectorAll('.chk-opt')];o[0].click();o[1].click();});
await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('.chk-q').scrollIntoView());
await p.screenshot({path:'/tmp/swshots/11-story-check.png'});
console.log('q1 fb',await p.$eval('.chk-q .chk-fb',e=>e.textContent));
await p.click('#sBack');console.log('story closed',await p.$eval('#story',e=>e.hidden));
// detective via games
await p.click('#gamesBtn');await p.click('[data-g="det"]');await p.waitForTimeout(300);
await p.screenshot({path:'/tmp/swshots/12-detective.png'});
await p.click('#sTocBtn');await p.waitForTimeout(300);console.log('where',await p.$eval('#where',e=>e.textContent));
// coach check retry: open coach on a term
await p.evaluate(()=>COACH.term('cake'));await p.waitForTimeout(300);
await p.evaluate(()=>{const g=document.querySelector('#coMain [data-cgo]'); g&&g.click();});await p.waitForTimeout(300);
const wr=await p.evaluate(()=>{const o=[...document.querySelectorAll('#coMain .ts-opt')];const a=TS.__peek;return o.length});
await p.evaluate(()=>{ const btns=[...document.querySelectorAll('#coMain [data-cpick]')]; const txt=document.querySelector('#coMain .ts-prompt').innerText; window.__btns=btns.map(b=>b.innerText); });
// find wrong by trying first button; if right, fine
await p.evaluate(()=>document.querySelector('#coMain [data-cpick]').click());await p.waitForTimeout(200);
await p.screenshot({path:'/tmp/swshots/13-coach-check.png'});
console.log('coach after',await p.$eval('#coMain .co-after',e=>e.innerText), '| say:',await p.$eval('#coSay',e=>e.innerText));
for (const [w,h] of [[1024,600],[1366,768],[768,1024],[390,844],[844,390],[1920,1080]]){
  await p.setViewportSize({width:w,height:h});await p.evaluate(()=>COACH.close());await p.waitForTimeout(250);
  const d=await p.evaluate(()=>{const bar=document.querySelector('.bar');return [document.documentElement.scrollWidth,innerWidth,bar.scrollWidth,bar.clientWidth]});
  await p.screenshot({path:`/tmp/swshots/vp-${w}x${h}.png`});console.log(w,h,d);
}
await b.close();console.log('errors',errs);})();
