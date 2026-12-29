import {createRequire} from 'module'; const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch(); const errs=[];
const mock=`window.__store={'cmi.core.lesson_status':'not attempted','cmi.suspend_data':window.__sd||''}; window.__calls=[];
window.API={LMSInitialize:()=>{__calls.push('init');return 'true'},LMSFinish:()=>{__calls.push('finish');return 'true'},LMSGetValue:k=>__store[k]||'',LMSSetValue:(k,v)=>{__store[k]=v;return 'true'},LMSCommit:()=>{__calls.push('commit');return 'true'},LMSGetLastError:()=>'0',LMSGetErrorString:()=>'',LMSGetDiagnostic:()=>''};`;
// frame it like an LMS: parent page owns API
const ctx=await b.newContext({viewport:{width:1024,height:768}});
const pg=await ctx.newPage(); pg.on('pageerror',e=>errs.push(e.message));
await pg.setContent(`<script>${mock}</script><iframe id=f src="file:///tmp/wp-scorm/x/words.html" style="width:1000px;height:700px"></iframe>`);
console.log('(iframe over file:// may block; using direct init script instead)');
await pg.close();
const p2=await ctx.newPage(); p2.on('pageerror',e=>errs.push(e.message)); await p2.addInitScript(mock);
await p2.goto('file:///tmp/wp-scorm/x/words.html');
console.log('active',await p2.evaluate(()=>WP_SCORM.active), 'shelfBtn hidden',await p2.evaluate(()=>getComputedStyle(document.getElementById('shelfBtn')).display));
console.log('status after init',await p2.evaluate(()=>__store['cmi.core.lesson_status']));
// simulate: star 3 words, set 1 pre, then culminating 24/30
await p2.evaluate(()=>{ known.add('analyze'); known.add('calculate'); store.set(KEY+'known',[...known]); const T=WP.tests(); T[1]={pre:{score:4,of:10,items:[]},post:{n:2,best:{score:8,of:10,items:[]}}}; T.final={n:2,best:{score:20,of:30,items:[]}}; WP.saveTests(T); });
await p2.waitForTimeout(1600);
console.log('score',await p2.evaluate(()=>[__store['cmi.core.score.raw'],__store['cmi.core.score.min'],__store['cmi.core.score.max'],__store['cmi.core.lesson_status']]));
console.log('suspend',await p2.evaluate(()=>__store['cmi.suspend_data']));
// below pass then above
await p2.evaluate(()=>{ const T=WP.tests(); T.final.best={score:25,of:30,items:[]}; WP.saveTests(T); });
await p2.waitForTimeout(1600);
console.log('score2',await p2.evaluate(()=>[__store['cmi.core.score.raw'],__store['cmi.core.lesson_status']]));
const sd=await p2.evaluate(()=>__store['cmi.suspend_data']);
await p2.evaluate(()=>WP_SCORM.end());
console.log('calls',await p2.evaluate(()=>__calls.join(',')), 'time',await p2.evaluate(()=>__store['cmi.core.session_time']));
// fresh browser context restoring from suspend_data
const c2=await b.newContext({viewport:{width:1024,height:768}}); const p3=await c2.newPage(); p3.on('pageerror',e=>errs.push(e.message));
await p3.addInitScript(`window.__sd=${JSON.stringify(sd)};`+mock);
await p3.goto('file:///tmp/wp-scorm/x/words.html'); await p3.waitForTimeout(1500);
console.log('restored',await p3.evaluate(()=>({stars:[...known],final:WP.tests().final&&WP.tests().final.best.score,set1:WP.tests()[1]&&[WP.tests()[1].pre.score,WP.tests()[1].post.best.score]})));
// standalone (no LMS)
const p4=await (await b.newContext()).newPage(); p4.on('pageerror',e=>errs.push(e.message)); await p4.goto('file:///tmp/wp-scorm/x/words.html');
console.log('standalone active',await p4.evaluate(()=>WP_SCORM.active),'shelf',await p4.evaluate(()=>getComputedStyle(document.getElementById('shelfBtn')).display));
console.log('errors',errs); await b.close();
