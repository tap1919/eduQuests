import argparse,json,re,hashlib,base64
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('base',type=Path);p.add_argument('preview',type=Path);p.add_argument('output',type=Path);a=p.parse_args()
root=Path(__file__).parent;raw=a.base.read_bytes();assert hashlib.sha256(raw).hexdigest()=='4bed8f277480283891badf1978f1bde9de90afd53e1d1d8c5695b9052ada6d47'
s=raw.decode();m=re.search(r'(<script id="pot-data" type="application/json">)(.*?)(</script>)',s,re.S);d=json.loads(m[2]);assert len(d['assets'])==99
def rep(h,o,n):
 assert h.count(o)==1,(o,h.count(o))
 return h.replace(o,n,1)
def pack(o):return json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
files={'one':'TEN_Explains_Place_Value.mp4','seals':'TEN_Explains_Falling_Seals.mp4','scribes':'TEN_Explains_Number_Words.mp4'}
ids={}
for k,n in files.items():
 i=len(d['assets']);ids[k]=i;d['assets'].append('data:video/mp4;base64,'+base64.b64encode((root/n).read_bytes()).decode())
 h=d['scenes'][k];h=rep(h,'function openTeaching(reduced,onDone,audioHook){','function openTeachingText(reduced,onDone,audioHook){')
 film=(root/'film.js').read_text().replace('@@FILM_ASSET@@','@@POTASSET_'+str(i)+'@@').replace('@@FILM_ENABLED@@','musicEnabled' if k=='one' else 'musicPreference').replace('@@FILM_VOLUME@@','musicLevel.value' if k=='one' else 'inheritedVolume')
 h=rep(h,'function openTeachingOnce(',film+'\nfunction openTeachingOnce(');h=rep(h,'</style>',(root/'film.css').read_text()+'</style>');d['scenes'][k]=h
out=s[:m.start(2)]+pack(d)+s[m.end(2):];out=rep(out,'RC2 Teaching Academy Playtest</title>','RC2 Narrated Teaching Academy Playtest</title>')
a.output.mkdir(exist_ok=True,parents=True)
(a.output/'Power_of_Ten_RC2_Narrated_Teaching_Academy_Campaign_Playtest.html').write_text(out)
s=a.preview.read_text();m=re.search(r'(<script id="preview-data" type="application/json">)(.*?)(</script>)',s,re.S);q=json.loads(m[2])
# Existing three gallery films retained; add three actual videos in the same shell.
for k,i in ids.items():
 q['assets'][str(i)]=d['assets'][i]
 q['scenes'][k]=q['scenes']['heart'].replace('@@POTASSET_56@@','@@POTASSET_'+str(i)+'@@')
out=s[:m.start(2)]+pack(q)+s[m.end(2):]
out=rep(out,'Three new captioned visual lessons and three existing narrated films.','Six narrated films with TEN’s approved Vector voice.')
(a.output/'Power_of_Ten_Narrated_Teaching_Academy_Preview.html').write_text(out)
print('Embedded IDs',ids,'; all six video preview')
