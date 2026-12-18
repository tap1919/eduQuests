// Presentation-only chapter explainer. No mastery or question state writes.
const TA_SPEC=@@TA_SPEC@@;
const TA_POSES={27:'@@POTASSET_27@@',28:'@@POTASSET_28@@',31:'@@POTASSET_31@@'};
let taOpened=false,taActive=false;
function openTeaching(reduced,onDone,audioHook){
 if(taActive)return;
 const doc=document,prior=doc.activeElement;
 if(typeof doc.createElement!=='function'){taOpened=true;onDone?.();return}
 const d=doc.createElement('dialog');
 if(typeof d.showModal!=='function'){taOpened=true;onDone?.();return}
 taActive=true;taOpened=true;d.className='ta-dialog';d.setAttribute('aria-labelledby','ta-title');
 d.innerHTML='<div class="ta-head"><div><h2 id="ta-title"></h2><span id="ta-step" class="ta-step"></span></div><label><input type="checkbox" id="ta-reduce"> Reduce motion</label></div><div id="ta-visual" class="ta-visual"><h3 id="ta-subtitle"></h3><div id="ta-chart" class="ta-chart"></div><div id="ta-eq" class="ta-eq"></div></div><div class="ta-mentor"><img id="ta-ten" alt="TEN"><div><strong>TEN</strong><p id="ta-caption" role="status" aria-live="polite"></p></div></div><div class="ta-progress" aria-hidden="true"><i id="ta-meter"></i></div><div class="ta-controls"><div class="ta-control-group"><button id="ta-prev" type="button">← Back</button><button id="ta-play" type="button">Pause</button><button id="ta-next" type="button">Next →</button></div><button id="ta-close" type="button" class="ta-primary">Return to lesson →</button></div>';
 const q=id=>d.querySelector('#'+id);let index=0,timer=0,closed=false,manual=!!reduced||matchMedia('(prefers-reduced-motion: reduce)').matches,playing=!manual;
 const clear=()=>{if(timer)clearTimeout(timer);timer=0};
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 function label(){q('ta-reduce').checked=manual;q('ta-prev').disabled=index===0;q('ta-next').disabled=index===TA_SPEC.steps.length-1;q('ta-play').textContent=playing?'Pause':index===TA_SPEC.steps.length-1?'Replay':'Play';q('ta-play').disabled=manual;q('ta-close').textContent=index===TA_SPEC.steps.length-1?'Continue →':'Skip / return →'}
 function schedule(){clear();if(playing&&index<TA_SPEC.steps.length-1)timer=setTimeout(()=>{index++;paint()},8500);else if(index===TA_SPEC.steps.length-1){playing=false;label()}}
 function paint(){const s=TA_SPEC.steps[index];q('ta-title').textContent=TA_SPEC.title;q('ta-step').textContent='Step '+(index+1)+' of '+TA_SPEC.steps.length;q('ta-subtitle').textContent=s.title;
 const chart=q('ta-chart');chart.replaceChildren();for(const [i,c] of s.cells.entries()){if(i===s.decimal){const dot=doc.createElement('div');dot.className='ta-decimal';dot.textContent='.';dot.setAttribute('aria-label','Decimal point');chart.append(dot)}
 const v=doc.createElement('div');const marked=s.focus.includes(i);v.className='ta-cell'+(marked?' ta-mark':'');v.setAttribute('aria-label',c[0]+', digit '+c[1]+', value '+c[2]+(marked?', highlighted':''));const place=doc.createElement('small'),digit=doc.createElement('b'),val=doc.createElement('span');place.textContent=c[0];digit.textContent=c[1];val.textContent=c[2];v.append(place,digit,val);chart.append(v)}
 q('ta-eq').textContent=s.equation;q('ta-caption').textContent=s.caption;q('ta-ten').src=TA_POSES[s.pose];q('ta-meter').style.width=(100*(index+1)/TA_SPEC.steps.length)+'%';
 d.classList.toggle('ta-static',manual);d.classList.remove('ta-enter');void d.offsetWidth;if(!manual)d.classList.add('ta-enter');label();schedule()}
 function pause(){playing=false;clear();label()}
 function finish(){if(closed)return;closed=true;clear();taActive=false;pref.removeEventListener?.('change',motionChange);doc.removeEventListener?.('visibilitychange',visibility);d.close();d.remove();audioHook?.(false);if(onDone)onDone();else prior?.focus?.()}
 function motionChange(e){if(e.matches){manual=true;pause();d.classList.add('ta-static')}}
 function visibility(){if(doc.hidden)pause()}
 q('ta-prev').onclick=()=>{if(index>0){playing=false;index--;paint()}};
 q('ta-next').onclick=()=>{if(index<TA_SPEC.steps.length-1){playing=false;index++;paint()}};
 q('ta-play').onclick=()=>{if(manual)return;if(playing)pause();else{if(index===TA_SPEC.steps.length-1){index=0;playing=true;paint()}else{playing=true;label();schedule()}}};
 q('ta-reduce').onchange=()=>{manual=q('ta-reduce').checked||pref.matches;if(manual)pause();d.classList.toggle('ta-static',manual);label()};
 q('ta-close').onclick=finish;d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 doc.body.appendChild(d);try{d.showModal()}catch(e){taActive=false;d.remove();onDone?.();return}
 audioHook?.(true);pref.addEventListener?.('change',motionChange);doc.addEventListener('visibilitychange',visibility);paint();q('ta-close').focus()
}
function openTeachingOnce(reduced,onDone,audioHook){if(taOpened){onDone?.();return}openTeaching(reduced,onDone,audioHook)}
