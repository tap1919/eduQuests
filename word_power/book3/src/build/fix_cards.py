# Repairs made on COPIES of 10 cards for the book. The card repo is not touched. Usage: fix(word, PIL image) -> image
from PIL import Image, ImageDraw, ImageFont
import numpy as np
NAVY=None
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
# word: (picture box x0,y0,x1,y1, first clean row, first bubble row, caption)
PIC={
'HTTP':(32,524,980,996,594,890,'The browser asks. The server answers.'),
'redundancy':(38,612,978,1006,652,912,'If one server fails, the backup takes over.'),
'fault tolerance':(38,612,978,1006,644,894,'One part fails. The system keeps working.'),
'symmetric encryption':(32,524,980,996,556,888,'The same secret key locks and unlocks.'),
'public key encryption':(32,524,980,996,562,880,'Lock with the public key. Open with the private key.'),
'PII':(32,524,980,996,540,888,'Keep these details private online.'),
'malware':(32,524,980,996,538,888,'Bad software can harm your device.'),
'phishing':(32,524,980,996,538,888,'A fake message tries to steal your password.'),
}
BARS=('redundancy','fault tolerance','digital divide','public key encryption','symmetric encryption')
def fix(w,im):
    im=im.convert('RGB')
    if w in BARS:
        a=np.array(im).astype(int); h=235 if w in ('redundancy','fault tolerance') else 200; H=a[:h]
        r,g,b=H[...,0],H[...,1],H[...,2]
        navy=np.median(H[60:200,300:700].reshape(-1,3),axis=0)
        x=np.arange(a.shape[1])[None,:]; side=(x<175)|(x>850)
        # yellow bars and their soft edges: more yellow than blue, never the white title
        m=side&((np.minimum(r,g)-b)>18)
        # grow by 2 px so that no yellow halo is left, but keep white title pixels
        g2=m.copy()
        for dy in range(-3,4):
            for dx in range(-3,4): g2|=np.roll(np.roll(m,dy,0),dx,1)
        white=(H.min(axis=2)>150)
        a[:h][g2&~white&side]=navy; im=Image.fromarray(a.astype('uint8'))
    if w in PIC:
        x0,y0,x1,y1,c0,b0,cap=PIC[w]; d=ImageDraw.Draw(im)
        strip=70; top=y1-strip
        pic=im.crop((x0,c0,x1,b0)).resize((x1-x0,top-y0),Image.LANCZOS)
        im.paste(pic,(x0,y0))
        d.rectangle((x0,top,x1,y1),fill='white'); d.line((x0,top,x1,top),fill=(10,34,80),width=5)
        s=38
        while d.textlength(cap,font=ImageFont.truetype(F,s))>x1-x0-40: s-=1
        d.text(((x0+x1)/2,top+strip/2+1),cap,font=ImageFont.truetype(F,s),fill=(10,20,50),anchor='mm')
    if w=='packet loss':
        # stray empty box and "2" on the desk edge
        W,H=im.size; box=(int(.565*W),int(.590*H),int(.635*W),int(.625*H))
        src=im.crop((box[0]-int(.12*W),box[1],box[2]-int(.12*W),box[3])); im.paste(src,box[:2])
    return im
