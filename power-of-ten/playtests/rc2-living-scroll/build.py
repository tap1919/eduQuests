import argparse,hashlib,json,re
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='268c0e18ca56aef9e802d3f5cab2df0c86afbfc87543e70dc9eaa64a38609c30'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);root=Path(__file__).parent
js=(root/'reveal.js').read_text();css=(root/'reveal.css').read_text()
def rep(h,old,new):
 assert h.count(old)==1,(old,h.count(old))
 return h.replace(old,new,1)
def inject(h,extra=''):
 return rep(rep(h,'<script>','<script>\n'+js+'\n'+extra+'\n'),'</style>',css+'</style>')
def wrap(h,original,render,title,asset,reduce):
 h=rep(h,'function '+original+'(){','function '+render+'(){')
 return inject(h,f"function {original}(){{livingReveal('{title}','@@POTASSET_{asset}@@',{render},{reduce})}}")
h=d['scenes']['one'];assert h.count("change('scroll')")==2;h=h.replace("change('scroll')","revealPosition()")
h=rep(h,'</style>',".scroll-screen{border:26px solid transparent;border-image:url('@@POTASSET_11@@') 38 8 fill / 26px 8px stretch;background:#f4dfab;padding:10px 16px}.scroll-screen .action-row{margin-bottom:2px}</style>")
d['scenes']['one']=inject(h,"function revealPosition(){livingReveal('Scroll of Position','@@POTASSET_10@@',()=>change('scroll'),$('motion').checked)}")
h=d['scenes']['heart'];h=rep(h,'()=>{model();openFilm()}','()=>model(true)');h=rep(h,'function model(){','function renderHeartScroll(){')
d['scenes']['heart']=inject(h,"function model(autoFilm){livingReveal('Scroll of Hidden Values','@@POTASSET_7@@',()=>{renderHeartScroll();if(autoFilm===true)openFilm()},reduced.checked)}")
d['scenes']['ten']=wrap(d['scenes']['ten'],'lesson','renderTenScroll','Scroll of Ten',8,"$('reduce').checked")
d['scenes']['precision']=wrap(d['scenes']['precision'],'lesson','renderPrecisionScroll','Scroll of Precision',9,"$('reduce').checked")
h=d['scenes']['scribes'];h=rep(h,"phase='opened';drawDiscovery(t);","phase='opened';lsScribeFresh=true;drawDiscovery(t);");h=rep(h,'function enterHall(){','function enterHall(){lsScribeFresh=false;');h=rep(h,'function lesson(){','function renderScribesScroll(){')
d['scenes']['scribes']=inject(h,"let lsScribeFresh=false;function lesson(){if(!discovered)return;if(lsScribeFresh){lsScribeFresh=false;renderScribesScroll();return}livingReveal('Scroll of the Scribes','@@POTASSET_6@@',renderScribesScroll,reduced.checked)}")
for k in ['seals','archive']:
 h=d['scenes'][k]
 # Reopening an already discovered scroll immediately plays its original canvas animation.
 h=rep(h,'goto(!replay&&history[id]?.opened?1:0)','goto(0);if(!replay&&history[id]?.opened)activateArtifact()')
 h=rep(h,"$('review').onclick=()=>{complete=false;goto(1)}","$('review').onclick=()=>{complete=false;goto(0);activateArtifact()}")
 d['scenes'][k]=h
a.output.mkdir(parents=True,exist_ok=True)
out=s[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+s[m.end(2):]
out=rep(out,'RC2 Educational Upgrade Playtest</title>','RC2 Living Scroll Playtest</title>')
(a.output/'Power_of_Ten_RC2_Living_Scroll_Campaign_Playtest.html').write_text(out)
# Gallery for direct artist/player review, uses actual game assets and same helper.
gallery='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Power of Ten — Living Scroll Preview</title><style>body{font:17px system-ui;background:#10262e;color:#f7e6bc;max-width:760px;margin:auto;padding:24px}h1{font: bold 36px Georgia}main{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}main button{min-height:106px;border:1px solid #a8925e;border-radius:8px;background:#1e3c42;color:#fff0c8;font:700 17px Georgia;cursor:pointer;padding:10px;display:grid;justify-items:center;align-content:center;gap:8px}main img{width:60px;height:60px;object-fit:contain}button:focus-visible{outline:3px solid #7df4de}label{display:block;margin:20px 0}'''+css+'''</style><h1>Living Scrolls</h1><p>Choose an artifact to preview the campaign’s shared scroll animation. Reopen any scroll to replay.</p><label><input type="checkbox" id="reduce"> Reduce motion</label><main id="gallery"></main><p id="status" role="status"></p><script>'''+js+'''const items=[['Scroll of Position','@@POTASSET_10@@'],['Scroll of the Scribes','@@POTASSET_6@@'],['Scroll of Hidden Values','@@POTASSET_7@@'],['Scroll of Ten','@@POTASSET_8@@'],['Scroll of Precision','@@POTASSET_9@@']];for(const [name,seal] of items){const b=document.createElement('button'),im=document.createElement('img');im.src=seal;im.alt='';b.append(im,name);b.onclick=()=>livingReveal(name,seal,()=>{document.getElementById('status').textContent=name+' opened.';b.focus()},document.getElementById('reduce').checked);document.getElementById('gallery').append(b)}</script></html>'''
gallery=re.sub(r'@@POTASSET_(\d+)@@',lambda x:d['assets'][int(x[1])],gallery)
(a.output/'Power_of_Ten_Living_Scroll_Preview.html').write_text(gallery)
print('Built cumulative campaign and five-scroll preview')
