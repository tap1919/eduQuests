'use strict';
const RULES=Object.freeze({hero:100,boss:160,hit:10,counter:20,skills:5,perSkill:4,mastery:3});
const SKILLS=['Place value','Standard form','Expanded form','Powers of ten & zeros','Rounding'];
const shuffle=(a,random=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function normalize(v){v=String(v).trim();if(!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?|\.\d+)$/.test(v))return null;let [a,b='']=v.replaceAll(',','').split('.');a=a.replace(/^0+/,'')||'0';b=b.replace(/0+$/,'');return a+(b?'.'+b:'')}
function valid(q,v){return q.options?q.options.includes(v):normalize(v)!==null}
function correct(q,v){return q.options?v===q.answer:normalize(v)!==null&&normalize(v)===normalize(q.answer)}
function createPool(bank,random=Math.random){
 const all=SKILLS.map((_,i)=>bank.filter(q=>q.skill===i)), queues=all.map(a=>shuffle(a,random)),last=Array(5).fill(null);
 return{draw(i){if(!queues[i].length){queues[i]=shuffle(all[i],random);if(queues[i].at(-1).id===last[i]){const v=queues[i].pop();queues[i].unshift(v)}}const q=queues[i].pop();last[i]=q.id;return q},remaining(){return queues.map(q=>q.length)}}
}
function createBattle(pool,random=Math.random){
 let order=Array.from({length:4},()=>shuffle([0,1,2,3,4],random)).flat(),index=0;
 const s={hero:RULES.hero,boss:RULES.boss,phase:1,status:'battle',hits:0,misses:0,scores:[0,0,0,0,0],asked:[0,0,0,0,0],log:[],q:null,locked:false,hints:0};
 const next=()=>{if(s.status!=='battle'||!s.locked&&s.q)return false;s.q=pool.draw(order[index++]);s.locked=false;s.hints=0;return true};
 next();
 return{state:s,hint(){if(s.status==='battle'&&!s.locked)s.hints=Math.min(2,s.hints+1);return s.hints},attack(v){
  if(s.status!=='battle'||s.locked||!valid(s.q,v))return null;s.locked=true;const q=s.q,ok=correct(q,v),oldPhase=s.phase;
  s.asked[q.skill]++;s.log.push({q,submitted:v,correct:ok,hints:s.hints});
  if(ok){s.hits++;s.scores[q.skill]++;s.boss=Math.max(0,s.boss-RULES.hit)}else{s.misses++;s.hero=Math.max(0,s.hero-RULES.counter)}
  s.phase=s.boss<=50?3:s.boss<=100?2:1;
  if(!s.boss)s.status='victory';else if(!s.hero)s.status='defeat';
  return{ok,oldPhase,phase:s.phase,status:s.status,damage:ok?RULES.hit:RULES.counter,guardian:s.status==='victory'&&s.scores.every(n=>n>=RULES.mastery)};
 },next}
}
