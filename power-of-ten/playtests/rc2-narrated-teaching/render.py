"""Matching TEN lesson compositor; original game assets stay local."""
import json,re,base64,io,math,subprocess,sys,bisect
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageOps,ImageEnhance
root=Path(__file__).parent
base=Path(sys.argv[1]); key=sys.argv[2]
d=json.loads(re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',base.read_text(),re.S)[1])
lesson_path=root.parent/'teaching_rc2/lessons.json'
if not lesson_path.exists():lesson_path=root.parent/'rc2-teaching/lessons.json'
spec=json.loads(lesson_path.read_text())[key]
speech=json.loads((root/(key+'.json')).read_text()); words=speech['words']; lines=speech['lines']
W,H,FPS=1280,720,24
def asset(i):return Image.open(io.BytesIO(base64.b64decode(d['assets'][i].split(',',1)[1]))).convert('RGBA')
config={
'one':(0,'THE SCROLL OF POSITION',[0,0,1,2,3,4],['Every digit has a place','Place tells us the value','One place left = × 10','Zeros hold empty places','Tenths and hundredths','Your turn, explorer']),
'seals':(1,'THE FALLING SEALS',[0,0,1,2,2,3],['Find the safe place','Start at the decimal point','The highlighted four','The highlighted three','Name the place, not the value','Your turn, explorer']),
'scribes':(2,'THE SCROLL OF THE SCRIBES',[0,0,1,2,3,4],['Read the number words','Build the whole number','Zeros hold empty places','“And” separates the parts','Combine the whole and decimal','Your turn, explorer'])}
bgid,scroll,indices,titles=config[key]
bg=ImageEnhance.Brightness(ImageOps.fit(asset(bgid),(W,H)).convert('RGB')).enhance(.38).convert('RGBA')
g=ImageDraw.Draw(bg);g.rounded_rectangle((25,20,1255,91),12,fill='#132e32',outline='#cba160',width=2);g.rounded_rectangle((264,112,1248,620),18,fill='#102f32',outline='#cba160',width=3);g.rounded_rectangle((25,636,1254,702),12,fill='#132729',outline='#bba052',width=2)
sans='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';serif='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
def f(n,path=sans):return ImageFont.truetype(path,n)
gold='#f3d693';green='#9eebd1';cream='#fff0ca'
def tx(g,xy,s,font,fill=cream,anchor='mm',width=None):
 if width:
  while g.textlength(s,font=font)>width and font.size>18:font=f(font.size-1,font.path)
 g.text(xy,s,font=font,fill=fill,anchor=anchor)
tx(g,(640,55),'TEN EXPLAINS  ·  '+scroll,f(30,bold),width=1170)
poses={}
for k,i in [('idle',27),('point',28),('celebrate',31)]:
 a=asset(i);a=a.crop(a.getbbox());a.thumbnail((225,435));poses[k]=a
# Returned word alignment exactly matches the submitted narrative.
normalize=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
n=0;starts=[];chunks=[]
for line in lines:
 tokens=line.split(); starts.append(words[n]['start']); assert [normalize(w['text']) for w in words[n:n+len(tokens)]]==[normalize(t) for t in tokens],(key,n,line)
 # Caption groups are word-aligned and wrap to at most two lines.
 group=[]
 for w in words[n:n+len(tokens)]:
  candidate=' '.join([x['text'] for x in group]+[w['text']])
  if group and (len(candidate)>82 or group[-1]['text'].endswith(('.', '!', '?'))):
   chunks.append((group[0]['start'],' '.join(x['text'] for x in group)));group=[]
  group.append(w)
 if group:chunks.append((group[0]['start'],' '.join(x['text'] for x in group)))
 n+=len(tokens)
assert n==len(words)
starts[0]=0;chunks[0]=(0,chunks[0][1])
caption_starts=[a for a,b in chunks];duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(root/(key+'.mp3'))]))
# Still poses and chart highlights share the established palette and visual layout.
def frame(t):
 i=max(0,bisect.bisect_right(starts,t)-1); step=spec['steps'][indices[i]]; im=bg.copy();g=ImageDraw.Draw(im)
 pose='idle' if i==0 else 'celebrate' if i==5 else 'point' if i<=2 else 'idle'
 a=poses[pose];im.alpha_composite(a,(140-a.width//2,555-a.height));tx(g,(140,581),'TEN',f(30,bold),gold)
 tx(g,(756,166),titles[i],f(41,serif),gold,width=925)
 cells=step['cells'];focus=step['focus'];eq=step['equation']
 if key=='one' and i==0:focus=[];eq='Place  ×  digit  =  value'
 if key=='seals' and i==0:focus=[];eq='Locate the decimal point'
 if key=='seals' and i==1:focus=[3,4];eq='Ones  •  Tenths'
 if key=='seals' and i==3:eq='Place: tens   ·   Value: 30'
 if key=='seals' and i==4:eq='Choose TENS, not 30'
 if key=='scribes' and i==0:focus=[];eq='Number words  →  Standard form'
 if cells:
  count=len(cells);gap=8;dot=22 if 'decimal' in step else 0;cw=min(180,(906-dot-gap*(count-1))/count);width=count*cw+gap*(count-1)+dot;left=756-width/2
  for j,(place,digit,value) in enumerate(cells):
   if j==step.get('decimal'):
    tx(g,(left+dot/2,369),'·',f(48,bold),gold);left+=dot
   marked=j in focus; x=left+cw/2
   # Subtle highlight pulse on entry, then fixed. No flashes.
   p=min(1,max(0,(t-starts[i])/.65));border='#f3d693' if marked else '#758d78'
   tx(g,(x,275),place,f(21,bold),gold,width=cw-13)
   g.rounded_rectangle((left,305,left+cw,444),10,fill='#285d55' if marked else '#224b4a',outline=border,width=3 if marked else 2)
   if marked:g.rounded_rectangle((left+5,310,left+cw-5,439),7,outline='#91dcc5' if p>.65 else '#567f6d',width=2)
   tx(g,(x,362),digit,f(58,bold),green if marked else cream);tx(g,(x,418),value,f(21,bold),cream,width=cw-10)
   left+=cw+gap
  tx(g,(756,520),eq,f(31,bold),green,width=910)
 else:
  tx(g,(756,286),eq,f(36,bold),green,width=910)
  for j,label in enumerate({'one':['Identify the place','Find the digit value','Restore the mechanisms'],'seals':['Locate the decimal point','Find the highlighted digit','Choose the place name'],'scribes':['Read the number words','Place each digit','Check the zeros']}[key]):
   y=355+j*68;g.rounded_rectangle((410,y-23,1100,y+23),8,fill='#224b4a',outline='#b38d4d',width=2);tx(g,(755,y),label,f(25,bold))
 cap=chunks[max(0,bisect.bisect_right(caption_starts,t)-1)][1]
 tx(g,(640,669),cap,f(26),width=1165);g.rectangle((266,609,266+int(978*min(1,t/duration)),614),fill='#87ddc5')
 return im.convert('RGB')
for i,t in enumerate(starts):frame(min(duration-.1,t+1)).save(root/f'{key}-preview-{i}.jpg',quality=86)
out=root/({'one':'TEN_Explains_Place_Value.mp4','seals':'TEN_Explains_Falling_Seals.mp4','scribes':'TEN_Explains_Number_Words.mp4'}[key])
cmd=['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',str(root/(key+'.mp3')),'-c:v','libx264','-preset','veryfast','-threads','2','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-af',('alimiter=limit=0.75:level=0:latency=1,volume=0.9' if key=='one' else 'alimiter=limit=0.87:level=0:latency=1'),'-movflags','+faststart','-shortest',str(out)]
p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
for j in range(math.ceil(duration*FPS)):p.stdin.write(frame(j/FPS).tobytes())
p.stdin.close();assert p.wait()==0
print(key,out.name,duration,flush=True)
