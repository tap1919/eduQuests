"""Original synthesized score and sound cues. No external samples."""
import numpy as np, wave, subprocess
from pathlib import Path
p=Path(__file__).resolve().parent
SR=24000
rng=np.random.default_rng(240)
def tone(n,d,kind='reed'):
 t=np.arange(int(SR*d))/SR;f=440*2**((n-69)/12);v=2*np.pi*f*t
 env=np.minimum(t/.05,1)*np.minimum((d-t)/.16,1)
 if kind=='strings':
  y=sum(np.sin(v*k+.8*np.sin(2*np.pi*4.7*t))/k**1.3 for k in range(1,6))/2.1
 elif kind=='brass':
  y=(np.sin(v)+.4*np.sin(v*2)+.22*np.sin(v*3))*np.minimum(t/.11,1)
 else:y=np.sin(v+.5*np.sin(v*2))+.18*np.sin(v*3)
 return y*env
def drum(d,high=False):
 t=np.arange(int(SR*d))/SR;noise=rng.normal(0,1,len(t));phase=2*np.pi*((95 if high else 52)*t+4*(1-np.exp(-t*26)))
 return (np.sin(phase)*np.exp(-t*(12 if high else 7))+.29*noise*np.exp(-t*24))
def make(phase):
 bpm=[88,104,124][phase];beat=60/bpm;dur=beat*32;buf=np.zeros((int(SR*dur),2))
 def add(y,offset,amp,pan=0):
  off=int(offset*SR);i=(np.arange(len(y))+off)%len(buf);buf[i,0]+=y*amp*np.sqrt((1-pan)/2);buf[i,1]+=y*amp*np.sqrt((1+pan)/2)
 chords=[(38,45,50,53),(37,44,49,52),(34,41,46,50),(33,40,45,49)]
 motif=[62,65,64,61,62,69,67,65,62,61,58,57,61,64,62,57]
 for bar in range(8):
  notes=chords[bar%4]
  for j,n in enumerate(notes):add(tone(n,4*beat+.12,'strings'),bar*4*beat,.033+.012*phase,(-.55+j*.36))
  for k in range(4):
   add(drum(.55),bar*4*beat+k*beat,.15+.03*phase if k%2==0 else .07)
   if phase>=1 or k in [1,3]:add(drum(.15,True),bar*4*beat+(k+.5)*beat,.045+.018*phase,.35)
   if phase==2:add(tone(notes[k%4]+12,.28,'brass'),(bar*4+k)*beat,.055,-.3)
  for k in range(2 if phase==0 else 4):
   n=motif[(bar*2+k)%16];add(tone(n,beat*(1.4 if phase==0 else .72),'reed'),bar*4*beat+k*beat*(2 if phase==0 else 1),.045+.013*phase,-.18)
 # soft stereo echo and limiter
 buf+=np.roll(buf,int(.17*SR),axis=0)*.12
 buf=np.tanh(buf*1.6);rms=np.sqrt(np.mean(buf**2));peak=np.max(np.abs(buf));buf*=min(10**((-18+phase)/20)/rms,.90/peak);return buf
def write(name,a):
 f=p/(name+'.wav')
 if a.ndim==1:a=np.stack([a,a],axis=1)
 with wave.open(str(f),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(f),'-codec:a','libmp3lame','-b:a','96k',str(p/(name+'.mp3'))],check=True);f.unlink()
for i in range(3):write('phase'+str(i),make(i))
for name,d,good in [('strike',.95,True),('curse',1.05,False),('shift',2.1,True),('victory',3,True),('defeat',2.4,False)]:
 t=np.arange(int(SR*d))/SR;noise=rng.normal(0,1,len(t));a=np.zeros(len(t))
 if name in ['strike','curse']:
  a=.09*noise*np.sin(np.pi*t/d)**2+.25*np.sin(2*np.pi*(90*t+25*(1-np.exp(-t*5))))*np.exp(-((t-.48)/.12)**2)
  a+=.14*np.sin(2*np.pi*((260 if good else 110)*t+100*t*t))*np.sin(np.pi*t/d)**2
 else:
  for j,n in enumerate(([62,65,69,74] if good else [50,49,45,38])):
   y=tone(n,min(d-j*.19,1.5),'brass')*.15;off=int(j*.19*SR);a[off:off+len(y)]+=y
  a+=.17*drum(d)
 write(name,np.tanh(a))
print('original stereo score exported')
