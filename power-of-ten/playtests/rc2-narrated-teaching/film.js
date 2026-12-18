// Local embedded narrated lesson, with the prior captioned teaching path as an accessible alternative.
const TA_FILM='@@FILM_ASSET@@';
function openTeaching(reduced,onDone,audioHook){
 if(taActive)return;
 const doc=document,prior=doc.activeElement;
 if(typeof doc.createElement!=='function'){openTeachingText(reduced,onDone,audioHook);return}
 const d=doc.createElement('dialog');if(typeof d.showModal!=='function'){openTeachingText(reduced,onDone,audioHook);return}
 taActive=true;taOpened=true;d.className='ta-dialog ta-film';d.setAttribute('aria-labelledby','ta-film-title');
 d.innerHTML='<div class="ta-head"><h2 id="ta-film-title"></h2></div><video id="ta-film-player" controls playsinline preload="metadata" aria-label="TEN narrated math lesson"></video><p id="ta-film-status" role="status">TEN’s narrated explanation · captions included</p><div class="ta-controls"><button type="button" id="ta-film-text">Read the lesson instead</button><button class="ta-primary" type="button" id="ta-film-close">Continue to adventure →</button></div>';
 const q=id=>d.querySelector('#'+id),v=q('ta-film-player');let closed=false;
 q('ta-film-title').textContent=TA_SPEC.title;v.src=TA_FILM;v.muted=!@@FILM_ENABLED@@;v.volume=Math.min(1,Math.max(0,Number(@@FILM_VOLUME@@)/100));
 function visibility(){if(doc.hidden)v.pause()}
 function cleanup(){if(closed)return false;closed=true;v.pause();v.removeAttribute('src');v.load();doc.removeEventListener?.('visibilitychange',visibility);d.close();d.remove();taActive=false;audioHook?.(false);return true}
 function finish(){if(!cleanup())return;if(onDone)onDone();else prior?.focus?.()}
 q('ta-film-close').onclick=finish;q('ta-film-text').onclick=()=>{if(cleanup())openTeachingText(true,onDone||(()=>prior?.focus?.()),audioHook)};
 d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 v.addEventListener('ended',()=>{q('ta-film-status').textContent='Lesson complete. Replay the video or continue.'});
 v.addEventListener('error',()=>{if(!closed)q('ta-film-status').textContent='Video could not play. Use the written lesson instead.'});
 doc.body.appendChild(d);try{d.showModal()}catch(e){taActive=false;d.remove();openTeachingText(reduced,onDone,audioHook);return}
 audioHook?.(true);doc.addEventListener('visibilitychange',visibility);q('ta-film-close').focus();
 // On reduced-motion or muted settings, leave native play control available; never force audio.
 if(!reduced&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!v.muted)v.play()?.catch(()=>{if(!closed)q('ta-film-status').textContent='Press play to watch TEN’s lesson.'});
}
