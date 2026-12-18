# Builds the Word Power I printable workbook (letter size PDF) from the Book 1 word list + traced line art.
import pandas as pd, html, os, asyncio
from PIL import Image
OUT='/tmp/wb/book'; LINE='/tmp/wb/line'
SAY={'absurd':'ab SURD','accompanying':'uh-KUHM-puh-nee-ing','adapt':'uh-DAPT','affect':'uh-FEKT','analyze':'AN uh lyze',
'approach':'uh PROHCH','appropriate':'uh-PROH-pree-it','calculate':'KAL-kyuh-layt','chronological':'kruh-nuh-LO-ji-kuhl',
'claim':'KLAYM','classify':'KLAS uh fye','comparison':'kuhm-PAIR-uh-suhn','complex':'KOM-pleks','conclude':'kun KLOOD',
'confirm':'kuhn-FURM','consequence':'KON suh kwens','construct':'kun STRUHKT','continuous':'kuhn-TIN-yoo-uhs',
'contrast':'KON trast','definition':'def-uh-NISH-uhn','describe':'de-SKRIBE','description':'de-SKRIP-shuhn',
'determine':'di-TUR-min','diagram':'DIE-uh-gram','difference':'DIF-er-uhns','eager':'EE gur','effective':'ih-FEK-tiv',
'element':'EL-uh-ment','emerge':'ih MURJ','encourage':'en-KUR-ij','establish':'es TAB lish','evaluate':'ee VAL yoo ayt',
'evidence':'EV ih dunce','favor':'FAV-vur','following':'FAH-loh-ing','function':'FUNK-shuhn','generous':'JEN er us',
'inference':'IN-fer-uhns','interpret':'in TUR prit','justify':'JUS tuh fy','maintain':'mayn TAYN','mature':'muh CHOOR',
'meager':'MEE ger','meaningful':'MEE ning ful','measure':'MEZH er','mediate':'MEE dee ayt','memorable':'MEM er uh bul',
'mention':'MEN shun','merge':'murj','precise':'prih SYSE','predict':'prih DIKT','propose':'pre-POHZ','reluctant':'rih LUCK tunt',
'scarce':'skairs','significant':'sig NIF ih kunt','subtle':'SUH tul','timid':'TIM id','vanish':'VAN ish','vary':'VAIR ee',
'visible':'VIZ uh bul'}
df=pd.read_excel('/mnt/project-files/word-power/word-power-book1-words.xlsx').fillna('')
W=[dict(r) for _,r in df.iterrows()]
assert len(W)==60 and all(r['Word'] in SAY for r in W)
# 1-bit line art for small, crisp print
os.makedirs(f'{OUT}/img',exist_ok=True)
for r in W:
    w=r['Word']; Image.open(f'{LINE}/{w}.png').convert('L').point(lambda v:255 if v>140 else 0).convert('1').save(f'{OUT}/img/{w}.png',optimize=True)
