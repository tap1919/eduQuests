import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='058c7b67d192a28291b7e3b91805cb8366fbe8cb0813839ba5e881c94e4b5f49'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);root=Path(__file__).parent
def rep(h,o,n):
 assert h.count(o)==1,(o,h.count(o))
 return h.replace(o,n,1)
def art(i):return '@@POTASSET_'+str(i)+'@@'
heart=lambda restored:"<img class='heart-core' src='"+art(54)+"'>"+(''.join("<img class='heart-stone' style='left:"+str(x)+"%' src='"+art(55)+"'>" for x in [18,33,50,67,82]) if restored else '')
ten='<div class="ten-ring">10</div>'
bridge='<div class="chasm"></div><div class="bridge">'+''.join('<div class="stone" style="--w:'+str(round(82-i*6.1,1))+'%"></div>' for i in range(10))+'</div>'
specs=[
 dict(key='bridge-scribes',title='The Scribes Seal Awakens',source=2,dest=53,seal=6,source_fx='<div class="glow" style="top:55%;opacity:.7"></div>',dest_fx=heart(False),destination='Crystal Heart',music=90,beats=[['Scribes Seal restored','The inscriptions have been decoded. The Scribes Seal is yours.'],['The passage opens','Golden light leads from the restored mechanism toward the next chamber.'],['The Crystal Heart','The crystal awaits. Use expanded form to recover its hidden values.']]),
 dict(key='bridge-heart',title='The Crystal Heart Shines',source=53,dest=48,seal=7,source_fx=heart(True),dest_fx=ten,destination='Chamber of Ten',music=91,beats=[['Hidden Values Seal restored','The five crystal pedestals are energized. The Crystal Heart is restored.'],['Power flows onward','The restored Heart illuminates the passage to the next mechanism.'],['The Chamber of Ten','Discover how the value of digits changes when multiplying or dividing by powers of ten.']]),
 dict(key='bridge-ten',title='The Chamber of Ten Restored',source=48,dest=53,seal=8,source_fx=ten,dest_fx=bridge,destination='Crystal Crossing',music=92,beats=[['Ten Seal restored','The rings are energized. You have mastered the powers of ten.'],['The next crossing','Follow the light from the restored chamber toward the bridge.'],['Crystal Crossing','The path is fractured. Use rounding to find the nearest safe platforms.']])]
template=(root/'bridge.html').read_text();js=(root/'bridge.js').read_text();css=(root/'bridge.css').read_text()
for spec in specs:
 h=template
 args={'TITLE':spec['title'],'CSS':css,'JS':js,'SOURCE':art(spec['source']),'DEST':art(spec['dest']),'SEAL':art(spec['seal']),'SOURCE_FX':spec['source_fx'],'DEST_FX':spec['dest_fx']}
 for k,v in args.items():h=h.replace('@@'+k+'@@',v)
 h=rep(h,'@@SPEC@@',json.dumps({'key':spec['key'],'destination':spec['destination'],'music':art(spec['music']),'beats':spec['beats']},ensure_ascii=False,separators=(',',':')))
 d['scenes'][spec['key']]=h
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=rep(out,'RC2 Audio Upgrade Playtest</title>','RC2 Cinematic Upgrade Playtest</title>')
out=rep(out,"let stage='opening'","let pendingBridge=null,bridgeSequence=0;\nlet stage='opening'")
out=rep(out,'function navigate(k){if(!stages.includes(k))return;','function navigate(k){if(!stages.includes(k))return;pendingBridge=null;')
anchor='function closeFinale(){'
routing="""// Transitional visuals are not new progression stages; save the already-unlocked destination.
const bridgeRoutes={scribes:{key:'bridge-scribes',to:'heart',title:'The Scribes Seal Awakens'},heart:{key:'bridge-heart',to:'ten',title:'The Crystal Heart Shines'},ten:{key:'bridge-ten',to:'precision',title:'The Chamber of Ten Restored'}};
function launchBridge(from){const r=bridgeRoutes[from];if(!r||stage!==from||pendingBridge||!({scribes:scribe,heart:heart,ten:ten}[from]))return;const token=++bridgeSequence;pendingBridge={...r,token};stage=r.to;frameStage=r.key;frame.hidden=false;$('summary').hidden=true;frame.title=r.title;frame.srcdoc=hydrate(r.key).replaceAll('@@POT_BRIDGE_TOKEN@@',String(token));$('live').textContent=r.title;updateTrail();storeCheckpoint();frame.focus()}
"""
out=rep(out,anchor,routing+anchor)
out=rep(out,'if(e.source!==frame.contentWindow)return;','if(e.source!==frame.contentWindow)return;\n if(pendingBridge){const r=pendingBridge;if(d.type===\'pot:bridge-finish\'&&d.bridge===r.key&&d.token===r.token){captureSettings(d);navigate(r.to)}return}')
for from_,event,to_ in [('scribes','pot:finish-expedition','heart'),('heart','pot:heart-finish','ten'),('ten','pot:ten-finish','precision')]:
 anchor="captureSettings(d);navigate('"+to_+"');return}"
 assert out.count(anchor)==1,(event,out.count(anchor))
 out=rep(out,anchor,"captureSettings(d);launchBridge('"+from_+"');return}")
