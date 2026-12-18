// Scene-local cinematic timeline. Never grants mastery or modifies a question.
const SPEC=@@SPEC@@,TOKEN=@@POT_BRIDGE_TOKEN@@,DURATION=11400;
const $=id=>document.getElementById(id),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let reduced=@@POT_REDUCE@@||motion.matches,music=@@POT_MUSIC@@,volume=@@POT_VOLUME@@;
let state='playing',elapsed=0,last=null,raf=0,beat=-1,exited=false,audioGeneration=0;
const bg=typeof Audio==='function'?new Audio(SPEC.music):null,restoration=typeof Audio==='function'?new Audio('@@POTASSET_95@@'):null,arrival=typeof Audio==='function'?new Audio('@@POTASSET_96@@'):null;
if(bg){bg.loop=true;bg.preload='auto'}if(restoration)restoration.preload='auto';if(arrival)arrival.preload='auto';
const particles=Array.from({length:24},(_,i)=>{const n=document.createElement('i');n.className='spark';n.style.left='50%';n.style.top='46%';$('sparks').append(n);return n});
function safePlay(a){if(!a||!music||volume===0||state!=='playing'||document.hidden)return;const ticket=audioGeneration;try{Promise.resolve(a.play()).then(()=>{if(ticket!==audioGeneration&&(!music||state!=='playing'||document.hidden))a.pause()}).catch(()=>{})}catch{}}
function audioStart(){if(!bg)return;bg.volume=.23*volume/100;if(bg.paused)safePlay(bg)}
function stopAudio(reset=false){audioGeneration++;for(const a of [bg,restoration,arrival])if(a){a.pause();if(reset)try{a.currentTime=0}catch{}}}
function cue(a){if(!a)return;for(const other of [restoration,arrival])if(other){other.pause();try{other.currentTime=0}catch{}}a.volume=.52*volume/100;safePlay(a)}
function stopFrame(){if(raf)cancelAnimationFrame(raf);raf=0;last=null}
function label(){ $('reduce').checked=reduced;$('sound').textContent=music?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(music));$('pause').hidden=state==='ready';$('pause').textContent=state==='paused'?'Resume':'Pause';$('replay').hidden=state!=='ready';$('continue').textContent=state==='ready'?'Enter '+SPEC.destination+' →':'Skip cinematic →'}
function paint(ms,still=false){
 const t=ms/1000,first=1-ease((t-3.0)/1.2),third=ease((t-6.1)/1.2),middle=Math.min(1-first,1-third),at=still?2:t<3.6?0:t<6.7?1:2;
 $('source').style.opacity=still?0:first;$('source').style.transform='scale('+(still?1:1+.075*ease(t/3.8))+')';
 $('passage').style.opacity=still?0:middle;$('passage').style.transform='scale('+(still?1:1+.18*ease((t-3.0)/4.0))+')';
 $('destination').style.opacity=still?1:third;$('destination').style.transform='scale('+(still?1:1.055-.055*ease((t-6.1)/5.3))+')';
 const s=still?.85:Math.sin(Math.PI*clamp((t-.10)/3.8));$('seal').style.opacity=still?1:Math.min(1,ease(t/.65)*(1-ease((t-3.0)/.65)));
 $('seal').style.transform='translate(-50%,-50%) scale('+(still?.78:.72+.40*ease(t/1.6))+')';
 if(still){$('seal').style.left='18%';$('seal').style.top='23%'}else{$('seal').style.left='50%';$('seal').style.top='45%'}
 $('glow').style.opacity=still?.3:Math.max(.15,s*.8);$('energy').style.opacity=still?0:Math.max(0,.55*Math.sin(Math.PI*clamp((t-3)/3.6)));
 $('energy').style.transform='translate(-50%,-50%) scale('+(1+1.6*ease((t-3)/3.6))+')';
 $('sparks').style.opacity=still?0:Math.max(0,s*.78);
 particles.forEach((n,i)=>{const angle=i*2.39996,d=(.2+ease(t/3.8))*(48+(i%5)*18);n.style.transform=still?'none':'translate('+Math.cos(angle)*d+'px,'+Math.sin(angle)*d+'px)';n.style.opacity=String(.4+(i%3)*.2)});
 $('ten-celebrate').style.opacity=still?0:first*ease(t/.55);$('ten-point').style.opacity=still?1:third;
 $('progress').style.width=String(100*clamp(ms/DURATION))+'%';
 if(at!==beat){beat=at;$('caption-title').textContent=SPEC.beats[at][0];$('caption-text').textContent=SPEC.beats[at][1];if(!still&&at===0)cue(restoration);if(!still&&at===2)cue(arrival)}
}
function ready(){stopFrame();state='ready';elapsed=DURATION;stopAudio(true);paint(elapsed,true);label();$('continue').focus()}
function frame(now){if(state!=='playing')return;if(last!==null)elapsed+=Math.min(100,Math.max(0,now-last));last=now;if(elapsed>=DURATION){ready();return}paint(elapsed);raf=requestAnimationFrame(frame)}
function start(){if(exited)return;stopFrame();stopAudio(true);elapsed=0;beat=-1;if(reduced){ready();return}state='playing';label();paint(0);audioStart();raf=requestAnimationFrame(frame)}
function pause(){if(state==='playing'){stopFrame();state='paused';stopAudio();label()}else if(state==='paused'){state='playing';label();audioStart();raf=requestAnimationFrame(frame)}}
function exitBridge(){if(exited)return;exited=true;stopFrame();stopAudio(true);state='exited';$('continue').disabled=true;if(parent===window){state='ready';exited=false;$('continue').disabled=false;$('caption-text').textContent='Preview complete. Replay or choose another cinematic.';label();return}parent.postMessage({type:'pot:bridge-finish',bridge:SPEC.key,token:TOKEN,reduced,music,volume},'*')}
$('pause').onclick=pause;$('replay').onclick=()=>{start();if(state==='playing')$('pause').focus()};$('continue').onclick=exitBridge;
$('sound').onclick=()=>{music=!music;label();if(!music)stopAudio();else audioStart()};
$('reduce').onchange=()=>{reduced=$('reduce').checked;if(reduced)ready();else label()};
motion.addEventListener?.('change',e=>{if(e.matches){reduced=true;ready()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause()});
document.addEventListener('click',()=>{if(state==='playing')audioStart()},true);
document.addEventListener('keydown',e=>{if(state==='playing')audioStart();if(e.key==='Escape')exitBridge()});
window.addEventListener('pagehide',()=>{stopFrame();stopAudio(true)});
start();
