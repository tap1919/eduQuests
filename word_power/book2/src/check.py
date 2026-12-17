import sys, re, openpyxl
sys.path.insert(0,'/tmp/b2'); from data import W
from nltk.corpus import wordnet as wn
b1=openpyxl.load_workbook('/tmp/b1/word-power-book1-words.xlsx').active
heads1=set(); all1=set()
for r in list(b1.iter_rows(values_only=True))[1:]:
    heads1.add(r[1].lower())
    for c in (r[6],r[7]):
        if c: all1.update(x.strip().lower() for x in c.split(','))
print('count',len(W),'unique',len({w[0] for w in W}))
P={'v.':'v','adj.':'as','n.':'n'}
for w,pos,d,m,ex,syn,opp in W:
    flags=[]
    if w in heads1: flags.append('BOOK1 HEADWORD')
    if w in all1: flags.append('in book1 syn/opp')
    if any(w[:5]==h[:5] for h in heads1): flags.append('shares stem w/ '+','.join(h for h in heads1 if h[:5]==w[:5]))
    ss=[s for s in wn.synsets(w) if s.pos() in P[pos]]
    if not ss: flags.append('POS not in WordNet')
    if not re.search(r'\b'+w[:max(4,len(w)-2)], ex.lower()): flags.append('word missing in example')
    # synonym support
    rel=set()
    for s in ss:
        for t in [s]+s.similar_tos()+s.hypernyms()+s.hyponyms()+s.also_sees()+s.verb_groups():
            rel.update(l.name().replace('_',' ').lower() for l in t.lemmas())
    ants=set()
    for s in ss:
        for l in s.lemmas():
            ants.update(a.name().replace('_',' ') for a in l.antonyms())
        for t in s.similar_tos():
            for l in t.lemmas(): ants.update(a.name().replace('_',' ') for a in l.antonyms())
    sl=[x.strip() for x in syn.split(',')]
    unsup=[x for x in sl if x not in rel]
    ol=[x.strip() for x in opp.split(',')] if opp else []
    oun=[x for x in ol if x not in ants]
    clash=set(sl)&set(ol)
    if clash: flags.append('SYN=OPP '+str(clash))
    print(f"{w:12} {pos:5} syn-not-in-WN:{unsup} opp-not-WN-ant:{oun} WNants:{sorted(ants)[:6]} {flags}")
