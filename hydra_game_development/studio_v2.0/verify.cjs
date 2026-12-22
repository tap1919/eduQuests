const A=require('node:assert/strict'),S=require('./demo/engine.js'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const results=[],out=process.argv[2]||'results.json';
async function test(name,f){try{await f();results.push({name,status:'PASS'})}catch(e){results.push({name,status:'FAIL',detail:e.message.slice(0,280)});process.exitCode=1}console.log(results.at(-1))}
(async()=>{
await test('7 • 2,997 exact shifts and typed equivalents',()=>{for(let n=1;n<=999;n++)for(let k=1;k<=3;k++){let a=S.format(n,k);A.equal(a,String(n/10**k));A(S.equal((n/10**k).toFixed(4),a));A(!S.equal(String(n+1),a))}})
await test('7 • No repeats before pool exhaustion',()=>{for(let l=1;l<=3;l++){let used=[];for(let i=0;i<99;i++){let x=S.bank(l,used);A(!used.includes(x.key));used.push(x.key)}}})
await test('8 • Hints, defeat and terminal state',()=>{let g=S.battle(2,[]);for(let i=0;i<2;i++){A.equal(g.submit('0'),'hint');A.equal(g.submit('0'),'hint');A.equal(g.s.hull,2-i);A.equal(g.submit('0'),'worked')}A.equal(g.s.status,'lost');A.equal(g.submit('1'),'closed')})
await test('9 • Lock, award once and replay',()=>{let o=['a','b'];A.deepEqual(S.awards([],'b',o),[]);A.deepEqual(S.awards(['a'],'a',o),['a']);A.deepEqual(S.awards(['a'],'b',o),o);A.deepEqual(S.awards(o,undefined,o),o)})
const b=await require('playwright').chromium.launch({executablePath:process.env.CHROME_PATH||undefined});try{
const p=await b.newPage({offline:true,viewport:{width:1024,height:768}}),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
const url=f=>pathToFileURL(path.join(__dirname,f)).href;
await p.goto(url('demo/index.html'));
await test('4–6 • Synced briefing, audio control and skip',async()=>{await p.click('#start');await p.waitForFunction(()=>document.querySelector('video').currentTime>.6);A(await p.evaluate(()=>voice.getVideoPlaybackQuality().totalVideoFrames>0&&ctx.state==='running'));await p.click('#sound');A(await p.evaluate(()=>voice.muted&&master.gain.value===0));await p.click('#skip');A(await p.isVisible('#step'))});
await test('7–9 • Lesson, loss, retry, victory, reload and reset',async()=>{await p.reload();await p.click('#train');for(let i=0;i<3;i++)await p.click('#step');A.match(await p.innerText('#steps'),/0.305/);await p.selectOption('#level','3');await p.click('#fight');await p.click('#help');const submit=async n=>{await p.fill('#ans',String(n));await p.press('#ans','Enter')};for(let i=0;i<6;i++)await submit(0);await p.click('#retry');for(let i=0;i<3;i++){let [n,k]=(await p.innerText('#answerLine')).split(' ÷ ');await submit(n/k)}A(await p.isVisible('#paper'));await p.reload();A(await p.isVisible('#print'));await p.click('#reset');A(!await p.isVisible('#print'));A.deepEqual(errors,[])});
await test('10 • Tracker navigation and persistence',async()=>{await p.goto(url('tracker.html'));await p.selectOption('#project','Power of Ten');await p.locator('#items input').first().check();await p.reload();await p.selectOption('#project','Power of Ten');A(await p.locator('#items input').first().isChecked())})
}finally{await b.close()}
})().catch(e=>{results.push({name:'Runner',status:'BLOCKED',detail:e.message.slice(0,180)});process.exitCode=2}).finally(()=>fs.writeFileSync(out,JSON.stringify({results,release:'HOLD',humanReview:'NOT RUN'},null,2)))
