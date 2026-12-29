import sys,subprocess,os
sys.argv=['x','/tmp/x']; sys.path.insert(0,'/tmp/b3')
from words3 import W
from PIL import Image,ImageDraw
src=open('/tmp/b3/make_list.py').read().split('wb=Workbook()')[0]; ns={}; exec(src,ns)
D='/home/user/tap1919/vocabulary/APCSP/'
ch=set(subprocess.run(['git','-C',D,'diff','--name-only','e3052e9','HEAD'],capture_output=True,text=True).stdout.replace('APCSP/','').split())
rows=[]
for w in W:
    t=ns['term'](w); f=t['card']
    rows.append((w,f,f in ch))
print(ns['term']('router')); print('changed',[r[0] for r in rows if r[2]]); print('same',[(r[0],r[1]) for r in rows if not r[2]])
print('changed, not in book',sorted(ch-{r[1] for r in rows}))
from PIL import ImageOps
new=[r for r in rows if r[2]]
os.makedirs('/tmp/sheets/n',exist_ok=True)
for p in range(0,len(new),6):
    S=Image.new('RGB',(3*660,2*880),'red')
    for i,(w,f,_) in enumerate(new[p:p+6]):
        im=Image.open(D+f).convert('RGB'); 
        if p==0: print(f,im.size)
        im.thumbnail((650,870),Image.LANCZOS); S.paste(im,(i%3*660,i//3*880))
    S.save('/tmp/sheets/n/%d.png'%(p//6)); print(p//6,[r[0] for r in new[p:p+6]])
