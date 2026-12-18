const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3]+'/Power_of_Ten_RC2_Crystal_Heart_Campaign_Playtest.html','utf8');
const extract=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const before=extract(base),after=extract(out);const heart=after.scenes.heart;
for(const key of Object.keys(before.scenes))if(key!=='heart')assert.equal(after.scenes[key],before.scenes[key]);
for(const key of Object.keys(before))if(key!=='scenes')assert.deepEqual(after[key],before[key]);
assert.equal(base.split('</script>').at(-1),out.split('</script>').at(-1));assert.equal(base.slice(base.indexOf('</script>\n<script>')),out.slice(out.indexOf('</script>\n<script>')));
assert.deepEqual(JSON.parse(heart.match(/const DATA=(.*?);\n/)[1]).practice,JSON.parse(before.scenes.heart.match(/const DATA=(.*?);\n/)[1]).practice);
const script=heart.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/@@POT_REDUCE@@/g,'true').replace(/@@POT_MUSIC@@/g,'true').replace(/@@POT_VOLUME@@/g,'75');
const elements=new Map(),messages=[];function el(){return {innerHTML:'',textContent:'',value:'',hidden:false,disabled:false,checked:false,src:'',getContext(){return {}},focus(){},addEventListener(){},querySelectorAll(){return []},querySelector(){return {value:'master'}},pause(){},setAttribute(){},removeAttribute(){}}}
const get=n=>{if(!elements.has(n))elements.set(n,el());return elements.get(n)};
const c=vm.createContext({document:{getElementById:get,addEventListener(){}},parent:{postMessage:x=>messages.push(x)},window:{},matchMedia:()=>({matches:true}),Image:class{},cancelAnimationFrame(){},requestAnimationFrame(){return 1}});
vm.runInContext(script,c);const r=x=>vm.runInContext(x,c),plain=x=>JSON.parse(JSON.stringify(r(x)));
const uniq=new Set();
for(const tier of ['explorer','adventurer','master']){
 const qs=plain('makeBank("'+tier+'")');assert.equal(qs.length,120);
 for(const q of qs){
  assert(!uniq.has(q.n));uniq.add(q.n);
  const digits=String(q.n).split('').reverse().map((d,i)=>+d*10**i).filter(Boolean).reverse();
  assert.deepEqual(q.terms,digits);assert.equal(q.terms.reduce((a,b)=>a+b),q.n);
  if(q.kind===0)assert.equal(q.answer,q.n);
  else if(q.kind===1||tier==='master'){
   const rhs=q.prompt.split(' = ')[1].split(' + ').filter(x=>x!=='___');
   const sum=rhs.reduce((a,b)=>a+Math.round(Number(b.replaceAll(',',''))*1000),0);
   assert.equal(q.answer,q.n-sum);
   assert.equal(digits.length-rhs.length,q.kind===1?1:2);
  }else{
   const names=['thousandths','hundredths','tenths','ones','tens','hundreds','thousands','ten thousands'];
   const place=names.findIndex(n=>q.instruction.endsWith('the '+n+' place.'));
   assert(place>=0,q.instruction);const v=10**place;assert.equal(q.answer,Math.floor(q.n/v)%10*v);
  }
  assert(!q.instruction.includes('undefined'));
 }
 let seen=new Set();
 for(let i=0;i<12;i++){
  const batch=plain('freshQuestions("'+tier+'")');assert.equal(batch.length,10);const mix=[0,0,0];
  for(const q of batch){assert(!seen.has(q.id));seen.add(q.id);mix[q.kind]++}
  assert.deepEqual(mix.sort(),[3,3,4]);
 }assert.equal(seen.size,120);assert.equal(plain('freshQuestions("'+tier+'")').length,10);
}
for(const [v,w] of [['4,050.060',4050060],['.06',60],['000.01000',10],['7.',7000],['0',0],['1,23',null],['abc',null],['1e3',null],['3.0001',null],['',null],['-3',null],['1+2',null]])assert.equal(r('parseTyped('+JSON.stringify(v)+')'),w);
r("start('challenge')");const answer=()=>String(r('q().answer/1000'));
get('typed-answer').value='';r('submitTyped()');assert.equal(r('miss'),0);assert.equal(r('independent'),0);
get('typed-answer').value=answer();r('submitTyped()');r('submitTyped()');assert.equal(r('independent'),1);r('advance()');
get('hint').onclick();get('typed-answer').value=answer();r('submitTyped()');assert.equal(r('independent'),1);r('advance()');
get('typed-answer').value='0';r('submitTyped()');get('typed-answer').value=answer();r('submitTyped()');assert.equal(r('independent'),1);r('advance()');
for(let i=0;i<7;i++){get('typed-answer').value=answer();r('submitTyped()');r('advance()')}
assert.equal(r('independent'),8);assert.equal(r('lamps'),5);assert.equal(messages.filter(m=>m.type==='pot:heart-mastered').length,1);assert.equal(messages[0].independent,8);
r("start('challenge')");for(let i=0;i<10;i++){get('typed-answer').value=i<7?answer():'0';r('submitTyped()');if(i>=7){r('submitTyped()');r('submitTyped()')}r('advance()')}
assert.equal(r('independent'),7);assert.equal(r('lamps'),3);assert.equal(messages.filter(m=>m.type==='pot:heart-mastered').length,1);
console.log('PASS 360 distinct items, independent digit and missing-term oracle, 36 nonrepeating balanced attempts, numeric parsing, guided practice preserved, 8/10 mastery vs 7/10, hint/miss/input/duplicate handling, existing campaign assets and other scenes unchanged.');
