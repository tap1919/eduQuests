"""Local frame compositor for the new lesson. Uses approved art extracted from v0.4; no retakes."""
import json,re,base64,io,math,subprocess,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps,ImageEnhance
root=Path(__file__).parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.4.html'
d=json.loads(re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',base.read_text(),re.S)[1])
def asset(i):
 return Image.open(io.BytesIO(base64.b64decode(d['assets'][i].split(',',1)[1]))).convert('RGBA')
W,H,FPS=1280,720,24
bg=ImageOps.fit(asset(48),(W,H)).convert('RGB'); bg=ImageEnhance.Brightness(bg).enhance(.38).convert('RGBA')
p=ImageDraw.Draw(bg);p.rounded_rectangle((26,20,1254,93),12,fill='#122e30',outline='#c99f58',width=2);p.rounded_rectangle((268,112,1248,621),18,fill='#102f32',outline='#cba160',width=3);p.rounded_rectangle((25,636,1254,702),12,fill='#132729',outline='#bba052',width=2)
sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def font(n,f=sans):return ImageFont.truetype(f,n)
f22=font(22);f26=font(26);f30=font(30,bold);f34=font(34,bold);f46=font(46,serif);f56=font(56,bold)
def tx(g,xy,s,f,fill='#fff0ca',anchor='mm'):g.text(xy,s,font=f,fill=fill,anchor=anchor)
tx(p,(640,56),'TEN EXPLAINS  ·  THE SCROLL OF TEN',f30)
poses={}
for k,i in [('idle',27),('point',28),('celebrate',31)]:
 a=asset(i);a=a.crop(a.getbbox());a.thumbnail((225,435));poses[k]=a
gold='#f3d693';green='#9eebd1';labels=['1,000','100','10','1','0.1','0.01','0.001']
xs=[354,471,588,705,858,975,1092]
def frame(t):
 im=bg.copy();g=ImageDraw.Draw(im);pose='idle' if t<4.85 else ('celebrate' if t>=35.97 else 'point' if t<18.38 else 'idle')
 char=poses[pose];im.alpha_composite(char,(140-char.width//2,555-char.height));tx(g,(140,582),'TEN',f30,gold)
 if t<4.85: title='The decimal point stays fixed';eq='Every digit has a place';caption='Welcome, explorer. The decimal point stays fixed.';n='4.2';shift=0;prog=0;ans=''
 elif t<10.02:title='Multiply: move left';eq='One step left = 10 times as much';caption='Every step to the left makes a digit ten times as valuable.';n='4.2';shift=1;prog=min(1,max(0,(t-7.0)/1.25));ans=''
 elif t<14.14:title='Multiply by ten';eq='4.2 × 10 = 42';caption='Four point two times ten is forty-two.';n='4.2';shift=1;prog=min(1,max(0,(t-12.16)/.85));ans='42'
 elif t<18.38:title='Multiply by one hundred';eq='0.8 × 100 = 80';caption='Zero point eight times one hundred is eighty.';n='0.8';shift=2;prog=min(1,max(0,(t-16.0)/1.1));ans='80'
 elif t<24.16:title='Divide: move right';eq='One step right = one tenth as much';caption='Moving to the right makes each digit worth one tenth as much.';n='73';shift=-1;prog=min(1,max(0,(t-21.0)/1.3));ans=''
 elif t<30.35:title='Divide by ten';eq='73 ÷ 10 = 7.3';caption='Seventy-three divided by ten is seven point three.';n='73';shift=-1;prog=min(1,max(0,(t-26.56)/1.0));ans='7.3'
 elif t<35.97:title='Divide by one thousand';eq='305 ÷ 1,000 = 0.305';caption='Three hundred five divided by one thousand is zero point three zero five.';n='305';shift=-3;prog=min(1,max(0,(t-31.9)/1.5));ans='0.305'
 else:title='Your turn, explorer';eq='Think direction. Count places.';caption='Think about the direction, count the places, and restore the chamber.';n='305';shift=-3;prog=1;ans='0.305'
 tx(g,(758,165),title,f46,gold);tx(g,(758,238),eq,f34)
 for x,label in zip(xs,labels):
  g.rounded_rectangle((x-47,312,x+47,437),10,fill='#224b4a',outline='#b38d4d',width=2);tx(g,(x,289),label,f22,gold)
 g.line((781,278,781,454),fill='#ffdc88',width=4);tx(g,(781,459),'•',f26,gold)
 a,b=(n.split('.')+[''])[:2] if '.' in n else (n,'');raw=a+b
 if n.startswith('0.'):raw=b;first=4
 else:first=4-len(a)
 for j,c in enumerate(raw):
  start=first+j;end=start-shift
  if 0<=start<7 and 0<=end<7:
   v=xs[start]+(xs[end]-xs[start])*prog
   g.rounded_rectangle((v-42,325,v+42,424),8,fill='#e7c887',outline='#fff0c3',width=2);tx(g,(v,375),c,f56,'#21322b')
 if prog>=.999 and ans:
  # Fill necessary zero slots; same fixed decimal point.
  if ans=='80':tx(g,(705,375),'0',f56,green)
  if ans=='0.305':tx(g,(705,375),'0',f56,green)
 if prog>=.999 and ans:tx(g,(758,526),'Result: '+ans,f34,green)
 else:tx(g,(758,526),'Decimal point remains in the same place',f26,green)
 f=f22 if len(caption)>74 else f26
 tx(g,(640,668),caption,f)
 # progress line unobtrusive
 g.rectangle((269,610,269+int(976*min(1,t/41.875)),614),fill='#87ddc5')
 return im.convert('RGB')
for i,t in enumerate([2,8,13.5,17.8,28.5,35.6,40]):
 frame(t).save(root/f'preview-{i}.jpg',quality=85)
cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(root/'TEN_Ten_Narration.mp3'),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',str(root/'TEN_Explains_Powers_of_Ten.mp4')]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for i in range(math.ceil(42*FPS)):p.stdin.write(frame(i/FPS).tobytes())
p.stdin.close();assert p.wait()==0
