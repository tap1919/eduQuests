import json,re,hashlib,base64,sys
from pathlib import Path
here=Path(__file__).resolve().parent
source=Path(sys.argv[1]) if len(sys.argv)>1 else here.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.6.html'
out=Path(sys.argv[2]) if len(sys.argv)>2 else here.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.7.html'
assert hashlib.sha256(source.read_bytes()).hexdigest()=='70af854f5f87199a8ff5ea7b31836cc5798531b275e7b03015bdedc04832d526'
s=source.read_text();m=re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',s,re.S);d=json.loads(m[1])
def rep(s,a,b):
 assert s.count(a)==1,(a,s.count(a));return s.replace(a,b,1)
boss=(here/'boss.html').read_text().replace('@@BANK@@',(here/'bank.js').read_text())
for i in range(4):
 token='@@POTASSET_%d@@'%len(d['assets']);d['assets'].append('data:image/webp;base64,'+base64.b64encode((here/f'mummy-{i}.webp').read_bytes()).decode());boss=boss.replace(f'@@MUMMY{i}@@',token)
boss=boss.replace('@@POTASSET_5@@','@@POTASSET_%d@@'%d['stone'])
d['scenes']['boss']=boss
d['scenes']['precision']=d['scenes']['precision'].replace('Finish expedition →','Enter the royal tomb →')
a=s[:m.start()];z=s[m.end():]
a=rep(a,'Through Crystal Crossing','Through Mummy’s Last Stand')
a=rep(a,'6 · Precision</span></div>','6 · Precision</span><span class="arrow" aria-hidden="true">→</span><span id="step-boss" class="step">7 · Royal Tomb</span></div>')
a=rep(a,'Crystal Crossing is restored.','Royal Tomb restored.')
a=rep(a,'the Crystal Heart mastered the powers of ten, and restored Crystal Crossing.','the Crystal Heart, mastered the powers of ten, crossed Crystal Crossing and defeated the mummy.')
a=rep(a,'<p><b>Next discovery:</b> Mummy’s Last Stand (future chapter; not yet playable).</p>','<div class="badge"><h2 id="guardian-title">Final battle</h2><div class="score" id="boss-score"></div><p id="guardian-copy"></p><div id="boss-skills" class="small"></div></div>')
a=rep(a,'Return to Crystal Crossing','Return to the royal tomb')
z=rep(z,"'ten','precision'];","'ten','precision','boss'];")
z=rep(z,"precision:'Crystal Crossing'","precision:'Crystal Crossing',boss:'The Mummy’s Last Stand'")
z=rep(z,'precision=null,reduced','precision=null,boss=null,reduced')
z=rep(z,"k==='precision'&&precision?","k==='precision'&&precision||k==='boss'&&boss?")
z=rep(z,'!ten||!precision)return','!ten||!precision||!boss)return')
z=rep(z,"$('live').textContent='Expedition complete. Five seals earned.'","""$('guardian-title').textContent=boss.guardian?'Guardian of Ten earned!':'Mummy defeated';$('boss-score').textContent=boss.total+'/20 first answers';$('guardian-copy').textContent=boss.guardian?'All five skills mastered.':'Victory earned. Score at least 3/4 in every skill to become Guardian of Ten.';$('boss-skills').textContent=['Place value','Standard form','Expanded form','Powers of ten','Rounding'].map((x,i)=>x+' '+boss.scores[i]+'/4').join(' · ');$('live').textContent=boss.guardian?'Expedition complete. Guardian of Ten earned.':'Expedition complete. Mummy defeated.'""")
z=rep(z,"'Precision Seal earned. You may review or finish the expedition.'","'Precision Seal earned. You may review or enter the royal tomb.'")
z=rep(z,"if(stage==='precision'&&d.type==='pot:precision-finish'&&precision){captureSettings(d);showSummary()}","""if(stage==='precision'&&d.type==='pot:precision-finish'&&precision){captureSettings(d);navigate('boss');return}
 if(stage==='boss'&&d.type==='pot:boss-result'&&validBoss(d)){if(!boss||d.guardian&&!boss.guardian)boss={scores:[...d.scores],total:d.total,guardian:d.guardian};captureSettings(d);$('live').textContent=boss.guardian?'Guardian of Ten earned!':'Mummy defeated.';return}
 if(stage==='boss'&&d.type==='pot:boss-finish'&&boss){captureSettings(d);showSummary()}""")
z=rep(z,'function captureSettings(d)',"""function validBoss(d){return Array.isArray(d.scores)&&d.scores.length===5&&d.scores.every(n=>Number.isInteger(n)&&n>=0&&n<=4)&&d.total===d.scores.reduce((a,b)=>a+b,0)&&d.total>=16&&d.victory===true&&d.guardian===d.scores.every(n=>n>=3)}
function captureSettings(d)""")
z=rep(z,"stage='precision';$('summary')","stage='boss';$('summary')")
z=rep(z,'ten=precision=null;complete','ten=precision=boss=null;complete')
out.write_text(a+'<script id="pot-data" type="application/json">'+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+'</script>'+z)
stand=re.sub(r'@@POTASSET_(\d+)@@',lambda m:d['assets'][int(m[1])],boss).replace('@@POT_REDUCE@@','false').replace('@@POT_MUSIC@@','true').replace('@@POT_VOLUME@@','100')
stand=stand.replace('Complete expedition →','Finish battle').replace("if(earned&&phase==='result')parent.postMessage({type:'pot:boss-finish',...earned,reduced:$('reduce').checked,music,volume},'*')","if(earned&&phase==='result'){tell('Battle concluded. Review or replay whenever you like.',2);$('finish').hidden=true}")
(here.parent/'Power_of_Ten_Mummys_Last_Stand_Playtest.html').write_text(stand)
print('assets',d['stone'],len(d['assets']),'size',out.stat().st_size,'SHA256',hashlib.sha256(out.read_bytes()).hexdigest())
