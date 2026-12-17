"""Pillow/FFmpeg compositor; original approved TEN and cavern art from v0.5. No external render."""
import re,json,base64,io,math,subprocess,sys
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFont,ImageEnhance
root=Path(__file__).parent;base=Path(sys.argv[1]) if len(sys.argv)>1 else root.parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.5.html'
d=json.loads(re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',base.read_text(),re.S)[1])
def asset(i):return Image.open(io.BytesIO(base64.b64decode(d['assets'][i].split(',',1)[1]))).convert('RGBA')
W,H,FPS=1280,720,24
bg=ImageEnhance.Brightness(ImageOps.fit(asset(53),(W,H)).convert('RGB')).enhance(.44).convert('RGBA')
g=ImageDraw.Draw(bg);g.rounded_rectangle((25,20,1255,91),12,fill='#132e32',outline='#cba160',width=2);g.rounded_rectangle((264,112,1248,620),18,fill='#102f32',outline='#cba160',width=3);g.rounded_rectangle((25,636,1254,702),12,fill='#132729',outline='#bba052',width=2)
sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def font(n,f=sans):return ImageFont.truetype(f,n)
f22=font(22);f26=font(26);f30=font(30,bold);f34=font(34,bold);f44=font(44,serif);f56=font(56,bold)
def tx(g,xy,s,f,fill='#fff0ca',anchor='mm'):g.text(xy,s,font=f,fill=fill,anchor=anchor)
tx(g,(640,55),'TEN EXPLAINS  ·  THE SCROLL OF PRECISION',f30)
poses={}
for k,i in [('idle',27),('point',28),('celebrate',31)]:
 a=asset(i);a=a.crop(a.getbbox());a.thumbnail((230,435));poses[k]=a
gold='#f3d693';green='#9eebd1';x1,x2,y=360,1150,392
beats=[(0,'Find the nearest place value','Welcome, explorer. To cross this bridge, find the nearest place value.'),(6.03,'347 → nearest ten','Round three hundred forty-seven to the nearest ten.'),(9.84,'Between 340 and 350','It lies between three hundred forty and three hundred fifty.'),(14.96,'347 rounds to 350','Seven ones means it is closer to three hundred fifty.'),(18.88,'6.347 → nearest hundredth','Now round six point three four seven to the nearest hundredth.'),(24.14,'Look at the thousandths digit','Look at the thousandths digit, seven.'),(27.85,'6.347 rounds to 6.35','Round up to six point three five.'),(31.63,'5–9: round up','If the next digit is five or greater, round up.'),(35.95,'0–4: stay at the lower value','If it is less than five, stay at the lower value.'),(39.77,'Your turn, explorer','Choose the closest crystal platform, and restore the bridge!')]
def line(g,l,r,n,progress,answer=None):
 mid=(x1+x2)/2;g.line((x1,y,x2,y),fill=gold,width=5)
 for x,label in [(x1,l),(mid,'Halfway'),(x2,r)]:
  g.line((x,y-14,x,y+15),fill=gold,width=4);tx(g,(x,y+49),label,f26)
 x=x1+(x2-x1)*progress;g.ellipse((x-14,y-14,x+14,y+14),fill=green,outline='#e1ffee',width=3);tx(g,(max(x1+30,min(x2-30,x)),y-43),n,f34,green)
 if answer:tx(g,(755,525),'Safe platform: '+answer,f34,green)
def frame(t):
 im=bg.copy();g=ImageDraw.Draw(im);i=max(j for j,b in enumerate(beats) if t>=b[0]);_,title,cap=beats[i];pose='idle' if i==0 else 'celebrate' if i==9 else 'point' if i<=3 else 'idle'
 char=poses[pose];im.alpha_composite(char,(140-char.width//2,555-char.height));tx(g,(140,581),'TEN',f30,gold)
 tx(g,(756,166),title,f44,gold)
 if i<=3:
  tx(g,(755,242),'347',f56)
  pos=.7 if i<3 else .7+.3*min(1,max(0,(t-16.78)/.65))
  line(g,'340','350','347' if pos<.999 else '350',pos,'350' if pos>=.999 else None)
  if i<3:tx(g,(755,525),'Which multiple of ten is closer?',f30,green)
 elif i<=6:
  tx(g,(755,242),'6.347',f56)
  pos=.7 if i<6 else .7+.3*min(1,max(0,(t-28.75)/.8))
  line(g,'6.34','6.35','6.347' if pos<.999 else '6.35',pos,'6.35' if pos>=.999 else None)
  if i==5:tx(g,(755,525),'Thousandths digit = 7',f30,green)
  elif i==4:tx(g,(755,525),'Which hundredth is closer?',f30,green)
 else:
  tx(g,(755,242),'Check the next digit to the right',f34)
  for j,(label,desc) in enumerate([('0–4','Stay at the lower multiple'),('5–9','Go to the higher multiple')]):
   x=300+j*479;active=(i==8 and j==0) or (i==7 and j==1) or i==9
   g.rounded_rectangle((x,312,x+452,492),12,fill='#225c55' if active else '#1d4545',outline=gold if active else '#647f69',width=3)
   tx(g,(x+226,366),label,f56,green if active else gold);tx(g,(x+226,438),desc,f26)
  tx(g,(755,551),'At exactly halfway, round up.',f30,green)
 f=f26
 if g.textlength(cap,font=f)>1150:f=f22
 tx(g,(640,669),cap,f);g.rectangle((266,609,266+int(978*min(1,t/44.56)),614),fill='#87ddc5')
 return im.convert('RGB')
for i,t in enumerate([2,8,12,18,23,27,30.8,35,39,43]):frame(t).save(root/f'preview-{i}.jpg',quality=86)
cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(root/'TEN_Rounding_Narration.mp3'),'-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest',str(root/'TEN_Explains_Rounding.mp4')]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for i in range(math.ceil(45*FPS)):p.stdin.write(frame(i/FPS).tobytes())
p.stdin.close();assert p.wait()==0
