// Word Power III automated browser test. Usage: node run3.mjs [sizes|logic|play|story]
import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const URL='file:///tmp/wp3/out/word-power-iii/index.html', SH='/tmp/wp3/shots/', part=process.argv[2];
const b=await chromium.launch(), errs=[], out={};
const page=async(w=1024,h=768,opt={})=>{ const c=await b.newContext({viewport:{width:w,height:h},...opt}); const p=await c.newPage(); p.setDefaultTimeout(5000);
  p.on('pageerror',e=>errs.push(`${w}x${h} ${e.message}`)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); }); p.on('requestfailed',r=>errs.push('fail '+r.url()));
  await p.goto(URL); await p.waitForTimeout(500); await p.evaluate(()=>{ if(COACH.isOpen()) COACH.close(); }); return p; };
if (part==='sizes'){
  const sizes=[[1024,768],[1024,600],[1366,768],[768,1024],[390,844],[844,390]];
  await Promise.all(sizes.map(async([w,h])=>{ const p=await page(w,h,{hasTouch:w<1025}); const r=out[w+'x'+h]={};
    const ov=async n=>{ r[n]=await p.evaluate(()=>{ const bad=[]; document.querySelectorAll('button,.blank,.bubble,.choice,.un-t,.ts-opt,h2').forEach(e=>{ if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return; if (e.closest('#book,#host,.page,.cover')) return; const q=e.getBoundingClientRect(); if(q.width&&(q.right>innerWidth+1||q.left<-1)) bad.push((e.id||e.className)+':'+e.textContent.slice(0,20)); if(e.matches('.choice,.un-t,.gbtn')&&e.scrollWidth>e.clientWidth+1) bad.push('clip '+e.textContent.slice(0,30)); }); return bad.slice(0,5); }); await p.screenshot({path:`${SH}${n}-${w}x${h}.png`}); };
    await ov('cover');
    await p.evaluate(()=>goTo(FIRST_CARD+9)); await p.waitForTimeout(1100); await ov('card');
    await p.evaluate(()=>{ G.open(); }); await p.waitForTimeout(300);
    await p.evaluate(()=>window.__tagForce && 0); await ov('tag'); await p.evaluate(()=>document.getElementById('gClose').click());
    await p.evaluate(()=>UN.open()); await p.waitForTimeout(300); await ov('unscr'); await p.evaluate(()=>UN.close());
    await p.evaluate(()=>BT.open()); await p.waitForTimeout(300); await ov('bpick'); await p.click('[data-rival="0"]'); await p.waitForTimeout(400);
    await p.evaluate(()=>{ const s=BT._s(); [...document.querySelectorAll('.choice')].find(x=>x.dataset.c!==s.round.correct).click(); }); await p.waitForTimeout(500); await ov('bslip');
    r.battleScroll=await p.evaluate(()=>{ const e=document.getElementById('battle'); return [e.scrollHeight,e.clientHeight]; });
    await p.click('#bPause'); await p.waitForTimeout(200); await ov('bpause'); await p.evaluate(()=>BT.close());
    await p.evaluate(()=>ST.open()); await p.waitForTimeout(400); await ov('story'); await p.evaluate(()=>ST.close());
    await p.evaluate(()=>{TS.open(); TS.start(1,'pre');}); await p.waitForTimeout(300); await ov('test'); await p.evaluate(()=>TS.close());
  }));
}
if (part==='logic'){
  const p=await page();
  out.meta=await p.evaluate(()=>({title:document.title,key:KEY,book:BOOK,cards:CARDS.length,sets:SETS.map(s=>s.length)}));
  out.imgs=await p.evaluate(async()=>{ const bad=[]; await Promise.all([...CARDS.map(c=>c.img),STORY.hero].map(src=>new Promise(r=>{ const i=new Image(); i.onload=()=>r(); i.onerror=()=>{bad.push(src);r();}; i.src=src; }))); return bad; });
  out.quiz=await p.evaluate(()=>{ const bad=new Set(), t={}; let n=0; const plain=h=>h.replace(/<[^>]+>/g,' ');
    const chk=q=>{ n++; t[q.t]=(t[q.t]||0)+1; const o=q.opts; if(o.length!==4||new Set(o).size!==4||o.filter(x=>x===q.a).length!==1) bad.add('opts '+q.w+q.t);
      if(q.t==='ctx'&&!/_____/.test(q.q)) bad.add('noblank '+q.w);
      if(q.t!=='mean'&&exactRx(q.w).test(plain(q.q))) bad.add('leak '+q.t+' '+q.w);
      if(q.t==='mean'&&exactRx(q.w).test(q.a)) bad.add('defleak '+q.w);
      o.forEach(x=>{ if(x!==q.a&&!QB.hint(q,x)) bad.add('nohint'); });
      if(q.t!=='mean'&&exactRx(q.w).test(plain(QB.hint(q,o.find(x=>x!==q.a))).replace(new RegExp(o.find(x=>x!==q.a),'g'),''))) bad.add('hintleak '+q.w+': '+plain(QB.hint(q,o.find(x=>x!==q.a)))); };
    for(let r=0;r<60;r++){ QB.finalTest().forEach(chk); for(let s=1;s<=6;s++){ [false,true].forEach(z=>QB.setTest(s,z).forEach(chk)); QB.practice(s).forEach(chk);} QB.mixed(10).forEach(chk); }
    CARDS.forEach(c=>['mean','ctx','mix'].forEach(k=>[0,1].forEach(z=>chk(QB.one(c,k,!!z))))); return {n,t,bad:[...bad]}; });
  out.final=await p.evaluate(()=>{ const q=QB.finalTest(); return {n:q.length, uniq:new Set(q.map(x=>x.w)).size}; });
  out.story=await p.evaluate(()=>{ const c={}; const F={}; Object.entries(STORY.forms).forEach(([w,f])=>f.forEach(x=>F[x.toLowerCase()]=w)); const rx=new RegExp('\\b('+Object.keys(F).sort((a,b)=>b.length-a.length).join('|')+')\\b','gi'); STORY.pages.join(' ').replace(rx,m=>{ c[F[m.toLowerCase()]]=(c[F[m.toLowerCase()]]||0)+1; }); return {missing:CARDS.filter(x=>!c[x.w]).map(x=>x.w), once:CARDS.filter(x=>c[x.w]===1).length, top:Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,6)}; });
  // offline coach: every key idea is accepted, the look-alike's key idea is caught or at least not praised
  out.lex=await p.evaluate(()=>{ const no=[], slip=[], praise=[]; CARDS.forEach(c=>{ const r=wpLocalLex(c.w,'d','It means '+c.k,1); if(r.assessment!=='correct') no.push(c.w); c.mix.forEach(m=>{ const x=wpLocalLex(c.w,'d','It is '+cardW(m).k,1); (x.assessment==='correct'?praise:slip).push(c.w+'<'+m); }); }); return {no, nonsense:wpLocalLex('TCP','d','pizza dogs run in the park',1).assessment, caught:slip.length, praised:praise}; });
  out.save=await p.evaluate(()=>{ known.add('TCP'); store.set(KEY+'known',[...known]); return Object.keys(localStorage).filter(k=>/bookOf/.test(k)&&!k.startsWith('bookOfWords3.v1.')); });
}
if (part==='play'){
  const p=await page(); await p.evaluate(()=>{ localStorage.setItem('wpMaster','1'); });
  // Word Tag: win every word on every level by typing the letters or the whole word
  await p.evaluate(()=>G.open());
  out.tag=await p.evaluate(async()=>{ const res={}; const $=id=>document.getElementById(id);
    for (const lv of [0,1,2]){ document.querySelector(`[data-lv="${lv}"]`).click(); if (!$('gResult').hidden) $('gNext').click(); const won=new Set(); let bad=[];
      for (let n=0;n<240&&won.size<60;n++){ const clue=$('gDef').innerHTML; const def=$('gDefTxt').textContent.replace('Definition: ','').slice(0,-1).toLowerCase(); const c=CARDS.find(x=>tdef(x).toLowerCase()===def); if(!c){bad.push('?'+def);break;}
        if (exactRx(c.w).test(clue.replace(/<[^>]+>/g,' '))) bad.push('leak '+c.w+' '+clue); if (exactRx(c.w).test($('gHint').textContent)) bad.push('linkleak '+c.w);
        if (lv===0){ for (const l of new Set(lettersOf(c.w))) document.querySelector(`[data-k="${l.toUpperCase()}"]`).click(); } else { $('gInput').value= n%2 ? c.w : c.w.toUpperCase().replace('-',''); $('gWhole').requestSubmit(); }
        if ($('gResult').hidden||!$('gHead').classList.contains('win')){ bad.push('nowin '+c.w); break; } won.add(c.w); FX.clearPaint(); $('gNext').click(); }
      res[lv]={won:won.size,bad:bad.slice(0,6)}; } return res; });
  await p.evaluate(()=>document.getElementById('gClose').click());
  await p.evaluate(()=>UN.open());
  out.un=await p.evaluate(()=>{ const won=new Set(), bad=[]; for(let n=0;n<200;n++){ const w=UN.__state().word; if (won.has(w)) break; const sol=lettersOf(w.split(' ').find(x=>lettersOf(x).length>=4)).toUpperCase(); for (const ch of sol){ [...document.querySelectorAll('[data-tile]:not(:disabled)')].find(t=>t.textContent===ch).click(); } document.querySelector('[data-check]').click(); if(!UN.__state().over){bad.push(w);break;} won.add(w); document.querySelector('#unscr [data-next]').click(); } return {won:won.size,bad}; });
  await p.evaluate(()=>UN.close());
  // Battle: first miss, retry, second miss, pause, extra time, full win and full loss
  await p.evaluate(()=>BT.open()); await p.click('[data-rival="0"]'); await p.waitForTimeout(300);
  const st=()=>p.evaluate(()=>BT._s()); const miss=()=>p.evaluate(()=>{ const s=BT._s(); [...document.querySelectorAll('.choice:not(:disabled)')].find(x=>x.dataset.c!==s.round.correct).click(); }); const hit=()=>p.evaluate(()=>{ const s=BT._s(); [...document.querySelectorAll('.choice')].find(x=>x.dataset.c===s.round.correct).click(); });
  const B=out.battle={}; await miss(); let s=await st(); B.firstMissKeepsHeart=s.meHp===3&&s.tries===1; B.slipText=await p.textContent('#bMeSay'); await hit(); s=await st(); B.retryCounts=s.rvHits===1&&s.meHp===3; await p.waitForTimeout(1800);
  await miss(); await p.waitForTimeout(100); await miss(); s=await st(); B.secondMiss=s.meHp===2; B.reveal=await p.textContent('#bMeSay'); await p.click('#bNext');
  await p.click('#bPause'); const b1=(await st()).beat; await p.waitForTimeout(2500); s=await st(); B.pauseHolds=s.beat===b1&&s.paused; await p.click('#bPaused [data-xt]'); B.xt=(await st()).beats; await p.click('#bResume'); await p.waitForTimeout(1700); s=await st(); B.resumes=s.beat>0&&!s.paused;
  await p.evaluate(()=>document.querySelector('#bPaused [data-xt]').click()); B.xtOff=(await st()).beats;
  await p.waitForTimeout(16500); s=await st(); B.timeoutHint=s.tries===1&&s.meHp===2; B.timeoutText=await p.textContent('#bMeSay');
  for(let i=0;i<8&&await p.isHidden('#bEnd');i++){ await hit(); await p.waitForTimeout(1750); } B.win=await p.textContent('#bEndHead'); B.unlock=await p.evaluate(()=>store.get(KEY+'beaten',[])); await p.screenshot({path:SH+'d-bwin.png'});
  await p.click('#bEndBtns [data-rival="1"]'); await p.waitForTimeout(200); B.choices=await p.locator('.choice').count();
  for(let i=0;i<3;i++){ await miss(); await p.waitForTimeout(80); await miss(); await p.waitForTimeout(80); await p.click('#bNext'); } B.lose=await p.textContent('#bEndHead'); await p.screenshot({path:SH+'d-blose.png'});
}
if (part==='story'){
  const p=await page(); await p.evaluate(()=>ST.open());
  out.checks=await p.evaluate(async()=>{ let ok=0, bad=[]; for (let ci=0;ci<15;ci++){ document.querySelector('#sTocBtn'); ST.go ? 0 : 0; } return {}; });
  // walk every page and answer every check: first a miss on question 1, then right answers
  let n=0, words=0; const bad=[];
  for (let i=1;i<=75;i++){ await p.click('#sNext'); const r=await p.evaluate(()=>{ const q=[...document.querySelectorAll('.chk-q')]; if(!q.length) return {vw:document.querySelectorAll('.s-text .vw').length}; return {q:q.length, opts:q.map(x=>new Set([...x.querySelectorAll('.chk-opt')].map(o=>o.textContent)).size)}; });
    if (r.q){ n++; if(r.q!==5||r.opts.some(x=>x!==4)) bad.push(i+JSON.stringify(r));
      const res=await p.evaluate(()=>{ const ans=[]; const CHs=STORY.chapters; for(let k=0;k<5;k++){ const box=()=>document.querySelectorAll('.chk-q')[k]; const h=box().querySelector('h3').textContent; const qs=CHs.flatMap(c=>c.q); let a; const sq=qs.find(q=>h.includes(q.q)); if (sq) a=sq.a; else { const f=box().querySelector('h3 b').textContent.toLowerCase(); const w=Object.entries(STORY.forms).find(([w,fs])=>fs.some(x=>x.toLowerCase()===f))[0]; a=tdef(CARDS.find(c=>c.w===w)); }
          if(k===0){ [...box().querySelectorAll('.chk-opt')].find(o=>o.dataset.o!==a).click(); ans.push(box().querySelector('.chk-fb').textContent); }
          [...box().querySelectorAll('.chk-opt')].find(o=>o.dataset.o===a).click(); } return {score:document.querySelector('.chk-score').textContent.slice(0,40), fb:ans[0]}; });
      if(!/^4 \/ 5/.test(res.score)) bad.push(i+res.score); if (n===1){ out.sample=res; await p.screenshot({path:SH+'d-check.png'}); } }
    else words+=r.vw; }
  out.n=n; out.words=words; out.bad=bad; out.stars=await p.evaluate(()=>store.get(KEY+'story-stars',[]).length);
  await p.evaluate(()=>{ ST.close(); ST.open(); }); await p.evaluate(()=>{ const b=document.querySelector('#story [data-sgo]'); });
  await p.evaluate(()=>{ const b=document.createElement('button'); b.dataset.sgo='21'; document.getElementById('sPaper').append(b); b.click(); }); await p.waitForTimeout(300); await p.screenshot({path:SH+'d-page.png'}); await p.click('.s-text .vw >> nth=0'); await p.waitForTimeout(400); await p.screenshot({path:SH+'d-popup.png'}); await p.evaluate(()=>ST.close());
  // coach: learn a word, miss once, hint, second try
  await p.evaluate(()=>{ localStorage.setItem('wpMaster','1'); COACH.term('TCP'); }); await p.waitForTimeout(300); await p.screenshot({path:SH+'d-see.png'}); await p.click('#coach [data-cgo]'); await p.waitForTimeout(200);
  out.coach=await p.evaluate(()=>{ const q=COACH._q(); const o=[...document.querySelectorAll('[data-cpick]')]; o[q.opts.findIndex(x=>x!==q.a)].click(); return document.querySelector('.co-after').textContent; }); await p.screenshot({path:SH+'d-coach.png'});
  await p.evaluate(()=>{ const q=COACH._q(); document.querySelectorAll('[data-cpick]')[q.opts.indexOf(q.a)].click(); }); out.coach2=await p.textContent('#coSay');
  for (let i=0;i<4;i++){ const g=await p.$('#coach [data-cgo]'); if(!g) break; await g.click(); await p.waitForTimeout(100); if (await p.$('#coText')) break; const more=await p.evaluate(()=>{ const q=COACH._q(), o=document.querySelectorAll('[data-cpick]'); if(!o.length) return 0; o[q.opts.indexOf(q.a)].click(); return 1; }); if(!more) break; }
  await p.waitForTimeout(1300); await p.fill('#coText','It sends stuff really fast and never checks'); await p.click('[data-ccheck]'); await p.waitForTimeout(200); out.write1=await p.textContent('#coSay'); await p.screenshot({path:SH+'d-write.png'}); await p.fill('#coText','It makes sure every piece gets there in the right order'); await p.click('[data-ccheck]'); await p.waitForTimeout(200); out.write2=await p.textContent('#coSay');
}
console.log(part,JSON.stringify(out,null,1)); console.log(part,'errors',errs); await b.close();
