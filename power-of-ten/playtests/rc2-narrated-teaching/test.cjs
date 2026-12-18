const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3],'utf8');
const data=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]),a=data(base),b=data(out);
assert.equal(b.assets.length,a.assets.length+3);assert.deepEqual(a.assets,b.assets.slice(0,a.assets.length));
for(const k of Object.keys(a))if(k!=='scenes'&&k!=='assets')assert.deepEqual(a[k],b[k]);
const ids={one:99,seals:100,scribes:101},names=['TEN_Explains_Place_Value.mp4','TEN_Explains_Falling_Seals.mp4','TEN_Explains_Number_Words.mp4'];
assert.deepEqual(Object.keys(a.scenes),Object.keys(b.scenes));
for(const k in a.scenes)if(!(k in ids))assert.equal(a.scenes[k],b.scenes[k]);
assert.equal(base.slice(base.lastIndexOf('<script>')),out.slice(out.lastIndexOf('<script>')));
for(const [k,i] of Object.entries(ids)){
 assert.deepEqual(Buffer.from(b.assets[i].split(',')[1],'base64'),fs.readFileSync(path.join(__dirname,names[i-99])));
 const raw=b.scenes[k].match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(raw.replaceAll('@@POT_REDUCE@@','false').replaceAll('@@POT_MUSIC@@','true').replaceAll('@@POT_VOLUME@@','75'));
 const helper=raw.slice(raw.indexOf('const TA_FILM='),raw.indexOf('function openTeachingOnce('));
 let dialog,elems={},completed=0,txt=0,paused=0,played=0,focus=0,events=[],listeners={};
 const elem=()=>({setAttribute(){},removeAttribute(){},focus(){focus++},addEventListener(n,f){this[n]=f},pause(){paused++},play(){played++;return Promise.resolve()},load(){},close(){},remove(){this.removed=true}});
 const doc={activeElement:elem(),hidden:false,body:{appendChild(){}},createElement(){dialog=elem();dialog.showModal=()=>{};dialog.querySelector=id=>elems[id]??=elem();return dialog},addEventListener(n,f){listeners[n]=f},removeEventListener(n){delete listeners[n]}};
 const c=vm.createContext({document:doc,TA_SPEC:{title:'TEN'},taActive:false,taOpened:false,musicEnabled:true,musicPreference:true,musicLevel:{value:75},inheritedVolume:75,matchMedia:()=>({matches:false}),openTeachingText:(r,d,h)=>{txt++;assert.equal(r,true);d?.()},done:()=>completed++,hook:v=>events.push(v)});
 vm.runInContext(helper,c);const run=s=>vm.runInContext(s,c);
 run('openTeaching(false,done,hook)');assert.equal(completed,0);assert.equal(played,1);assert.equal(elems['#ta-film-player'].volume,.75);assert.equal(elems['#ta-film-player'].muted,false);assert.deepEqual(events,[true]);
 run('openTeaching(false,done,hook)');assert.equal(played,1);
 doc.hidden=true;listeners.visibilitychange();assert.equal(paused,1);doc.hidden=false;
 elems['#ta-film-player'].ended();assert.match(elems['#ta-film-status'].textContent,/complete/);assert.equal(completed,0);
 elems['#ta-film-close'].onclick();elems['#ta-film-close'].onclick();assert.equal(completed,1);assert.deepEqual(events,[true,false]);assert(!listeners.visibilitychange);assert(dialog.removed);
 elems={};run('openTeaching(true,done,hook)');assert.equal(played,1);elems['#ta-film-text'].onclick();assert.equal(txt,1);assert.equal(completed,2);
 elems={};run('musicEnabled=false;musicPreference=false;openTeaching(false,done,hook)');assert.equal(elems['#ta-film-player'].muted,true);assert.equal(played,1);dialog.cancel({preventDefault(){}});assert.equal(completed,3);
 assert(raw.includes('function openTeachingText('));assert(raw.includes('function openTeachingOnce('));
}
const prev=JSON.parse(fs.readFileSync(process.argv[4],'utf8').match(/<script id="preview-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
for(const [k,i] of Object.entries({...ids,heart:56,ten:57,precision:58})){assert.equal(prev.assets[i],b.assets[i]);assert(prev.scenes[k].includes('<video controls'));assert(prev.scenes[k].includes('@@POTASSET_'+i+'@@'))}
console.log('PASS three exact embedded MP4s, six-film preview, old assets/untouched scenes/parent JS, hydrated JS syntax, film controls/settings/visibility/read alternative/duplicate guard/Escape; completion callback exactly once.')
