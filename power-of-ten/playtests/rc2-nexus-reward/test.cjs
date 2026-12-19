const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3],'utf8');
const data=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const a=data(base),d=data(out);
for(const k of Object.keys(a))if(k!=='assets')assert.deepEqual(a[k],d[k]);assert.deepEqual(a.assets,d.assets.slice(0,102));assert.equal(d.assets.length,104);assert.equal(Object.keys(d.scenes).length,Object.keys(a.scenes).length);
const script=out.slice(out.lastIndexOf('<script>')+8,out.lastIndexOf('</script>')),key='eduquests.power-of-ten.campaign.checkpoint.v1';
function el(){return{textContent:'',innerHTML:'',checked:false,hidden:false,disabled:false,src:'',value:'',open:false,play(){return Promise.resolve()},pause(){},showModal(){this.open=true},close(){this.open=false},children:[],style:{setProperty(){}},classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){this.focused=true},addEventListener(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a}}}
function boot(map=new Map(),fail=''){
 const els=new Map(),listeners={},id={},fid={};let printed=0;const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 get('gameFrame').contentWindow=id;get('finaleFrame').contentWindow=fid;get('pot-data').textContent=JSON.stringify(d);
 const doc={getElementById:get,createElement:el,body:el(),documentElement:el(),hidden:false,addEventListener(){}};
 const ls={getItem:k=>{if(fail==='read')throw Error();return map.get(k)??null},setItem:(k,v)=>{if(fail==='write')throw Error();map.set(k,v)},removeItem:k=>{if(fail==='write')throw Error();map.delete(k)}};
 const ctx=vm.createContext({document:doc,window:{addEventListener:(k,v)=>listeners[k]=v,print(){printed++}},matchMedia:()=>({matches:false}),confirm:()=>true,localStorage:ls});
 vm.runInContext(script,ctx);const r=x=>vm.runInContext(x,ctx),post=(data,source=id)=>listeners.message({data,source});
 return{get,r,post,id,fid,map,printed:()=>printed,afterPrint:()=>listeners.afterprint(),load:()=>JSON.parse(map.get(key))};
}
const p=boot();assert(!p.r('nexusEligible()'));p.get('nexus-print-now').onclick();p.get('nexus-replay').onclick();assert.equal(p.printed(),0);assert(!p.get('nexus-reveal').open);const post=(type,extra={})=>p.post({type,...extra});const award={correct:10,independent:8};
post('pot:arrival',{music:false,volume:35,reduced:true});post('pot:chapter-one-done',{restored:7,shards:140,discovered:true,read:true,practiced:true});post('pot:gate-ready',award);post('pot:enter-hall');
assert.equal(p.load().stage,'scribes');post('pot:finish-expedition');assert(p.r("stage==='scribes'&&!pendingBridge"));
for(const [from,to,id,awardMsg,finishMsg,nextAward] of [['scribes','heart','bridge-scribes','pot:scribe-mastered','pot:finish-expedition','pot:heart-mastered'],['heart','ten','bridge-heart','pot:heart-mastered','pot:heart-finish','pot:ten-mastered'],['ten','precision','bridge-ten','pot:ten-mastered','pot:ten-finish','pot:precision-mastered']]){
 post(awardMsg,award);assert.equal(p.load().stage,to);post(finishMsg);assert.equal(p.r("stage"),to);assert.equal(p.r('pendingBridge.key'),id);assert.equal(p.r('frameStage'),id);assert(!p.get('gameFrame').srcdoc.includes('@@POT'));
 const token=p.r('pendingBridge.token'),stored=p.load();assert.equal(stored.stage,to);
 // Attempt duplicate finish, wrong origin/token, spoofed next mastery while bridge is showing.
 post(finishMsg);p.post({type:'pot:bridge-finish',bridge:id,token},{});post('pot:bridge-finish',{bridge:id,token:token+1});post('pot:bridge-finish',{bridge:'wrong',token});post(nextAward,award);assert.equal(p.r('pendingBridge.key'),id);assert.deepEqual(p.load(),stored);
 const reload=boot(new Map(p.map));assert(reload.r('resumePending'));reload.get('resume-save').onclick();assert.equal(reload.r('stage'),to);assert.equal(reload.r('frameStage'),to);assert(reload.r('pendingBridge===null'));assert.deepEqual(reload.load().progress,stored.progress);
 post('pot:bridge-finish',{bridge:id,token,reduced:true,music:false,volume:35});assert.equal(p.r('frameStage'),to);assert(p.r('pendingBridge===null'));assert.equal(p.load().stage,to);assert.deepEqual(p.load().progress,stored.progress);
 post('pot:bridge-finish',{bridge:id,token});assert.equal(p.r('frameStage'),to);
}
post('pot:precision-mastered',award);post('pot:precision-finish');assert.equal(p.r('stage'),'boss');
const victory={type:'pot:boss-finish',victory:true,guardian:true,heroHp:100,bossHp:0,total:16,misses:0,scores:[4,3,3,3,3],asked:[4,3,3,3,3]};p.post({...victory,bossHp:20});assert.equal(p.r('stage'),'boss');p.post(victory);assert.equal(p.r('stage'),'finale');assert(!p.r('nexusEligible()'));p.post({type:'pot:finale-finish'},{});assert(!p.r('nexusEligible()'));p.post({type:'pot:finale-finish'},p.fid);assert(p.r('complete&&stage==="summary"'));assert.equal(p.load().stage,'summary');
const saved=p.map.get(key);const tmp=boot(p.map);tmp.get('temporary-play').onclick();tmp.post({type:'pot:arrival'});tmp.get('restart').onclick();assert.equal(p.map.get(key),saved);assert(tmp.r('tempPlay'));
const reset=boot();for(const e of [{type:'pot:arrival'},{type:'pot:chapter-one-done',restored:7,shards:140,discovered:true,read:true,practiced:false},{type:'pot:gate-ready',...award},{type:'pot:enter-hall'},{type:'pot:scribe-mastered',...award},{type:'pot:finish-expedition'}])reset.post(e);assert(reset.r('pendingBridge!==null'));const stale=reset.r('pendingBridge.token');reset.get('restart').onclick();assert(reset.r("stage==='opening'&&pendingBridge===null&&!scribe"));reset.post({type:'pot:bridge-finish',bridge:'bridge-scribes',token:stale});assert(reset.r("stage==='opening'"));
const corrupt=boot(new Map([[key,'{broken']]));assert(corrupt.r('resumePending&&ioFailed'));corrupt.get('temporary-play').onclick();assert(corrupt.r('stage==="opening"'));
const writefail=boot(new Map(),'write');assert(writefail.r('stage==="opening"&&ioFailed'));writefail.post({type:'pot:arrival'});assert(writefail.r('stage==="one"&&ioFailed'));

