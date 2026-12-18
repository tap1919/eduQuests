const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),path=require('path');
const base=fs.readFileSync(process.argv[2],'utf8'),out=fs.readFileSync(process.argv[3],'utf8');
const data=s=>JSON.parse(s.match(/<script id="pot-data" type="application\/json">([\s\S]*?)<\/script>/)[1]);const a=data(base),b=data(out);
const target=['one','heart','ten','precision','scribes','seals','archive'];
for(const key of Object.keys(a))if(key!=='scenes')assert.deepEqual(a[key],b[key]);
for(const key of Object.keys(a.scenes)){if(!target.includes(key))assert.equal(a.scenes[key],b.scenes[key]);else assert.notEqual(a.scenes[key],b.scenes[key]);for(const script of b.scenes[key].matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(script[1].replaceAll('@@POT_REDUCE@@','false').replaceAll('@@POT_MUSIC@@','true').replaceAll('@@POT_VOLUME@@','75').replace(/@@POT_[A-Z_]+@@/g,'false'))}
assert.equal(base.slice(base.indexOf('</script>\n<script>')),out.slice(out.indexOf('</script>\n<script>')));
let modelCount=0;
for(const key of target.slice(0,5)){const h=b.scenes[key];assert(h.includes('function livingReveal('));assert(h.includes('@@POTASSET_11@@'));assert(h.includes('@@POTASSET_12@@'));assert(h.includes('@@POTASSET_13@@'));modelCount++}
for(const k of ['seals','archive']){assert(b.scenes[k].includes("goto(0);if(!replay&&history[id]?.opened)activateArtifact()"));assert(b.scenes[k].includes("complete=false;goto(0);activateArtifact()"))}
assert(b.scenes.heart.includes('if(autoFilm===true)openFilm()'));assert(b.scenes.scribes.includes('if(lsScribeFresh)'));assert(b.scenes.one.includes("()=>change('scroll')"));
const src=fs.readFileSync(path.join(__dirname,'reveal.js'),'utf8');
function harness(reduce=false,osReduce=false){
 let last,elapsed,focus,clears=0,calls=0;const motion={matches:osReduce,addEventListener(k,f){this.change=f},removeEventListener(){this.change=null}};const body={appendChild(n){last=n}};
 function el(tag){return {tag,children:[],attrs:{},classes:[],classList:{add(v){this.owner.classes.push(v)},owner:null},setAttribute(k,v){this.attrs[k]=v},append(...xs){this.children.push(...xs)},focus(){focus=this},addEventListener(k,f){this[k]=f},showModal(){this.open=true},close(){this.open=false},remove(){this.removed=true}}}
 const document={createElement(tag){let n=el(tag);n.classList.owner=n;return n},body,addEventListener(k,f){this[k]=f},removeEventListener(k){this[k]=null},hidden:false};
 const c=vm.createContext({document,matchMedia:()=>motion,setTimeout(f){elapsed=f;return 1},clearTimeout(){clears++},next:()=>calls++});
 vm.runInContext(src,c);const open=()=>vm.runInContext("livingReveal('Scroll of Position','seal',next,"+reduce+")",c);
 open();const d=last,[skip,read]=d.children[3].children;assert(d.open);assert.equal(d.attrs['aria-labelledby'],'ls-title');
 return {open,d,skip,read,document,motion,tick:()=>elapsed?.(),count:()=>calls,focused:()=>focus,clears:()=>clears,last:()=>last};
}
let h=harness();assert(h.read.disabled);assert.equal(h.focused(),h.skip);h.open();assert.equal(h.last(),h.d);h.tick();assert(!h.read.disabled);assert(h.skip.hidden);assert.equal(h.focused(),h.read);h.read.onclick();h.read.onclick();assert.equal(h.count(),1);assert(h.d.removed);assert.equal(h.document.visibilitychange,null);assert.equal(h.motion.change,null);h.open();assert.notEqual(h.last(),h.d);
h=harness();h.skip.onclick();assert(!h.read.disabled);h.read.onclick();assert.equal(h.count(),1);
h=harness(true);assert(!h.read.disabled);assert(h.d.classes.includes('ls-static'));h.read.onclick();assert.equal(h.count(),1);
h=harness(false,true);assert(!h.read.disabled);h.read.onclick();assert.equal(h.count(),1);
h=harness();h.motion.change({matches:true});assert(!h.read.disabled);h.d.cancel({preventDefault(){}});assert.equal(h.count(),1);
h=harness();h.document.hidden=true;h.document.visibilitychange();assert(!h.read.disabled);h.read.onclick();assert.equal(h.count(),1);
h=harness();h.d.cancel({preventDefault(){}});h.tick();assert.equal(h.count(),1);
let calls=0;let c=vm.createContext({document:{},next:()=>calls++});vm.runInContext(src+"\nlivingReveal('x','y',next,false)",c);assert.equal(calls,1);
console.log('PASS seven scene patches, all assets and outer runtime identical, all scenes parse; eight modal lifecycle scenarios, film ordering/fresh discovery/native review route checks.');
