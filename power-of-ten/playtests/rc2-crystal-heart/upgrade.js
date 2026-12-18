// Crystal Heart RC2: exact thousandth units; no eval, server, or new saved data.
const TIERS={
 explorer:{name:'Explorer',desc:'Whole numbers · hundreds and thousands'},
 adventurer:{name:'Adventurer',desc:'Whole numbers and decimals · through hundredths'},
 master:{name:'Master',desc:'Larger numbers, thousandths and grouped missing values'}
};
let tier='adventurer';
const attemptNo={explorer:0,adventurer:0,master:0}, pools={};
function digitTerms(n){return [...String(n)].map((d,i,a)=>Number(d)*10**(a.length-i-1)).filter(Boolean)}
function makeBank(level){
 const result=[];let i=0;
 while(result.length<120){
  let n=level==='explorer'?(137+i*31)*1000:level==='adventurer'?(1003+i*47)*1000+((i*19+6)%100)*10:(10007+i*137)*1000+(i*73+5)%1000;
  i++;const terms=digitTerms(n);if(terms.length<3||DATA.practice.some(x=>x.terms.reduce((a,b)=>a+b,0)===n))continue;
  const k=result.length,kind=k%3,slot=Math.floor(k/3)%terms.length;
  let answer,prompt,instruction,hintText;
  if(kind===0){answer=n;prompt=terms.map(fmt).join(' + ');instruction='Write this expanded form as one number.';hintText='Add the place values. Align decimal places before you add.'}
  else if(kind===1){answer=terms[slot];prompt=fmt(n)+' = '+terms.map((v,j)=>j===slot?'___':fmt(v)).join(' + ');instruction='Type the missing place value.';hintText='Subtract the visible values from the number on the left.'}
  else if(level==='master'){
   const j=(slot+1)%terms.length;answer=terms[slot]+terms[j];prompt=fmt(n)+' = '+terms.filter((_,p)=>p!==slot&&p!==j).map(fmt).concat('___').join(' + ');instruction='Two digit values are grouped in the blank. Type their combined value.';hintText='Find the two omitted digit values and add them, or subtract the visible sum.'
  }else{
   answer=terms[slot];const pos=Math.floor(Math.log10(answer))-3;const names={'3':'thousands','2':'hundreds','1':'tens','0':'ones','-1':'tenths','-2':'hundredths','-3':'thousandths'};prompt=fmt(n);instruction='Type the value of the digit in the '+names[pos]+' place.';hintText='Locate the '+names[pos]+' place and multiply the digit by that place value.'
  }
  result.push({id:level+'-'+k,kind,number:fmt(n),n,terms,answer,prompt,instruction,hintText});
 }
 return result;
}
function freshQuestions(level){
 if(!pools[level]||attemptNo[level]===12){pools[level]=[0,1,2].map(k=>shuffle(makeBank(level).filter(q=>q.kind===k)));attemptNo[level]=0}
 const extra=attemptNo[level]++%3;
 return shuffle(pools[level].flatMap((p,k)=>p.splice(0,k===extra?4:3)));
}
function parseTyped(raw){
 const t=String(raw).trim();
 if(!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(t))return null;
 const [whole='',fraction='']=t.replace(/,/g,'').split('.');
 if(fraction.slice(3).replace(/0/g,'')!=='')return null;
 const v=Number(whole||0)*1000+Number(fraction.slice(0,3).padEnd(3,'0'));
 return Number.isSafeInteger(v)?v:null;
}
function tierPicker(){
 phase='practiceDone';status();panel.innerHTML=title('Independent challenge','Choose your challenge')+
 '<p>Eight of ten correct on your first try without hints restores the Heart. Hints are always free.</p><fieldset class="tier-picker"><legend>Difficulty</legend>'+
 Object.entries(TIERS).map(([k,t])=>'<label class="tier-choice"><input type="radio" name="tier" value="'+k+'" '+(tier===k?'checked':'')+'><span><strong>'+t.name+'</strong><small>'+t.desc+'</small></span></label>').join('')+
 '</fieldset><div class="actions">'+btn('challenge','Begin challenge')+btn('review','Review scroll','secondary')+'</div>';
 $('challenge').onclick=()=>{tier=panel.querySelector('input[name="tier"]:checked').value;start('challenge')};$('review').onclick=model;focusHeading();
}
function typedQuestion(){
 const a=q();panel.innerHTML=title('Independent challenge · '+TIERS[tier].name,'Recover the hidden values')+
 '<div class="progress">Question '+(idx+1)+' of '+questions.length+'</div><div class="number heart-prompt">'+a.prompt+'</div><label for="typed-answer">'+a.instruction+'</label><input class="heart-answer" id="typed-answer" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" aria-describedby="feedback" placeholder="Enter number">'+
 '<div class="actions">'+btn('check','Check')+btn('hint','Hint','secondary')+btn('advance','Next')+'</div><div class="feedback" id="feedback" role="status" aria-live="polite">Ready when you are.</div>';
 $('check').onclick=submitTyped;$('hint').onclick=()=>{if(!resolved){helped=true;feedback(a.hintText,'warn');tell('Hints are free. Take your time.')}};$('advance').onclick=advance;$('advance').hidden=true;
 $('typed-answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&!resolved){e.preventDefault();submitTyped()}});
}
function lockTyped(){for(const id of ['typed-answer','check','hint'])$(id).disabled=true;$('advance').hidden=false;$('advance').focus()}
function submitTyped(){
 if(resolved)return;const a=q(),v=parseTyped($('typed-answer').value);
 if(v===null){feedback('Enter a number, such as 245 or 4,050.06.','warn');return}
 if(v===a.answer){resolved=true;correct++;let old=lamps;if(!helped&&!miss){independent++;lamps=Math.min(4,Math.floor(independent/2))}status();lockTyped();feedback('Correct! '+fmt(a.answer)+(helped||miss?' · Correct with support.':' · Independent success.'),'good');tell('Excellent! You recovered the hidden values.');reward(old,lamps);return}
 miss++;helped=true;types.add('placement');
 const msg=(v===a.answer*10||v*10===a.answer)?'Your digits are one place off. ':'Check the place values. ';
 if(miss<3){feedback(msg+a.hintText,'warn');tell('Try again. You can correct your answer.');$('typed-answer').focus();return}
 resolved=true;lockTyped();feedback('Worked answer: '+fmt(a.answer)+'. '+a.number+' = '+a.terms.map(fmt).join(' + ')+'.','warn');tell('Review the values, then continue.');
}
