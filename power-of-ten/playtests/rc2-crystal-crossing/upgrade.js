// Exact thousandth units, session-local pools. Each attempt balances mode and rounding direction.
const TIERS={explorer:{name:'Explorer',desc:'Whole numbers · nearest ten, hundred or thousand'},adventurer:{name:'Adventurer',desc:'Decimals · nearest whole, tenth or hundredth'},master:{name:'Master',desc:'Halfway values, zeros and regrouping across place values'}};
let tier='adventurer',attemptItems=[];
const pools={},rounds={explorer:0,adventurer:0,master:0};
function fromUnits(v){return String(Math.floor(v/1000))+(v%1000?'.'+String(v%1000).padStart(3,'0').replace(/0+$/,''):'')}
function makeBank(level){
 const items=[],used=new Set([...P,...EX].map(([n,p])=>units(n)+'|'+p));
 for(let g=0;g<4;g++){
  let j=0;
  for(let count=0;count<30;){
   const k=j*4+g,typed=g>=2,up=g%2===1;
   const ps=level==='explorer'?[1,2,3]:level==='adventurer'?[0,-1,-2]:[3,2,1,0,-1,-2];
   const p=ps[(j+g)%ps.length],step=10**(p+3);
   // Master deliberately rounds past 9s into the next place; near-half and exact-half cases.
   let m=level==='master'?199+10*k:level==='explorer'?8+k:2+k;
   let r;
   if(level==='master'){
    const down=[1,step/2-1,step/10,step/2-step/10];
    const higher=[step/2,step/2+1,step-1,9*step/10];
    r=(up?higher:down)[Math.floor(j/ps.length)%4];
   }else{
    const digit=up?5+(j%5):1+(j%4);
    r=digit*step/10;
    if(level==='adventurer'&&step>=100&&j%3===1)r+=Math.min(step/10-1,7);
   }
   const v=m*step+r,n=fromUnits(v),sig=v+'|'+p;j++;
   if(used.has(sig))continue;used.add(sig);
   const s=solve(n,p);
   items.push({id:level+'-'+g+'-'+count,n,p,g,typed,up,answer:s.answer});count++;
  }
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
 if(fraction.slice(3).replace(/0/g,'')!=='')return null;
 const v=Number(whole||0)*1000+Number(fraction.slice(0,3).padEnd(3,'0'));
 return Number.isSafeInteger(v)?v:null;
}
function tierPicker(){
 phase='ready';stopLesson();panel.innerHTML=heading('Independent challenge','Choose your crossing')+
 '<p>Five crystal platform choices and five typed answers. Eight independent first-try successes recover the Precision Seal.</p><fieldset class="tier-picker"><legend>Difficulty</legend>'+
 Object.entries(TIERS).map(([k,t])=>'<label class="tier-choice"><input type="radio" name="tier" value="'+k+'" '+(tier===k?'checked':'')+'><span><strong>'+t.name+'</strong><small>'+t.desc+'</small></span></label>').join('')+
 '</fieldset><div class="actions">'+btn('begin-tier','Begin crossing →','gold')+btn('review-tier','Review scroll','secondary')+'</div>';
 $('begin-tier').onclick=()=>{tier=panel.querySelector('input[name="tier"]:checked').value;start('challenge')};$('review-tier').onclick=lesson;focus();
}
function typedQuestion(){
 const [n,p]=q();panel.innerHTML=heading('Independent challenge · '+TIERS[tier].name,'Restore the next platform')+
 '<div class="counter">'+(index+1)+' of 10 · '+independent+' independent correct</div><div class="problem"><span>Round to the nearest '+names[p]+'</span><strong>'+sourceFmt(n)+'</strong></div>'+
 '<label for="typed-answer">Type the rounded value.</label><input id="typed-answer" class="typed-answer" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="feedback" placeholder="Enter number">'+
 '<div class="actions">'+btn('check','Check','gold')+btn('hint','Ask TEN','secondary')+btn('next','Continue →','gold')+'</div><div id="feedback" role="status" class="feedback">Ready when you are.</div>';
 $('next').hidden=true;$('check').onclick=checkTyped;$('hint').onclick=hint;$('next').onclick=advance;
 $('typed-answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&!resolved){e.preventDefault();checkTyped()}});
}
function typedLock(){for(const id of ['typed-answer','check','hint'])$(id).disabled=true;$('next').hidden=false;$('next').focus()}
function checkTyped(){
 if(resolved)return;const [n,p]=q(),s=solve(n,p),v=parseNumber($('typed-answer').value);
 if(v===null){feedback('Enter a number, such as 350 or 9.40.','warn');return}
 if(v===s.answer){correct++;if(!helped&&!misses)independent++;resolved=true;feedback('Correct! '+explain(n,p,s)+(!helped&&!misses?' Independent success.':' Correct with support.'),'good');tell('Safe landing! Another platform is energized.',2);tone(true);meters(true);typedLock();return}
 misses++;helped=true;tone(false);
 if(misses<3){let msg=v===s.lo?'You chose the lower multiple. ':v===s.hi?'You chose the higher multiple. ':v% s.step!==0?'Your answer is not a multiple of the requested place. ':'Check the two closest multiples. ';
 feedback(msg+(misses===1?'Look one digit to the right of the target place.':'The '+places[p]+' digit is '+s.digit+'. Below 5 stays low; 5 or above goes high.'),'warn');tell('Try again. The bridge can wait.',1);$('typed-answer').focus();return}
 resolved=true;feedback('Worked answer: '+explain(n,p,s),'warn');tell('Review this landing before moving forward.',1);typedLock();
}
