from PIL import Image
from pathlib import Path
import hashlib,sys
here=Path(__file__).resolve().parent
p=Path(sys.argv[1])
data=p.read_bytes()
assert hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()=='82ddc3b992f1a5ec68b29e8b56f55bb10fcd077e'
im=Image.open(p)
assert im.size==(2172,724) and im.mode=='RGBA'
for i,(x,w) in enumerate([(0,432),(432,678),(1144,510),(1668,504)]):
 f=im.crop((x,0,x+w,724));c=Image.new('RGBA',(678,724));c.alpha_composite(f,((678-w)//2,0));c.save(here/f'mummy-{i}.webp',lossless=True,method=6)
