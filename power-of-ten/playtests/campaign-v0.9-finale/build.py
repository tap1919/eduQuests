from pathlib import Path
import re,json
root=Path(__file__).resolve().parent.parent
base=root/'Power_of_Ten_Complete_Campaign_Playtest_v0.8.html'
s=base.read_text();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S)
data=json.loads(m[2]);outer=s[:m.start()]+'__DATA__'+s[m.end():]
scene=(root/'finale_playtest/finale.html').read_text()
data['scenes']['finale']=scene
def replace(s,a,b):
 assert a in s,a
 return s.replace(a,b,1)
outer=replace(outer,'Through Mummy’s Last Stand','Grand Archive Finale')
outer=replace(outer,'7 · Royal Tomb</span>','7 · Royal Tomb</span><span class="arrow" aria-hidden="true">→</span><span id="step-finale" class="step">Finale</span>')
outer=replace(outer,'<iframe id="archiveFrame"','<iframe id="finaleFrame" title="The Grand Archive Awakens" hidden></iframe><iframe id="archiveFrame"')
# Existing iframe styling uses general iframe selector; assert.
outer=replace(outer,'Royal Tomb restored.</h1>','The Lost Civilization restored.</h1>')
outer=replace(outer,'<button id="archive" class="primary">Explore Grand Archive preview →</button>','<button id="replay-finale" class="primary">Replay Grand Archive finale</button><button id="archive">Optional Living Scroll practice</button>')
outer=replace(outer,'The optional Archive includes work-in-progress scrolls and the Crimson Dragon teaser. Its preview rewards are separate from this campaign.','The Crimson Dragon Scroll awaits in the finale. Optional Living Scroll practice is separate from campaign rewards.')
outer=replace(outer,"archiveFrame=$('archiveFrame');","archiveFrame=$('archiveFrame'),finaleFrame=$('finaleFrame');")
outer=replace(outer,"'precision','boss'];","'precision','boss','finale'];")
outer=replace(outer,"boss:'Wrath of the Pharaoh'}","boss:'Wrath of the Pharaoh',finale:'The Grand Archive Awakens'}")
outer=replace(outer,"archiveOpen=false;","archiveOpen=false;")
outer=replace(outer,".replaceAll('@@POT_REDUCE@@'",".replaceAll('@@POT_PREVIEW@@','false').replaceAll('@@POT_GUARDIAN@@',String(boss?.guardian===true)).replaceAll('@@POT_REDUCE@@'")
outer=replace(outer,'function showSummary(){','''function closeFinale(){finaleFrame.hidden=true;finaleFrame.srcdoc=''}
function showFinale(){if(!oneResult||!stone||!scribe||!heart||!ten||!precision||!boss)return;if(archiveOpen)closeArchive();stage='finale';frame.hidden=true;$('summary').hidden=true;finaleFrame.hidden=false;finaleFrame.srcdoc=hydrate('finale');$('live').textContent='The Grand Archive Awakens';updateTrail();finaleFrame.focus()}
function showSummary(){''')
outer=replace(outer,"complete=true;stage='summary';","closeFinale();complete=true;stage='summary';")
outer=replace(outer,"window.addEventListener('message',e=>{if(e.source!==frame.contentWindow||archiveOpen)return;const d=e.data;if(!d||typeof d!=='object')return;","""window.addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object'||archiveOpen)return;if(e.source===finaleFrame.contentWindow){if(stage==='finale'&&d.type==='pot:finale-finish'){captureSettings(d);showSummary()}return}if(e.source!==frame.contentWindow)return;""")
outer=replace(outer,"captureSettings(d);showSummary()}","captureSettings(d);showSummary()}") # finale listener
outer=replace(outer,"misses:d.misses,guardian:d.guardian};captureSettings(d);showSummary()}","misses:d.misses,guardian:d.guardian};captureSettings(d);showFinale()}")
outer=replace(outer,"$('back').onclick=()=>","$('replay-finale').onclick=()=>{if(stage==='summary'&&complete&&!archiveOpen)showFinale()};\n$('back').onclick=()=>")
outer=replace(outer,"if(archiveOpen)closeArchive();oneResult=stone=", "if(archiveOpen)closeArchive();closeFinale();oneResult=stone=")
# Optional existing archive stays isolated. Finale replay keeps boss frame and best result loaded.
out=outer.replace('__DATA__',m[1]+json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+m[3])
(root/'Power_of_Ten_Complete_Campaign_Playtest_v0.9.html').write_text(out)
def hydrate(scene,guardian=True):
 return re.sub(r'@@POTASSET_(\d+)@@',lambda m:data['assets'][int(m[1])],scene).replace('@@POT_PREVIEW@@','true').replace('@@POT_GUARDIAN@@',str(guardian).lower()).replace('@@POT_MUSIC@@','true').replace('@@POT_VOLUME@@','100').replace('@@POT_REDUCE@@','false')
(root/'Power_of_Ten_Grand_Archive_Finale_Preview.html').write_text(hydrate(scene))
print('Built campaign and standalone preview')
