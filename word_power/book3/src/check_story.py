import sys,re,json
sys.path.insert(0,'/tmp/b3')
CH=[]
for m in ('story3_a','story3_b','story3_c'): CH+=__import__(m).CH
def fix(t): return re.sub(r'"$','”',t.strip())
CH=[(t,[fix(p) for p in ps],q,j) for t,ps,q,j in CH]
assert len(CH)==15 and all(len(c[1])==4 and len(c[2])==2 and all(len(q[2])==3 for q in c[2]) for c in CH)
if __name__=='__main__':
    src=open('/tmp/b3/make_list.py').read().split('BONUS=')[0]; ns={}
    exec("SETS="+src.split('SETS=')[1],ns)
    W=[w for _,s in ns['SETS'] for w in s.split(',')]
    full=' '.join(p for c in CH for p in c[1])
    print('words',len(full.split()),'per page',min(len(p.split()) for c in CH for p in c[1]),max(len(p.split()) for c in CH for p in c[1]))
    alt={'digital certificate':'digital certificates?','encryption':'encrypt','decryption':'decrypt'}
    for w in W:
        n=len(re.findall(r'\b'+alt.get(w,re.escape(w).replace('\\ ',' ')),full,re.I)); 
        if n<1: print('MISSING',w)
        elif n<2: print('once',w)
    print('straight',[(c[0],p[max(0,m.start()-25):m.end()+5]) for c in CH for p in c[1] for m in re.finditer(r'''["']''',p)])
    for c in CH:
        for i,p in enumerate(c[1]):
            for par in p.split('\n\n'):
                if par.count('“')!=par.count('”'): print('QUOTES',c[0],i+1,par[-60:])
    print([full[max(0,m.start()-30):m.end()+20] for m in re.finditer(r'\bswitch(ed|es|ing)?\b',full,re.I)])
    out=['# The Lost Signal (Word Power III story) - read-through copy','A Riverside Ravens mystery, book three. 15 chapters, 4 parts each. All 60 words appear in the story.']
    for i,(t,ps,q,j) in enumerate(CH,1):
        out.append(f'\n## Chapter {i}: {t}')
        for k,p in enumerate(ps,1): out.append(f'\n**Part {k}**\n\n{p}')
        out.append('\n**Chapter check**')
        for a,b,wr in q: out+= [f'- {a}',f'  - Answer: {b}','  - Wrong: '+' / '.join(wr)]
        out.append(f'\n**Journal:** {j}')
    open('/mnt/project-files/word-power/book3/the-lost-signal-story.md','w').write('\n'.join(out)+'\n')
