import sys,re; sys.path.insert(0,'/tmp/wp2'); sys.path.insert(0,'/tmp/b2')
import importlib
import story2_a,story2_b,story2_c
from data import W
CH=story2_a.CH+story2_b.CH+story2_c.CH
FORMS={}
def forms(w):
    base=[w]
    if w.endswith('e'): base+= [w+'s',w+'d',w[:-1]+'ing']
    elif w.endswith('y'): base+=[w[:-1]+'ies',w[:-1]+'ied',w+'ing']
    else: base+=[w+'s',w+'ed',w+'ing',w+'es']
    extra={'benefit':['benefits','benefited'],'unique':[],'brief':['briefly'],'genuine':['genuinely'],'vivid':['vividly'],'frequent':['frequently'],'consistent':['consistently'],'anxious':['anxiously'],'cautious':['cautiously'],'enormous':['enormously'],'optimistic':['optimistically'],'reliable':['reliably'],'temporary':['temporarily'],'distinct':['distinctly'],'humble':['humbly'],'flexible':['flexibly'],'primary':['primarily'],'persist':['persisting','persisted','persists'],'summarize':['summarized','summarizing'],'trait':['traits'],'obstacle':['obstacles'],'conflict':['conflicts'],'perspective':['perspectives'],'dense':['denser'],'hostile':['hostility'],'expand':['expanded','expanding'],'prohibit':['prohibited'],'isolate':['isolated'],'remote':[],'valid':[],'relevant':[],'crucial':[],'adequate':[],'capable':[],'durable':[],'fragile':[],'diverse':[]}
    if w in extra: base=[w]+extra[w] if extra[w] or w in ('remote','valid','relevant','crucial','adequate','capable','durable','fragile','diverse','unique') else base
    return base
text_pages=[p for c in CH for p in c[1]]
tot={}
for w,*_ in W:
    fs=forms(w); FORMS[w]=fs
    n=0; used=set()
    for p in text_pages:
        for m in re.finditer(r'\b('+'|'.join(map(re.escape,sorted(fs,key=len,reverse=True)))+r')\b',p,re.I):
            n+=1; used.add(m.group(1).lower())
    tot[w]=(n,sorted(used))
for w,(n,u) in sorted(tot.items(),key=lambda x:x[1][0]):
    if n<2: print(w,n,u)
print('words used total',sum(v[0] for v in tot.values()))
for i,c in enumerate(CH): print(i+1,[len(p.split()) for p in c[1]])
