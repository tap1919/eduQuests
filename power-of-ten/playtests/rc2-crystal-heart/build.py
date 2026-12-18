"""Build from the exact local RC1 artifact. No network, no new media."""
import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes()
assert hashlib.sha256(raw).hexdigest()=='68c33117ddf13e9da470139352f1556d934dd03d545decb20ec7a955f8126fb8'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);h=d['scenes']['heart']
def replace(old,new):
 global h
 assert h.count(old)==1,old
 h=h.replace(old,new,1)
# Remove obsolete fixed quiz banks, leave the lesson and guided practice intact.
data=re.search(r'const DATA=(.*?);\n',h);values=json.loads(data[1]);del values['banks'];replace(data[0],'const DATA='+json.dumps(values,ensure_ascii=False,separators=(',',':'))+';\n')
replace('const panel=$(\'panel\'), meter=$(\'meter\');','const panel=$(\'panel\'), meter=$(\'meter\');\n'+Path(__file__).with_name('upgrade.js').read_text())
replace("questions=p==='practice'?DATA.practice:DATA.banks[bank]","questions=p==='practice'?DATA.practice:freshQuestions(tier)")
replace('order=shuffle(q().options);','if(phase===\'challenge\'){typedQuestion();focusHeading();return}order=shuffle(q().options);')
# Preserve guided result summary and allow students to choose difficulty there.
replace("$('challenge').onclick=()=>start('challenge');$('review').onclick=model;focusHeading();return}finish()", "$('challenge').onclick=tierPicker;$('review').onclick=model;focusHeading();return}finish()")
replace("$('retry').onclick=()=>{bank=(bank+1)%DATA.banks.length;start('challenge')};$('review').onclick=()=>{bank=(bank+1)%DATA.banks.length;lamps=0;stopFX();model()}", "$('retry').onclick=tierPicker;$('review').onclick=()=>{lamps=0;stopFX();model()}")
replace("+'<p><strong>'+independent+' of 10 independent correct", "+'<p><strong>'+TIERS[tier].name+' · '+independent+' of 10 independent correct")
replace('</style></head>', '''.tier-picker{border:1px solid #ae905c;border-radius:6px;padding:8px;display:grid;gap:7px;margin:12px 0}.tier-choice{display:flex;align-items:center;gap:10px;background:#fff2ce;border:1px solid #b89a62;padding:10px;border-radius:6px;cursor:pointer}.tier-choice:has(input:checked){outline:2px solid #176761}.tier-choice small{display:block;color:#604c31;margin-top:3px}.heart-answer{display:block;width:100%;padding:12px;margin:8px 0 12px;border:1px solid #9c7e4e;border-radius:6px;background:#fff8dc;color:#302417;font:inherit;font-size:1.2rem}.heart-answer:focus-visible{outline:3px solid #176761;outline-offset:2px}.heart-prompt{overflow-wrap:anywhere;font-size:clamp(20px,3vw,34px);line-height:1.35}</style></head>''')
# Standalone completion avoids sending a meaningless event to itself.
replace("function finishHeart(){if(!earnedHeart)return;stopFX();closeFilm();parent.postMessage", "function finishHeart(){if(!earnedHeart)return;stopFX();closeFilm();if(parent===window){tell('Preview complete. You can replay the challenge or close this file.');return}parent.postMessage")
d['scenes']['heart']=h
a.output.mkdir(parents=True,exist_ok=True)
# Keep outer campaign unchanged except for the explicitly identified title and heart payload.
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=out.replace('<title>Power of Ten: The Lost Civilization · v1.0 Release Candidate 1</title>','<title>Power of Ten: The Lost Civilization · RC2 Crystal Heart Playtest</title>',1)
(a.output/'Power_of_Ten_RC2_Crystal_Heart_Campaign_Playtest.html').write_text(out)
stand=re.sub(r'@@POTASSET_(\d+)@@',lambda x:d['assets'][int(x[1])],h)
for key,val in [('REDUCE','false'),('MUSIC','true'),('VOLUME','75')]:stand=stand.replace('@@POT_'+key+'@@',val)
stand=stand.replace('Enter the Chamber of Ten →','Finish preview').replace('Campaign playtest ·','RC2 Crystal Heart preview ·')
assert '@@POT' not in stand
(a.output/'Power_of_Ten_Crystal_Heart_RC2_Playtest.html').write_text(stand)
print('Built exact RC1 campaign with heart-only update and standalone preview.')
