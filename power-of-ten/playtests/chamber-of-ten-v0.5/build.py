import re,json,hashlib,pathlib,sys,base64
p=pathlib.Path
source=p(sys.argv[1]) if len(sys.argv)>1 else p('../Power_of_Ten_Complete_Campaign_Playtest_v0.4.html')
out=p(sys.argv[2]) if len(sys.argv)>2 else p('../Power_of_Ten_Complete_Campaign_Playtest_v0.5.html')
assert hashlib.sha256(source.read_bytes()).hexdigest()=='b4a965af99290f8075bbf063b570bab5b00553079fe6efa7852701fd417f95d5'
s=source.read_text();m=re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',s,re.S);d=json.loads(m[1])
def rep(s,a,b):
 assert s.count(a)==1,(a,s.count(a));return s.replace(a,b,1)
film=p(__file__).with_name('TEN_Explains_Powers_of_Ten.mp4').read_bytes();assert len(d['assets'])==57;d['assets'].append('data:video/mp4;base64,'+base64.b64encode(film).decode());d['ten']=8; d['scenes']['ten']=p(__file__).with_name('chamber.html').read_text()
assert d['scenes']['heart'].count('Finish expedition →')==2
d['scenes']['heart']=d['scenes']['heart'].replace('Finish expedition →','Enter the Chamber of Ten →')
a=s[:m.start()];z=s[m.end():]
a=rep(a,'Through Crystal Heart','Through the Chamber of Ten')
a=rep(a,'grid-template-columns:repeat(3,minmax(0,1fr));gap:14px','grid-template-columns:repeat(4,minmax(0,1fr));gap:10px')
a=rep(a,'4 · Crystal Heart</span></div>','4 · Crystal Heart</span><span class="arrow" aria-hidden="true">→</span><span id="step-ten" class="step">5 · Ten</span></div>')
a=rep(a,'The Crystal Heart is restored.','The Chamber of Ten is restored.')
a=rep(a,'restored the Scribes mechanism and awakened the Crystal Heart.','restored the Scribes mechanism, awakened the Crystal Heart and mastered the powers of ten.')
a=rep(a,'Independent expanded-form answers</div></div></div>','Independent expanded-form answers</div></div><div class="badge"><img id="ten-art" alt="Ten seal"><h2>Ten</h2><div class="score" id="ten-score"></div><div class="small">Independent powers-of-ten answers</div></div></div>')
a=rep(a,'The Scroll of Ten (future chapter; not yet playable).','The Scroll of Precision (future chapter; not yet playable).')
a=rep(a,'Return to the Crystal Heart','Return to the Chamber of Ten')
z=rep(z,"'scribes','heart'];","'scribes','heart','ten'];")
z=rep(z,"heart:'Chapter Four — The Crystal Heart'","heart:'Chapter Four — The Crystal Heart',ten:'The Chamber of Ten'")
z=rep(z,'heart=null,reduced','heart=null,ten=null,reduced')
z=rep(z,"k==='heart'&&heart?","k==='heart'&&heart||k==='ten'&&ten?")
z=rep(z,'!oneResult||!stone||!scribe||!heart','!oneResult||!stone||!scribe||!heart||!ten')
z=rep(z,"$('live').textContent='Expedition complete. Three seals earned.'","$('ten-score').textContent=ten.independent+'/10';$('live').textContent='Expedition complete. Four seals earned.'")
z=rep(z,'Hidden Values Seal earned. You may review or finish the expedition.','Hidden Values Seal earned. You may review or enter the Chamber of Ten.')
z=rep(z,"if(stage==='heart'&&d.type==='pot:heart-finish'&&heart){captureSettings(d);showSummary()}","""if(stage==='heart'&&d.type==='pot:heart-finish'&&heart){captureSettings(d);navigate('ten');return}
 if(stage==='ten'&&d.type==='pot:ten-mastered'&&validResult(d)){if(!ten)ten={independent:d.independent,correct:d.correct};captureSettings(d);$('live').textContent='Ten Seal earned. You may review or finish the expedition.';return}
 if(stage==='ten'&&d.type==='pot:ten-finish'&&ten){captureSettings(d);showSummary()}""")
z=rep(z,"stage='heart';$('summary')","stage='ten';$('summary')")
z=rep(z,'oneResult=stone=scribe=heart=null','oneResult=stone=scribe=heart=ten=null')
z=rep(z,"$('heart-art').src=DATA.assets[DATA.heart];","$('heart-art').src=DATA.assets[DATA.heart];$('ten-art').src=DATA.assets[DATA.ten];")
out.write_text(a+'<script id="pot-data" type="application/json">'+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+'</script>'+z)
print(out,len(out.read_bytes()),hashlib.sha256(out.read_bytes()).hexdigest())
# also standalone test delivery with inherited assets
stand=d['scenes']['ten'];stand=re.sub(r'@@POTASSET_(\d+)@@',lambda m:d['assets'][int(m[1])],stand).replace('@@POT_REDUCE@@','false').replace('@@POT_VOLUME@@','100').replace('@@POT_MUSIC@@','true')
p('../Power_of_Ten_Chamber_of_Ten_Playtest.html').write_text(stand.replace('Finish expedition →','Finish challenge').replace("parent.postMessage({type:'pot:ten-finish',...earned,reduced:$('reduce').checked,music,volume},'*')","tell('The seal is yours. You may replay the challenge or review the scroll.',2);lesson()"))
