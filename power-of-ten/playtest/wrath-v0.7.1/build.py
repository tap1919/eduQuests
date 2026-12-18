import json,base64,mimetypes
from pathlib import Path
p=Path(__file__).resolve().parent
def data(f):
 path=p/f
 return 'data:'+('audio/mpeg' if path.suffix=='.mp3' else 'image/webp')+';base64,'+base64.b64encode(path.read_bytes()).decode()
# Avoid repeating embedded binary assets: image tags use the same map populated at startup.
s=(p/'boss.html').read_text()
import re
# CSS arena asset and intro emblem rendered initially; duplicated image src tokens converted to lightweight references except first appearance.
# All character & sound resources in one map; CSS arena loaded via direct data URL.
s=s.replace('@@arena.webp@@',data('arena.webp'))
s=re.sub(r'src="@@([^@]+\.webp)@@"',lambda m:'data-art="'+m[1]+'"',s)
assets={f.name:data(f.name) for f in p.glob('*.webp') if f.name!='arena.webp'}
a={"hero":[assets[f'hero{i}.webp'] for i in range(4)],"mummy":[assets[f'mummy{i}.webp'] for i in range(4)],"ten":[assets[f'ten{i}.webp'] for i in range(3)],"seal":[assets[f'seal{i}.webp'] for i in range(5)],"music":[data(f'phase{i}.mp3') for i in range(3)],"sfx":{k:data(k+'.mp3') for k in ['strike','curse','shift','victory','defeat']}}
pre="const artNames={}; for(const [prefix,arr] of Object.entries({hero:ASSETS.hero,mummy:ASSETS.mummy,ten:ASSETS.ten,seal:ASSETS.seal}))arr.forEach((v,i)=>artNames[prefix+i+'.webp']=v); document.querySelectorAll('[data-art]').forEach(e=>e.src=artNames[e.dataset.art]);"
ui=(p/'ui.js').read_text().replace('@@ASSETMAP@@',json.dumps(a,separators=(',',':'))).replace("const PHASE=",pre+"\nconst PHASE=")
s=s.replace('@@ENGINE@@',(p/'engine.js').read_text()).replace('@@BANK@@',(p/'bank.json').read_text().replace('<','\\u003c')).replace('@@UI@@',ui)
assert '@@' not in s
out=p.parent/'Power_of_Ten_Wrath_of_the_Pharaoh_v0.7.1.html'
out.write_text(s);print(out.name,out.stat().st_size)
