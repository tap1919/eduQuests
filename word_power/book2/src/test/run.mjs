import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const URL='file:///tmp/wp2/out/word-power-ii/index.html', SH='/tmp/wp2/shots/'; 
import fs from 'fs'; fs.mkdirSync(SH,{recursive:true});
const b=await chromium.launch(); const errs=[]; const res={};
const sizes=[[1024,768],[1024,600],[1366,768],[768,1024],[390,844],[844,390]];
for (const [w,h] of sizes){
  const ctx=await b.newContext({viewport:{width:w,height:h}, hasTouch: w<1000});
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(`${w}x${h} `+e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(`${w}x${h} console `+m.text()); });
  await p.goto(URL); await p.waitForTimeout(800);
  await p.screenshot({path:`${SH}coach-${w}x${h}.png`});
  await p.evaluate(()=>{ if (COACH.isOpen()) COACH.close(); }); await p.waitForTimeout(500);
  await p.screenshot({path:`${SH}cover-${w}x${h}.png`});
  const ov=await p.evaluate(()=>({sx:document.documentElement.scrollWidth>innerWidth, sy:document.documentElement.scrollHeight>innerHeight+2}));
  res[`${w}x${h}`]=ov;
  await ctx.close();
}
// deep checks at 1024x768
const ctx=await b.newContext({viewport:{width:1024,height:768}}); const p=await ctx.newPage();
p.on('pageerror',e=>errs.push('deep '+e.message)); p.on('requestfailed',r=>errs.push('reqfail '+r.url()));
await p.goto(URL); await p.waitForTimeout(600); await p.evaluate(()=>{ if (COACH.isOpen()) COACH.close(); }); await p.waitForTimeout(400);
res.meta=await p.evaluate(()=>({title:document.title, key:KEY, book:BOOK, cards:CARDS.length, battle:Object.keys(BATTLE.words).length, pages:STORY.pages.length, ch:STORY.chapters.length}));
res.imgs=await p.evaluate(async()=>{ const bad=[]; await Promise.all([...CARDS.map(c=>c.img), STORY.hero].map(src=>new Promise(r=>{ const i=new Image(); i.onload=()=>{ if(!i.naturalWidth) bad.push(src); r(); }; i.onerror=()=>{bad.push(src); r();}; i.src=src; }))); return bad; });
// story highlight coverage: every headword found in pages via wordRx
res.storyCover=await p.evaluate(()=>{ const miss=[], cnt={}; CARDS.forEach(c=>{ const rx=new RegExp(wordRx(c.w).source,'gi'); let n=0; STORY.pages.forEach(pg=>{ n+=(pg.match(rx)||[]).length; }); cnt[c.w]=n; if(n<2) miss.push(c.w+':'+n); }); return {miss, min:Math.min(...Object.values(cnt))}; });
// quiz generation stress
res.quiz=await p.evaluate(()=>{ const bad=[]; let n=0;
  const chk=q=>{ n++; const o=q.opts; if(o.length!==4||new Set(o).size!==4||!o.includes(q.a)) bad.push(q.w+' '+q.t+' '+JSON.stringify(o)); if(q.t==='ctx' && !/_____/.test(q.q)) bad.push('noblank '+q.w); };
  for(let r=0;r<40;r++){ QB.finalTest().forEach(chk); for(let s=1;s<=6;s++){ QB.setTest(s,false).forEach(chk); QB.setTest(s,true).forEach(chk); QB.practice(s).forEach(chk);} }
  return {n, bad:bad.slice(0,15), nbad:bad.length}; });
await p.screenshot({path:SH+'d-cover.png'});
// open book to first card
await p.click('[data-go="1"]'); await p.waitForTimeout(900); await p.screenshot({path:SH+'d-open.png'});
await p.evaluate(()=>goTo(FIRST_CARD)); await p.waitForTimeout(1200); await p.screenshot({path:SH+'d-card1.png'});
await p.evaluate(()=>goTo(FIRST_CARD+58)); await p.waitForTimeout(1200); await p.screenshot({path:SH+'d-card59.png'});
// story
await p.evaluate(()=>ST.open()); await p.waitForTimeout(800); await p.screenshot({path:SH+'d-story-cover.png'});
await p.click('[data-sgo="1"]'); await p.waitForTimeout(600); await p.screenshot({path:SH+'d-story-p1.png'});
await p.evaluate(()=>ST.close());
// battle
await p.evaluate(()=>BT.open()); await p.waitForTimeout(600); await p.screenshot({path:SH+'d-battle-pick.png'});
await p.click('[data-rival="0"]'); await p.waitForTimeout(2500); await p.screenshot({path:SH+'d-battle-round.png'});
await p.evaluate(()=>BT.close());
// word tag, unscramble, tests
await p.evaluate(()=>G.open()); await p.waitForTimeout(800); await p.screenshot({path:SH+'d-wordtag.png'}); await p.evaluate(()=>document.getElementById('gClose').click());
await p.evaluate(()=>UN.open()); await p.waitForTimeout(800); await p.screenshot({path:SH+'d-unscramble.png'}); await p.evaluate(()=>UN.close());
await p.evaluate(()=>TS.open()); await p.waitForTimeout(800); await p.screenshot({path:SH+'d-tests.png'}); await p.evaluate(()=>TS.close());
// save separation: write a star and confirm key prefix
res.save=await p.evaluate(()=>{ known.add('vivid'); store.set(KEY+'known',[...known]); return Object.keys(localStorage).filter(k=>/bookOfWords/.test(k)); });
console.log(JSON.stringify(res,null,1)); console.log('errors',errs); await b.close();
