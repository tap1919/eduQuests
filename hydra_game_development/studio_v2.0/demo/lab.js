'use strict';
const $=id=>document.getElementById(id),voice=$('voice'),station=$('station'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,order=['Station trial','Relay trial','Beacon trial'],key='hydra.lab.rc2',S=Studio;
let muted=false,ctx,master,bed,game,seen=[],earned=[],level=1,local=true;
try{let a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a)&&a.length<=3&&a.every((x,i)=>x===order[i]))earned=a}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(earned))}catch{local=false}}
function panel(html){$('panel').innerHTML=html;$('panel').querySelector('button,input')?.focus({preventScroll:true})}
function mix(freq,vol){if(!window.AudioContext)return;if(!ctx){ctx=new AudioContext();master=ctx.createGain();master.connect(ctx.destination);master.gain.value=muted?0:1}
ctx.resume();const t=ctx.currentTime;if(bed){bed.g.gain.setTargetAtTime(0,t,.18);bed.os.forEach(o=>o.stop(t+1))}
let g=ctx.createGain();g.connect(master);g.gain.value=0;g.gain.linearRampToValueAtTime(vol,t+.8);let os=[1,1.5,2.01].map(m=>{let o=ctx.createOscillator();o.frequency.value=freq*m;o.connect(g);o.start();return o});bed={g,os}}
function cue(ok){if(!ctx)return;let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.value=ok?440:160;o.frequency.exponentialRampToValueAtTime(ok?880:60,t+.25);g.gain.value=.09;g.gain.exponentialRampToValueAtTime(.001,t+.34);o.connect(g).connect(master);o.start();o.stop(t+.36)}
$('sound').onclick=()=>{muted=!muted;voice.muted=muted;if(master)master.gain.value=muted?0:1;$('sound').textContent=muted?'Sound off':'Sound on'};
function home(){voice.pause();voice.hidden=true;station.hidden=false;if(ctx)mix(73,.032);
panel('<small>OFFLINE SIMULATION</small><h1>Station trials</h1><p>Use powers of ten to disable the station shield. Progress stays in this demo.</p><button id="start">Play briefing</button><button id="train">Go to lesson</button><p>'+order.map((x,i)=>(i<earned.length?'◆ ':i===earned.length?'◇ ':'🔒 ')+x).join(' · ')+'</p>'+(earned.length?'<button id="print">View award</button><button id="reset">Reset demo</button>':'')+(!local?'<p>Session only</p>':''));
$('start').onclick=intro;$('train').onclick=lesson;if($('print')){$('print').onclick=award;$('reset').onclick=()=>{earned=[];save();home()}}}
function intro(){mix(73,.014);voice.currentTime=0;voice.hidden=false;station.hidden=true;
panel('<small>INCOMING TRANSMISSION</small><h2>Station Commander</h2><p id="cue" aria-live="polite"></p><button id="skip">Skip briefing</button>');
const lines=['Welcome to Orbit Academy, recruit. I’m the station commander.','Out there, good flying buys you time. Good math tells you what to do with it.','Today, you’ll learn both. Earn your wings, and we’ll send you on your first patrol.','Your training simulator is ready when you are.'];
voice.ontimeupdate=()=>{if(!$('cue'))return;let t=voice.currentTime;$('cue').textContent=lines[+(t>=3.94)+(t>=9.06)+(t>=14.38)];if(!reduce)$('scene').style.transform='scale('+(1+t*.009)+')'};
voice.ontimeupdate();voice.onended=lesson;$('skip').onclick=lesson;voice.play().catch(()=>{if($('cue'))$('cue').textContent=lines.join(' ')})}
function lesson(){voice.pause();voice.hidden=true;station.hidden=false;$('scene').style.transform='';mix(98,.034);
panel('<small>POWERS OF TEN</small><h2>One place per zero</h2><p>Dividing by 1,000 moves every digit three places right on a place-value chart. The decimal point stays fixed.</p><div id="answerLine">305.000</div><button id="step">Divide by 10</button><p id="steps" aria-live="polite">0 of 3 shifts</p><label>Practice <select id="level"><option value="1">Whole numbers</option><option value="2">Up to hundredths</option><option value="3">Up to thousandths</option></select></label><button id="fight">Start trial</button>');
let i=0;$('step').onclick=()=>{i=(i+1)%4;$('answerLine').textContent=['305.000','030.500','003.050','000.305'][i];$('steps').textContent=i+' of 3 shifts'+(i===3?' • 305 ÷ 1,000 = 0.305':'');$('step').textContent=i===3?'Reset example':'Divide by 10';cue(true)};$('level').value=level;$('fight').onclick=()=>{level=+$('level').value;fight()}}
function fight(){mix(55,.04);game=S.battle(level,seen);
panel('<small>'+(order[earned.length]||'Practice')+'</small><h2>Disable the shield</h2><p>Shield <progress id="hp" max="3"></progress> Hull <progress id="hull" max="2"></progress></p><p>Three correct answers win. Three misses on one problem cost one hull point.</p><div id="answerLine"></div><form><input id="ans" inputmode="decimal" aria-label="Answer" required autocomplete="off"><button>Fire</button></form><button id="help">Free hint</button><button id="leave">Exit trial</button><p id="msg" role="status"></p>');
const s=game.s;function draw(){let q=s.item;$('answerLine').textContent=q.n+' ÷ '+10**q.k;$('hp').value=s.hp;$('hull').value=s.hull;$('ans').value='';$('ans').focus()}
function hint(){let q=s.item;$('msg').textContent=s.miss>=2&&q.k>1?'First divide by 10 to get '+S.format(q.n,1)+'. '+(q.k-1)+' more shift(s).':'Move every digit '+q.k+' place(s) to the right. Use zeros for empty places.'}
$('help').onclick=hint;$('leave').onclick=home;draw();
$('ans').form.onsubmit=e=>{e.preventDefault();const q=s.item,r=game.submit($('ans').value);if(r==='blank')return;if(r==='hint'){hint();$('ans').select();return}
cue(r==='hit');if(!reduce)station.animate([{opacity:.3},{opacity:1}],300);
if(s.status==='won'){earned=S.awards(earned,order[earned.length],order);earned=earned.slice(0,3);save();award();return}
if(s.status==='lost'){panel('<h2>Hull depleted</h2><p>'+q.n+' ÷ '+10**q.k+' = '+q.answer+'</p><button id="retry">Retry trial</button><button id="back">Review lesson</button>');$('retry').onclick=fight;$('back').onclick=lesson;return}
draw();$('msg').textContent=(r==='hit'?'Shield hit. ':'One hull lost. ')+q.n+' ÷ '+10**q.k+' = '+q.answer}}
function award(){mix(110,.034);panel('<small>HYDRA • PRACTICE AWARD</small><div id="badge">'+'◆'.repeat(earned.length)+'</div><h2>Station trials</h2><p>Completed '+earned.join(', ')+'.</p><p>Power-of-ten simulation only. No campaign credit.</p><button id="paper">Print award</button><button id="home">Return to map</button>');$('paper').onclick=()=>window.print();$('home').onclick=home}
home()
