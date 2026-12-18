// Game-local, presentation-only audio. Original media references hydrated by campaign.
let potAudio;
const potCues={correct:'@CUE_correct@',retry:'@CUE_retry@',restoration:'@CUE_restoration@',arrival:'@CUE_arrival@',parchment:'@CUE_parchment@',impact:'@CUE_impact@'};
function potCue(name){potAudio?.cue(name)}
function potStop(){potAudio?.stop()}
function createPotAudio({track,element,enabled,level,button,change,managed=true}){
 const no={cue(){},stop(){},sync(){},film(){}};if(typeof Audio==='undefined')return no;
 const bg=element||(track?new Audio(track):null),effects={};let current=null,pending=false,serial=0,filmOpen=false,closed=false,arrived=false;
 if(bg){bg.loop=true;bg.preload='auto'}
 for(const [key,src] of Object.entries(potCues)){const a=new Audio(src);a.preload='auto';effects[key]=a}
 const gain=()=>Math.max(0,Math.min(1,Number(level())/100||0));
 const allowed=()=>!closed&&!filmOpen&&!document.hidden&&enabled()&&gain()>0;
 const stopFx=()=>{if(current){current.pause();try{current.currentTime=0}catch{}current=null}};
 function cue(key){if(!allowed())return;const a=effects[key];if(!a)return;stopFx();a.volume=(key==='impact'?.58:key==='retry'?.35:.52)*gain();current=a;try{a.currentTime=0;Promise.resolve(a.play()).catch(()=>{})}catch{}}
 function label(){if(button){button.textContent=enabled()?'Sound on':'Sound off';button.setAttribute('aria-pressed',String(enabled()))}}
 function pause(){serial++;pending=false;if(bg&&managed)bg.pause();stopFx()}
 function start(){if(!allowed()||!bg||!managed||pending||!bg.paused)return;bg.volume=.27*gain();const token=++serial;pending=true;try{Promise.resolve(bg.play()).then(()=>{if(token!==serial||!allowed()){if(!allowed())bg.pause();return}pending=false;if(!arrived){arrived=true;if(!current||current.paused||current.ended)cue('arrival')}}).catch(()=>{if(token===serial)pending=false})}catch{pending=false}}
 function sync(){label();if(!allowed()){pause();return}if(bg&&managed)bg.volume=.27*gain();if(current)current.volume=.50*gain();start()}
 function film(on){filmOpen=on;sync()}
 function stop(){closed=true;pause()}
 if(button&&change)button.onclick=()=>{change(!enabled());sync()};
 const gesture=()=>{if(allowed())start()};
 document.addEventListener?.('click',gesture,true);document.addEventListener?.('keydown',gesture,true);
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)pause();else sync()});
 window.addEventListener?.('pagehide',stop);
 sync();return {cue,stop,sync,film};
}
