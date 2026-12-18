from pathlib import Path
import json,re
root=Path(__file__).resolve().parent.parent
base=root/'Power_of_Ten_Complete_Campaign_Playtest_v0.9.html'
s=base.read_text();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S)
d=json.loads(m[2]);outer=s[:m.start()]+'__POT_DATA__'+s[m.end():]
def rep(s,a,b):
 assert a in s,a
 return s.replace(a,b,1)
# Clarify browser read-aloud is accessibility, not the approved TEN voice.
for k in ('seals','archive'):
 d['scenes'][k]=d['scenes'][k].replace('id="read-ten">Read TEN','id="read-ten" title="Optional device voice, not TEN narration">Read captions').replace("'Read TEN'","'Read captions'")
# Carry music preference and volume through the earlier chapter bridge; sound still requires a gesture.
v=d['scenes']['seals']
v=rep(v,'let musicOn=false,musicToken=0','let musicPreference=@@POT_MUSIC@@,inheritedVolume=@@POT_VOLUME@@,musicOn=false,musicToken=0')
v=v.replace('a.volume=.22','a.volume=.22*inheritedVolume/100').replace('a.volume=.08','a.volume=.08*inheritedVolume/100').replace("$('archive-music').volume=.22","$('archive-music').volume=.22*inheritedVolume/100")
v=rep(v,'if(musicOn){a.pause();musicOn=false;','if(musicOn){musicPreference=false;a.pause();musicOn=false;')
v=rep(v,'musicOn=true;m.textContent','musicPreference=true;musicOn=true;m.textContent')
v=rep(v,"...awardedFallResult,reduced:$('reduce-motion').checked","...awardedFallResult,reduced:$('reduce-motion').checked,music:musicPreference,volume:inheritedVolume")
d['scenes']['seals']=v
v=d['scenes']['gate']
v=rep(v,"audio.preload='auto';audio.volume=.65;","audio.preload='auto';audio.volume=.65*@@POT_VOLUME@@/100;$('mute').checked=!@@POT_MUSIC@@;")
v=rep(v,"type:'pot:enter-hall',reduced:reduced.checked","type:'pot:enter-hall',reduced:reduced.checked,music:!$('mute').checked,volume:@@POT_VOLUME@@")
d['scenes']['gate']=v
v=d['scenes']['scribes']
v=rep(v,"{type:'pot:finish-expedition'}","{type:'pot:finish-expedition',reduced:reduced.checked}")
v=rep(v,"type:'pot:scribe-mastered',independent:ind,correct:c","type:'pot:scribe-mastered',independent:ind,correct:c,reduced:reduced.checked")
d['scenes']['scribes']=v
# Preserve asset indices, erase only confirmed unused historical data for rollback clarity.
used={int(i) for scene in d['scenes'].values() for i in re.findall(r'@@POTASSET_(\d+)@@',scene)}
used.update(v for k,v in d.items() if k not in ('assets','scenes') and type(v)==int)
for i in range(len(d['assets'])):
 if i not in used:d['assets'][i]=''
