const fs=require('fs'),vm=require('vm'),assert=require('assert');
const raw=fs.readFileSync('../Power_of_Ten_Complete_Campaign_Playtest_v0.8.html','utf8'),data=JSON.parse(raw.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]),html=data.scenes.one.replace(/@@POTASSET_(\d+)@@/g,(_,i)=>data.assets[+i]).replaceAll('@@POT_MUSIC@@','true').replaceAll('@@POT_REDUCE@@','true').replaceAll('@@POT_VOLUME@@','50');
const elements=new Map(),sent=[];
function make(){return {textContent:'',innerHTML:'',value:'',checked:false,disabled:false,style:{},classList:{toggle(){},add(){},remove(){}},focus(){},setAttribute(){},querySelector(){return make()},pause(){},play(){return Promise.resolve()}}}
function get(id){if(!elements.has(id))elements.set(id,make());return elements.get(id)}
const doc={getElementById:get,querySelectorAll:()=>[],querySelector:()=>make(),body:make(),hidden:false,addEventListener(){}};
const ctx=vm.createContext({document:doc,window:{},parent:{postMessage:x=>sent.push(x)},matchMedia:()=>({matches:true,addEventListener(){}}),requestAnimationFrame:()=>1,confirm:()=>true,console});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
const r=s=>vm.runInContext(s,ctx);
get('next').onclick();get('next').onclick();assert(r("page==='scale'"));r("moved=true;value='50';checkScale()");assert(r('restored===1'));get('next').onclick();get('back').onclick();assert(r("page==='code'"));r('tiles=[2,4,6];checkCode()');get('next').onclick();assert(r("page==='systems'&&restored===2"));
const answers=[['4','Tens','40'],['6 + 200 + 40'],['4','0','0','5','0','8'],['40 + 2 + .06'],['307.05','0.05']];
for(let i=0;i<5;i++){r("mechanismValues=['wrong'];checkSystem();checkSystem();checkSystem()");assert.equal(r('restored'),i+2);r('mechanismValues='+JSON.stringify(answers[i])+';checkSystem();checkSystem()');assert.equal(r('restored'),i+3);assert.equal(r('shards'),(i+3)*20);if(i===2){r('openScroll()');get('back').onclick();assert(r("page==='systems'&&mechanismDone"));}get('next').onclick()}
assert(r("page==='done'&&restored===7&&shards===140"));get('continue-expedition').onclick();assert.equal(sent.length,1);fs.writeFileSync('/tmp/pot-ch1.json',JSON.stringify(sent[0]));r('restart()');assert(r("page==='intro'&&restored===0&&mechanismIndex===0"));console.log('PASS Awakening: seven mechanisms, independent term/value oracle, three wrong attempts without damage, duplicate check protection, scroll return, 140 shards, completion payload and restart.');
