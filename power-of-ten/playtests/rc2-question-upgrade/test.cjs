const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3]+'/Power_of_Ten_RC2_Educational_Upgrade_Campaign_Playtest.html','utf8');
const extract=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const a=extract(base),b=extract(out);
for(const k of Object.keys(a.scenes))if(!['one','seals','scribes'].includes(k))assert.equal(a.scenes[k],b.scenes[k]);
for(const k of Object.keys(a))if(k!=='scenes')assert.deepEqual(a[k],b[k]);assert.equal(base.slice(base.indexOf('</script>\n<script>')),out.slice(out.indexOf('</script>\n<script>')));
function boot(k){
 const els=new Map(),events=[];const el=()=>({hidden:false,checked:false,disabled:false,value:'',innerHTML:'',textContent:'',src:'',style:{setProperty(){}},classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){},addEventListener(){},querySelector(){return el()},querySelectorAll(){return []},pause(){},play(){return Promise.resolve()},getContext(){return {}}});
 const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 const c=vm.createContext({document:{getElementById:get,querySelectorAll:()=>[],querySelector:()=>el(),body:el(),documentElement:el(),addEventListener(){},hidden:false},window:{addEventListener(){}},parent:{postMessage:x=>events.push(x)},matchMedia:()=>({matches:true,addEventListener(){}}),Image:class{},requestAnimationFrame(){return 1},cancelAnimationFrame(){},clearTimeout(){},setTimeout(){return 1},clearInterval(){},setInterval(){return 1},confirm:()=>true});
 const h=b.scenes[k].replaceAll('@@POT_REDUCE@@','true').replaceAll('@@POT_MUSIC@@','false').replaceAll('@@POT_VOLUME@@','75');
 vm.runInContext(h.match(/<script>([\s\S]*?)<\/script>/)[1],c);return {get,events,r:x=>vm.runInContext(x,c),plain:x=>JSON.parse(JSON.stringify(vm.runInContext(x,c)))};
}
// Independent reverse parser for English number words (whole and fractional units).
const numbers=Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((w,i)=>[w,i]));Object.assign(numbers,{twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90});
function whole(s){let total=0,p=0;for(const w of s.split(/[ -]/)){if(w==='hundred')p*=100;else if(w==='thousand'){total+=p*1000;p=0}else{assert(w in numbers,w);p+=numbers[w]}}return total+p}
function parseWords(s){const [w,f]=s.split(' and ');if(!f)return whole(w)*1000;const match=f.match(/^(.*) (tenth|hundredth|thousandth)s?$/);assert(match,s);return whole(w)*1000+whole(match[1])*({tenth:100,hundredth:10,thousandth:1}[match[2]])}
function units(n){const [w,f='']=String(n).split('.');return Number(w)*1000+Number(f.padEnd(3,'0'))}
const tiers=['explorer','adventurer','master'];
const sc=boot('scribes'),fall=boot('seals'),aw=boot('one');
let total=0,checks=0;
for(const tier of tiers){
 let seen=new Set();const bank=sc.plain('makeScribeBank("'+tier+'")');for(const q of bank){assert.equal(parseWords(q.number),units(q.answer));assert(!seen.has(q.number));seen.add(q.number)}assert.equal(seen.size,120);total+=120;
 const f=fall.plain('makeFallBank("'+tier+'")');seen=new Set();for(const q of f){const i=fall.r('fHighlight('+JSON.stringify(q)+')'),digits=q[0].replaceAll(',',''),wh=digits.split('.')[0].length;const expected=4-wh+[...q[0].slice(0,i)].filter(c=>/\d/.test(c)).length;assert(/\d/.test(q[0][i]));assert.equal(q[1],expected);assert.equal(new Set([q[1],...q[2]]).size,3);const valid=Array.from({length:digits.replace('.','').length},(_,x)=>4-wh+x);assert([q[1],...q[2]].every(x=>valid.includes(x)));assert(!seen.has(q[0]+'|'+q[1]));seen.add(q[0]+'|'+q[1])}assert.equal(f.length,120);total+=120;
 const g=aw.plain('makeAwakeBank("'+tier+'")');seen=new Set();for(const q of g){const [w,b='']=q.n.split('.'),ds=w+b;assert.equal(ds[q.index],q.digit);assert.equal(units(q.a),Math.round(Number(q.digit)*1000*10**(w.length-1-q.index)));assert(!seen.has(q.n+'|'+q.index));seen.add(q.n+'|'+q.index)}assert.equal(g.length,120);total+=120;
 for(let i=0;i<120;i++){const ms=aw.plain('variedSystems("'+tier+'",'+i+')');assert.equal(ms.length,5);for(const q of ms){
 if(q.kind==='expanded'){const n=q.desc.match(/Write ([0-9.]+)/)[1];assert.equal(q.expected.reduce((sum,v)=>sum+units(v),0),units(n));for(const term of q.expected)assert(/^[1-9]0*$|^0\.0*[1-9]$/.test(term))}
 if(q.kind==='tiles'){assert.equal(q.expected.length,6);assert.equal(parseWords(q.desc.split('Build ')[1].split('. Fill')[0]),Number(q.expected.join(''))*10)}
 if(q.kind==='scan'){assert.equal(new Set(q.digits).size,3);assert.equal(Number(q.expected[2]),Number(q.expected[0])*10**(2-q.digits.indexOf(q.expected[0])))}
 if(q.kind==='final'){assert.equal(parseWords(q.desc.split('Write ')[1].split(' in standard')[0]),units(q.expected[0]));assert.equal(units(q.expected[1]),units(q.expected[0])% (tier==='master'?10:100))}
 checks++;
 }}
 for(const [agent,bankName,poolName,count] of [[sc,'makeScribeBank','sPools',10],[fall,'makeFallBank','fPools',10],[aw,'makeAwakeBank','aPools',2]]){
 const set=new Set();for(let j=0;j<120/count;j++){const qs=agent.plain('qDraw('+poolName+',"'+tier+'",'+bankName+','+count+')');for(const item of qs){let k=JSON.stringify(item);assert(!set.has(k));set.add(k)}}assert.equal(set.size,120);
 }
}
function scribeRun(needed){const t=boot('scribes');t.r("discovered=read=true;start('check')");for(let i=0;i<10;i++){if(i>=needed)t.r('hint()');t.get('answer').value=t.r('questions[index].answer');t.r('check();check();next()')}assert.equal(t.r('records.filter(x=>x.independent).length'),needed);assert.equal(t.events.filter(e=>e.type==='pot:scribe-mastered').length,needed>=8?1:0)}
scribeRun(8);scribeRun(7);
function fallRun(needed){const t=boot('seals');t.r('startFall(false)');for(let i=0;i<12;i++){if(i>=needed+2)t.r('fallHelpNow()');t.r('fallAnswer(fallQuestion()[1]);fallAnswer(fallQuestion()[1]);advanceFall()')}assert.equal(t.r('fallRecords.filter(x=>x.independent).length'),needed);assert.equal(t.r('tunnelPassed'),needed>=8);if(needed>=8){t.r('handoffGate()');assert.equal(t.events.at(-1).type,'pot:gate-ready')}}
fallRun(8);fallRun(7);
for(const tier of tiers){const t=boot('one');t.get('next').onclick();t.get('awake-tier').value=tier;t.get('next').onclick();assert.equal(t.r('page'),'scale');t.r("moved=true;value=String(scaleDigit*10);checkScale()");t.get('next').onclick();t.get('learn').onclick();for(let i=0;i<2;i++){t.r('practiceValue=questions[practiceIndex].a;checkPractice();nextPractice()')}t.get('back').onclick();t.r('tiles=[...code];checkCode()');t.get('next').onclick();for(let i=0;i<5;i++){t.r("mechanismValues=['wrong'];checkSystem();checkSystem();checkSystem()");assert.equal(t.r('restored'),i+2);t.r("mechanismValues=mechanisms[mechanismIndex].kind==='expanded'?[mechanisms[mechanismIndex].expected.join(' + ')]:[...mechanisms[mechanismIndex].expected];checkSystem();checkSystem()");assert.equal(t.r('restored'),i+3);t.get('next').onclick()}assert.equal(t.r('shards'),140);t.get('continue-expedition').onclick();assert.equal(t.events.at(-1).type,'pot:chapter-one-done')}
console.log('PASS',total,'bank items across three chapters,',checks,'generated tutorial mechanism checks, nine pool exhaustion checks, two 8/10 gates, seven mechanisms/140 shards across three tiers, non-target scenes and assets unchanged.');