// Reward is derived, not separately persisted, and a completed resume does not replay automatically.
assert(p.r('nexusEligible()'));assert(p.get('nexus-reveal').open);assert.equal(p.get('nexus-art').src,d.assets[102]);assert.equal(p.get('nexus-flying-crystal').src,d.assets[103]);assert(p.get('nexus-honor').textContent.includes('Guardian'));
p.get('nexus-demo').onclick();assert.equal(p.get('nexus-blast').hidden,false);
p.get('nexus-close').onclick();assert(!p.get('nexus-reveal').open);p.get('nexus-replay').onclick();assert(p.get('nexus-reveal').open);p.get('nexus-close').onclick();
p.get('nexus-print').onclick();p.get('nexus-name').value='<Sample Student>';p.get('nexus-print-now').onclick();assert.equal(p.printed(),1);assert.equal(p.get('nexus-cert-name').textContent,'<Sample Student>');assert.match(p.get('nexus-cert-title').textContent,/Guardian/);assert.equal(p.get('nexus-name').value,'');assert(!p.map.get(key).includes('Sample Student'));assert.equal(p.map.get(key),saved);p.afterPrint();assert.equal(p.get('nexus-cert-name').textContent,'Explorer');
const again=boot(new Map(p.map));again.get('resume-save').onclick();assert(again.r('nexusEligible()'));assert(!again.get('nexus-reveal').open);again.get('nexus-replay').onclick();assert(again.get('nexus-reveal').open);
again.get('nexus-close').onclick();again.get('restart').onclick();assert(!again.r('nexusEligible()'));again.get('nexus-print-now').onclick();assert.equal(again.printed(),0);
const vOnly=JSON.parse(saved);vOnly.progress.boss={scores:[2,4,4,3,3],asked:[4,4,4,4,4],total:16,misses:4,guardian:false};const v=boot(new Map([[key,JSON.stringify(vOnly)]]));v.get('resume-save').onclick();assert(v.r('nexusEligible()'));v.get('nexus-print-now').onclick();assert.match(v.get('nexus-cert-title').textContent,/Completion/);assert(!v.get('nexus-honor').textContent.includes('mastery demonstrated'));assert.equal(v.printed(),1);
const preview=fs.readFileSync(process.argv[4],'utf8');new vm.Script(preview.slice(preview.lastIndexOf('<script>')+8,preview.lastIndexOf('</script>')));assert(preview.includes('SAMPLE — Guardian of Ten'));assert(preview.includes('no actual progress or award is saved'));
console.log('PASS existing scenes/media preserved; full campaign gate/bridge/valid boss and finale route; reward locked before completion, valid victory and Guardian distinct, repeat/reload/reset/temp/invalid messages, print name not saved, standalone sample syntax.');
