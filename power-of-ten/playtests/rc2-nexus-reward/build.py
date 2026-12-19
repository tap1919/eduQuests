import argparse,base64,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args();root=Path(__file__).parent
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='7d6a58ec411b36f67deba7786393974898b1b3479c4ba41b7db07701faad6c57'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);assert len(d['assets'])==102
def asset(name,mime):return 'data:'+mime+';base64,'+base64.b64encode((root/name).read_bytes()).decode()
d['assets'] += [asset('nexus-gauntlet.webp','image/webp'),asset('nexus-crystal.webp','image/webp')]
def rep(s,x,y):
 assert s.count(x)==1,(x,s.count(x))
 return s.replace(x,y,1)
def pack(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
html=(root/'reward.html').read_text();dialog=(root/'dialog.html').read_text();css=(root/'reward.css').read_text();js=(root/'reward.js').read_text()
out=s[:m.start(2)]+pack(d)+s[m.end(2):]
out=rep(out,'RC2 Narrated Teaching Academy Playtest</title>','RC2 Nexus Reward Playtest</title>')
out=rep(out,'</style></head><body>',css+'</style></head><body>')
anchor='<div class="actions" style="justify-content:center;flex-wrap:wrap"><button id="replay-finale"'
out=rep(out,anchor,html+anchor)
out=rep(out,'<p id="live" class="sr"',dialog+'<p id="live" class="sr"')
out=rep(out,'function resetProgress(){','function resetProgress(){nexusReset();')
out=rep(out,'function showSummary(){','function showSummary(revealNexus=false){')
out=rep(out,"storeCheckpoint();$('summaryTitle').focus()}","storeCheckpoint();$('summaryTitle').focus();nexusRender();if(revealNexus)nexusShow()}")
out=rep(out,"captureSettings(d);showSummary()}return}","captureSettings(d);showSummary(true)}return}")
out=rep(out,"$('restart').onclick=restartCampaign;","$('restart').onclick=restartCampaign;\n"+js)
a.output.mkdir(parents=True,exist_ok=True)
(a.output/'Power_of_Ten_RC2_Nexus_Reward_Campaign_Playtest.html').write_text(out)
# Standalone art/reveal/print preview is a demo only. In preview certificates are watermarked SAMPLE.
preview_css='''*{box-sizing:border-box}body{margin:0;padding:20px;background:#0b1b21;color:#f6e4bc;font:16px/1.45 system-ui}main{max-width:1000px;margin:auto}h1{font:700 38px Georgia;color:#f5d18b;margin:12px 0}header{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}button{min-height:44px;cursor:pointer;font:700 14px system-ui;background:#233d40;border:1px solid #a88b58;color:#f7e9ce;border-radius:5px;padding:8px 12px}button:focus-visible{outline:3px solid #9ef0e3}#preview-state{margin:8px 0;color:#b5d3ca}main .nexus-panel{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}@media(max-width:620px){main .nexus-panel{grid-template-columns:1fr}}'''
preview_js='''const $=id=>document.getElementById(id),DATA={assets:{102:ART,103:CRYSTAL,85:CHIME}};let complete=true,stage='summary',archiveOpen=false,resumePending=false,reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,music=true,volume=75,oneResult={},stone={},scribe={},heart={},ten={},precision={},boss={guardian:true,total:16};const validOne=()=>true,validResult=()=>true,validSavedBoss=()=>true;
'''.replace('ART',json.dumps(d['assets'][102])).replace('CRYSTAL',json.dumps(d['assets'][103])).replace('CHIME',json.dumps(d['assets'][85]))
preview_js+=js.replace("boss.guardian?'Guardian of Ten — Mastery Award':'Expedition Completion Award'","boss.guardian?'SAMPLE — Guardian of Ten':'SAMPLE — Expedition Completion'").replace("name;',","name;',")
preview_js+='''
$('preview-mode').onchange=()=>{boss.guardian=$('preview-mode').value==='guardian';nexusRender();$('preview-state').textContent='Illustration only · no actual progress or award is saved.'};
$('preview-motion').onchange=()=>{reduced=$('preview-motion').checked};$('preview-motion').checked=reduced;
$('preview-sound').onchange=()=>{music=$('preview-sound').checked};nexusRender();
'''
preview='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Nexus Gauntlet — Reward Preview</title><style>'+preview_css+css+'</style></head><body><main><header><h1>The Nexus Gauntlet</h1></header><p id="preview-state">Illustration only · no actual progress or award is saved.</p><label>Preview award <select id="preview-mode"><option value="guardian">Guardian of Ten</option><option value="victory">Pharaoh victory only</option></select></label> <label><input type="checkbox" id="preview-motion">Reduce motion</label> <label><input type="checkbox" id="preview-sound" checked>Sound</label>'+html+'</main>'+dialog+'<script>'+preview_js+'</script></body></html>'
(a.output/'Power_of_Ten_Nexus_Gauntlet_Reward_Preview.html').write_text(preview)
print('Built reward preview and cumulative campaign.')
