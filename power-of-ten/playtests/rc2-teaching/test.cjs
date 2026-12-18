const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3],'utf8');
const data=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const a=data(base),b=data(out),specs=JSON.parse(fs.readFileSync(__dirname+'/lessons.json'));
for(const k of Object.keys(a))if(k!=='scenes')assert.deepEqual(a[k],b[k]);
assert.deepEqual(Object.keys(a.scenes),Object.keys(b.scenes));for(const k in a.scenes){if(!specs[k])assert.equal(a.scenes[k],b.scenes[k]);else assert.notEqual(a.scenes[k],b.scenes[k])}
assert.equal(base.slice(base.lastIndexOf('<script>')),out.slice(out.lastIndexOf('<script>')));
const units={Thousands:1000000,Hundreds:100000,Tens:10000,Ones:1000,Tenths:100,Hundredths:10,Thousandths:1};
const expected={one:[583000,55000,607000,6250,0],seals:[4204406,4204406,8530720,0],scribes:[3042000,4005000,6090,4005080,0]};
function scaled(x){return Math.round(Number(x.replaceAll(',',''))*1000)}
for(const [k,s] of Object.entries(specs)){
 s.steps.forEach((step,i)=>{let total=0;for(const [place,digit,value] of step.cells){assert.equal(scaled(value),Number(digit)*units[place]);total+=scaled(value)}assert.equal(total,expected[k][i]);assert(step.focus.every(n=>n>=0&&n<step.cells.length));if(step.decimal!==undefined){assert.equal(step.cells[step.decimal-1][0],'Ones');assert.equal(step.cells[step.decimal][0],'Tenths')}assert([27,28,31].includes(step.pose))});
 const script=b.scenes[k].match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(script.replaceAll('@@POT_REDUCE@@','false').replaceAll('@@POT_MUSIC@@','false').replaceAll('@@POT_VOLUME@@','75'));
 const helper=script.slice(0,script.indexOf('function openTeachingOnce'))+script.slice(script.indexOf('function openTeachingOnce')).split('\n')[0];
 const el=()=>({classList:{toggle(){},add(){},remove(){}},style:{},children:[],setAttribute(){},append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)},replaceChildren(){this.children=[]},focus(){this.focused=true},remove(){this.removed=true},addEventListener(k,fn){this[k]=fn},close(){this.closed=true}});
 let dialog,sequence=0,timers=new Map(),els={},hooks=[],done=0,prior=el(),listeners={};
 const doc={activeElement:prior,hidden:false,body:el(),createElement(tag){if(tag!=='dialog')return el();dialog=el();dialog.showModal=()=>{dialog.shown=true};dialog.querySelector=id=>els[id]??=el();return dialog},addEventListener(k,v){listeners[k]=v},removeEventListener(k){delete listeners[k]}};
 const pref={matches:false,addEventListener(k,v){this[k]=v},removeEventListener(k){delete this[k]}};
 const ctx=vm.createContext({document:doc,matchMedia:()=>pref,setTimeout:f=>{timers.set(++sequence,f);return sequence},clearTimeout:n=>timers.delete(n),hook:v=>hooks.push(v),done:()=>done++});
 vm.runInContext(helper,ctx);let run=x=>vm.runInContext(x,ctx);
 run('openTeachingOnce(false,done,hook)');assert(dialog.shown);assert.equal(done,0);assert.equal(timers.size,1);assert.deepEqual(hooks,[true]);assert.equal(els['#ta-step'].textContent,'Step 1 of '+s.steps.length);
 run('openTeaching(false,done,hook)');assert.equal(hooks.length,1);
 const auto=[...timers.values()][0];auto();assert.equal(els['#ta-step'].textContent,'Step 2 of '+s.steps.length);
 els['#ta-play'].onclick();assert.equal(timers.size,0);els['#ta-prev'].onclick();assert.equal(els['#ta-step'].textContent,'Step 1 of '+s.steps.length);
 while(!els['#ta-next'].disabled)els['#ta-next'].onclick();assert.equal(els['#ta-play'].textContent,'Replay');els['#ta-play'].onclick();assert(timers.size===1);assert.equal(els['#ta-step'].textContent,'Step 1 of '+s.steps.length);
 listeners.visibilitychange(); // visible does not pause
 doc.hidden=true;listeners.visibilitychange();assert.equal(timers.size,0);doc.hidden=false;
 els['#ta-close'].onclick();els['#ta-close'].onclick();assert.equal(done,1);assert.deepEqual(hooks,[true,false]);assert(dialog.removed);assert.equal(timers.size,0);assert(!listeners.visibilitychange);
 run('openTeachingOnce(false,done,hook)');assert.equal(done,2);assert.equal(hooks.length,2);
 els={};run('openTeaching(true,undefined,hook)');assert.equal(timers.size,0);assert(els['#ta-play'].disabled);els['#ta-next'].onclick();assert.equal(els['#ta-step'].textContent,'Step 2 of '+s.steps.length);
 dialog.cancel({preventDefault(){}});assert(prior.focused);assert.deepEqual(hooks,[true,false,true,false]);
 doc.createElement=undefined;run('openTeaching(false,done,hook)');assert.equal(done,3);
}
assert(b.scenes.seals.includes("openTeachingOnce($('reduce-motion').checked,()=>startFall(true)"));assert(b.scenes.seals.includes("openTeachingOnce($('reduce-motion').checked,()=>startFall(false)"));
assert(b.scenes.one.includes("openTeachingOnce($('motion').checked,()=>change('scale')"));
console.log('PASS 14 instructional beats, exact place values and totals, decimal placement, all unchanged assets/other scenes/parent runtime, JS syntax, 3 lesson lifecycle simulations, pause/back/next/replay/reduced/skip/Escape/visibility/duplicate/fallback, training and timing callback routing.');
