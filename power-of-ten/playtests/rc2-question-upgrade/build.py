import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='06fc12317fd7424b5ae8cacb149db597defea32266a2306929c6d034e7848132'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);root=Path(__file__).parent;common=(root/'common.js').read_text()
css='.q-tier{max-width:100%;font:inherit;padding:9px;border:1px solid #b69a62;border-radius:5px;background:#173039;color:#fff2d4;min-height:44px;margin:6px 0}.q-tier:focus-visible{outline:3px solid #e8c46e;outline-offset:2px}'
def rep(h,old,new):
 assert h.count(old)==1,old
 return h.replace(old,new,1)
def inject(h,k,anchor):return rep(h,anchor,anchor+'\n'+common+(root/(k+'.js')).read_text())
# Scribes remains all typed, tier picker after practice and retry.
h=d['scenes']['scribes'];h=inject(h,'scribes',"const $=id=>document.getElementById(id),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};")
h=rep(h,'<div id="summaryPanel" hidden>','<div id="summaryPanel" hidden><div id="tierPanel"></div>')
h=rep(h,'else{bank=(bank+1)%CONTENT.banks.length;questions=CONTENT.banks[bank]}','else{questions=qDraw(sPools,qTier,makeScribeBank,10)}')
h=rep(h,"show('startCheck',mode==='practice');","scribeChoice();show('startCheck',mode==='practice');")
h=rep(h,"$('startCheck').onclick=()=>start('check');$('again').onclick=()=>start('check')","$('startCheck').onclick=scribeStart;$('again').onclick=scribeStart")
h=rep(h,"'Living Scroll · Independent check'","'Living Scroll · Independent check · '+QTIERS[qTier]")
h=rep(h,"if(phase==='summary'&&mastered)parent.postMessage","if(phase==='summary'&&mastered&&parent===window){say('Preview complete. Replay or close this file.','celebrate');return}if(phase==='summary'&&mastered)parent.postMessage")
h=rep(h,'</style>',css+'</style>');d['scenes']['scribes']=h
# Falling seals remains a lane task: new banks, tier before run, same warmups/countdown/health/gates.
h=d['scenes']['seals'];h=inject(h,'seals','const $=id=>document.getElementById(id);')
h=rep(h,"function fallQuestion(){let source=fallIndex<2?fallIndex:fallOrder[fallIndex-2];return FALL_DATA[source]}","function fallQuestion(){return fallIndex<2?fWarmups(qTier)[fallIndex]:fallOrder[fallIndex-2]}")
h=rep(h,"fallOrder=shuffled(Array.from({length:10},(_,i)=>i+2))","fallOrder=qDraw(fPools,qTier,makeFallBank,10)")
h=rep(h,"slots=[...n].map((ch,i)=>/\\d/.test(ch)?i:-1).filter(i=>i>=0),whole=slots.filter(i=>i<n.indexOf('.')).length,h=slots[q[1]-(4-whole)]","h=fHighlight(q)")
h=rep(h,"'+n+', highlighted digit '+n[h]+'","'+n+', highlighted digit '+n[h]+(n.split(n[h]).length>2?', occurrence '+(n.slice(0,h+1).split(n[h]).length-1):'')+'")
h=rep(h,"<p>'+ (fallIndex<2", "<p>'+ (fallIndex<2") if False else h
h=rep(h,"+' · What is the highlighted digit’s place?</p>","+' · '+QTIERS[qTier]+' · What is the highlighted digit’s place?</p>")
h=rep(h,"<div class=\"buttons\"><button id=\"begin-fall\"","'+qSelect('fall-tier',fDesc)+'<div class=\"buttons\"><button id=\"begin-fall\"")
h=rep(h,"$('begin-fall').onclick=()=>startFall(true);$('begin-untimed').onclick=()=>startFall(false)","$('fall-tier').onchange=()=>{qTier=$('fall-tier').value};$('begin-fall').onclick=()=>{qTier=$('fall-tier').value;startFall(true)};$('begin-untimed').onclick=()=>{qTier=$('fall-tier').value;startFall(false)}")
h=rep(h,"parent.postMessage({type:'pot:gate-ready'","if(parent===window){speak('Preview complete. Replay or close this file.');return}parent.postMessage({type:'pot:gate-ready'")
h=rep(h,"Find the decimal point first. Decide whether the highlighted digit is on its left or right.","Find the decimal point (imagine it after the ones if absent). Decide which side the highlighted digit is on.")
h=rep(h,'</style>',css+'</style>');d['scenes']['seals']=h
# Awakening tutorial remains guided, varied seven-mechanism content and practice pool.
h=d['scenes']['one'];h=inject(h,'one',"const task=$('task'), mq=matchMedia('(prefers-reduced-motion: reduce)');$('motion').checked=mq.matches||@@POT_REDUCE@@;")
h=rep(h,"s=s.trim();if(!/^(?:\\d+(?:\\.\\d+)?|\\.\\d+)$/.test(s))return '';","s=s.trim();if(!/^(?:(?:\\d+|\\d{1,3}(?:,\\d{3})+)(?:\\.\\d+)?|\\.\\d+)$/.test(s))return '';s=s.replaceAll(',','');")
h=rep(h,'const questions=[','let questions=[');h=rep(h,'const mechanisms=[','let mechanisms=[')
h=rep(h,"'<p class=\"caption\">Continue the expedition from the Academy gateway.</p>'","'<p class=\"caption\">Continue the expedition from the Academy gateway.</p>'+(intro===1?qSelect('awake-tier',aDesc):'')")
h=rep(h,"else change('scale')","else{qTier=$('awake-tier').value;setupAwakening();change('scale')}")
h=rep(h,"(code[0]===2?'two hundred forty-six':'three hundred twelve')","qWords(Number(code.join('')))")
h=rep(h,"code=code[0]===2?[3,1,2]:[2,4,6]","code=nextTutorialCode(code)")
h=rep(h,"scaleDigit=scaleDigit===5?3:5","scaleDigit=scaleDigit===9?1:scaleDigit+1")
h=rep(h,"systemInput(1,'Value of the 5')","systemInput(1,'Value of the indicated fractional digit')")
h=rep(h,"if(!feedback)msg(q.hint,'point');","if(!feedback)msg('Identify the requested place and its value.','point');")
h=rep(h,"if(practiced||practiceReveal){practiceIndex=0;practiceOK=practiceReveal=false;practiceMiss=0;practiceValue='';}","questions=qDraw(aPools,qTier,makeAwakeBank,2);practiceIndex=0;practiceOK=practiceReveal=false;practiceMiss=0;practiceValue='';")
h=rep(h,"'In '+q.n+', what is the value of the digit '+q.digit+'?'","q.ask")
h=rep(h,"practiceIndex=practiceIndex===0?2:practiceIndex===1?3:practiceIndex===2?0:1;","questions[practiceIndex]=qDraw(aPools,qTier,makeAwakeBank,1)[0];")
h=rep(h,"if(practiceIndex===0||practiceIndex===2)","if(practiceIndex===0)")
h=rep(h,"function checkSystem(){\n if(page!=='systems'||mechanismDone)return;\n const q=mechanisms[mechanismIndex];","function checkSystem(){\n if(page!=='systems'||mechanismDone)return;\n const q=mechanisms[mechanismIndex];if(q.kind==='scan'&&!mechanismValues[0]){response('Select the digit before checking its place and value.','warn');return}")
h=rep(h,"parent.postMessage({type:'pot:chapter-one-done'","if(parent===window){msg('Preview complete. Replay or close this file.','celebrate');return}parent.postMessage({type:'pot:chapter-one-done'")
h=rep(h,'2 of 7 mechanisms available','7 mechanisms available');h=rep(h,'</style>',css+'</style>');d['scenes']['one']=h
# Campaign and standalone previews with hydrated original media.
a.output.mkdir(parents=True,exist_ok=True)
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=out.replace('<title>Power of Ten: The Lost Civilization · RC2 Crystal Crossing Playtest</title>','<title>Power of Ten: The Lost Civilization · RC2 Educational Upgrade Playtest</title>',1)
(a.output/'Power_of_Ten_RC2_Educational_Upgrade_Campaign_Playtest.html').write_text(out)
for k,name in [('one','Awakening'),('seals','Falling_Seals'),('scribes','Chamber_of_Scribes')]:
 stand=re.sub(r'@@POTASSET_(\d+)@@',lambda x:d['assets'][int(x[1])],d['scenes'][k])
 for key,val in [('REDUCE','false'),('MUSIC','true'),('VOLUME','75')]:stand=stand.replace('@@POT_'+key+'@@',val)
 assert '@@POT' not in stand
 (a.output/f'Power_of_Ten_{name}_RC2_Playtest.html').write_text(stand)
print('Built three remaining chapters and cumulative campaign.')
