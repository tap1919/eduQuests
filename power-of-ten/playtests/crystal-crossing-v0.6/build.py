import re,json,hashlib,pathlib,sys,base64
p=pathlib.Path; here=p(__file__).resolve().parent
source=p(sys.argv[1]) if len(sys.argv)>1 else here.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.5.html'
out=p(sys.argv[2]) if len(sys.argv)>2 else here.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.6.html'
assert hashlib.sha256(source.read_bytes()).hexdigest()=='02c6531747f37a4fd4306f874016532b08e2e73decbb532c96d9bdcc34656340'
s=source.read_text();m=re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',s,re.S);d=json.loads(m[1])
def rep(s,a,b):
 assert s.count(a)==1,(a,s.count(a));return s.replace(a,b,1)
film=here/'TEN_Explains_Rounding.mp4';token=''
if film.exists():
 token='@@POTASSET_%d@@'%len(d['assets']);d['assets'].append('data:video/mp4;base64,'+base64.b64encode(film.read_bytes()).decode())
d['precision']=9;d['scenes']['precision']=(here/'crossing.html').read_text().replace('@@PRECISION_FILM@@',token)
assert d['scenes']['ten'].count('Finish expedition →')==2
d['scenes']['ten']=d['scenes']['ten'].replace('Finish expedition →','Enter Crystal Crossing →')
a=s[:m.start()];z=s[m.end():]
a=rep(a,'Through the Chamber of Ten','Through Crystal Crossing')
a=rep(a,'grid-template-columns:repeat(4,minmax(0,1fr));gap:10px','grid-template-columns:repeat(5,minmax(0,1fr));gap:8px')
a=rep(a,'5 · Ten</span></div>','5 · Ten</span><span class="arrow" aria-hidden="true">→</span><span id="step-precision" class="step">6 · Precision</span></div>')
a=rep(a,'The Chamber of Ten is restored.','Crystal Crossing is restored.')
a=rep(a,'and mastered the powers of ten.','mastered the powers of ten, and restored Crystal Crossing.')
a=rep(a,'Independent powers-of-ten answers</div></div></div>','Independent powers-of-ten answers</div></div><div class="badge"><img id="precision-art" alt="Precision seal"><h2>Precision</h2><div class="score" id="precision-score"></div><div class="small">Independent rounding answers</div></div></div>')
a=rep(a,'The Scroll of Precision (future chapter; not yet playable).','Mummy’s Last Stand (future chapter; not yet playable).')
a=rep(a,'Return to the Chamber of Ten','Return to Crystal Crossing')
a=a.replace('@media(max-width:520px){.badges{grid-template-columns:1fr}', '@media(max-width:760px){.badges{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:520px){.badges{grid-template-columns:1fr}')
z=rep(z,"'scribes','heart','ten'];","'scribes','heart','ten','precision'];")
z=rep(z,"ten:'The Chamber of Ten'","ten:'The Chamber of Ten',precision:'Crystal Crossing'")
z=rep(z,'ten=null,reduced','ten=null,precision=null,reduced')
z=rep(z,"k==='ten'&&ten?","k==='ten'&&ten||k==='precision'&&precision?")
z=rep(z,'!oneResult||!stone||!scribe||!heart||!ten','!oneResult||!stone||!scribe||!heart||!ten||!precision')
z=rep(z,"$('live').textContent='Expedition complete. Four seals earned.'","$('precision-score').textContent=precision.independent+'/10';$('live').textContent='Expedition complete. Five seals earned.'")
z=rep(z,'Ten Seal earned. You may review or finish the expedition.','Ten Seal earned. You may review or enter Crystal Crossing.')
z=rep(z,"if(stage==='ten'&&d.type==='pot:ten-finish'&&ten){captureSettings(d);showSummary()}","""if(stage==='ten'&&d.type==='pot:ten-finish'&&ten){captureSettings(d);navigate('precision');return}
 if(stage==='precision'&&d.type==='pot:precision-mastered'&&validResult(d)){if(!precision)precision={independent:d.independent,correct:d.correct};captureSettings(d);$('live').textContent='Precision Seal earned. You may review or finish the expedition.';return}
 if(stage==='precision'&&d.type==='pot:precision-finish'&&precision){captureSettings(d);showSummary()}""")
z=rep(z,"stage='ten';$('summary')","stage='precision';$('summary')")
z=rep(z,'oneResult=stone=scribe=heart=ten=null','oneResult=stone=scribe=heart=ten=precision=null')
z=rep(z,"$('ten-art').src=DATA.assets[DATA.ten];","$('ten-art').src=DATA.assets[DATA.ten];$('precision-art').src=DATA.assets[DATA.precision];")
out.write_text(a+'<script id="pot-data" type="application/json">'+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+'</script>'+z)
print(out,len(out.read_bytes()),hashlib.sha256(out.read_bytes()).hexdigest())
stand=d['scenes']['precision'];stand=re.sub(r'@@POTASSET_(\d+)@@',lambda m:d['assets'][int(m[1])],stand).replace('@@POT_REDUCE@@','false').replace('@@POT_VOLUME@@','100').replace('@@POT_MUSIC@@','true')
(here.parent/'Power_of_Ten_Crystal_Crossing_Playtest.html').write_text(stand.replace('Finish expedition →','Finish challenge').replace("parent.postMessage({type:'pot:precision-finish',...earned,reduced:$('reduce').checked,music,volume},'*')","tell('The seal is yours. You may replay or review the scroll.',2);lesson()"))
