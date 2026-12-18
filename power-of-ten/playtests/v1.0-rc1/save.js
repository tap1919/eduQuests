// Campaign-specific anonymous checkpoint, not a shared Engine Library module.
const SAVE_KEY='eduquests.power-of-ten.campaign.checkpoint.v1';
const SAVE_VERSION=1;
let tempPlay=false,ioFailed=false,checkpoint=null,resumePending=false,frameStage=null;
const progressKeys=['oneResult','stone','scribe','heart','ten','precision','boss'];
const requirements={opening:0,one:0,seals:1,gate:2,scribes:2,heart:3,ten:4,precision:5,boss:6,finale:7,summary:7};
const checkpointStages=[...stages,'summary'];
function validOne(d){return !!d&&d.restored===7&&d.shards===140&&typeof d.read==='boolean'&&typeof d.practiced==='boolean'&&(!d.practiced||d.read)}
function validSavedBoss(d){return !!d&&validBoss({...d,victory:true,bossHp:0,heroHp:100-20*d.misses})}
function cleanProgress(key,p){if(key==='oneResult')return {restored:p.restored,shards:p.shards,read:p.read,practiced:p.practiced};if(key==='boss')return {scores:[...p.scores],asked:[...p.asked],total:p.total,misses:p.misses,guardian:p.guardian};return {independent:p.independent,correct:p.correct}}
function validateSave(raw){
 if(!raw||raw.schemaVersion!==SAVE_VERSION||raw.gameId!=='power-of-ten'||typeof raw.complete!=='boolean'||!checkpointStages.includes(raw.stage)||!raw.progress||!raw.settings)return null;
 const set=raw.settings;if(typeof set.music!=='boolean'||typeof set.reduced!=='boolean'||!Number.isInteger(set.volume)||set.volume<0||set.volume>100)return null;
 const p={};let count=0,missing=false;
 for(const key of progressKeys){let v=raw.progress[key];if(v===null){missing=true;p[key]=null;continue}if(missing||!v||!(key==='oneResult'?validOne(v):key==='boss'?validSavedBoss(v):validResult(v)))return null;p[key]=cleanProgress(key,v);count++}
 if(count<requirements[raw.stage]||raw.complete&&count!==7||raw.stage==='summary'&&!raw.complete)return null;
 // No stage can have evidence later than the next award, except completed replay.
 if(!raw.complete&&count>requirements[raw.stage]+(['scribes','heart','ten','precision','boss'].includes(raw.stage)?1:0))return null;
 let next=raw.complete?'summary':raw.stage;
 if(!raw.complete){const advance={scribes:['scribe','heart'],heart:['heart','ten'],ten:['ten','precision'],precision:['precision','boss'],boss:['boss','finale']};if(advance[next]&&p[advance[next][0]])next=advance[next][1]}
 return {schemaVersion:SAVE_VERSION,gameId:'power-of-ten',stage:next,complete:raw.complete,progress:p,settings:{music:set.music,reduced:set.reduced,volume:set.volume}};
}
function currentSave(){return {schemaVersion:SAVE_VERSION,gameId:'power-of-ten',stage:complete?'summary':stage,complete,progress:{oneResult,stone,scribe,heart,ten,precision,boss},settings:{music,reduced,volume}}}
function saveStatus(msg){$('save-status').textContent=msg}
function storeCheckpoint(){
 if(tempPlay){saveStatus('Temporary session · not saved');return}
 try{const state=validateSave(currentSave());if(!state)throw Error('invalid checkpoint');localStorage.setItem(SAVE_KEY,JSON.stringify(state));checkpoint=state;ioFailed=false;saveStatus('Checkpoint saved · '+(state.stage==='summary'?'Expedition complete':titles[state.stage]))}
 catch(e){ioFailed=true;saveStatus('Local save unavailable · play can continue')}
}
function readCheckpoint(){
 try{const raw=localStorage.getItem(SAVE_KEY);if(raw===null)return null;const parsed=validateSave(JSON.parse(raw));if(!parsed)throw Error('invalid or unsupported save');return parsed}
 catch(e){ioFailed=true;return null}
}
function resetProgress(){oneResult=stone=scribe=heart=ten=precision=boss=null;complete=false;music=true;volume=100;reduced=matchMedia('(prefers-reduced-motion: reduce)').matches}
function restoreCheckpoint(c){
 const p=c.progress;({oneResult,stone,scribe,heart,ten,precision,boss}=p);({music,reduced,volume}=c.settings);complete=c.complete;resumePending=false;$('resume-panel').hidden=true;$('restart').hidden=false;
 if(c.stage==='summary')showSummary();else if(c.stage==='finale')showFinale();else navigate(c.stage);
}
function startTemporary(){resumePending=false;tempPlay=true;$('resume-panel').hidden=true;$('restart').hidden=false;resetProgress();navigate('opening');saveStatus('Temporary session · original checkpoint protected')}
function initCampaign(){
 checkpoint=readCheckpoint();
 if(checkpoint||ioFailed){resumePending=true;$('restart').hidden=true;frame.hidden=true;finaleFrame.hidden=true;$('resume-panel').hidden=false;$('resume-save').hidden=!checkpoint;$('resume-title').textContent=checkpoint?'Welcome back, explorer':'Saved progress unavailable';$('resume-details').textContent=checkpoint?(checkpoint.stage==='summary'?'Your expedition is complete.':('Checkpoint: '+titles[checkpoint.stage]))+' · '+progressKeys.slice(1,6).filter(k=>checkpoint.progress[k]).length+'/5 seals earned.':'Your browser blocked storage, or the saved checkpoint is invalid or from an unsupported version. You can still play without changing it.';(checkpoint?$('resume-save'):$('resume-title')).focus();saveStatus(checkpoint?'Saved adventure found':'Local save unavailable');return}
 navigate('opening');
}
function restartCampaign(){
 if(resumePending)return;
 const text=tempPlay?'Restart this temporary adventure? The saved checkpoint will remain untouched.':'Restart from the Academy? This replaces this browser’s one saved adventure and clears its earned seals. On a shared device, only reset your own progress or ask your teacher.';
 if(!confirm(text))return;
 // Restart only the current anonymous record. Do not clear all origin storage.
 if(!tempPlay){try{localStorage.removeItem(SAVE_KEY);checkpoint=null}catch{ioFailed=true}}
 if(archiveOpen)closeArchive();closeFinale();resetProgress();navigate('opening');
}
$('resume-save').onclick=()=>{if(resumePending&&checkpoint)restoreCheckpoint(checkpoint)};
$('temporary-play').onclick=()=>{if(resumePending)startTemporary()};
$('replace-save').onclick=()=>{if(!resumePending)return;if(!confirm('Replace the saved adventure on this browser? This clears its earned seals. Only do this for your own record or with your teacher’s permission.'))return;try{localStorage.removeItem(SAVE_KEY);checkpoint=null;ioFailed=false;tempPlay=false}catch{tempPlay=true;ioFailed=true}resumePending=false;$('resume-panel').hidden=true;$('restart').hidden=false;resetProgress();navigate('opening')};
