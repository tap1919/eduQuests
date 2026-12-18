"""Original, offline compositions and effects; no imported samples."""
import numpy as np, subprocess, wave, tempfile
from pathlib import Path
SR=22050
out=Path(__file__).parent/'media';out.mkdir(exist_ok=True)
rng=np.random.default_rng(3026)
def write(name,x):
 x=np.clip(x,-.98,.98)
 with tempfile.NamedTemporaryFile(suffix='.wav') as t:
  with wave.open(t.name,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype('<i2').tobytes())
  subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',t.name,'-c:a','libmp3lame','-b:a','64k',str(out/(name+'.mp3'))],check=True)
def hz(n):return 440*2**((n-69)/12)
def note(n,d,kind):
 t=np.arange(int(d*SR))/SR;f=hz(n);a=2*np.pi*f*t
 if kind=='pluck':v=(np.sin(a)+.30*np.sin(2*a)+.13*np.sin(3*a))*np.exp(-3.6*t)*np.minimum(1,t/.012)
 elif kind=='bell':v=(np.sin(a)+.24*np.sin(2.01*a)+.16*np.sin(3.7*a))*np.exp(-2.2*t)*np.minimum(1,t/.018)
 else:v=(np.sin(a)+.19*np.sin(2*a+.1*np.sin(2*np.pi*.5*t)))*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.75)
 return v
def add(x,v,start,amp=1,wrap=False):
 j=int(start*SR)
 if wrap:np.add.at(x,(np.arange(len(v))+j)%len(x),amp*v)
 elif j<len(x):x[j:j+min(len(v),len(x)-j)]+=amp*v[:len(x)-j]
# Distinct original 8-bar motifs. Dorian/minor and suspended colors; restrained dynamics for classroom dialogue.
for name,bpm,roots,mel,style in [
 ('falling-seals',88,[38,38,41,36,38,43,41,36],[50,53,57,55,52,50,48,53],'pluck'),
 ('scribes',72,[45,43,41,43,45,48,43,45],[57,60,64,62,59,57,55,60],'pluck'),
 ('crystal-heart',66,[48,45,41,43,48,45,43,48],[60,67,69,64,65,62,67,72],'bell'),
 ('chamber-of-ten',92,[40,43,45,40,48,43,45,40],[52,59,55,64,57,60,62,55],'bell'),
 ('crystal-crossing',80,[43,46,48,41,43,48,46,43],[55,62,65,60,67,63,58,62],'bell')]:
 beat=60/bpm;dur=32*beat;x=np.zeros(round(dur*SR))
 for bar,r in enumerate(roots):
  start=bar*4*beat
  for p,amp in [(r,.18),(r+7,.10),(r+12,.05)]:add(x,note(p,4*beat+.18,'pad'),start,amp,True)
  for i in [0,1.5,2.5]:add(x,note(mel[bar]+(7 if i==1.5 else 0),1.65,style),start+i*beat,.12 if i==0 else .075,True)
  if name in ['falling-seals','chamber-of-ten']:
   for i in [0,2.5]:
    t=np.arange(int(.22*SR))/SR;v=np.sin(2*np.pi*(65*t+15*(1-np.exp(-18*t))/18))*np.exp(-19*t)
    add(x,v,start+i*beat,.13,True)
 # circular room echo, headroom for voice
 x=x+.15*np.roll(x,int(.19*SR))+.08*np.roll(x,int(.37*SR));x=x/max(1,np.max(np.abs(x))/.72);write(name,x)
def chord(name,seq,d):
 x=np.zeros(int(d*SR))
 for start,n,amp in seq:add(x,note(n,min(1.0,d-start),'bell'),start,amp)
 write(name,x*.75)
chord('correct',[(0,64,.40),(.12,67,.35),(.24,72,.30)],.72)
chord('retry',[(0,55,.23),(.13,53,.17)],.45)
chord('restoration',[(0,48,.32),(0,60,.24),(.16,64,.30),(.32,67,.35),(.54,72,.32),(.54,76,.15)],1.48)
chord('arrival',[(0,48,.26),(.22,55,.24),(.45,60,.25)],1.25)
t=np.arange(int(.78*SR))/SR;white=rng.normal(size=len(t));smooth=np.convolve(white,np.ones(9)/9,'same');env=np.sin(np.pi*np.minimum(1,t/.78))**1.6
write('parchment',(.22*smooth+.025*white)*env*(.7+.3*np.sin(2*np.pi*8*t)**2))
t=np.arange(int(.64*SR))/SR;white=rng.normal(size=len(t));grain=np.convolve(white,np.ones(5)/5,'same')
v=.45*np.sin(2*np.pi*(49*t+4*(1-np.exp(-20*t))))*np.exp(-12*t)+.35*grain*np.exp(-15*t)+.11*white*np.exp(-50*t)
for delay in [.035,.085,.16]:add(v,rng.normal(size=int(.085*SR))*np.exp(-np.arange(int(.085*SR))/SR*65),delay,.09)
write('impact',v*np.minimum(1,t/.002))
