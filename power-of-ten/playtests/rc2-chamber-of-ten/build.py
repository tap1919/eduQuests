"""Build a reversible Ten-only patch to the Crystal Heart RC2 campaign."""
import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='82f8b071e0224ff46d48ebfe7d17cd8175ebe5921cf0f72a0ec8a342e69e138b'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);h=d['scenes']['ten']
def replace(old,new):
 global h
 assert h.count(old)==1,old
 h=h.replace(old,new,1)
replace(re.search(r'const B=.*?;\n',h)[0],Path(__file__).with_name('upgrade.js').read_text()+'\n')
replace("function start(m){stopLesson();mode=m;phase=m;index=0;correct=independent=0;newQ()}","function start(m){stopLesson();mode=m;phase=m;index=0;correct=independent=0;if(m==='challenge')attemptItems=freshQuestions(tier);newQ()}")
replace("function q(){return(mode==='practice'?P:B[bank])[index]}","function q(){return mode==='practice'?P[index]:[item().n,item().s]}")
replace("meters();renderQuestion();tell('Move the digits by the requested power of ten.',1);focus()","meters();if(item()?.typed){typedQuestion();tell('Calculate the value using the zero-count rule.',1)}else{renderQuestion();tell('Move the digits by the requested power of ten.',1)}focus()")
replace("mode==='practice'?'Guided practice':'Independent challenge'","mode==='practice'?'Guided practice':'Independent challenge · '+TIERS[tier].name")
replace("$('challenge').onclick=()=>start('challenge')","$('challenge').onclick=tierPicker")
replace("$('retry').onclick=()=>{bank=(bank+1)%B.length;start('challenge')}","$('retry').onclick=tierPicker")
replace("+'<p><b>'+independent+' of 10 independent correct","+'<p><b>'+TIERS[tier].name+' · '+independent+' of 10 independent correct")
replace("tell('Watch the digits change places. The decimal point stays fixed.',1)","tell('Count the zeros in the power of ten: that tells you how many places the digits shift. Multiply left; divide right. The decimal point stays fixed.',1)")
replace("<p>Each place to the left is ten times as large. Each place to the right is one tenth as large.</p>","<div class=\"zero-rule\"><strong>Count the zeros in the power of ten.</strong><div class=\"zero-grid\"><span>10 → 1 place</span><span>100 → 2 places</span><span>1,000 → 3 places</span></div><p>Multiply: move digits left. Divide: move digits right. The decimal point never moves.</p></div>")
replace("<p><b>Remember:</b> do not just add or remove zeros. Move each digit the correct number of places.</p>","<p><b>Remember:</b> zeros in the multiplier or divisor count shifts, not zeros in the starting number. To find a missing starting value, undo the operation.</p>")
replace("feedback(misses?'Count '+Math.abs(s)+' place'","feedback(misses?'Count '+Math.abs(s)+' zero'+(Math.abs(s)>1?'s':'')+' in the power of ten. Shift '+Math.abs(s)+' place'")
replace("stopLesson();clearTimeout(fxTimer);parent.postMessage({type:'pot:ten-finish'","stopLesson();clearTimeout(fxTimer);if(parent===window){tell('Preview complete. You can replay or close this file.',2);return}parent.postMessage({type:'pot:ten-finish'")
replace('</style></head>','''.zero-rule{background:#fff5d8;border:1px solid #b29a61;border-radius:6px;padding:8px;margin:8px 0}.zero-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-top:5px}.zero-grid span{background:#e3d19c;border-radius:4px;padding:5px;text-align:center;font-weight:700;font-size:clamp(12px,1.5vw,16px)}.zero-rule p{margin:5px 0 0}.tier-picker{border:1px solid #a78950;border-radius:6px;padding:8px;display:grid;gap:7px;margin:10px 0}.tier-choice{display:flex;align-items:center;gap:10px;background:#fff5d8;border:1px solid #b29a61;padding:9px;border-radius:6px;cursor:pointer}.tier-choice:has(input:checked){outline:2px solid #176761}.tier-choice small{display:block;color:#604c31;margin-top:3px}.typed-answer{display:block;width:100%;padding:12px;margin:8px 0;border:1px solid #9c7e4e;border-radius:6px;background:#fff8dc;color:#302417;font:inherit;font-size:1.2rem;color-scheme:light}.typed-answer:focus-visible{outline-color:#176761}.problem{overflow-wrap:anywhere}</style></head>''')
d['scenes']['ten']=h
a.output.mkdir(parents=True,exist_ok=True)
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=out.replace('<title>Power of Ten: The Lost Civilization · RC2 Crystal Heart Playtest</title>','<title>Power of Ten: The Lost Civilization · RC2 Chamber of Ten Playtest</title>',1)
(a.output/'Power_of_Ten_RC2_Chamber_of_Ten_Campaign_Playtest.html').write_text(out)
stand=re.sub(r'@@POTASSET_(\d+)@@',lambda x:d['assets'][int(x[1])],h)
for key,val in [('REDUCE','false'),('MUSIC','true'),('VOLUME','75')]:stand=stand.replace('@@POT_'+key+'@@',val)
stand=stand.replace('Enter Crystal Crossing →','Finish preview')
assert '@@POT' not in stand
(a.output/'Power_of_Ten_Chamber_of_Ten_RC2_Playtest.html').write_text(stand)
print('Built Ten standalone and cumulative campaign.')
