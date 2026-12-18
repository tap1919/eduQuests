import base64,json,re,io,hashlib
from pathlib import Path
from PIL import Image
here=Path(__file__).resolve().parent
parent=here.parent
s=(parent/'Power_of_Ten_Complete_Campaign_Playtest_v0.7.html').read_text()
d=json.loads(re.search(r'<script id="pot-data" type="application/json">(.*?)</script>',s,re.S)[1])
# Source references: approved painted chamber, original explorer sheet, approved TEN and seals.
def fromasset(i):return Image.open(io.BytesIO(base64.b64decode(d['assets'][i].split(',')[1])))
def export(im,n,lossless=False):im.save(here/n,'WEBP',quality=87,method=6,lossless=lossless)
export(fromasset(1),'arena.webp')
im=Image.open(here/'archive-characters.png')
assert im.size==(1774,887)
for i,(x,y,w,h) in enumerate([(140,7,184,467),(525,10,284,464),(1004,10,248,464),(1400,5,283,469)]):
 f=im.crop((x,y,x+w,y+h));c=Image.new('RGBA',(300,480));c.alpha_composite(f,((300-w)//2,480-h));export(c,f'hero{i}.webp',True)
for j,i in enumerate([27,28,31]):export(fromasset(i),f'ten{j}.webp',True)
for j,i in enumerate([3,6,7,8,9]):export(fromasset(i),f'seal{j}.webp',True)
for i in range(4):
 im=Image.open(parent/'mummy_playtest'/f'mummy-{i}.webp');assert im.size==(678,724);export(im,f'mummy{i}.webp')
print('assets exported')