e=html.escape
def lines(n,cls='ln'): return ''.join(f'<div class="{cls}"></div>' for _ in range(n))
CSS='''
@page{size:Letter;margin:0}
*{box-sizing:border-box}
body{margin:0;font-family:Inter,"Liberation Sans",sans-serif;color:#111}
.pg{width:8.5in;height:11in;padding:.55in .6in .5in;position:relative;page-break-after:always;overflow:hidden;display:flex;flex-direction:column}
.foot{position:absolute;bottom:.28in;left:0;right:0;text-align:center;font-size:9pt;color:#555}
.hollow{font-family:"Inter Display";font-weight:900;color:#fff;-webkit-text-stroke:2.2px #111;letter-spacing:.02em;text-align:center;line-height:1}
.say{text-align:center;font-size:15pt;font-style:italic;margin-top:.06in}
.frame{flex:1;margin-top:.18in;border:3px solid #111;border-radius:22px;padding:.2in;display:flex;align-items:center;justify-content:center;min-height:0}
.frame img{max-width:100%;max-height:100%;object-fit:contain}
.colorme{text-align:center;font-size:11pt;margin-top:.12in}
.whead{display:flex;align-items:baseline;gap:.15in;border-bottom:3px solid #111;padding-bottom:.08in}
.whead .w{font-family:"Inter Display";font-weight:900;font-size:30pt;line-height:1}
.whead .s{font-size:13pt;font-style:italic}
.link{margin-top:.1in;font-size:12pt}
.link b{border:2px solid #111;border-radius:14px;padding:1px 10px}
h3{font-size:12.5pt;margin:.2in 0 .02in}
h3 small{font-weight:400;color:#444}
.ln{height:.42in;border-bottom:1.4px solid #777}
.two{display:flex;gap:.25in}.two>div{flex:1}
.box{border:2px dashed #666;border-radius:14px;flex:1;min-height:1.6in;margin-top:.05in;position:relative}
.box span{position:absolute;top:6px;left:10px;font-size:9.5pt;color:#555}
.chk{font-size:11pt;margin-top:.14in}
.chk span{display:inline-block;width:.18in;height:.18in;border:1.6px solid #111;border-radius:3px;vertical-align:-3px;margin:0 .06in 0 .18in}
.bank{display:flex;flex-wrap:wrap;margin-top:.1in}
.bank div{width:50%;font-size:13pt;padding:.06in 0}
.bank span{display:inline-block;width:.2in;height:.2in;border:1.6px solid #111;border-radius:3px;vertical-align:-3px;margin-right:.1in}
.ttl{font-family:"Inter Display";font-weight:900;font-size:24pt}
table{border-collapse:collapse;width:100%;font-size:8.2pt}
td,th{border:1px solid #999;padding:2px 5px;vertical-align:top;text-align:left}
th{background:#eee}
.cover .grid{display:flex;flex-wrap:wrap;justify-content:center;margin:.25in 0}
.cover .grid img{width:2.25in;height:1.6in;object-fit:contain;margin:.06in;border:2px solid #111;border-radius:12px;padding:4px}
'''
P=[]; page=[0]
def add(body,cls='',foot=True):
    page[0]+=1; P.append(f'<section class="pg {cls}">{body}'+(f'<div class="foot">{page[0]}</div>' if foot else '')+'</section>')
