// Game-local presentation only. No scoring, saves, timers or learning state.
let lsActive=false;
function livingReveal(name,seal,next,reduced){
  if(lsActive)return;
  // Older browsers / component harnesses can still access the existing lesson.
  if(!document.createElement||!document.body.appendChild){next();return}
  const d=document.createElement('dialog');
  if(typeof d.showModal!=='function'){next();return}
  const make=(tag,cls,txt)=>{const n=document.createElement(tag);n.className=cls;if(txt)n.textContent=txt;return n};
  const img=(cls,src)=>{const n=make('img',cls);n.alt='';n.src=src;return n};
  d.className='ls-reveal';d.setAttribute('aria-labelledby','ls-title');
  const stage=make('div','ls-stage');stage.setAttribute('aria-hidden','true');
  const paper=img('ls-paper','@@POTASSET_11@@'),left=img('ls-left','@@POTASSET_12@@'),right=img('ls-right','@@POTASSET_13@@');
  const emblem=img('ls-emblem',seal);stage.append(paper,left,right,emblem);
  const title=make('h2','ls-title',name);title.id='ls-title';
  const actions=make('div','ls-actions'),read=make('button','ls-read','Read scroll');read.type='button';
  const skip=make('button','ls-skip','Skip animation');skip.type='button';
  const status=make('p','ls-status','The Living Scroll is opening.');status.setAttribute('role','status');
  actions.append(skip,read);d.append(title,stage,status,actions);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');let timer=0,done=false,opened=false;
  function settle(){if(opened||done)return;opened=true;clearTimeout(timer);d.classList.add('ls-static');status.textContent='The Living Scroll is ready to read.';skip.hidden=true;read.disabled=false;read.focus()}
  function finish(){if(done)return;done=true;clearTimeout(timer);motion.removeEventListener?.('change',motionChanged);document.removeEventListener?.('visibilitychange',visibility);d.close();d.remove();lsActive=false;next()}
  function motionChanged(e){if(e.matches)settle()}
  function visibility(){if(document.hidden)settle()}
  read.disabled=true;read.onclick=finish;skip.onclick=settle;d.addEventListener('cancel',e=>{e.preventDefault();finish()});
  document.body.appendChild(d);
  try{d.showModal()}catch(e){d.remove();next();return}
  lsActive=true;motion.addEventListener?.('change',motionChanged);document.addEventListener('visibilitychange',visibility);
  if(reduced||motion.matches)settle();else{skip.focus();timer=setTimeout(settle,1250)}
}