a.output.mkdir(parents=True,exist_ok=True)
(a.output/'Power_of_Ten_RC2_Cinematic_Upgrade_Campaign_Playtest.html').write_text(out)
# Small standalone preview with same scene source and only the referenced media hydrated on demand.
ids=sorted(set(int(v) for spec in specs for v in re.findall(r'@@POTASSET_(\d+)@@',d['scenes'][spec['key']])))
preview={'scenes':{spec['key']:d['scenes'][spec['key']] for spec in specs},'assets':{i:d['assets'][i] for i in ids}}
preview_html='''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Power of Ten — Cinematic Preview</title><style>*{box-sizing:border-box}html,body{height:100%;margin:0;background:#0b171d;color:#f8e4bf;font:16px system-ui}body{display:flex;flex-direction:column}header{padding:10px 14px;background:#172d32;border-bottom:1px solid #ad8a50;display:flex;flex-wrap:wrap;align-items:center;gap:8px}h1{font:700 21px Georgia;margin:2px 5px 2px 0}button{min-height:44px;padding:8px 12px;font:700 14px system-ui;border:1px solid #ad8a50;border-radius:6px;color:#f8e4bf;background:#1d3a40;cursor:pointer}button[aria-pressed=true]{background:#e9bc70;color:#241a10}button:focus-visible{outline:3px solid #8eece0}iframe{flex:1;min-height:0;width:100%;border:0}#status{margin:0;padding:4px 14px;color:#b6e1d8;font-size:13px}</style></head><body><header><h1>Cinematic Preview</h1><button data-key="bridge-scribes">Scribes → Heart</button><button data-key="bridge-heart">Heart → Ten</button><button data-key="bridge-ten">Ten → Crossing</button></header><p id="status" role="status">Select a transition to preview it.</p><iframe id="frame" title="Cinematic"></iframe><script id="preview-data" type="application/json">'''+json.dumps(preview,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+'''</script><script>const DATA=JSON.parse(document.getElementById('preview-data').textContent),frame=document.getElementById('frame'),status=document.getElementById('status');let token=0,key='',music=true,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function open(k){key=k;token++;for(const b of document.querySelectorAll('button[data-key]'))b.setAttribute('aria-pressed',String(b.dataset.key===key));frame.srcdoc=DATA.scenes[key].replace(/@@POTASSET_(\\d+)@@/g,(_,i)=>DATA.assets[i]).replaceAll('@@POT_BRIDGE_TOKEN@@',String(token)).replaceAll('@@POT_REDUCE@@',String(reduced)).replaceAll('@@POT_MUSIC@@',String(music)).replaceAll('@@POT_VOLUME@@','75');status.textContent='Preview only — no game progress is recorded.'}for(const b of document.querySelectorAll('button[data-key]'))b.onclick=()=>open(b.dataset.key);window.addEventListener('message',e=>{const d=e.data;if(e.source!==frame.contentWindow||!d||d.type!=='pot:bridge-finish'||d.token!==token||d.bridge!==key)return;music=d.music;reduced=d.reduced;status.textContent='Cinematic complete. Select any transition to replay.';frame.srcdoc='<!doctype html><html><body style="background:#0b171d;color:#f8e4bf;font:18px Georgia;text-align:center;padding:40px">Preview complete. Choose a cinematic above to replay.</body></html>'});open('bridge-scribes');</script></body></html>'''
(a.output/'Power_of_Ten_Cinematic_Preview.html').write_text(preview_html)
print('Three original-asset cinematic scenes plus cumulative playtest and direct preview.')
