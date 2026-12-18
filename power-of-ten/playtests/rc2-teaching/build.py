import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='8b42ff53298508976124246f42310a9d5d37aeb313f37df2cd7b8d30cf9e9cad'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);root=Path(__file__).parent
specs=json.loads((root/'lessons.json').read_text());css=(root/'lesson.css').read_text();js=(root/'lesson.js').read_text()
def rep(h,o,n):
 assert h.count(o)==1,(o,h.count(o))
 return h.replace(o,n,1)
def pack(o):return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def helper(k):return rep(js,'@@TA_SPEC@@',pack(specs[k]))
for k in specs:
 h=d['scenes'][k];h=rep(h,'</style>',css+'</style>');h=rep(h,'<script>','<script>\n'+helper(k))
 if k=='one':
  hook='v=>{if(v)pauseSound();else if(musicEnabled)playSound()}'
  h=rep(h,"setupAwakening();change('scale')","setupAwakening();openTeachingOnce($('motion').checked,()=>change('scale'),"+hook+")")
  h=rep(h,"button('learn','Try a practice question →')+button('back','Return to expedition','')","button('learn','Try a practice question →')+button('back','Return to expedition','')+button('ta-watch','Watch TEN’s lesson','')")
  h=rep(h,"'surprise');$('learn').onclick","'surprise');$('ta-watch').onclick=()=>openTeaching($('motion').checked,undefined,"+hook+");$('learn').onclick")
 elif k=='seals':
  hook="v=>{if(v)stopReading();potAudio?.film(v)}"
  h=rep(h,'<button id="begin-untimed">Untimed adventure</button><button id="review-pos">Review Position</button>', '<button id="begin-untimed">Untimed adventure</button><button id="review-pos">Review Position</button><button id="ta-watch">Watch TEN’s lesson</button>')
  h=rep(h,"$('begin-fall').onclick=()=>{qTier=$('fall-tier').value;startFall(true)};$('begin-untimed').onclick=()=>{qTier=$('fall-tier').value;startFall(false)}", "$('ta-watch').onclick=()=>openTeaching($('reduce-motion').checked,undefined,"+hook+");$('begin-fall').onclick=()=>{qTier=$('fall-tier').value;openTeachingOnce($('reduce-motion').checked,()=>startFall(true),"+hook+")};$('begin-untimed').onclick=()=>{qTier=$('fall-tier').value;openTeachingOnce($('reduce-motion').checked,()=>startFall(false),"+hook+")}")
  h=rep(h,'<span class="rowinfo" id="seen">','<button id="ta-scroll-watch">Watch TEN’s lesson</button><span class="rowinfo" id="seen">')
  h=rep(h,"count()});$('practice').onclick=()=>start(2);return}","count()});$('ta-scroll-watch').onclick=()=>openTeaching($('reduce-motion').checked,undefined,"+hook+");$('practice').onclick=()=>start(2);return}")
 else:
  hook='v=>potAudio?.film(v)'
  h=rep(h,'<button class="primary" id="beginPractice">Begin guided practice</button>','<button class="primary" id="beginPractice">Begin guided practice</button> <button id="ta-watch">Watch TEN’s lesson</button>')
  h=rep(h,"Zeros hold the missing places.','explain');updateMechanism();$('lessonTitle').focus()}","Zeros hold the missing places.','explain');updateMechanism();$('lessonTitle').focus();openTeachingOnce(reduced.checked,undefined,"+hook+")}")
  h=rep(h,"$('beginPractice').onclick=()=>start('practice');","$('ta-watch').onclick=()=>openTeaching(reduced.checked,undefined,"+hook+");$('beginPractice').onclick=()=>start('practice');")
 d['scenes'][k]=h
out=s[:m.start(2)]+pack(d)+s[m.end(2):]
out=rep(out,'RC2 Cinematic Upgrade Playtest</title>','RC2 Teaching Academy Playtest</title>')
a.output.mkdir(parents=True,exist_ok=True)
(a.output/'Power_of_Ten_RC2_Teaching_Academy_Campaign_Playtest.html').write_text(out)
# Six lessons, only approved existing assets; no progress or game state in gallery.
scenes={}
for k in specs:
 scenes[k]='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{background:#0d2027;color:#f7e9c9;font:18px system-ui;padding:24px}button{min-height:44px;padding:10px 14px;border:1px solid #bfa26a;border-radius:6px;background:#e9c57c;color:#2d2113;font-weight:bold}'+css+'</style><body><h1>'+specs[k]['title']+'</h1><button id="start">Watch TEN’s lesson</button><script>'+helper(k)+'\ndocument.getElementById("start").onclick=()=>openTeaching(false);openTeaching(false);</script></body></html>'
for k,i in [('heart',56),('ten',57),('precision',58)]:
 scenes[k]='<!doctype html><html lang="en"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#0d2027;display:grid;place-items:center;min-height:100vh"><video controls playsinline preload="metadata" style="max-width:100%;max-height:95vh" src="@@POTASSET_'+str(i)+'@@"></video></body></html>'
preview={'scenes':scenes,'assets':{i:d['assets'][i] for i in [27,28,31,56,57,58]}}
html='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TEN's Teaching Academy</title><style>*{box-sizing:border-box}body{margin:0;background:#10272e;color:#f9e6bd;font:16px system-ui;height:100vh;display:flex;flex-direction:column}header{padding:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;border-bottom:1px solid #ac8c53}h1{font:700 22px Georgia;margin:0 10px 0 0}button{min-height:44px;border:1px solid #b89962;background:#213b43;color:#f9e6bd;border-radius:5px;padding:8px 12px;font-weight:bold}button[aria-pressed=true]{background:#e9c57c;color:#23190d}iframe{border:0;width:100%;flex:1;min-height:0}p{margin:6px 12px;color:#cce2de;font-size:14px}</style><header><h1>TEN’s Teaching Academy</h1>'''+''.join('<button data-key="'+k+'">'+title+'</button>' for k,title in [('one','Awakening'),('seals','Falling Seals'),('scribes','Scribes'),('heart','Crystal Heart'),('ten','Chamber of Ten'),('precision','Crystal Crossing')])+'''</header><p>Three new captioned visual lessons and three existing narrated films. Preview only; no progress saved.</p><iframe title="TEN lesson"></iframe><script id="preview-data" type="application/json">'''+pack(preview)+'''</script><script>const d=JSON.parse(document.querySelector('#preview-data').textContent);function open(k){document.querySelector('iframe').srcdoc=d.scenes[k].replace(/@@POTASSET_(\\d+)@@/g,(_,i)=>d.assets[i]);for(const b of document.querySelectorAll('button[data-key]'))b.setAttribute('aria-pressed',String(b.dataset.key===k))}for(const b of document.querySelectorAll('button[data-key]'))b.onclick=()=>open(b.dataset.key);open('one')</script></html>'''
(a.output/'Power_of_Ten_Teaching_Academy_Preview.html').write_text(html)
print('Built cumulative campaign and six-lesson preview.')
