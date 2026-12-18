const TIERS={explorer:{name:'Explorer',desc:'Whole numbers · × and ÷ 10 or 100'},adventurer:{name:'Adventurer',desc:'Decimals · × and ÷ 10, 100 or 1,000'},master:{name:'Master',desc:'Zeros, larger values and missing starting numbers'}};
let tier='adventurer',attemptItems=[];
const pools={},rounds={explorer:0,adventurer:0,master:0};
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function decimal2(whole,frac){return whole+'.'+String(frac).padStart(2,'0').replace(/0$/,'')}
function makeBank(level){
 const items=[];let i=0;
 while(items.length<120){
  let n=level==='explorer'?String(11+i):level==='adventurer'?decimal2(2+i,1+(i*37)%99):decimal2(200+6*i,(i*13+7)%99+1);
  i++;if(P.some(p=>p[0]===n)||EX.some(p=>p[0]===n))continue;
  const k=items.length,g=k%4,typed=g>=2,sign=g%2===0?1:-1;
  const cycle=Math.floor(k/4),power=level==='explorer'?1+cycle%2:level==='adventurer'?1+cycle%3:2+cycle%2;
  const s=sign*power,inverse=level==='master'&&typed&&cycle%2===1;
  items.push({id:level+'-'+k,n,s,g,typed,inverse,answer:inverse?n:valueAt(n,s)});
 }
 return items;
}
function freshQuestions(level){
 if(!pools[level]||rounds[level]===12){const bank=makeBank(level);pools[level]=[0,1,2,3].map(g=>shuffled(bank.filter(q=>q.g===g)));rounds[level]=0}
 const even=rounds[level]++%2===0;
 return shuffled(pools[level].flatMap((p,g)=>p.splice(0,(g===0||g===3)===even?3:2)));
}
function item(){return mode==='challenge'?attemptItems[index]:null}
function parseNumber(raw){
 const t=String(raw).trim();if(!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(t))return null;
 const [whole='',fraction='']=t.replace(/,/g,'').split('.');
 if(fraction.slice(5).replace(/0/g,'')!=='')return null;
 const v=Number(whole||0)*100000+Number(fraction.slice(0,5).padEnd(5,'0'));
 return Number.isSafeInteger(v)?v:null;
}
function tierPicker(){
 phase='ready';stopLesson();panel.innerHTML=heading('Independent challenge','Choose your challenge')+
 '<p>Five digit-shifting puzzles and five typed answers. Earn eight independent first-try successes to restore the chamber.</p><fieldset class="tier-picker"><legend>Difficulty</legend>'+
 Object.entries(TIERS).map(([k,t])=>'<label class="tier-choice"><input type="radio" name="tier" value="'+k+'" '+(tier===k?'checked':'')+'><span><strong>'+t.name+'</strong><small>'+t.desc+'</small></span></label>').join('')+
 '</fieldset><div class="actions">'+btn('begin-tier','Begin challenge →','gold')+btn('review-tier','Review scroll','secondary')+'</div>';
 $('begin-tier').onclick=()=>{tier=panel.querySelector('input[name="tier"]:checked').value;start('challenge')};$('review-tier').onclick=lesson;focus();
}
function equation(it){return it.inverse?'___ '+op(it.s)+' = '+valueAt(it.n,it.s):it.n+' '+op(it.s)+' = ___'}
function typedQuestion(){
 const it=item();panel.innerHTML=heading('Independent challenge · '+TIERS[tier].name,'Calculate the hidden number')+
 '<div class="counter">'+(index+1)+' of 10 · '+independent+' independent correct</div><div class="problem">'+equation(it)+'</div>'+
 '<label for="typed-answer">'+(it.inverse?'Type the missing starting number.':'Type the result.')+'</label><input id="typed-answer" class="typed-answer" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="feedback" placeholder="Enter number">'+
 '<div class="actions">'+btn('check','Check','gold')+btn('hint','Ask TEN','secondary')+btn('next','Continue →')+'</div><div id="feedback" role="status" class="feedback">Ready when you are.</div>';
 $('next').hidden=true;$('check').onclick=checkTyped;$('hint').onclick=()=>{if(!resolved){helped=true;feedback(hintText(it,misses>0),'warn');tell('Hints cost nothing. Take your time.',1)}};$('next').onclick=advance;
 $('typed-answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&!resolved){e.preventDefault();checkTyped()}});
}
function hintText(it,strong){
 const s=it.inverse?-it.s:it.s;
 return strong?'Count '+Math.abs(s)+' zero'+(Math.abs(s)===1?'':'s')+' in the power of ten. Shift the digits '+Math.abs(s)+' place'+(Math.abs(s)===1?'':'s')+' '+(s>0?'left':'right')+'. The decimal point stays fixed.':
 (it.inverse?'Undo the operation: multiplication and division are opposites. ':'')+'Should the value become larger or smaller?';
}
function typedLock(){for(const id of ['typed-answer','check','hint'])$(id).disabled=true;$('next').hidden=false;$('next').focus()}
function checkTyped(){
 if(resolved)return;const it=item(),v=parseNumber($('typed-answer').value),target=parseNumber(it.answer);
 if(v===null){feedback('Enter a number, such as 305 or 0.305.','warn');return}
 if(v===target){correct++;if(!helped&&!misses)independent++;resolved=true;feedback('Correct! '+it.n+' '+op(it.s)+' = '+valueAt(it.n,it.s)+(!helped&&!misses?' · Independent success.':' · Correct with support.'),'good');tell('Excellent! You restored another part of the mechanism.',2);tone(true);meters();ringPulse();typedLock();return}
 misses++;helped=true;tone(false);
 if(misses<3){const start=it.inverse?valueAt(it.n,it.s):it.n,shift=it.inverse?-it.s:it.s;let opposite=parseNumber(valueAt(start,-shift));let msg=opposite!==null&&v===opposite?'The digits shifted in the opposite direction. ':v===target*10||v*10===target?'The digits are one place off. ':'Check the direction and number of places. ';feedback(msg+hintText(it,misses>1),'warn');tell('Try again. You can correct your answer.',1);$('typed-answer').focus();return}
 resolved=true;feedback('Worked answer: '+it.n+' '+op(it.s)+' = '+valueAt(it.n,it.s)+'. '+hintText(it,true),'warn');typedLock();
}
function ringPulse(){$('ring').classList.remove('active');clearTimeout(fxTimer);if(!$('reduce').checked){void $('ring').offsetWidth;$('ring').classList.add('active');fxTimer=setTimeout(()=>$('ring').classList.remove('active'),760)}}