# 1 cover
add(f'''<div class="hollow" style="font-size:58pt;margin-top:.3in">WORD POWER I</div>
<div style="text-align:center;font-size:20pt;font-weight:800;margin-top:.12in">My Word Workbook</div>
<div style="text-align:center;font-size:12pt;margin-top:.05in">60 power words to color, explain and use in your own stories</div>
<div class="grid">{''.join(f'<img src="img/{w}.png">' for w in ['absurd','eager','generous','timid','vanish','reluctant','favor','merge','visible'])}</div>
<div style="font-size:15pt;margin-top:auto">Name: ______________________________ &nbsp; Class: ______________</div>''','cover',foot=False)
# 2 how to
add('''<div class="ttl">How to use this book</div>
<h3>1. Color the picture.</h3><div>Each word starts with a big picture from the Word Power cards. Color it while you think about what the word means. Then color the outline letters of the word.</div>
<h3>2. Say it out loud.</h3><div>The say-it line shows how the word sounds. The loud part is in CAPITALS.</div>
<h3>3. Use the memory link.</h3><div>The link is a clue that helps you remember the word. Look for it in the picture.</div>
<h3>4. Write it in your own words.</h3><div>Explain the word the way you would tell a friend. Don't copy the card. Then write your own sentence that shows what the word means.</div>
<h3>5. Find word friends and opposites.</h3><div>Write words that mean almost the same, and words that mean the opposite. Some words have no clear opposite, so those pages ask for related words instead. Use the Word Power game or a thesaurus if you get stuck. That's not cheating, it's how word experts work.</div>
<h3>6. Draw it small.</h3><div>Make a quick sketch that would help someone else remember the word.</div>
<h3>7. Tell a story.</h3><div>After every 10 words you get two story pages. Use as many of the words as you can and check each one off.</div>
<h3>Stuck?</h3><div>That's normal. Look at the picture again, play the word in the Word Power game, or ask a partner. The answer key at the back is for checking after you try.</div>''')
# 3 progress tracker
sets=[W[i:i+10] for i in range(0,60,10)]
trk=''.join(f'<div style="width:33%;padding:.04in .1in"><b>Set {i+1}</b>'+''.join(f'<div style="font-size:11pt;padding:2px 0"><span style="display:inline-block;width:.16in;height:.16in;border:1.5px solid #111;border-radius:3px;vertical-align:-2px;margin-right:.08in"></span>{e(r["Word"])}</div>' for r in s)+'</div>' for i,s in enumerate(sets))
add(f'<div class="ttl">My word tracker</div><div style="margin:.05in 0 .15in">Check a word when you have colored it, explained it in your own words and used it in a sentence.</div><div style="display:flex;flex-wrap:wrap">{trk}</div><div style="margin-top:auto;font-size:12pt">Words I find tricky: ______________________________________________________</div>')
for si,s in enumerate(sets):
    for r in s:
        w=r['Word']; fs=max(30,min(64,int(690/len(w)))); iw,ih=Image.open(f'{OUT}/img/{w}.png').size; wide=iw/ih>1.75
        add(f'''<div class="hollow" style="font-size:{fs}pt">{e(w.upper())}</div><div class="say">({e(SAY[w])}) &nbsp;{e(r["Part of speech"])}</div>
<div class="frame" style="flex-direction:column">{'<img src="img/'+w+'.png" style="max-height:52%"><div class="box" style="width:100%;margin-top:.2in"><span>Add to the scene: draw what happens next</span></div>' if wide else '<img src="img/'+w+'.png">'}</div><div class="colorme">Memory link: <b>{e(r["Memory link"])}</b>. Think about the link while you color.</div>''')
        add(f'''<div class="whead"><div class="w">{e(w)}</div><div class="s">({e(SAY[w])}) {e(r["Part of speech"])}</div></div>
<div class="link">Memory link: <b>{e(r["Memory link"])}</b></div>
<h3>In my own words, <i>{e(w)}</i> means… <small>(explain it like you would to a friend)</small></h3>{lines(3)}
<h3>My sentence <small>(show what the word means)</small></h3>{lines(3)}
<div class="two"><div><h3>{'Word friends <small>(mean almost the same)</small>' if r["Synonyms"] else 'Words that go with it <small>(related words)</small>'}</h3>{lines(2)}</div><div><h3>{'Opposites <small>(mean the opposite)</small>' if r["Opposites"] else 'Related words <small>(no clear opposite)</small>'}</h3>{lines(2)}</div></div>
<h3>Draw it small</h3><div class="box"><span>A quick sketch that helps me remember</span></div>
<div class="chk">I can…<span></span>say it<span></span>explain it<span></span>use it in a sentence</div>''')
    bank=''.join(f'<div><span></span>{e(r["Word"])}</div>' for r in s)
    add(f'''<div class="ttl">My story: Set {si+1}</div><div>Write a story that uses at least <b>5</b> of these words. Check each word when you use it. Underline the words in your story.</div>
<div class="bank">{bank}</div><h3>Title: ________________________________________</h3>
<div class="box" style="flex:0 0 2.6in"><span>Picture for my story</span></div>{lines(9)}''')
    add(f'<div class="ttl" style="font-size:16pt">My story: Set {si+1} (continued)</div>{lines(19)}<div class="chk">Words I used: ____ of 10 &nbsp; My favorite word in this story: ______________</div>')
# answer key
rows=lambda rs:''.join(f'<tr><td><b>{e(r["Word"])}</b><br><i>{e(SAY[r["Word"]])}</i> {e(r["Part of speech"])}</td><td>{e(r["Definition"])}</td><td>{e(r["Example"])}</td><td>{e(r["Synonyms"]) or "<i>related: contrast, alike, different</i>"}</td><td>{e(r["Opposites"]) or "<i>none: a related word is fine</i>"}</td></tr>' for r in rs)
for k in range(0,60,20):
    add(f'''<div class="ttl" style="font-size:18pt">Answer key{'' if k==0 else ' (continued)'}</div>
{'<div style="font-size:10pt;margin-bottom:.08in">Check your work after you try. Your own words do not need to match. They need to mean the same thing.</div>' if k==0 else ''}
<table><tr><th style="width:17%">Word</th><th style="width:25%">Meaning</th><th style="width:28%">Example</th><th>Word friends</th><th>Opposites</th></tr>{rows(W[k:k+20])}</table>''')
open(f'{OUT}/workbook.html','w').write(f'<!doctype html><html><head><meta charset="utf-8"><title>Word Power I Workbook</title><style>{CSS}</style></head><body>{"".join(P)}</body></html>')
print('pages',page[0])
import subprocess; subprocess.run(['node','/tmp/wb/pdf.js'],check=True)
