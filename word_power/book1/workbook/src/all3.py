import os, sys, numpy as np
sys.path.insert(0,'/tmp/wb')
from trace import trace
from boxes import Y, MASK
from PIL import Image, ImageDraw
D='/tmp/wp1/word-power-play/wp'; ws=sorted(Y)
for w in ws:
    y0,y1=Y[w]; p=f'/tmp/wb/line/{w}.png'; src=f'{D}/{w}.webp'
    if w in MASK:
        im=Image.open(src).convert('RGB'); dd=ImageDraw.Draw(im)
        for r in MASK[w]: dd.rectangle(r,fill='white')
        src='/tmp/wb/_m.png'; im.save(src)
    trace(src, p, (16,y0,704,y1))
    a=np.array(Image.open(p).convert('L'))<128; xs=np.where(a.sum(0)>2)[0]; ys=np.where(a.sum(1)>2)[0]
    Image.open(p).crop((max(0,xs[0]-8),max(0,ys[0]-8),min(a.shape[1],xs[-1]+8),min(a.shape[0],ys[-1]+8))).save(p)
tw,th=300,220; cols=6; rows=10
sheet=Image.new('RGB',(cols*tw,rows*(th+18)),'white'); d=ImageDraw.Draw(sheet)
for i,w in enumerate(ws):
    im=Image.open(f'/tmp/wb/line/{w}.png'); im.thumbnail((tw-6,th-6))
    x=(i%cols)*tw; y=(i//cols)*(th+18); sheet.paste(im,(x+3,y+3)); d.text((x+5,y+th),w,fill='red')
sheet.save('/tmp/wb/all60.png'); print(len(ws))