assert set(range(len(d['assets'])))-used=={59,60,61,62}
outer=rep(outer,'Complete playtest · Grand Archive Finale','v1.0 Release Candidate 1')
outer=rep(outer,'</style>','''#resume-panel{flex:1;min-height:0;overflow:auto;background:linear-gradient(0deg,#081319dd,#08131955),var(--hall) center/cover;display:grid;place-items:center;padding:18px}.resume-card{max-width:620px;width:100%;text-align:center;background:#101f25f5;border:1px solid #d0a76b;border-radius:12px;padding:clamp(16px,3vw,30px)}.resume-card h1{font:normal clamp(28px,4vw,44px) Georgia,serif;color:#ffe2a1;margin:8px 0}.resume-card p{line-height:1.45}.resume-card button{min-height:44px;font-size:15px}.resume-card .actions{justify-content:center;flex-wrap:wrap}.save-status{font-size:11px;color:#b8e2d7;max-width:260px;line-height:1.2}#save-status[hidden]{display:none}.badge{min-width:0}.badge img{max-width:100%}.badge h2{overflow-wrap:anywhere;font-size:clamp(15px,2vw,22px)}.result .actions button{min-height:44px}@media(max-width:550px){.save-status{font-size:10px;max-width:unset}.top{column-gap:7px}.result .actions{gap:5px}.result .actions button{min-height:42px}}@media(max-height:700px) and (min-width:761px){#summary{padding:8px}.result{padding:12px}.result h1{font-size:30px;margin:4px}.result p{margin:5px 0}.badges{margin:8px 0;gap:6px}.badge{padding:6px}.badge img{width:58px;height:58px}.badge h2{font-size:17px}.small{font-size:12px}.result .actions{margin-top:6px}}@media(max-width:520px){.badges{grid-template-columns:repeat(2,minmax(0,1fr))}.badge:last-child{grid-column:1/-1}.badge h2{font-size:17px}}</style>''')
outer=rep(outer,'<button id="restart">Restart adventure</button>','<span id="save-status" class="save-status" role="status"></span><button id="restart">Restart adventure</button>')
outer=rep(outer,'<iframe id="gameFrame"','''<section id="resume-panel" hidden aria-labelledby="resume-title"><div class="resume-card"><div class="small">POWER OF TEN · THE LOST CIVILIZATION</div><h1 id="resume-title" tabindex="-1">Welcome back, explorer</h1><p id="resume-details"></p><div class="actions"><button id="resume-save" class="primary">Resume saved adventure</button><button id="temporary-play">Play temporary adventure</button></div><p class="small">Temporary play leaves the original checkpoint untouched. Local checkpoints remember completed chapters, not individual questions. One anonymous save per browser and origin.</p><button id="replace-save">Replace saved adventure</button></div></section><iframe id="gameFrame"''')
outer=rep(outer,'Standalone expedition preview. Rewards are session-based; original campaign progress is unchanged.','Your checkpoint is stored only in this browser when local storage is available. Temporary adventures do not change the saved checkpoint.')
outer=rep(outer,'function captureSettings(d)',(root/'rc_playtest/save.js').read_text()+'\nfunction captureSettings(d)')
outer=rep(outer,'stage=k;frame.hidden=false;','stage=k;frameStage=k;frame.hidden=false;')
outer=rep(outer,"$('live').textContent=frame.title;updateTrail()","$('live').textContent=frame.title;updateTrail();storeCheckpoint()")
outer=rep(outer,"updateTrail();finaleFrame.focus()","updateTrail();storeCheckpoint();finaleFrame.focus()")
outer=rep(outer,"updateTrail();$('summaryTitle').focus()","updateTrail();storeCheckpoint();$('summaryTitle').focus()")
# During the resume choice, ignore any message from an old inactive iframe.
outer=rep(outer,"if(!d||typeof d!=='object'||archiveOpen)return;","if(!d||typeof d!=='object'||archiveOpen||resumePending)return;")
outer=rep(outer,"d.restored===7&&d.shards===140&&d.discovered===true&&typeof d.read==='boolean'&&typeof d.practiced==='boolean'","d.discovered===true&&validOne(d)")
# Save confirmed awards immediately; on reload move to the subsequent checkpoint.
for label in ['Scribes Seal earned.','Hidden Values Seal earned.','Ten Seal earned.','Precision Seal earned.']:
 # locate the event and insert settings + persistence before return
 pat=r"('\$?"+re.escape(label)+r"[^']*';)return"
 # exact text is assigned to live textContent
 start=outer.index(label);end=outer.index(';return}',start)
 outer=outer[:end+1]+'captureSettings(d);storeCheckpoint();'+outer[end+1:]
outer=rep(outer,"stage='boss';$('summary').hidden=true;frame.hidden=false;updateTrail();frame.focus()","if(frameStage!=='boss'){navigate('boss');return}stage='boss';$('summary').hidden=true;frame.hidden=false;updateTrail();storeCheckpoint();frame.focus()")
a=outer.index("$('restart').onclick=");b=outer.index("\n$('stone-art')",a);outer=outer[:a]+"$('restart').onclick=restartCampaign;"+outer[b:]
outer=rep(outer,"navigate('opening');\n\n</script>","initCampaign();\n\n</script>")
out=outer.replace('__POT_DATA__',m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+m[3])
(root/'Power_of_Ten_The_Lost_Civilization_v1.0_RC1.html').write_text(out)
print('Built RC1, removed unreferenced historical assets:',set(range(len(d['assets'])))-used)
