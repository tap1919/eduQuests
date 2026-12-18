import json,re,pathlib
root=pathlib.Path(__file__).resolve().parent.parent
p=root/'Power_of_Ten_Complete_Campaign_Playtest_v0.7.html'
s=p.read_text(); m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]); outer=s[:m.start()]+ '___PAYLOAD___'+s[m.end():]
def rep(s,a,b):
 assert a in s,a
 return s.replace(a,b,1)
boss=(root/'Power_of_Ten_Wrath_of_the_Pharaoh_v0.7.1.html').read_text()
boss=rep(boss,'<button id="retry" class="gold">','<button id="campaign-next" class="gold" hidden>Continue to expedition summary →</button><button id="retry" class="gold">')
boss=rep(boss,"muted=false,reduced=matchMedia","muted=!@@POT_MUSIC@@,reduced=@@POT_REDUCE@@||matchMedia")
boss=rep(boss,"const music=ASSETS.music.map", "const campaignVolume=@@POT_VOLUME@@;\nconst music=ASSETS.music.map")
boss=rep(boss,'a.volume=.72','a.volume=.72*campaignVolume/100');boss=rep(boss,'a.volume=.8','a.volume=.8*campaignVolume/100')
boss=rep(boss,"$('result').hidden=false;$('result-title').focus();","$('campaign-next').hidden=!won;$('campaign-next').onclick=()=>{if(mode!=='result'||game.state!==s||s.status!=='victory')return;stopSfx();parent.postMessage({type:'pot:boss-finish',scores:[...s.scores],asked:[...s.asked],total:s.hits,misses:s.misses,heroHp:s.hero,bossHp:s.boss,victory:true,guardian:outcome.guardian,reduced,music:!muted,volume:campaignVolume},'*')};$('result').hidden=false;$('result-title').focus();")
def asset(m):
 a=m[0]
 if a not in d['assets']:d['assets'].append(a)
 return '@@POTASSET_'+str(d['assets'].index(a))+'@@'
d['scenes']['boss']=re.sub(r'data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+',asset,boss)
one=d['scenes']['one']
one=rep(one,'function render(){', (root/'campaign_playtest/systems.js').read_text()+'\nfunction render(){')
one=rep(one,"button('next','View restoration results →')","button('next','Scan the next mechanism →')")
one=rep(one,"if(codeOK)$('next').onclick=()=>change('done')","if(codeOK)$('next').onclick=()=>{mechanismIndex=0;systemReset();change('systems')}")
one=rep(one,"else if(page==='scroll'){","else if(page==='systems'){renderSystem()}\nelse if(page==='scroll'){")
one=rep(one,'Two of the seven Chapter One mechanisms are available in this playtest; the remaining five are not yet remastered.','All seven mechanisms are restored. The passage into the lower temple is open.')
one=rep(one,'CHAPTER ONE · AVAILABLE PREVIEW COMPLETE','CHAPTER ONE · COMPLETE')
one=rep(one,'You restored two mechanisms!','You restored all seven mechanisms!')
one=rep(one,'restored!==2','restored!==7||!mechanismDone||mechanismIndex!==4')
one=rep(one,"page='intro';intro=restored", "page='intro';mechanismIndex=0;systemReset();intro=restored")
one=rep(one,"else if(page==='scroll'&&scrollStep===1){const q=questions", "else if(page==='systems'&&!mechanismDone){const q=mechanisms[mechanismIndex];msg(hintLevel%2?q.hint:q.example,'think')}else if(page==='scroll'&&scrollStep===1){const q=questions")
one=rep(one,"(page==='code'&&codeOK)||(page==='scroll'", "(page==='code'&&codeOK)||(page==='systems'&&mechanismDone)||(page==='scroll'")
a=one.index("const names=['Meet TEN'");b=one.index("$('lights')",a)
one=one[:a]+"""const names=['Meet TEN','Power of ten','Navigation code','Digit scan','Expanded form','Empty places','Decimal bridge','Final seal'];const active=page==='intro'?0:page==='scale'?1:page==='code'?2:page==='systems'?mechanismIndex+3:-1;$('trail').innerHTML=names.map((n,i)=>'<div class="'+(i===active?'active':i===0&&page!=='intro'||i>0&&i<=restored?'complete':'')+'">'+n+'</div>').join('');"""+one[b:]
one=rep(one,'</style>','.system-slots{flex-wrap:wrap;gap:5px}.system-slots .slot{min-width:62px;flex:1 1 62px}.system-slots .slot button{width:100%;min-width:0}.system-slots .slot small{font-size:11px}#sys-place{color:#f2e5c8;background:#0b1d26}.trail{flex-wrap:wrap}#task label[for^="sys-"]{display:block;margin-top:8px}</style>')
d['scenes']['one']=one
outer=outer.replace('The Mummy’s Last Stand','Wrath of the Pharaoh').replace('available Chapter One training','seven Awakening mechanisms').replace(' (2 available)','').replace('d.restored===2&&d.shards===40','d.restored===7&&d.shards===140')
a=outer.index('function validBoss(');b=outer.index('function captureSettings',a)
outer=outer[:a]+"""function validBoss(d){return Array.isArray(d.scores)&&Array.isArray(d.asked)&&d.scores.length===5&&d.asked.length===5&&d.scores.every((n,i)=>Number.isInteger(n)&&n>=0&&Number.isInteger(d.asked[i])&&d.asked[i]>=n&&d.asked[i]<=4)&&d.total===16&&d.total===d.scores.reduce((a,b)=>a+b,0)&&Number.isInteger(d.misses)&&d.misses>=0&&d.misses<=4&&d.asked.reduce((a,b)=>a+b,0)===16+d.misses&&Math.max(...d.asked)-Math.min(...d.asked)<=1&&d.heroHp===100-20*d.misses&&d.bossHp===0&&d.victory===true&&d.guardian===d.scores.every(n=>n>=3)}
"""+outer[b:]
a=outer.index(" if(stage==='boss'&&d.type==='pot:boss-result'");b=outer.index('\n});',a)
outer=outer[:a]+""" if(stage==='boss'&&d.type==='pot:boss-finish'&&validBoss(d)){if(!boss||d.guardian&&!boss.guardian||d.guardian===boss.guardian&&d.misses<boss.misses)boss={scores:[...d.scores],asked:[...d.asked],total:d.total,misses:d.misses,guardian:d.guardian};captureSettings(d);showSummary()}
"""+outer[b:]
outer=outer.replace("boss.total+'/20 first answers'","boss.total+'/'+boss.asked.reduce((a,b)=>a+b,0)+' correct strikes · best victory'").replace("boss.scores[i]+'/4'","boss.scores[i]+'/'+boss.asked[i]").replace('Score at least 3/4 in every skill','Land at least three correct strikes in every skill')
outer=outer.replace('Mummy defeated','Pharaoh defeated').replace('mummy defeated','Pharaoh defeated')
out=outer.replace('___PAYLOAD___',m[1]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')+m[3])
(root/'Power_of_Ten_Complete_Campaign_Playtest_v0.8.html').write_text(out)
print('built',len(out),len(d['assets']))
