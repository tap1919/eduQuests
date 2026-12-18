const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const aRaw=fs.readFileSync(process.argv[2],'utf8'),bRaw=fs.readFileSync(process.argv[3],'utf8');
const extract=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const a=extract(aRaw),b=extract(bRaw);
assert.deepEqual(b.assets.slice(0,a.assets.length),a.assets);assert.equal(b.assets.length,a.assets.length+11);
for(const k of Object.keys(a))if(!['scenes','assets'].includes(k))assert.deepEqual(a[k],b[k]);
const changed=['one','seals','scribes','heart','ten','precision','archive'];
for(const k of Object.keys(a.scenes)){if(!changed.includes(k))assert.equal(a.scenes[k],b.scenes[k]);else{assert.notEqual(a.scenes[k],b.scenes[k]);assert(b.scenes[k].includes('function createPotAudio'))}
 for(const x of b.scenes[k].matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(x[1].replace(/@@POT_[A-Z_]+@@/g,'false'))}
assert.equal(aRaw.slice(aRaw.indexOf('</script>\n<script>')),bRaw.slice(bRaw.indexOf('</script>\n<script>')));
assert(b.scenes.seals.includes("fallHealth=Math.max(0,fallHealth-1);potCue('impact');"));
assert(b.scenes.scribes.includes("celebrationCount++;potCue('correct');"));for(const k of ['heart','ten','precision'])assert(b.scenes[k].includes('potAudio?.film(true)')&&b.scenes[k].includes('potAudio?.film(false)'));
const src=fs.readFileSync(path.join(__dirname,'audio.js'),'utf8');
async function test(){
 const made=[],listeners={},win={},state={enabled:true,level:75,deny:true};let plays=0;
 class Audio {constructor(src){this.src=src;this.paused=true;this.volume=1;this.currentTime=0;this.calls=0;made.push(this)}play(){this.calls++;plays++;if(state.deny){state.deny=false;return Promise.reject(new Error('autoplay denied'))}this.paused=false;return Promise.resolve()}pause(){this.paused=true}}
 const button={textContent:'',setAttribute(){}};const document={hidden:false,addEventListener(k,f){listeners[k]=f}};
 const sandbox={Audio,document,window:{addEventListener(k,f){win[k]=f}},state,button};const ctx=vm.createContext(sandbox);
 vm.runInContext(src+"\npotAudio=createPotAudio({track:'track',enabled:()=>state.enabled,level:()=>state.level,button,change:v=>state.enabled=v});",ctx);
 const flush=async()=>{await Promise.resolve();await Promise.resolve();await Promise.resolve()};
 await flush();const bg=made[0];assert(bg.paused);assert.equal(bg.calls,1);listeners.click();await flush();assert(!bg.paused);assert.equal(bg.calls,2);assert.equal(bg.volume,.27*.75);
 vm.runInContext("potCue('correct')",ctx);const correct=made[1];assert(!correct.paused);vm.runInContext("potCue('impact')",ctx);assert(correct.paused);const impact=made[6];assert(!impact.paused);
 button.onclick();assert(bg.paused&&impact.paused);const previous=plays;vm.runInContext("potCue('correct')",ctx);assert.equal(plays,previous);
 button.onclick();await flush();assert(!bg.paused);vm.runInContext("potAudio.film(true)",ctx);assert(bg.paused);vm.runInContext("potCue('parchment')",ctx);assert(made[5].paused);vm.runInContext("potAudio.film(false)",ctx);await flush();assert(!bg.paused);
 document.hidden=true;listeners.visibilitychange();assert(bg.paused);document.hidden=false;listeners.visibilitychange();await flush();assert(!bg.paused);
 state.level=0;vm.runInContext("potAudio.sync()",ctx);assert(bg.paused);state.level=50;vm.runInContext("potAudio.sync()",ctx);await flush();assert.equal(bg.volume,.27*.5);
 win.pagehide();assert(bg.paused);listeners.click();await flush();assert(bg.paused);
 console.log('PASS cue routing, 11 appended media assets, unchanged original scenes/assets/runtime, JS parse; autoplay rejection/retry, exclusive cue, mute, film suspension/resume, visibility, volume zero, unload.');
}
test().catch(e=>{console.error(e);process.exitCode=1});
