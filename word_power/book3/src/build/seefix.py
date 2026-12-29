import json,sys
sys.path.insert(0,'/tmp/b3')
from PIL import Image
from fix_cards import fix
P='/home/user/tap1919/vocabulary/APCSP/'
T={t['term'].lower():t for t in json.load(open(P+'apcsp_terms.json'))}
ws='HTTP,redundancy,fault tolerance,symmetric encryption,public key encryption,PII,malware,phishing,packet loss,digital divide'.split(',')
S=Image.new('RGB',(5*600,2*590),'red')
for i,w in enumerate(ws):
    im=fix(w,Image.open(P+T[w.lower()]['card'])); im=im.crop((0,0,im.width,1010)); im=im.resize((590,int(im.height*590/im.width)));S.paste(im,((i%5)*600,(i//5)*595))
S.save('/tmp/sheets/fix2.jpg')
