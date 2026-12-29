# Placeholder story cover, drawn in code (1400 x 402). Night: Maple Gym on the left, Cedar Lake cabin on the right, a line of light between.
from PIL import Image, ImageDraw, ImageFilter
import random, math, sys
S=2;W,H=1400*S,402*S; random.seed(7)
im=Image.new('RGB',(W,H)); d=ImageDraw.Draw(im)
for y in range(H):
    t=y/H; d.line((0,y,W,y),fill=(int(16+30*t),int(18+30*t),int(52+70*t)))
def P(pts): return [(x*S,y*S) for x,y in pts]
for _ in range(150):
    x,y=random.random()*W,random.random()*H*.55; r=random.choice([1,1,2])*S/2; d.ellipse((x-r,y-r,x+r,y+r),fill=(230,235,255))
d.polygon(P([(560,250),(700,150),(790,190),(900,110),(1010,180),(1120,120),(1260,190),(1400,140),(1400,300),(560,300)]),fill=(52,62,118))
d.polygon(P([(480,300),(640,220),(800,250),(960,200),(1180,245),(1400,215),(1400,330),(480,330)]),fill=(38,46,92))
d.rectangle((0,300*S,W,H),fill=(28,32,60)); d.polygon(P([(860,300),(1400,300),(1400,402),(980,402)]),fill=(96,132,178))
glow=Image.new('RGB',(W,H)); g=ImageDraw.Draw(glow)
# gym
d.polygon(P([(30,300),(30,150),(215,85),(400,150),(400,300)]),fill=(96,48,44)); d.polygon(P([(18,156),(215,78),(412,156),(412,144),(215,62),(18,144)]),fill=(60,30,34))
for r in range(12):
    for c in range(13):
        x=34+c*29+(r%2)*14; y=160+r*12
        if x+26<400: d.rectangle(P([(x,y),(x+26,y+9)]),fill=(108,56,50))
d.rectangle(P([(175,215),(255,300)]),fill=(44,30,38)); d.rectangle(P([(180,220),(213,300)]),fill=(74,48,46)); d.rectangle(P([(217,220),(250,300)]),fill=(74,48,46))
for x in (70,310): d.rectangle(P([(x,190),(x+55,235)]),fill=(255,205,110)); d.line(P([(x+27,190),(x+27,235)]),fill=(96,48,44),width=3*S)
g.ellipse(P([(165,140),(265,240)]),fill=(180,190,220)); d.ellipse(P([(203,176),(227,200)]),fill=(255,255,245))
# cabin and pines
def pine(x,h):
    b=312
    for k in range(3): d.polygon(P([(x-h*.28+k*h*.06,b-k*h*.27),(x+h*.28-k*h*.06,b-k*h*.27),(x,b-h*.5-k*h*.25)]),fill=(20,58,52)); d.polygon(P([(x-h*.07,b-h*.36-k*h*.25),(x+h*.07,b-h*.36-k*h*.25),(x,b-h*.5-k*h*.25)]),fill=(232,240,252))
for x,h in ((1060,120),(1105,150),(1330,160),(1375,130),(1010,95)): pine(x,h)
d.rectangle(P([(1160,235),(1290,315)]),fill=(112,68,42)); d.polygon(P([(1142,240),(1225,185),(1308,240)]),fill=(238,243,252))
d.rectangle(P([(1180,258),(1212,286)]),fill=(255,205,110)); d.rectangle(P([(1240,256),(1270,315)]),fill=(72,42,28))
g.ellipse(P([(1190,205),(1260,275)]),fill=(180,190,220)); d.ellipse(P([(1217,226),(1233,242)]),fill=(255,255,245))
# the signal: small packets of light that thin out and stop
for i in range(26):
    t=i/25; x=228+t*990; y=188-math.sin(t*math.pi)*120+t*46
    if i in (13,14,17,19): continue
    c=(120,235,255) if i%2 else (157,255,59); r=6
    g.ellipse(P([(x-16,y-16),(x+16,y+16)]),fill=tuple(v//2 for v in c)); d.rounded_rectangle(P([(x-r,y-r*.7),(x+r,y+r*.7)]),radius=3*S,fill=c)
# six kids seen from behind, looking up
cols=[(43,62,120),(150,82,200),(60,150,220),(230,120,60),(200,70,110),(70,160,90)]; hair=[(72,44,28),(34,24,24),(214,170,90),(24,22,26),(110,70,40),(60,38,26)]
for i,(c,hh) in enumerate(zip(cols,hair)):
    x=470+i*62; h=[8,0,-4,2,-2,6][i]; y=318-h
    d.rounded_rectangle(P([(x-9,y+42),(x-1,y+80)]),radius=2*S,fill=(26,26,44)); d.rounded_rectangle(P([(x+1,y+42),(x+9,y+80)]),radius=2*S,fill=(26,26,44))
    d.rounded_rectangle(P([(x-17,y),(x+17,y+48)]),radius=9*S,fill=c); d.ellipse(P([(x-13,y-26),(x+13,y+2)]),fill=hh)
    if i==0: d.ellipse(P([(x-36,y+24),(x-14,y+46)]),fill=(235,130,50)); d.line(P([(x-36,y+35),(x-14,y+35)]),fill=(60,30,20),width=S)
glow=glow.filter(ImageFilter.GaussianBlur(16*S))
from PIL import ImageChops
im=ImageChops.screen(im,glow).resize((1400,402),Image.LANCZOS); im.save(sys.argv[1],quality=86)
