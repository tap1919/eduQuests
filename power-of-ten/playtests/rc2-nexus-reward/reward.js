// Derive the award from the validated campaign evidence. Do not store a competing inventory.
function nexusEligible(){return complete&&stage==='summary'&&!archiveOpen&&!resumePending&&validOne(oneResult)&&[stone,scribe,heart,ten,precision].every(x=>x&&validResult(x))&&validSavedBoss(boss)}
function nexusRender(){
 if(!nexusEligible())return false;
 $('nexus-art').src=$('nexus-reveal-img').src=$('nexus-cert-art').src=DATA.assets[102];
 $('nexus-flying-crystal').src=DATA.assets[103];$('nexus-chime').src=DATA.assets[85];
 $('nexus-honor').textContent=boss.guardian?'Guardian of Ten earned — mastery demonstrated across all five skills.':'Expedition completed — the Pharaoh has been defeated. Return to the tomb to earn Guardian of Ten.';
 $('nexus-award-kind').textContent=boss.guardian?'Guardian of Ten · Mastery certificate':'Expedition completion certificate';
 return true
}
function nexusSound(){if(!music||volume===0)return;const a=$('nexus-chime');try{a.currentTime=0;a.volume=.40*volume/100;a.play()?.catch(()=>{})}catch{}}
function nexusStop(){try{$('nexus-chime').pause()}catch{}}
function nexusShow(){
 if(!nexusRender())return;
 const d=$('nexus-reveal');if(typeof d.showModal!=='function'||d.open)return;
 $('nexus-blast').hidden=true;d.classList.remove('nexus-animate','nexus-strike');d.classList.toggle('nexus-reduced',reduced);
 d.showModal();nexusSound();if(!reduced)d.classList.add('nexus-animate');$('nexus-close').focus()
}
function nexusClose(){nexusStop();const d=$('nexus-reveal');if(d.open&&typeof d.close==='function')d.close();$('nexus-replay').focus()}
function nexusPrintOpen(){if(!nexusRender())return;const d=$('nexus-print-dialog');if(typeof d.showModal!=='function'){nexusPrint();return}if(!d.open){$('nexus-name').value='';d.showModal();$('nexus-name').focus()}}
function nexusPrint(){
 if(!nexusEligible())return false;
 const name=String($('nexus-name').value||'').trim().slice(0,60)||'Explorer';
 $('nexus-cert-name').textContent=name;
 $('nexus-cert-title').textContent=boss.guardian?'Guardian of Ten — Mastery Award':'Expedition Completion Award';
 $('nexus-cert-desc').textContent=boss.guardian?'For restoring the Lost Civilization and demonstrating mastery across all five assessed mathematical skills.':'For restoring the Lost Civilization, earning its five chapter seals, and defeating the Pharaoh.';
 $('nexus-cert-evidence').textContent='Final battle: '+boss.total+' correct strikes · '+(boss.guardian?'At least three correct in each assessed skill':'World completed; Guardian mastery distinction not yet earned');
 // Only the printable article appears in print CSS. Names stay in memory, never checkpoint data.
 const d=$('nexus-print-dialog');if(d.open&&typeof d.close==='function')d.close();if(typeof window.print!=='function')return false;document.body.classList.add('nexus-printing');window.print();$('nexus-name').value='';return true
}
$('nexus-replay').onclick=nexusShow;
$('nexus-close').onclick=nexusClose;
$('nexus-reveal').addEventListener('cancel',e=>{e.preventDefault();nexusClose()});
$('nexus-demo').onclick=()=>{if(!nexusEligible()||!$('nexus-reveal').open)return;const d=$('nexus-reveal');$('nexus-blast').hidden=false;d.classList.remove('nexus-strike');void d.offsetWidth;if(!reduced)d.classList.add('nexus-strike');nexusSound()};
$('nexus-print').onclick=nexusPrintOpen;
$('nexus-print-now').onclick=nexusPrint;
$('nexus-print-close').onclick=()=>{const d=$('nexus-print-dialog');if(d.open&&typeof d.close==='function')d.close();$('nexus-name').value='';$('nexus-print').focus()};
$('nexus-print-dialog').addEventListener('cancel',e=>{e.preventDefault();$('nexus-print-close').onclick()});

window.addEventListener('afterprint',()=>{document.body.classList.remove('nexus-printing');$('nexus-cert-name').textContent='Explorer'});
function nexusReset(){nexusStop();for(const k of ['nexus-reveal','nexus-print-dialog']){const d=$(k);if(d.open&&typeof d.close==='function')d.close()}$('nexus-name').value='';$('nexus-cert-name').textContent='Explorer';document.body.classList.remove('nexus-printing')}
