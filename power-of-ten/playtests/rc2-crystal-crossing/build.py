"""Build Crystal Crossing RC2 from the exact local cumulative Ten RC2 artifact."""
import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='623eac239bfe333e74bcddf74fa575934b63e1183e31e694b599f89f3853defd'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);h=d['scenes']['precision']
def replace(old,new):
 global h
 assert h.count(old)==1,old
 h=h.replace(old,new,1)
replace(re.search(r'const B=.*?;\n',h)[0],Path(__file__).with_name('upgrade.js').read_text()+'\n')
replace("function start(m){stopLesson();mode=m;phase=m;index=0;correct=independent=0;newQ()}","function start(m){stopLesson();mode=m;phase=m;index=0;correct=independent=0;if(m==='challenge')attemptItems=freshQuestions(tier);newQ()}")
replace("function q(){return(mode==='practice'?P:B[bank])[index]}","function q(){return mode==='practice'?P[index]:[item().n,item().p]}")
replace("meters();renderQuestion();tell('Find the closest multiple of the requested place.',1);focus()","meters();if(item()?.typed){typedQuestion();tell('Calculate the nearest multiple and type it to activate the platform.',1)}else{renderQuestion();tell('Find the closest multiple of the requested place.',1)}focus()")
replace("mode==='practice'?'Guided practice':'Independent challenge'","mode==='practice'?'Guided practice':'Independent challenge · '+TIERS[tier].name")
replace("$('challenge').onclick=()=>start('challenge')","$('challenge').onclick=tierPicker")
replace("$('retry').onclick=()=>{bank=(bank+1)%B.length;start('challenge')}","$('retry').onclick=tierPicker")
replace("+'<p><b>'+independent+' of 10 independent correct","+'<p><b>'+TIERS[tier].name+' · '+independent+' of 10 independent correct")
replace("Cross ten scored platforms.","Complete five platform choices and five typed answers.")
replace("['6.347',-2]];\nfunction lesson()","['6.347',-2],['9.995',-2],['999.5',0]];\nfunction lesson()")
replace("5–9 goes to the higher multiple.</p><div id=\"model\"","5–9 goes to the higher multiple. Exactly halfway rounds up. When a 9 rounds up, regroup into the next place (9.995 → 10.00 to the nearest hundredth).</p><div id=\"model\"")
replace("stopLesson();parent.postMessage({type:'pot:precision-finish'","stopLesson();if(parent===window){tell('Preview complete. You can replay or close this file.',2);return}parent.postMessage({type:'pot:precision-finish'")
replace('</style></head>','''.tier-picker{border:1px solid #a78950;border-radius:6px;padding:8px;display:grid;gap:7px;margin:10px 0}.tier-choice{display:flex;align-items:center;gap:10px;background:#fff5d8;border:1px solid #b29a61;padding:9px;border-radius:6px;cursor:pointer}.tier-choice:has(input:checked){outline:2px solid #176761}.tier-choice small{display:block;color:#604c31;margin-top:3px}.typed-answer{display:block;width:100%;padding:12px;margin:8px 0;border:1px solid #9c7e4e;border-radius:6px;background:#fff8dc;color:#302417;font:inherit;font-size:1.2rem;color-scheme:light}.typed-answer:focus-visible{outline:3px solid #176761;outline-offset:2px}.problem{overflow-wrap:anywhere}.pick{overflow-wrap:anywhere}</style></head>''')
d['scenes']['precision']=h
a.output.mkdir(parents=True,exist_ok=True)
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=out.replace('<title>Power of Ten: The Lost Civilization · RC2 Chamber of Ten Playtest</title>','<title>Power of Ten: The Lost Civilization · RC2 Crystal Crossing Playtest</title>',1)
(a.output/'Power_of_Ten_RC2_Crystal_Crossing_Campaign_Playtest.html').write_text(out)
stand=re.sub(r'@@POTASSET_(\d+)@@',lambda x:d['assets'][int(x[1])],h)
for key,val in [('REDUCE','false'),('MUSIC','true'),('VOLUME','75')]:stand=stand.replace('@@POT_'+key+'@@',val)
stand=stand.replace('Enter the royal tomb →','Finish preview')
assert '@@POT' not in stand
(a.output/'Power_of_Ten_Crystal_Crossing_RC2_Playtest.html').write_text(stand)
print('Built Crossing standalone and cumulative campaign.')
