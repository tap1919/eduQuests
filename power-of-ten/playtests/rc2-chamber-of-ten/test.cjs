const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3]+'/Power_of_Ten_RC2_Chamber_of_Ten_Campaign_Playtest.html','utf8');
const extract=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const a=extract(base),b=extract(out),h=b.scenes.ten;
for(const k of Object.keys(a.scenes))if(k!=='ten')assert.equal(b.scenes[k],a.scenes[k]);
for(const k of Object.keys(a))if(k!=='scenes')assert.deepEqual(b[k],a[k]);
assert.equal(base.slice(base.indexOf('</script>\n<script>')),out.slice(out.indexOf('</script>\n<script>')));
assert.equal(h.match(/const P=.*?;/)[0],a.scenes.ten.match(/const P=.*?;/)[0]);
const script=h.match(/<script>([\s\S]*?)<\/script>/)[1].replaceAll('@@POT_REDUCE@@','true').replaceAll('@@POT_MUSIC@@','false').replaceAll('@@POT_VOLUME@@','75');
function boot(){
 const els=new Map(),events=[]; const el=()=>({hidden:false,checked:false,disabled:false,value:'',innerHTML:'',textContent:'',src:'',classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){},addEventListener(){},querySelector(){return {value:'master'}},pause(){}});
 const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 get('finish').hidden=true;const c=vm.createContext({document:{getElementById:get,body:el(),addEventListener(){},hidden:false},window:{},parent:{postMessage:x=>events.push(x)},matchMedia:()=>({matches:true}),clearTimeout(){},setTimeout(){return 1}});
 vm.runInContext(script,c);return {get,events,r:x=>vm.runInContext(x,c),plain:x=>JSON.parse(JSON.stringify(vm.runInContext(x,c)))};
}
const {r,plain,get}=boot();
function units(n){const [whole,frac='']=String(n).split('.');return BigInt(whole||0)*100000n+BigInt(frac.padEnd(5,'0'))}
function oracle(n,s){let v=units(n);return s>=0?v*10n**BigInt(s):v/10n**BigInt(-s)}
let unique=new Set(),samples=0;
for(const tier of ['explorer','adventurer','master']){
 const qs=plain('makeBank("'+tier+'")');assert.equal(qs.length,120);assert.equal(qs.filter(x=>x.typed).length,60);
 for(const q of qs){
  let sig=q.n+'|'+q.s;assert(!unique.has(sig));unique.add(sig);
  assert.equal(units(q.answer),q.inverse?units(q.n):oracle(q.n,q.s));
  assert(!q.inverse||tier==='master'&&q.typed);
  for(let s=-3;s<=3;s++){
   const val=r('valueAt('+JSON.stringify(q.n)+','+s+')');assert.equal(units(val),oracle(q.n,s),q.n+' '+s);
   const cells=plain('cells('+JSON.stringify(q.n)+','+s+')');
   let chart=BigInt(cells.map(x=>x||'0').join(''));assert.equal(chart,oracle(q.n,s),q.n+' chart '+s);samples++;
  }
 }
 let seen=new Set();for(let i=0;i<12;i++){
 const x=plain('freshQuestions("'+tier+'")');assert.equal(x.length,10);assert.equal(x.filter(q=>q.typed).length,5);assert.equal(x.filter(q=>q.s>0).length,5);
 for(const q of x){assert(!seen.has(q.id));seen.add(q.id)}
 }assert.equal(seen.size,120);assert.equal(plain('freshQuestions("'+tier+'")').length,10);
}
for(const [n,v] of [['4,050.060',405006000],['.00001',1],['001.000000',100000],['305.',30500000],['1,23',null],['1e3',null],['0.000001',null],['',null],['-2',null],['2+3',null]])assert.equal(r('parseNumber('+JSON.stringify(n)+')'),v);
r('lesson()');assert(get('panel').innerHTML.includes('Count the zeros'));assert(get('panel').innerHTML.includes('1,000 → 3 places'));
r("start('practice')");for(let i=0;i<4;i++){r('offset=q()[1];check();advance()')}assert.equal(r('phase'),'ready');assert.equal(r('correct'),4);get('challenge').onclick();assert(get('panel').innerHTML.includes('Master'));
function run(needed,helpedCount){
 const t=boot();t.r("tier='master';start('challenge')");
 for(let i=0;i<10;i++){
   const typed=t.r('item().typed');
   if(i>=needed&&i<needed+helpedCount)t.get('hint').onclick();
   if(typed){
    t.get('typed-answer').value='';t.r('checkTyped()');assert.equal(t.r('misses'),0);
    t.get('typed-answer').value=i>=needed+helpedCount?'0':t.r('item().answer');t.r('checkTyped()');if(i>=needed+helpedCount){t.r('checkTyped();checkTyped()')}
    t.r('checkTyped()');
   }else{
    t.r(i>=needed+helpedCount?'offset=0;check();check();check()':'offset=q()[1];check();check()');
   }
   t.r('advance()');
 }
 assert.equal(t.r('independent'),needed);assert.equal(t.r('correct'),needed+helpedCount);assert.equal(t.events.filter(e=>e.type==='pot:ten-mastered').length,needed>=8?1:0);
 assert.equal(t.get('finish').hidden,needed<8);
 if(needed>=8){t.r('finish()');assert.equal(t.events.at(-1).type,'pot:ten-finish')}
}
run(8,1);run(7,2);
const retry=boot();retry.r("start('challenge')");retry.r("attemptItems=[...attemptItems].sort((a,b)=>Number(b.typed)-Number(a.typed));newQ()");retry.get('typed-answer').value='0';retry.r('checkTyped()');retry.get('typed-answer').value=retry.r('item().answer');retry.r('checkTyped()');assert.equal(retry.r('correct'),1);assert.equal(retry.r('independent'),0);
console.log('PASS',unique.size,'distinct bank items;',samples,'exact arithmetic and chart-state checks; 36 balanced unique draws; typed formats, hint/miss/duplicate handling, practice, rule, 8/10 vs 7/10 gate, parent events, other scenes/assets preserved.');
