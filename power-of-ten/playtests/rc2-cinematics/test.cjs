const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3],'utf8');
const data=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const a=data(base),d=data(out);
for(const k of Object.keys(a))if(k!=='scenes')assert.deepEqual(a[k],d[k]);for(const k of Object.keys(a.scenes))assert.equal(a.scenes[k],d.scenes[k]);assert.equal(Object.keys(d.scenes).length,Object.keys(a.scenes).length+3);
const script=out.slice(out.lastIndexOf('<script>')+8,out.lastIndexOf('</script>')),key='eduquests.power-of-ten.campaign.checkpoint.v1';
function el(){return{textContent:'',innerHTML:'',checked:false,hidden:false,disabled:false,src:'',value:'',children:[],style:{setProperty(){}},classList:{toggle(){},remove(){},add(){}},setAttribute(){},removeAttribute(){},focus(){this.focused=true},addEventListener(){},append(...a){this.children.push(...a)},replaceChildren(...a){this.children=a}}}
function boot(map=new Map(),fail=''){
 const els=new Map(),listeners={},id={},fid={};const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 get('gameFrame').contentWindow=id;get('finaleFrame').contentWindow=fid;get('pot-data').textContent=JSON.stringify(d);
 const doc={getElementById:get,createElement:el,body:el(),documentElement:el(),hidden:false,addEventListener(){}};
 const ls={getItem:k=>{if(fail==='read')throw Error();return map.get(k)??null},setItem:(k,v)=>{if(fail==='write')throw Error();map.set(k,v)},removeItem:k=>{if(fail==='write')throw Error();map.delete(k)}};
 const ctx=vm.createContext({document:doc,window:{addEventListener:(k,v)=>listeners[k]=v},matchMedia:()=>({matches:false}),confirm:()=>true,localStorage:ls});
 vm.runInContext(script,ctx);const r=x=>vm.runInContext(x,ctx),post=(data,source=id)=>listeners.message({data,source});
 return{get,r,post,id,fid,map,load:()=>JSON.parse(map.get(key))};
}
const p=boot();const post=(type,extra={})=>p.post({type,...extra});const award={correct:10,independent:8};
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
const victory={type:'pot:boss-finish',victory:true,guardian:true,heroHp:100,bossHp:0,total:16,misses:0,scores:[4,3,3,3,3],asked:[4,3,3,3,3]};p.post(victory);assert.equal(p.r('stage'),'finale');p.post({type:'pot:finale-finish'},p.fid);assert(p.r('complete&&stage==="summary"'));assert.equal(p.load().stage,'summary');
const saved=p.map.get(key);const tmp=boot(p.map);tmp.get('temporary-play').onclick();tmp.post({type:'pot:arrival'});tmp.get('restart').onclick();assert.equal(p.map.get(key),saved);assert(tmp.r('tempPlay'));
const reset=boot();for(const e of [{type:'pot:arrival'},{type:'pot:chapter-one-done',restored:7,shards:140,discovered:true,read:true,practiced:false},{type:'pot:gate-ready',...award},{type:'pot:enter-hall'},{type:'pot:scribe-mastered',...award},{type:'pot:finish-expedition'}])reset.post(e);assert(reset.r('pendingBridge!==null'));const stale=reset.r('pendingBridge.token');reset.get('restart').onclick();assert(reset.r("stage==='opening'&&pendingBridge===null&&!scribe"));reset.post({type:'pot:bridge-finish',bridge:'bridge-scribes',token:stale});assert(reset.r("stage==='opening'"));
const corrupt=boot(new Map([[key,'{broken']]));assert(corrupt.r('resumePending&&ioFailed'));corrupt.get('temporary-play').onclick();assert(corrupt.r('stage==="opening"'));
const writefail=boot(new Map(),'write');assert(writefail.r('stage==="opening"&&ioFailed'));writefail.post({type:'pot:arrival'});assert(writefail.r('stage==="one"&&ioFailed'));
// Run actual scene script in a controlled DOM and animation clock; check state changes, not elapsed sleeps.
function scene(k,red=false,mute=false){
 const els=new Map(),listeners={},win={},mq={},messages=[],frames=new Map(),audios=[];let id=0;
 const get=n=>{if(!els.has(n))els.set(n,el());return els.get(n)};
 class Audio{constructor(src){this.src=src;this.paused=true;this.currentTime=0;audios.push(this)}play(){this.paused=false;return Promise.resolve()}pause(){this.paused=true}}
 const doc={getElementById:get,createElement:el,hidden:false,addEventListener(k,f){listeners[k]=f}};
 const window={addEventListener(k,f){win[k]=f}},parent={postMessage:m=>messages.push(m)};
 const c=vm.createContext({document:doc,window,parent,Audio,matchMedia:()=>({matches:false,addEventListener(k,f){mq[k]=f}}),requestAnimationFrame:f=>{frames.set(++id,f);return id},cancelAnimationFrame:i=>frames.delete(i)});
 const h=d.scenes[k].replace(/@@POTASSET_(\d+)@@/g,(_,i)=>'asset-'+i).replaceAll('@@POT_REDUCE@@',String(red)).replaceAll('@@POT_MUSIC@@',String(!mute)).replaceAll('@@POT_VOLUME@@','75').replaceAll('@@POT_BRIDGE_TOKEN@@','17');
 vm.runInContext(h.match(/<script>([\s\S]*?)<\/script>/)[1],c);
 const r=x=>vm.runInContext(x,c);let time=0;const advance=ms=>{for(let i=0;i<ms/50;i++){time+=50;const next=[...frames.values()];frames.clear();next.forEach(f=>f(time))}};
 return{r,get,advance,frames,messages,audios,doc,listeners,mq,win};
}
for(const k of ['bridge-scribes','bridge-heart','bridge-ten']){
 let s=scene(k);assert(s.r("state==='playing'&&beat===0"));assert.equal(s.get('sparks').children.length,24);s.advance(4000);assert(s.r('beat===1'));s.get('pause').onclick();let elapsed=s.r('elapsed');s.advance(500);assert.equal(s.r('elapsed'),elapsed);assert(s.audios.every(x=>x.paused));s.get('pause').onclick();s.advance(4000);assert(s.r('beat===2'));s.advance(5000);assert(s.r("state==='ready'&&elapsed===DURATION"));assert(s.audios.every(x=>x.paused));assert.equal(s.get('destination').style.opacity,1);assert(s.get('continue').focused);
 s.get('replay').onclick();assert(s.r("state==='playing'&&elapsed===0"));s.get('continue').onclick();s.get('continue').onclick();assert.equal(s.messages.length,1);assert.equal(s.messages[0].token,17);assert.equal(s.messages[0].bridge,k);assert(s.audios.every(x=>x.paused));assert.equal(s.frames.size,0);
 s=scene(k,true,true);assert(s.r("state==='ready'&&reduced"));assert.equal(s.get('destination').style.opacity,1);assert.equal(s.frames.size,0);s.get('continue').onclick();assert.equal(s.messages[0].music,false);assert.equal(s.messages[0].reduced,true);
 s=scene(k);s.get('sound').onclick();assert(s.audios.every(x=>x.paused));s.doc.hidden=true;s.listeners.visibilitychange();assert(s.r("state==='paused'"));s.doc.hidden=false;s.get('pause').onclick();s.mq.change({matches:true});assert(s.r("state==='ready'"));assert(s.audios.every(x=>x.paused));
}
console.log('PASS: exact prior asset table and all original scenes; three bridges with guarded transition, wrong source/token and duplicate rejection, destination save/reload, boss/finale, temporary play and storage; actual scene VM timeline, pause, replay, skip, mute, reduced motion, cleanup.');
