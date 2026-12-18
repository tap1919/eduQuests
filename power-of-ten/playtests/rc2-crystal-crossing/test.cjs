const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3]+'/Power_of_Ten_RC2_Crystal_Crossing_Campaign_Playtest.html','utf8');
const extract=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const a=extract(base),b=extract(out),h=b.scenes.precision;
for(const k of Object.keys(a.scenes))if(k!=='precision')assert.equal(b.scenes[k],a.scenes[k]);
for(const k of Object.keys(a))if(k!=='scenes')assert.deepEqual(b[k],a[k]);
assert.equal(base.slice(base.indexOf('</script>\n<script>')),out.slice(out.indexOf('</script>\n<script>')));
assert.equal(h.match(/const P=.*?;/)[0],a.scenes.precision.match(/const P=.*?;/)[0]);
const script=h.match(/<script>([\s\S]*?)<\/script>/)[1].replaceAll('@@POT_REDUCE@@','true').replaceAll('@@POT_MUSIC@@','false').replaceAll('@@POT_VOLUME@@','75');
function boot(){
 const els=new Map(),events=[];const el=()=>({hidden:false,checked:false,disabled:false,value:'',innerHTML:'',textContent:'',src:'',style:{},classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){},addEventListener(){},querySelector(){return {value:'master'}},querySelectorAll(){return []},pause(){}});
 const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 get('finish').hidden=true;const c=vm.createContext({document:{getElementById:get,body:el(),addEventListener(){},hidden:false},window:{},parent:{postMessage:x=>events.push(x)},matchMedia:()=>({matches:true}),clearTimeout(){},setTimeout(){return 1}});
 vm.runInContext(script,c);return {get,events,r:x=>vm.runInContext(x,c),plain:x=>JSON.parse(JSON.stringify(vm.runInContext(x,c)))};
}
const {r,plain,get}=boot();
function units(n){const [whole,frac='']=String(n).replaceAll(',','').split('.');return BigInt(whole||0)*1000n+BigInt(frac.padEnd(3,'0'))}
function oracle(n,p){const v=units(n),step=10n**BigInt(p+3);return ((v*2n+step)/(2n*step))*step}
let unique=new Set(),ties=0,carries=0,positions=[0,0,0];
for(const tier of ['explorer','adventurer','master']){
 const qs=plain('makeBank("'+tier+'")');assert.equal(qs.length,120);assert.equal(qs.filter(x=>x.typed).length,60);
 for(const q of qs){
  const v=units(q.n),sig=v+'|'+q.p;assert(!unique.has(sig),sig);unique.add(sig);
  const step=10n**BigInt(q.p+3),s=plain('solve('+JSON.stringify(q.n)+','+q.p+')');
  assert.equal(BigInt(q.answer),oracle(q.n,q.p));assert.equal(BigInt(s.answer),oracle(q.n,q.p));
  assert.equal(q.up,BigInt(s.answer)>v);assert.equal(new Set(s.options).size,3);assert(s.options.every(x=>x>=0&&BigInt(x)%step===0n));
  assert(s.options.includes(s.answer));assert.equal(units(r('format('+s.answer+','+q.p+')')),oracle(q.n,q.p));
  if(v%step===step/2n)ties++;if(q.up&&BigInt(s.answer)/step%10n===0n)carries++;
 }
 let seen=new Set();for(let i=0;i<12;i++){
 const x=plain('freshQuestions("'+tier+'")');assert.equal(x.length,10);assert.equal(x.filter(q=>q.typed).length,5);assert.equal(x.filter(q=>q.up).length,5);
 for(const q of x){assert(!seen.has(q.id));seen.add(q.id);if(!q.typed){const opts=plain('shuffled(solve('+JSON.stringify(q.n)+','+q.p+').options)');positions[opts.indexOf(q.answer)]++}}
 }assert.equal(seen.size,120);assert.equal(plain('freshQuestions("'+tier+'")').length,10);
}
let boundaries=0;
for(let p=-2;p<=3;p++){
 const step=10n**BigInt(p+3);for(let m=0;m<90;m++)for(const rem of [0n,1n,step/2n-1n,step/2n,step/2n+1n,step-1n]){
 const n=r('fromUnits('+String(BigInt(m)*step+rem)+')');
 assert.equal(BigInt(r('solve('+JSON.stringify(n)+','+p+').answer')),oracle(n,p));boundaries++;
 }}
assert(ties>0&&carries>0);
for(const [n,v] of [['4,050.060',4050060],['.01',10],['001.000000',1000],['305.',305000],['1,23',null],['1e3',null],['0.0001',null],['',null],['-2',null],['2+3',null]])assert.equal(r('parseNumber('+JSON.stringify(n)+')'),v);
r('lesson()');assert(get('panel').innerHTML.includes('9.995 → 10.00'));assert.equal(r('EX.length'),8);
r("start('practice')");for(let i=0;i<4;i++)r('check(solve(...q()).answer,options.indexOf(solve(...q()).answer));advance()');assert.equal(r('phase'),'ready');assert.equal(r('correct'),4);get('challenge').onclick();assert(get('panel').innerHTML.includes('Master'));
function run(needed,helpedCount){
 const t=boot();t.r("tier='master';start('challenge')");
 for(let i=0;i<10;i++){
  const typed=t.r('item().typed');
  if(i>=needed&&i<needed+helpedCount)t.get('hint').onclick();
  if(typed){t.get('typed-answer').value='';t.r('checkTyped()');assert.equal(t.r('misses'),0);
   t.get('typed-answer').value=i>=needed+helpedCount?'0':t.r('fromUnits(item().answer)');t.r('checkTyped()');if(i>=needed+helpedCount)t.r('checkTyped();checkTyped()');t.r('checkTyped()');
  }else{
   t.r(i>=needed+helpedCount?'{let w=options.map((v,i)=>[v,i]).filter(([v])=>v!==item().answer);check(...w[0]);check(...w[1]);check(...w[0])}':'check(item().answer,options.indexOf(item().answer));check(item().answer,options.indexOf(item().answer))');
  }
  t.r('advance()');
 }
 assert.equal(t.r('independent'),needed);assert.equal(t.r('correct'),needed+helpedCount);assert.equal(t.events.filter(e=>e.type==='pot:precision-mastered').length,needed>=8?1:0);
 assert.equal(t.get('finish').hidden,needed<8);
 if(needed>=8){t.r('finish()');assert.equal(t.events.at(-1).type,'pot:precision-finish')}
}
run(8,1);run(7,2);
const retry=boot();retry.r("start('challenge');attemptItems.sort((a,b)=>Number(b.typed)-Number(a.typed));newQ()");retry.get('typed-answer').value='0';retry.r('checkTyped()');retry.get('typed-answer').value=retry.r('fromUnits(item().answer)');retry.r('checkTyped()');assert.equal(retry.r('correct'),1);assert.equal(retry.r('independent'),0);
console.log('PASS',unique.size,'distinct questions,',boundaries,'boundary arithmetic cases,',ties,'bank midpoint cases,',carries,'carry cases, 36 balanced draws, practice, input, retry, 8/10 vs 7/10, messages and preservation. Randomized platform positions:',positions);
