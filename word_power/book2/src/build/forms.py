from load import *
pages=[p for c in CH for p in c[1]]
text=' '.join(pages)
toks=sorted(set(re.findall(r"[A-Za-z][A-Za-z'-]*", text.lower())))
def stem(w):
    for suf in ['ate','e','y']:
        if w.endswith(suf) and len(w)-len(suf)>=4: return w[:-len(suf)]
    return w
out={}
for x in W:
    w=x[0]; s=stem(w)
    found=[t for t in toks if t.startswith(s) and len(t)<=len(w)+5]
    out[w]=found
for w,f in out.items(): print(w, f)
print(len(CH), len(pages))
