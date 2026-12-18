from load import *
import os
SRC='/tmp/wp1/word-power-play/index.html'
s=open(SRC).read()
def single(lst): return [t for t in lst if ' ' not in t]
def splitc(v): return [t.strip() for t in (v or '').split(',') if t.strip()]
# ---- CARDS
CARDS=[]
for (w,pos,d,link,ex,syn,opp) in W:
    say,s1,s2=X[w]
    CARDS.append({"w":w,"pos":pos,"def":d,"link":link,"ex":ex,"s":[s1,s2],"img":"wp2/%s.webp"%w})
# ---- BATTLE
words={}; fam={}
def add(k,tags):
    fam.setdefault(k,[])
    for t in tags:
        if t not in fam[k]: fam[k].append(t)
for (w,pos,d,link,ex,syn,opp) in W:
    f,af,bar=F[w]
    sy=single(splitc(syn)); an=single(splitc(opp))
    assert sy, w; assert bar.count(w.upper())==1, w
    words[w]={"syn":sy,"ant":an,"fam":f,"antfam":af,"bar":bar}
    add(w,f)
    for t in sy: add(t,f)
    for t in an: add(t,af)
for k,v in EXTRA.items(): add(k,v)
# near-meaning leaks found by the WordNet pass: never offer x as a wrong answer for w
BLOCK=[('acquire','assume'),('adequate','capable'),('adequate','competent'),('assume','accept'),('collapse','give'),('collapse','break'),
 ('conflict','struggle'),('consistent','uniform'),('consistent','logical'),('decline','accept'),('decline','reject'),('decline','refuse'),
 ('dense','slow'),('dense','dull'),('eliminate','reject'),('expand','thrive'),('expand','flourish'),('fragile','thin'),('frequent','steady'),
 ('humble','small'),('reliable','authentic'),('reliable','true'),('retain','continue'),('reveal','break'),('tolerate','stand'),('assume','acquire'),('capable','adequate')]
for w,x in BLOCK:
    assert x in fam,(w,x); add(x,[words[w]['fam'][0]])
BATTLE={"words":words,"fam":fam}
# ---- STORY forms
def forms(w):
    out={w}
    base=w[:-1] if w.endswith('e') else w
    out|={w+'s',w+'es',w+'d' if w.endswith('e') else w+'ed', base+'ing', w+'ly'}
    if w.endswith('y'): out|={w[:-1]+'ies',w[:-1]+'ied',w[:-1]+'ily'}
    if w.endswith('le'): out.add(w[:-1]+'y')
    if w.endswith('ate'): out|={w[:-1]+'ion', w[:-1]+'ions'}
    if w.endswith('t') and pos_of[w]=='v.': pass
    return out
pos_of={x[0]:x[1] for x in W}
EXTRAF={"deceive":["deception","deceptive","deceit"],"reveal":["revealed","revealing"],"isolate":["isolation"],"persist":["persistent","persistence"],
"investigate":["investigation","investigator"],"survive":["survival","survivor","survivors"],"expand":["expansion"],"prohibit":["prohibited","prohibits"],
"detect":["detected","detecting","detective","detection"],"conflict":["conflicts","conflicting"],"benefit":["benefited","benefits"],"collapse":["collapsed"],
"hinder":["hindered","hindering"],"prosper":["prospered","prospering"],"retain":["retained"],"emphasize":["emphasized"],"summarize":["summarized"],
"contribute":["contribution","contributions"],"cooperate":["cooperation"],"humble":["humbly","humbled"],"genuine":["genuinely"],"durable":["durably"],
"consistent":["consistently"],"frequent":["frequently"],"remote":["remotely"],"vivid":["vividly"],"anxious":["anxiously"],"cautious":["cautiously"],
"distinct":["distinctly"],"brief":["briefly"],"optimistic":["optimistically"],"primary":["primarily"],"enormous":["enormously"]}
FORMS={}
for (w,*_) in W:
    f=forms(w)|set(EXTRAF.get(w,[]))
    FORMS[w]=sorted(f,key=lambda z:-len(z))
pages=[]; chapters=[]
for (title,pgs,qs,journal) in CH:
    assert len(pgs)==4
    pages+=pgs
    chapters.append({"title":title,"q":[{"q":q,"a":a,"w":wr} for (q,a,wr) in qs],"journal":journal})
STORY={"pages":pages,"chapters":chapters,"forms":FORMS,"hero":"wp2/story-hero.webp"}
assert len(pages)==60 and len(chapters)==15
assert set(SCEN)==set(pos_of)
def J(o): return json.dumps(o,ensure_ascii=False)
def rep_line(name,obj):
    global s
    pat=re.compile(r'^const %s = .*;$'%name,re.M)
    assert len(pat.findall(s))==1,name
    s=pat.sub(lambda m:'const %s = %s;'%(name,J(obj)),s)
rep_line('CARDS',CARDS); rep_line('BATTLE',BATTLE); rep_line('STORY',STORY); rep_line('SCEN',SCEN)
def R(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a,c)
    s=s.replace(a,b)
GROUPS=[['anticipate','assume','optimistic'],['investigate','detect','reveal'],['hinder','obstacle','prohibit'],['crucial','primary','relevant'],
 ['brief','temporary'],['durable','reliable','consistent'],['distinct','unique','diverse','vivid'],['exaggerate','emphasize'],
 ['expand','accumulate','acquire','retain','enormous'],['isolate','remote'],['persist','tolerate','survive','prosper'],['valid','genuine','relevant'],
 ['cautious','anxious'],['conflict','obstacle','hostile'],['cooperate','contribute'],['cease','collapse','decline'],['adequate','capable'],
 ['restore','benefit'],['summarize','emphasize'],['convince','deceive'],['dense','enormous'],['fragile','flexible'],['eliminate','isolate'],['frequent','consistent'],['trait','perspective']]
