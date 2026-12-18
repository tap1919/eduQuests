const fs=require('fs'),vm=require('vm'),assert=require('assert');
const read=n=>fs.readFileSync('../'+n,'utf8');
const base=read('Power_of_Ten_Complete_Campaign_Playtest_v0.9.html'),rc=read('Power_of_Ten_The_Lost_Civilization_v1.0_RC1.html');
const payload=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]),a=payload(base),d=payload(rc);
for(const k of Object.keys(a.scenes))if(!["seals","archive","gate","scribes"].includes(k))assert.equal(a.scenes[k],d.scenes[k]);assert(d.scenes.seals.includes("music:musicPreference,volume:inheritedVolume"));assert(d.scenes.gate.includes("music:!$('mute').checked"));assert(d.scenes.archive.includes("Optional device voice"));assert(d.scenes.scribes.includes("type:'pot:finish-expedition',reduced:reduced.checked"));const used=new Set(Object.values(d.scenes).flatMap(s=>[...s.matchAll(/@@POTASSET_(\d+)@@/g)].map(m=>+m[1])));for(const [k,v] of Object.entries(d))if(Number.isInteger(v))used.add(v);
for(let i=0;i<d.assets.length;i++)assert.equal(d.assets[i],used.has(i)?a.assets[i]:'');
const script=rc.match(/<script>([\s\S]*?)<\/script>/)[1],key='eduquests.power-of-ten.campaign.checkpoint.v1';
function el(){return{textContent:'',innerHTML:'',checked:false,hidden:false,disabled:false,src:'',value:'',children:[],style:{setProperty(){}},classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){},addEventListener(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a}}}
function boot(map=new Map(),failure='',confirmed=true){
 const els=new Map(),listeners={},id={},fid={};const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 get('gameFrame').contentWindow=id;get('finaleFrame').contentWindow=fid;get('pot-data').textContent=JSON.stringify(d);
 const doc={getElementById:get,createElement:el,body:el(),documentElement:el(),hidden:false,addEventListener(){}};
 const ls={getItem:k=>{if(failure==='read')throw Error();return map.get(k)??null},setItem:(k,v)=>{if(failure==='write')throw Error();map.set(k,v)},removeItem:k=>{if(failure==='write')throw Error();map.delete(k)}};
 const c=vm.createContext({document:doc,window:{addEventListener:(k,v)=>listeners[k]=v},matchMedia:()=>({matches:false}),confirm:()=>confirmed,localStorage:ls});
 vm.runInContext(script,c);const r=x=>vm.runInContext(x,c),post=(data,source=id)=>listeners.message({data,source});
 return{get,r,post,id,fid,map,load:()=>JSON.parse(map.get(key))};
}
const p=boot();const post=(type,extra={})=>p.post({type,...extra});
assert.equal(p.load().stage,'opening');post('pot:arrival',{music:false,volume:35,reduced:true});assert.equal(p.load().stage,'one');
post('pot:chapter-one-done',{restored:2,shards:40,discovered:true,read:true,practiced:true});assert.equal(p.load().stage,'one');
post('pot:chapter-one-done',{restored:7,shards:140,discovered:true,read:true,practiced:true});assert.equal(p.load().stage,'seals');
post('pot:gate-ready',{correct:10,independent:7});assert.equal(p.load().stage,'seals');post('pot:gate-ready',{correct:10,independent:8});assert.equal(p.load().stage,'gate');
const reload=boot(p.map);assert(reload.r('resumePending'));reload.get('resume-save').onclick();assert(reload.r("stage==='gate'&&!music&&volume===35&&reduced"));
reload.post({type:'pot:enter-hall'});assert.equal(reload.load().stage,'scribes');
reload.post({type:'pot:scribe-mastered',correct:10,independent:8});assert.equal(reload.load().stage,'heart');
const r2=boot(p.map);r2.get('resume-save').onclick();assert(r2.r("stage==='heart'&&scribe.independent===8"));
for(const [award,finish,next] of [['pot:heart-mastered','pot:heart-finish','ten'],['pot:ten-mastered','pot:ten-finish','precision'],['pot:precision-mastered','pot:precision-finish','boss']]){r2.post({type:award,correct:9,independent:8});assert.equal(r2.load().stage,next);r2.post({type:finish});assert(r2.r("stage==='"+next+"'"))}
const victory={type:'pot:boss-finish',victory:true,guardian:true,heroHp:100,bossHp:0,total:16,misses:0,scores:[4,3,3,3,3],asked:[4,3,3,3,3]};
r2.post({...victory,heroHp:0});assert.equal(r2.load().stage,'boss');r2.post(victory,{});assert.equal(r2.load().stage,'boss');r2.post(victory);assert.equal(r2.load().stage,'finale');
const r3=boot(p.map);r3.get('resume-save').onclick();assert(r3.r("stage==='finale'&&boss.guardian&&!complete"));r3.post({type:'pot:finale-finish'});assert.equal(r3.load().stage,'finale');r3.post({type:'pot:finale-finish'},r3.fid);assert.equal(r3.load().stage,'summary');assert(r3.load().complete);
const r4=boot(p.map);r4.get('resume-save').onclick();assert(r4.r("stage==='summary'&&complete&&boss.guardian"));r4.get('back').onclick();assert(r4.r("stage==='boss'&&frameStage==='boss'"));const loser={...victory,guardian:false,scores:[2,4,4,3,3],asked:[4,4,4,4,4],misses:4,heroHp:20};r4.post(loser);assert(r4.r('boss.guardian'));r4.post({type:'pot:finale-finish'},r4.fid);assert.equal(r4.load().stage,'summary');r4.get('replay-finale').onclick();assert.equal(r4.load().stage,'summary');r4.post({type:'pot:finale-finish'},r4.fid);
const saved=p.map.get(key);const tmp=boot(p.map);tmp.get('temporary-play').onclick();tmp.post({type:'pot:arrival'});tmp.get('restart').onclick();assert.equal(p.map.get(key),saved);assert(tmp.r('tempPlay'));
const corrupt=new Map([[key,'{broken']]);const bad=boot(corrupt);assert(bad.r('resumePending&&ioFailed'));bad.get('temporary-play').onclick();assert.equal(corrupt.get(key),'{broken');
const writefail=boot(new Map(),'write');assert(writefail.r("stage==='opening'&&ioFailed"));writefail.post({type:'pot:arrival'});assert(writefail.r("stage==='one'&&ioFailed"));
const readfail=boot(new Map(),'read');assert(readfail.r('resumePending&&ioFailed'));readfail.get('temporary-play').onclick();assert(readfail.r("stage==='opening'&&tempPlay"));
for(const mutate of [x=>x.schemaVersion=2,x=>x.stage='finale',x=>x.stage='fake',x=>x.settings.volume=999,x=>x.progress.oneResult=null,x=>x.progress.boss.guardian=false,x=>x.progress.boss.misses=5]){let x=JSON.parse(saved);mutate(x);if(x.stage==='finale'&&x.complete)continue;const b=boot(new Map([[key,JSON.stringify(x)]]));assert(b.r('ioFailed&&resumePending'))}
p.map.set('unrelated','untouched');const reset=boot(p.map);reset.get('replace-save').onclick();assert.equal(reset.load().stage,'opening');assert.equal(p.map.get('unrelated'),'untouched');assert.equal(reset.load().progress.boss,null);
const cancel=boot(p.map,'',false);const before=p.map.get(key);cancel.get('replace-save').onclick();assert.equal(p.map.get(key),before);assert(cancel.r('resumePending'));
console.log('PASS RC exact assets and scenes, all chapter gates, award checkpoint, reload during gate and finale, completed summary reload, valid/invalid/source message, best Guardian preserved, temporary play protects record, malformed/version-invalid saves, blocked read/write, reset/cancel and unrelated storage isolation');
