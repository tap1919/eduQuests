# simulate battle distractor pools; flag words that WordNet calls synonyms/antonyms of target
import os; os.environ['NLTK_ALLOW_PROXIED_URLOPEN']='1'
import re,json
from nltk.corpus import wordnet as wn
s=open('/tmp/wp2/out/word-power-ii/index.html').read()
B=json.loads(re.search(r'^const BATTLE = (.*);$',s,re.M).group(1))
BW,FAM=B['words'],B['fam']; ALL=list(FAM)
def rel(w):
    out=set()
    for sy in wn.synsets(w):
        for l in sy.lemmas():
            out.add(l.name().lower())
            for a in l.antonyms(): out.add(a.name().lower())
        for sim in sy.similar_tos():
            out|={l.name().lower() for l in sim.lemmas()}
    return out
issues=0
for w,t in BW.items():
    block=set(t['fam']+t['antfam']); bad=set(t['syn']+t['ant']+[w])
    pool=[x for x in ALL if x not in bad and not any(f in block for f in FAM[x]) and x[:5]!=w[:5]]
    r=rel(w)|set().union(*[rel(x) for x in t['syn']+t['ant']]) if True else set()
    leak=[x for x in pool if x in rel(w)]
    if len(pool)<6 or leak: print(w,len(pool),leak); issues+=1
print('issues',issues,'fam keys',len(ALL))