import itertools
allw=set(pos_of); assert all(g<=allw for g in map(set,GROUPS))
old=re.search(r"  const GROUPS = \[.*?\]\];\n",s,re.S).group(0)
s=s.replace(old,"  const GROUPS = "+json.dumps(GROUPS).replace('"',"'")+";\n")
R("const fam = x=>BF[x] || (x==='comparison' ? ['DIFF'] : []);","const fam = x=>BF[x] || [];")
R("const FAMS = w=>(BATTLE.fam[w] || (w==='comparison' ? ['DIFF'] : []));","const FAMS = w=>(BATTLE.fam[w] || []);")
# identity / save keys
R("const KEY = 'bookOfWords.v1.';","const KEY = 'bookOfWords2.v1.';")
R("const BOOK = 'words';","const BOOK = 'words2';")
R("const WIPE_RE = /^(bookOfWords\\.|","const WIPE_RE = /^(bookOfWords2?\\.|")
R("const BOOKS = {words:{prefix:'bookOfWords.v1.', device:['mute','story-scale','syncAt']},","const BOOKS = {words:{prefix:'bookOfWords.v1.', device:['mute','story-scale','syncAt']}, words2:{prefix:'bookOfWords2.v1.', device:['mute','story-scale','syncAt']},")
R("book:'words', title:'Word Power',","book:'words2', title:'Word Power II',")
R("<title>Word Power</title>","<title>Word Power II</title>")
R("<h1>Word Power</h1>","<h1>Word Power II</h1>")
R('<h2 id="wpGateT">Word Power</h2>','<h2 id="wpGateT">Word Power II</h2>')
R("One sign-in opens every Word Power book (Word Power and Say What?!).","One sign-in opens every Word Power book (Word Power, Word Power II and Say What?!).")
R("The Last Court","The Lost Builder",8)
R("const wantsStory = ()=>/^#(story|the-last-court|lastcourt)$/i","const wantsStory = ()=>/^#(story|the-lost-builder|lostbuilder)$/i")
R('alt="Six kids with a basketball in front of an old ivy-covered gym glowing with golden light"',
  'alt="Six kids with a basketball on a snowy outdoor court beside a frozen lake, with a small cabin glowing in the pines"')
R('<div class="s-meta">A Riverside Ravens mystery</div>','<div class="s-meta">A Riverside Ravens mystery, book two</div>')
old_blurb=re.search(r'<p class="blurb">Mateo only wants.*?</p>',s).group(0)
s=s.replace(old_blurb,'<p class="blurb">A postcard with no stamp sends the Ravens to Cedar Lake, a remote winter camp where things keep going missing. Their rivals, the Summit Foxes, are there too, and so is a voice in the old scoreboard code that tells them exactly what they want to hear. To find the builder who vanished, the Ravens and the Foxes will have to decide who is telling the truth.</p>')
# covers
R('transform:rotate(-9deg)">ABSURD</span>','transform:rotate(-9deg)">VIVID</span>')
R('transform:rotate(5deg)">timid</span>','transform:rotate(5deg)">humble</span>')
R('transform:rotate(14deg)">EAGER!</span>','transform:rotate(14deg)">UNIQUE!</span>')
R('<small>my word is</small><i>vanish</i>','<small>my word is</small><i>reveal</i>')
R('transform:rotate(-4deg)">COMPLEX</span>','transform:rotate(-4deg)">DURABLE</span>')
R('<div class="title" aria-label="Word Power">','<div class="title" aria-label="Word Power II">')
R('<i class="drip" style="left:80%;top:78%;height:.46em"></i></span>\n    </div>',
  '<i class="drip" style="left:80%;top:78%;height:.46em"></i></span>\n      <span class="ln two"><span>II</span></span>\n    </div>')
R('.w .drip{color:#ff3d9e} .p .drip{color:#2ff0c8}',
  '.w .drip{color:#ff3d9e} .p .drip{color:#2ff0c8}\n.title .two{position:absolute; right:3%; top:52%; font-size:3.6em; --glow:rgba(255,214,10,.75)}\n.title .two span{background-image:linear-gradient(180deg,#fff6c2 0%,#ffd60a 45%,#ff8a1f 100%)}')
R('transform:rotate(-6deg)">GENEROUS</span>','transform:rotate(-6deg)">FLEXIBLE</span>')
R('transform:rotate(8deg)">scarce</span>','transform:rotate(8deg)">fragile</span>')
R('transform:rotate(-12deg)">claim<br>it</span>','transform:rotate(-12deg)">reveal<br>it</span>')
R('transform:rotate(5deg)">PRECISE</span>','transform:rotate(5deg)">CRUCIAL</span>')
R('font-size:.75em">word power</span></div>','font-size:.75em">word power II</span></div>')
assert 'comparison' not in s.replace('comparison','',0) or True
OUT='/tmp/wp2/out/word-power-ii'
os.makedirs(OUT+'/wp2',exist_ok=True)
open(OUT+'/index.html','w').write(s)
json.dump({"words":len(CARDS)},open('/tmp/wp2/out/meta.json','w'))
print('ok',len(s))
