import argparse,base64,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='a07ef1fee677031ee44f0d19f6c8ce28bc8d8e8b4b55e0ca877a7c4573677ebb'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);root=Path(__file__).parent
def rep(h,o,n):
 assert h.count(o)==1,(o,h.count(o))
 return h.replace(o,n,1)
def append_asset(name):
 p=root/'media'/f'{name}.mp3';i=len(d['assets']);d['assets'].append('data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode());return f'@@POTASSET_{i}@@'
tracks={k:append_asset(v) for k,v in [('seals','falling-seals'),('scribes','scribes'),('heart','crystal-heart'),('ten','chamber-of-ten'),('precision','crystal-crossing')]}
cues={k:append_asset(k) for k in ['correct','retry','restoration','arrival','parchment','impact']}
common=(root/'audio.js').read_text()
for k,v in cues.items():common=common.replace('@CUE_'+k+'@',v)
def inject(h,setup):
 h=rep(h,'<script>','<script>\n'+common+'\n')
 if 'lsActive=true;motion.addEventListener' in h:h=rep(h,'lsActive=true;motion.addEventListener',"lsActive=true;potCue('parchment');motion.addEventListener")
 return rep(h,'</script>',setup+'\n</script>')
def opts(k,en,vol,button=None,change=None,element=None,managed=True):
 vals=[f'enabled:()=>{en}',f'level:()=>{vol}']
 if k in tracks:vals.append(f"track:'{tracks[k]}'")
 if button:vals.append(f"button:$('{button}')")
 if change:vals.append(f'change:v=>{{{change}=v}}')
 if element:vals.append(f"element:$('{element}')")
 if not managed:vals.append('managed:false')
 return 'potAudio=createPotAudio({'+','.join(vals)+'});'
def cue(h,anchor,k):return rep(h,anchor,anchor+f"potCue('{k}');")
def settings(h,event,reduced):
 return rep(h,"type:'"+event+"',"+reduced,"type:'"+event+"',"+reduced+",music:musicPreference,volume:inheritedVolume")
# Awakening: preserve approved loop, existing slider; sound effects obey same settings.
h=d['scenes']['one'];h=cue(h,'function reward(){restored++;shards+=20;','restoration');h=cue(h,'practiceOK=true;','correct')
for anchor in ['mechanismMiss++;','scaleMiss++;','codeMiss++;','practiceMiss++;']:h=cue(h,anchor,'retry')
h=rep(h,'else{pauseSound();musicMix();}};','else{pauseSound();musicMix();}potAudio?.sync()};')
# Preserve native music toggle/volume; stop current effects immediately when volume changes.
h=inject(h,opts('one','musicEnabled','musicLevel.value',managed=False)+"musicLevel.addEventListener?.('input',()=>potAudio?.sync());")
d['scenes']['one']=h
# Native scroll renderers and Falling Seals: replace manual-only music start, retain caption read-aloud ducking.
for k in ['seals','archive']:
 h=d['scenes'][k]
 if k=='seals':h=rep(h,'src="@@POTASSET_5@@"','src="'+tracks[k]+'"')
 else:
  h=rep(h,'let musicOn=false,musicToken=0,reading=false,readToken=0;','let musicPreference=@@POT_MUSIC@@,inheritedVolume=@@POT_VOLUME@@,musicOn=false,musicToken=0,reading=false,readToken=0;')
  h=h.replace("volume=.22","volume=.27*inheritedVolume/100").replace("volume=.08","volume=.08*inheritedVolume/100")
 # remove legacy music toggle/pause callbacks, preserve speech handler.
 h,n=re.subn(r" m.onclick=async\(\)=>\{[^\n]+\};\n a.addEventListener\?\.\('pause',[^\n]+\);\n",'',h);assert n==1
 h=rep(h,'initAudio();','initAudio();'+opts(k,'musicPreference','inheritedVolume','music','musicPreference','archive-music'))
 h=cue(h,'if(stage!==0)return;if(reduce()||!artReady)', 'parchment') if False else rep(h,'if(stage!==0)return;if(reduce()||!artReady){openScroll();return}','if(stage!==0)return;potCue(\'parchment\');if(reduce()||!artReady){openScroll();return}')
 h=rep(h,'function finish(q,ok){resolved=true;','function finish(q,ok){resolved=true;potCue(ok?"correct":"retry");')
 if k=='seals':
  h=cue(h,'fallHealth=Math.max(0,fallHealth-1);','impact')
  h=rep(h,'if(!ok&&fallMisses<3){assistFall();','if(!ok&&fallMisses<3){potCue("retry");assistFall();')
  h=rep(h,'stopClock();fallResolved=true;','stopClock();fallResolved=true;potCue(ok?"correct":"retry");')
  h=rep(h,'function handoffGate(){if(!awardedFallResult||!tunnelPassed)return;','function handoffGate(){if(!awardedFallResult||!tunnelPassed)return;potStop();')
 h=inject(h,'');d['scenes'][k]=h
# Scribes: distinct chapter loop and new master Sound control with existing settings.
h=d['scenes']['scribes'];h=rep(h,'<span class="tag">Living Scroll · Scribes</span>','<button id="pot-sound" type="button" aria-pressed="true">Sound on</button>')
h=cue(h,"phase='opening';t=0;","parchment");h=cue(h,'function activateGear(){cancelGear();celebrationCount++;','correct');h=cue(h,'misses++;if(misses<3)','retry') if False else rep(h,'misses++;if(misses<3){','misses++;potCue("retry");if(misses<3){')
h=cue(h,'mastered=true;masteryAwards++;','restoration')
h=rep(h,"type:'pot:scribe-mastered',independent:ind,correct:c,reduced:reduced.checked","type:'pot:scribe-mastered',independent:ind,correct:c,reduced:reduced.checked,music:musicPreference,volume:inheritedVolume")
h=settings(h,'pot:finish-expedition','reduced:reduced.checked')
h=inject(h,'let musicPreference=@@POT_MUSIC@@,inheritedVolume=@@POT_VOLUME@@;'+opts('scribes','musicPreference','inheritedVolume','pot-sound','musicPreference'));d['scenes']['scribes']=h
# Heart: audio on accepted answers and restoration; film pauses BGM, voice respects master preference.
h=d['scenes']['heart'];h=rep(h,'<label><input type="checkbox" id="reduced"> Reduce motion</label>','<label><input type="checkbox" id="reduced"> Reduce motion</label><button id="pot-sound" type="button" aria-pressed="true">Sound on</button>')
h=rep(h,'const inheritedMusic=@@POT_MUSIC@@,inheritedVolume=@@POT_VOLUME@@,FILM=','let musicPreference=@@POT_MUSIC@@;const inheritedVolume=@@POT_VOLUME@@,FILM=')
h=rep(h,'function openFilm(){','function openFilm(){potAudio?.film(true);');h=rep(h,'v.muted=false','v.muted=!musicPreference');h=rep(h,"$('close-film').focus()","v.muted=!musicPreference;v.volume=inheritedVolume/100;$('close-film').focus()")
h=rep(h,'function closeFilm(){','function closeFilm(){potAudio?.film(false);')
h=rep(h,'function reward(old,next,final=false){stopFX();','function reward(old,next,final=false){potCue(final?"restoration":"correct");stopFX();')
# Both typed and select miss paths use miss++.
assert h.count('miss++;')>=2;h=h.replace('miss++;','miss++;potCue("retry");')
for event in ['pot:heart-mastered','pot:heart-finish']:
 h=rep(h,"type:'"+event+"',...earnedHeart,reduced:reduced.checked","type:'"+event+"',...earnedHeart,reduced:reduced.checked,music:musicPreference,volume:inheritedVolume")
h=inject(h,opts('heart','musicPreference','inheritedVolume','pot-sound','musicPreference'));d['scenes']['heart']=h
for k in ['ten','precision']:
 h=d['scenes'][k]
 h,n=re.subn(r'function tone\(good\)\{[^\n]+\}',"function tone(good){potCue(good?'correct':'retry')}",h);assert n==1
 h=rep(h,'function openVideo(){','function openVideo(){')
 h=rep(h,"const d=$('film-dialog'),v=$('lesson-video');if(!v.src)","potAudio?.film(true);const d=$('film-dialog'),v=$('lesson-video');if(!v.src)")
 h=rep(h,"$('close-video').focus()","v.muted=!music;v.volume=volume/100;$('close-video').focus()")
 h=rep(h,'function closeVideo(){','function closeVideo(){potAudio?.film(false);')
 h=cue(h,'if(won&&!earned){','restoration')
 h=inject(h,opts(k,'music','volume','sound','music'));d['scenes'][k]=h
a.output.mkdir(parents=True,exist_ok=True)
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=rep(out,'RC2 Living Scroll Playtest</title>','RC2 Audio Upgrade Playtest</title>')
(a.output/'Power_of_Ten_RC2_Audio_Upgrade_Campaign_Playtest.html').write_text(out)
# Standalone listening room with original assets and labels.
items=[('Falling Seals','falling-seals',tracks['seals']),('Chamber of Scribes','scribes',tracks['scribes']),('Crystal Heart','crystal-heart',tracks['heart']),('Chamber of Ten','chamber-of-ten',tracks['ten']),('Crystal Crossing','crystal-crossing',tracks['precision'])]+[(k.replace('-',' ').title(),k,v) for k,v in cues.items()]
gallery='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Power of Ten — Audio Preview</title><style>body{font:17px system-ui;background:#0d2128;color:#f8eccd;max-width:840px;margin:auto;padding:24px}h1,h2{font-family:Georgia;color:#f0d097}button{font:600 16px system-ui;min-height:44px;padding:10px 16px;color:#f8eccd;background:#1d4146;border:1px solid #9f9367;border-radius:6px;cursor:pointer}button:focus-visible{outline:3px solid #76ddd1}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}header{display:flex;justify-content:space-between;align-items:center;gap:12px}#status{color:#97e3d4;min-height:24px}</style><header><h1>Sound of the Lost Civilization</h1><button id="stop">Stop audio</button></header><p>Play the original chapter music and event sounds. The preview plays one item at a time.</p><label>Volume <input id="level" type="range" min="0" max="100" value="70"></label><p id="status" role="status">Choose a sound.</p><h2>Chamber music</h2><main id="music"></main><h2>Gameplay effects</h2><main id="effects"></main><script>const items='+json.dumps(items)+';let active=null;function stop(){if(active){active.pause();active=null}document.getElementById("status").textContent="Stopped."}document.getElementById("stop").onclick=stop;const level=document.getElementById("level");level.oninput=()=>{if(active)active.volume=level.value/100*.55};items.forEach(([title,key,src],i)=>{const b=document.createElement("button");b.textContent="▶ "+title;b.onclick=()=>{stop();const a=new Audio(src);active=a;a.volume=level.value/100*.55;document.getElementById("status").textContent="Playing "+title;a.play().catch(()=>{if(active===a)document.getElementById("status").textContent="Playback blocked. Try again."});a.onended=()=>{if(active===a)stop()}};document.getElementById(i<5?"music":"effects").append(b)});document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()});</script></html>'
gallery=re.sub(r'@@POTASSET_(\d+)@@',lambda match:d['assets'][int(match[1])],gallery);(a.output/'Power_of_Ten_Audio_Preview.html').write_text(gallery)
print('Built campaign, audio listening room, 11 original tracks/cues.')
