# Builds Word Power III from the Word Power II voice build. Usage: python3 make3.py <out folder>
import sys,re,json,os,shutil
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from words3 import W
from check_story import CH
from fix_cards import fix
from PIL import Image
SRC='/tmp/wp2/word-power-ii'; CARDDIR='/home/user/tap1919/vocabulary/APCSP/'
OUT=sys.argv[1]
s=open(SRC+'/index.html').read()
src=open(HERE+'/make_list.py').read().split('wb=Workbook()')[0]; ns={}
exec(src.replace('import json,sys','import json,sys'),ns)
DEF,EX,term=ns['D'],ns['EX'],ns['term']
slug=lambda w:re.sub(r'[^a-z0-9]+','-',w.lower()).strip('-')
def lowfirst(t):
    t=t.rstrip('.'); return t if re.match(r'[A-Z]{2}|Wi-Fi|User |Central|Local Area|Wide Area|Internet|Uniform|Personally|TCP|IP',t) else t[0].lower()+t[1:]
CARDS=[]
for w,d in W.items():
    k=w.lower(); df=lowfirst(DEF.get(k,term(w)['definition']))
    c={"w":w,"pos":"n.","def":df,"link":d['link'].rstrip('.'),"ex":EX[k],"think":d['think'],"s":d['s'],"c":d['c'],"k":d['k'],"mix":d['mix'],"kw":d['kw'],"img":"wp3/%s.webp"%slug(w)}
    if 't' in d: c['t']=d['t']
    CARDS.append(c)
assert len({c['img'] for c in CARDS})==60
# ---- words highlighted in the story (nouns and close forms) and extra forms a student may write
XF={'encryption':['encrypt','encrypts','encrypted','encrypting'],'decryption':['decrypt','decrypts','decrypted','decrypting'],
 'authentication':['authenticate','authenticated'],'switch':['switches'],'access point':['access points'],'redundancy':['redundant'],'scalability':['scalable'],
 'cloud computing':['the cloud'],'IP address':['IP addresses'],'PII':[],'Wi-Fi':[],'data':[],'hardware':[],'software':[],'malware':[],'Internet':[],'World Wide Web':[],
 'digital divide':[],'routing':[],'Ethernet':[],'bandwidth':[],'latency':[],'throughput':[],'IP':[],'TCP':[],'UDP':[],'HTTP':[],'HTTPS':[],'DNS':[]}
FORMS={w:sorted({w,*(XF[w] if w in XF else [w+'s'])},key=lambda z:-len(z)) for w in W}
ALT={'application':['app','apps'],'World Wide Web':['web'],'computer network':['network','networks'],'Wi-Fi':['wifi'],'IP address':['IP addresses'],'cloud computing':['cloud'],
 'phishing':['phish','phished'],'server':['servers'],'digital certificate':['certificate','certificates'],'scalability':['scale'],'latency':['lag'],'parallel computing':['parallel'],
 'sequential computing':['sequential'],'distributed computing':['distributed'],'computing device':['devices','device'],'operating system':['OS'],'network congestion':['congestion','congested']}
pages=[];chapters=[]
for t,pgs,qs,j in CH:
    pages+=pgs; chapters.append({"title":t,"q":[{"q":q,"a":a,"w":x} for q,a,x in qs],"journal":j})
STORY={"pages":pages,"chapters":chapters,"forms":FORMS,"hero":"wp3/story-hero.webp"}
assert len(pages)==60 and len(chapters)==15
J=lambda o:json.dumps(o,ensure_ascii=False).replace('</','<\\/')
def rep_line(name,obj,new=None):
    global s
    pat=re.compile(r'^const %s = .*;$'%name,re.M); assert len(pat.findall(s))==1,name
    s=pat.sub(lambda m:new if new is not None else 'const %s = %s;'%(name,J(obj)),s)
def R(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(a[:120],c); s=s.replace(a,b)
def B(start,end,new):
    """replace from start marker up to (not including) end marker"""
    global s
    assert s.count(start)==1,(start,s.count(start)); i=s.index(start); j=s.index(end,i+len(start)); s=s[:i]+new+s[j:]
rep_line('CARDS',CARDS); rep_line('STORY',STORY); rep_line('SCEN',{w:d['scen'] for w,d in W.items()})
rep_line('BATTLE',None,"/* Book III has no synonym lists: the Mix-Up clues and look-alikes live on each card (c, mix, k) */")
# ---- identity
R("const KEY = 'bookOfWords2.v1.';","const KEY = 'bookOfWords3.v1.';"); R("const BOOK = 'words2';","const BOOK = 'words3';")
R("(bookOfWords2?\\.|","(bookOfWords[23]?\\.|")
R("words2:{prefix:'bookOfWords2.v1.', device:['mute','story-scale','syncAt']},","words2:{prefix:'bookOfWords2.v1.', device:['mute','story-scale','syncAt']}, words3:{prefix:'bookOfWords3.v1.', device:['mute','story-scale','syncAt']},")
R("book:'words2', title:'Word Power II',","book:'words3', title:'Word Power III',")
R("'wp2/sensei-'","'wp3/sensei-'")
R("(Word Power, Word Power II and Say What?!)","(Word Power, Word Power II, Word Power III and Say What?!)")
for a in ('<title>Word Power II<','<h1>Word Power II<','<h2 id="wpGateT">Word Power II<','aria-label="Word Power II"','font-size:.75em">word power II<'): R(a,a.replace(' II',' III'))
R('<span class="ln two"><span>II</span></span>','<span class="ln two"><span>III</span></span>\n      <span class="sub3">computer systems and networks</span>')
R(".title .two{position:absolute; right:3%; top:52%; font-size:3.6em;",".title .sub3{position:absolute; left:0; right:0; top:118%; text-align:center; font-family:var(--marker); font-size:1.05em; color:#18c8ff; transform:rotate(-2deg); text-shadow:0 0 .5em rgba(24,200,255,.6)}\n.title .two{position:absolute; right:1%; top:-2%; font-size:2.5em;")
s=s.replace('The Lost Builder','The Lost Signal'); R("the-lost-builder|lostbuilder","the-lost-signal|lostsignal")
R('alt="Six kids with a basketball on a snowy outdoor court beside a frozen lake, with a small cabin glowing in the pines"','alt="Six kids look up at night as small lights travel from an old brick gym, over the mountains, toward a snowy lake cabin. Some of the lights are missing."')
R('A Riverside Ravens mystery, book two','A Riverside Ravens mystery, book three')
s,n=re.subn(r'<p class="blurb">A postcard with no stamp.*?</p>','<p class="blurb">The Listener asks one question every night, and every night Owen answers from Cedar Lake. Then his messages stop. Someone says the Listener is leaking secrets, and the city is ready to unplug it. To save it, the Ravens must follow one lost message through every cable, router and server between two towns, and find out who has been fishing for their passwords.</p>',s); assert n==1
# ---- covers
for a,b in [('font-size:.9em;transform:rotate(-8deg)">tier 2 crew<','font-size:.9em;transform:rotate(-8deg)">network crew<'),('rotate(-9deg)">VIVID<','rotate(-9deg)">ROUTER<'),('rotate(5deg)">humble<','rotate(5deg)">packet<'),('rotate(14deg)">UNIQUE!<','rotate(14deg)">DATA!<'),
 ('<i>reveal</i>','<i>server</i>'),('rotate(-4deg)">DURABLE<','rotate(-4deg)">LATENCY<'),('rotate(-6deg)">FLEXIBLE<','rotate(-6deg)">PROTOCOL<'),('rotate(8deg)">fragile<','rotate(8deg)">malware<'),('rotate(-12deg)">reveal<br>it<','rotate(-12deg)">trace<br>it<'),('rotate(5deg)">CRUCIAL<','rotate(5deg)">ENCRYPTION<')]: R(a,b)
R('.plate{position:absolute; left:7%; right:7%; top:4.5%; aspect-ratio:2/3;','.plate{position:absolute; left:6%; right:6%; top:5%; aspect-ratio:3/4;')
# ---- names of the battle
s=s.replace('Opposites Battle','Mix-Up Battle')
R('Out-rap your rival with synonyms and antonyms.','Hear a clue, then pick the right word from its look-alikes.')
R('Rap battle! Pick the opposite fast to beat your rival.','Rap battle! Hear a clue and pick the right word from its look-alikes.')
R("/^#(battle|opposites|opposites-battle)$/i","/^#(battle|mix-?up|mix-?up-battle)$/i")
R('Read the meaning, guess the word. Six misses and you get tagged.','Read the clue, guess the word. Three levels, from Rookie to Legend.')
R("""'Practice.', ...c.s];""","""'Think about it.', ...c.think];""")
# ---- shared helpers for this book
R("const POS = {","""const lwOf = w=>w.toLowerCase(), lettersOf = w=>lwOf(w).replace(/[^a-z]/g,''), isInit = w=>/^[A-Z]{2,5}$/.test(w);
const tdef = c=>c.t || c.def;                       // wording that never prints the word itself
const cardW = w=>CARDS.find(c=>c.w===w);
const exactRx = w=>new RegExp('(^|[^A-Za-z])(' + w.replace(/[-]/g,'\\\\-') + ')(?![A-Za-z])', isInit(w) ? '' : 'i');
const ALT = """+J(ALT)+""";      // other ways a student may write the word
const POS = {""")
# ---- WORD TAG: phrases, hyphens, capitals, initials
R("clue:'def',  sub:'definition clue'","clue:'def',  sub:'meaning clue'"); R("clue:'syn',  sub:'same/opposite clue'","clue:'mix',  sub:'rap clue'")
B("  function maskLink(w, link){","  function shuffle(a){","""  function maskLink(w, link){
    const own = lwOf(w).split(/[^a-z]+/).filter(Boolean);
    return link.replace(/[A-Za-z]+/g, tok=>{ const t = lwOf(tok); return own.some(o=>t===o || t===o+'s' || (o.length>=5 && t.length>=5 && t.slice(0,5)===o.slice(0,5))) ? '_'.repeat(tok.length) : tok; });
  }
""")
B("  /* clue text for the level:","  function next(){","""  /* clue text for the level: meaning, a book sentence with the word blanked, or a Mix-Up rap clue */
  function sentenceClue(c){ const x = c.s[Math.floor(Math.random()*c.s.length)]; return exactRx(c.w).test(x) ? esc(x).replace(exactRx(c.w), '$1<u aria-label="blank"></u>') : null; }
  const mixClue = c=>esc(c.c[Math.floor(Math.random()*c.c.length)]);

""")
R("const pos = POS[word.pos] || word.pos, defTxt = word.def.charAt(0).toUpperCase() + word.def.slice(1) + '.';","const pos = (POS[word.pos] || word.pos) + (isInit(word.w) ? ' · initials' : /[ -]/.test(word.w) ? ' · ' + word.w.split(/[ -]/).length + ' parts' : ''), defTxt = tdef(word).charAt(0).toUpperCase() + tdef(word).slice(1) + '.';")
R("if (kind==='syn'){ const sc = synClue(word); if (sc){ clue = sc.html; $('gPos').textContent = pos + ' · ' + sc.label; } else kind = 'sent'; }","if (kind==='mix'){ clue = mixClue(word); $('gPos').textContent = pos + ' · who am I?'; }")
B("  function drawBlanks(reveal){","  function drawMisses(){","""  function drawBlanks(reveal){
    const box = $('gBlanks'), prev = box.querySelectorAll('.blank'), parts = word.w.split(' '); let k = -1;
    box.style.setProperty('--n', Math.max(...parts.map(p=>p.length)));
    box.innerHTML = parts.map(p=>'<span class="bw">' + [...p].map(c=>{
      if (!/[a-z]/i.test(c)) return `<span class="hy">${c}</span>`;
      k++; const g = guessed.has(lwOf(c)), shown = g || reveal, was = prev[k] && prev[k].textContent;
      return `<span class="blank${shown && !was ? ' show':''}${reveal && !g ? ' missed':''}">${shown ? c : ''}</span>`;
    }).join('') + '</span>').join('');
    box.setAttribute('aria-label', [...word.w].map(c=>c===' ' ? 'space' : c==='-' ? 'hyphen' : guessed.has(lwOf(c))||reveal ? c : 'blank').join(' '));
  }
""")
R("hit = word.w.includes(c);","hit = lettersOf(word.w).includes(c);"); R("else if ([...word.w].every(ch=>guessed.has(ch))) finish(true);","else if ([...lettersOf(word.w)].every(ch=>guessed.has(ch))) finish(true);")
R("if (over) return; v = v.trim().toLowerCase(); if (!v) return;","if (over) return; v = lettersOf(v); if (!v) return;")
R("if (v === word.w){ [...word.w].forEach(c=>guessed.add(c));","if (v === lettersOf(word.w)){ [...v].forEach(c=>guessed.add(c));")
R(".blank.show{animation:pop .25s ease-out}",".bw{display:inline-flex; gap:inherit; margin:0 9px} .hy{font-family:var(--block); font-size:34px; align-self:center}\n.blank.show{animation:pop .25s ease-out}")
R("  .blanks{flex-wrap:nowrap; gap:5px}","  .blanks{gap:5px} .bw{margin:0 5px} .hy{font-size:22px}")
R("font-size:34px; line-height:1; text-transform:uppercase}\n.bw","font-size:34px; line-height:1}\n.bw")
# ---- BATTLE
i=s.index("  const RIVALS = [");j=s.index("  ];",i)+5
s=s[:i]+"""  const WORDS = CARDS.map(c=>c.w);
  const RIVALS = [
    {id:'mumble',   name:'Lil Mumble',    tag:'Mumbles every line. A good warm-up: only 3 choices.', bpm:84,  beats:20, n:3, hits:5, color:'#18c8ff', look:'beanie'},
    {id:'copycat',  name:'MC Copycat',    tag:'Copies everybody. Watch for look-alikes.',            bpm:92,  beats:20, n:4, hits:5, color:'#9dff3b', look:'shades'},
    {id:'backwards',name:'DJ Backwards',  tag:'Mixes everything up on purpose.',                     bpm:100, beats:19, n:4, hits:5, color:'#ff8a1f', look:'cap'},
    {id:'mainframe',name:'The Mainframe', tag:'The final boss. Knows every word in the book.',       bpm:108, beats:18, n:4, hits:6, color:'#c77dff', look:'crown'}
  ];
  let paused = false, tries = 0, xt = !!store.get(KEY+'battleXT', false);
  const beatsNow = ()=>R.beats * (xt ? 2 : 1);
"""+s[j:]
R("  const el = $('battle'), BW = BATTLE.words, FAM = BATTLE.fam, ALL = Object.keys(FAM);\n  const WORDS = Object.keys(BW);\n","  const el = $('battle');\n")
B("  function makeRound(){","  /* ---- screens ---- */","""  function makeRound(){
    if (!queue.length) queue = shuffle(WORDS.slice());
    const w = queue.shift(), c = cardW(w);
    return {w, clue: pick(c.c), correct: w, options: shuffle([w, ...shuffle(c.mix.slice()).slice(0, R.n-1)])};
  }

""")
R("${r.bpm} BPM, ${r.beats} beats to answer</span></button>`;\n    }).join('');","${r.bpm} BPM, ${r.beats*(xt?2:1)} beats to answer</span></button>`;\n    }).join('');\n    drawXT(); $('bPause').hidden = true;")
R("R = RIVALS[i]; meHp = 3;","R = RIVALS[i]; paused = false; $('bPaused').hidden = true; $('bPause').hidden = false; meHp = 3;")
R("meters(); startBeat(); nextRound(); SV.say('09-battle-start', true);","meters(); startBeat(); nextRound();")
B("  function nextRound(){","  function flash(id, cls){","""  function dots(){ beat = 0; $('bBeats').innerHTML = '<i></i>'.repeat(beatsNow()); }
  function pop(e){ e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop'); }
  function nextRound(){
    round = makeRound(); tries = 0; busyRound = false; $('bPause').disabled = false;
    $('bRvSay').innerHTML = `<span class="who">${esc(R.name)}</span>` + esc(round.clue); pop($('bRvSay'));
    $('bAsk').innerHTML = `<span class="mode same">Mix-Up</span><span class="q">Which word is the clue about?</span>`;
    $('bChoices').innerHTML = round.options.map((o,k)=>`<button class="choice" data-c="${esc(o)}"><span class="k">${k+1}</span>${esc(o)}</button>`).join('');
    dots(); $('bBeatsLbl').hidden = false; $('bMeSay').hidden = true;
  }
  function onBeat(){
    if (!round || busyRound || paused || $('bStage').hidden) return;
    const d = $('bBeats').children;
    if (beat < d.length){ d[beat].classList.add('on'); if (beat >= d.length-3) d[beat].classList.add('late'); }
    beat++;
    if (beat > beatsNow()) answer(null);
  }
  const WIN_LINES = [A=>`${A}! I know my words!`, A=>`Easy. That's ${A}!`, A=>`You can't mix me up. ${A}!`, A=>`${A}! Next clue, please!`];
  const keyOf = w=>cardW(w).k;
  /* first miss: name the slip (or give the key idea when time ran out) and try again, no heart lost. Second miss: lose a heart, see the answer. */
  function answer(choice){
    if (busyRound || paused || !round) return;
    const ok = choice === round.correct, A = round.correct, say = $('bMeSay'), btns = [...$('bChoices').querySelectorAll('.choice')];
    if (!ok && tries === 0){
      tries = 1; round.slip = choice;
      const b = btns.find(x=>x.dataset.c === choice); if (b){ b.disabled = true; b.classList.add('wrong'); }
      say.hidden = false; say.classList.add('bad');
      say.innerHTML = `<span class="who">Second chance, no heart lost</span>` + (choice===null ? `Time! Here's a hint: ${esc(keyOf(A))}.` : `<b>${esc(choice)}</b>: ${esc(keyOf(choice))}. Read the clue again.`);
      pop(say); dots(); return;
    }
    busyRound = true; $('bPause').disabled = true;
    btns.forEach(b=>{ b.disabled = true; if (b.dataset.c === A) b.classList.add('right'); else if (b.dataset.c === choice) b.classList.add('wrong'); else b.classList.add('dim'); });
    say.hidden = false; say.classList.toggle('bad', !ok);
    if (ok){
      rvHits++; if (tries) missed.push(round);
      say.innerHTML = `<span class="who">${esc($('bMeName').textContent)}</span>` + esc(pick(WIN_LINES)(A));
      flash('bRv','hit'); flash('bMe','cheer'); flash('bCrowd','roar'); sfx('horn');
    } else {
      meHp--; missed.push(round); queue.splice(Math.min(3, queue.length), 0, round.w);
      say.innerHTML = `<span class="who">${esc(R.name)}</span>` + (choice===null ? 'Too slow! ' : 'Gotcha! ') + `<b>${esc(A)}</b>: ${esc(keyOf(A))}.`;
      flash('bMe','hit'); flash('bRv','cheer'); sfx('scratch');
    }
    pop(say); meters();
    const done = rvHits >= R.hits || meHp <= 0, mine = round;
    const go = ()=>{ if (round !== mine || el.hidden || $('bStage').hidden) return; done ? finish(rvHits >= R.hits) : nextRound(); };
    if (ok) setTimeout(go, 1600);
    else { $('bBeats').innerHTML = ''; $('bBeatsLbl').hidden = true; $('bAsk').innerHTML = `<button class="gbtn go" id="bNext">Got it, next</button>`; $('bNext').onclick = go; setTimeout(()=>{ const n = $('bNext'); if (n) n.focus(); }, 30); }
  }
  function setPause(p){
    if (!round || busyRound || $('bStage').hidden || p === paused) return;
    paused = p; $('bPaused').hidden = !p; if (p){ stopBeat(); $('bResume').focus(); } else startBeat();
  }
  function drawXT(){ document.querySelectorAll('[data-xt]').forEach(b=>{ b.setAttribute('aria-pressed', xt); b.textContent = 'Extra time: ' + (xt ? 'on' : 'off'); }); }
  function setXT(){ xt = !xt; store.set(KEY+'battleXT', xt); drawXT(); if ($('bArena').hidden) showPick(); else if (round && !busyRound) dots(); }
""")
R("sfx('crowd');\n      $('bEndHead')","sfx('crowd');\n      SV.say('02-correct', true); $('bEndHead')")
R("say('10-battle-win', true)","0")
R("You beat The Thesaurus. Every rival is down.","You beat The Mainframe. Every rival is down.")
B("    $('bEndList').innerHTML = missed.map(","    $('bEndBtns').innerHTML","""    $('bEndList').innerHTML = [...new Set(missed.map(r=>r.w))].map(w=>`<li><b>${esc(w)}</b> ${esc(keyOf(w))}</li>`).join('');
""")
R("    stopBeat(); round = null;\n    $('bStage').hidden = true;","    stopBeat(); round = null; $('bPause').hidden = true;\n    $('bStage').hidden = true;")
R("function close(){ stopBeat(); round = null; el.hidden = true;","function close(){ stopBeat(); round = null; paused = false; $('bPaused').hidden = true; el.hidden = true;")
R("$('bBack').onclick = ()=>{ round = null; showPick(); };","$('bBack').onclick = ()=>{ round = null; paused = false; $('bPaused').hidden = true; showPick(); };\n  $('bPause').onclick = ()=>setPause(!paused); $('bResume').onclick = ()=>setPause(false);\n  el.addEventListener('click', e=>{ if (e.target.closest('[data-xt]')) setXT(); });")
R("if (document.hidden && !el.hidden && round){ stopBeat(); } else if (!document.hidden && !el.hidden && round && !timer){ startBeat(); }","if (document.hidden && !el.hidden && round){ if (busyRound) stopBeat(); else setPause(true); } else if (!document.hidden && !el.hidden && round && !timer && !paused){ startBeat(); }")
R("  return {open, close, isOpen: ()=>!el.hidden};\n})();\n\n/* ---------- Story reader","  return {open, close, isOpen: ()=>!el.hidden, _s: ()=>({round, meHp, rvHits, tries, paused, beat, beats: R ? beatsNow() : 0, busy: busyRound})};\n})();\n\n/* ---------- Story reader")
i=s.index('<p class="b-how">');j=s.index('</p>',i)
s=s[:i]+"""<p class="b-how">Your rival raps a clue. Pick the word it is about before the beat runs out. Watch out: the choices are look-alikes!<br>
      Miss once and you get a hint and a second try. Miss twice and you lose a heart.<br>
      Land enough hits to drain their hype. Beat each rival to unlock the next one. <button class="b-btn txt" data-xt aria-pressed="false">Extra time: off</button>"""+s[j:]
R('<button class="b-btn txt" id="bBack" hidden>Rivals</button>','<button class="b-btn txt" id="bPause" hidden>Pause</button>\n    <button class="b-btn txt" id="bBack" hidden>Rivals</button>')
R('    <div class="b-end" id="bEnd" hidden>','    <div class="b-paused" id="bPaused" hidden role="dialog" aria-label="Paused"><h3>Paused</h3><p>Take your time. The beat is stopped.</p><div class="btns"><button class="gbtn go" id="bResume">Keep going</button><button class="gbtn alt" data-xt aria-pressed="false">Extra time: off</button></div></div>\n    <div class="b-end" id="bEnd" hidden>')
R("/* ---------- Story reader ---------- */\n#story{",""".b-paused{position:absolute; inset:0; z-index:5; background:rgba(13,13,16,.94); border-radius:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; text-align:center}
.b-paused[hidden]{display:none} .b-paused h3{font-family:var(--graf); font-size:52px; margin:0; color:#ffd60a} .b-paused p{margin:0; font-size:18px} .b-paused .btns{display:flex; gap:12px; flex-wrap:wrap; justify-content:center; margin-top:10px}
.b-arena{position:relative} .beats{flex-wrap:wrap} .b-how .b-btn{margin-top:6px} .b-btn[aria-pressed="true"][data-xt]{background:#9dff3b; color:#151515}
.bubble b{font-family:var(--block); font-weight:400}
@media (min-width:701px) and (max-width:1100px){ #story .s-top{gap:5px; padding:10px 12px} #story .s-btn:not(.x){padding:7px 9px; font-size:13px} #story .s-title{font-size:21px} }
#book .toc,.toc{row-gap:.1em} .toc li .w{white-space:normal; line-height:1.05; overflow:visible} .toc li .dots{min-width:.4em}
@media (max-width:480px){ #battle .b-title{display:none} #battle .b-top{gap:6px} }
@media (max-height:700px){ .crowd{display:none} .beats-lbl{display:none} .bubble{min-height:0; font-size:19px; padding:9px 16px} .choice{padding:12px 10px 10px} .center{gap:9px !important} }
@media (max-height:480px){ .bubble{font-size:15px; padding:6px 12px; line-height:1.25} .bubble .who{font-size:10px} .ask .q{font-size:15px} .ask .mode{font-size:13px; padding:4px 8px 3px} .choice{font-size:15px; padding:9px 8px 7px} .choice .k{display:none} .beats i{width:9px; height:9px} .center{gap:6px !important} .mc .av{max-width:110px} .b-paused h3{font-size:34px} }

/* ---------- Story reader ---------- */
#story{""")
# ---- STORY
R("  const FAMS = w=>(BATTLE.fam[w] || []);\n","")
R("const c = CARDS[cardIdx(w)], fam = FAMS(w);","const c = CARDS[cardIdx(w)];")
R("    for (let k=0;k<4;k++){\n      const text = PAGES[ci*4+k]","    // a chapter with fewer than 3 book words borrows review words from the chapters before it\n    for (let cc=ci; cc>=0 && seen.size<3; cc--) for (let k=0;k<4;k++){\n      const text = PAGES[cc*4+k]")
R("CARDS.filter(o=>o.w!==w && o.w.slice(0,5)!==w.slice(0,5) && !FAMS(o.w).some(f=>fam.includes(f)))","CARDS.filter(o=>!QB.clash(o.w, w))")
R("a:c.def, opts:shuffle([c.def, ...pool.slice(0,3).map(o=>o.def)])};\n    });","a:tdef(c), opts:shuffle([tdef(c), ...pool.slice(0,3).map(tdef)])};\n    });")
R("const i = cardIdx(w); if (i < 0) return; const c = CARDS[i], b = BATTLE.words[w];","const i = cardIdx(w); if (i < 0) return; const c = CARDS[i];")
s,n=re.subn(r"        \$\{b \? `<p class=\"rel\"><b class=\"same\">SAME.*?\n","        <p class=\"rel\"><b class=\"flip\">DON'T MIX UP</b><br>${[c, ...c.mix.slice(0,2).map(cardW)].map(x=>`<strong>${esc(x.w)}:</strong> ${esc(x.k)}`).join('<br>')}</p>\n",s); assert n==1
# story check: one hint and a second try; the star counts first tries only
R("return {ci, qs:[...vqs, ...qs], picked:{}};","return {ci, qs:[...vqs, ...qs], picked:{}, slip:{}};")
R("right = check.qs.filter((q,i)=>check.picked[i]===q.a).length, all","right = check.qs.filter((q,i)=>check.picked[i]===q.a && check.slip[i]===undefined).length, all")
R("const right = check.qs.filter((q,j)=>check.picked[j]===q.a).length;","const right = check.qs.filter((q,j)=>check.picked[j]===q.a && check.slip[j]===undefined).length;")
R("Answer all 5. Get 4 right to earn a star.","Answer all 5. Get 4 right on the first try to earn a star.")
R("'Get 4 right to earn the star. Reread the chapter, then try again.'","'Get 4 right on the first try to earn the star. Reread the chapter, then try again.'")
R("if (!check || check.picked[i] !== undefined) return;\n    check.picked[i] = o;","""if (!check || check.picked[i] !== undefined || check.slip[i] === o) return;
    if (o !== check.qs[i].a && check.slip[i] === undefined){ check.slip[i] = o; const y0 = el.scrollTop; renderCheck(check.ci); el.scrollTop = y0; return; }
    check.picked[i] = o;""")
R("const pick = check.picked[i];","const pick = check.picked[i], slip = check.slip[i];")
R("(o===q.a ? 'right' : o===pick ? 'wrong' : '') : ''}\"","(o===q.a ? 'right' : o===pick || o===slip ? 'wrong' : '') : o===slip ? 'wrong' : ''}\"")
R("${pick!==undefined?'disabled':''}>${esc(o.charAt(0)","${pick!==undefined||o===slip?'disabled':''}>${esc(o.charAt(0)")
R("""<button class="vw" data-vw="${q.w}">See the card</button>` : 'Not quite. The right answer is in green.')}</div>` : ''}</div>`;""","""<button class="vw" data-vw="${q.w}">See the card</button>` : 'Not quite. The right answer is in green.')}</div>` : slip!==undefined ? `<div class="chk-fb">${q.kind==='word' ? `Not that one. That is what <b>${esc((CARDS.find(c=>tdef(c)===slip)||{w:'another word'}).w)}</b> means. Hint: ${esc(CARDS[cardIdx(q.w)].link)}. Try again.` : `Not quite. Look back at the chapter, then try again. <button class="linkish" data-sgo="${1+ci*5}">Reread it</button>`}</div>` : ''}</div>`;""")
# ---- question bank
GROUPS=[['LAN','WAN','computer network','Internet','computing system','World Wide Web'],['WAN','router','modem','ISP','Internet'],['router','switch','modem','access point','ISP','Wi-Fi','Ethernet','server'],['Ethernet','Wi-Fi','LAN'],
 ['computing device','hardware','input device','output device','CPU','server','client','operating system','application','router','switch','modem','access point'],
 ['software','application','operating system','malware','protocol','data'],['data','packet','PII','IP address'],['computing system','operating system','computing device','distributed computing'],
 ['protocol','IP','TCP','UDP','HTTP','HTTPS','DNS'],['IP address','domain name','URL','DNS','IP','PII','digital certificate'],['HTTPS','encryption','symmetric encryption','public key encryption','digital certificate','authentication','decryption','PII'],
 ['bandwidth','throughput','latency','speedup'],['latency','packet loss','network congestion'],['packet switching','routing','packet','router','redundancy'],['redundancy','fault tolerance','scalability','cloud computing','bandwidth','speedup'],
 ['server','client','cloud computing','DNS','computing system','router'],['cloud computing','distributed computing','parallel computing','server'],['parallel computing','CPU','speedup'],['malware','phishing'],['Internet','cloud computing','ISP']]
allw=set(W); assert all(set(g)<=allw for g in GROUPS)
old=re.search(r"  const GROUPS = \[.*?\]\];\n",s,re.S).group(0); s=s.replace(old,"  const GROUPS = "+json.dumps(GROUPS)+";\n")
R("  const BW = BATTLE.words || {}, BF = BATTLE.fam || {};\n","")
R("  const fam = x=>BF[x] || [];\n  const clash = (a,b)=>a===b || (near.get(a) && near.get(a).has(b)) || fam(a).some(f=>fam(b).includes(f));","  const clash = (a,b)=>a===b || !!(near.get(a) && near.get(a).has(b));")
R("syn:'Same meaning', ant:'Opposite'}","mix:'Mix-Up clue'}")
R("const wrong = [...same, ...rest].slice(0,3).map(o=>cap(o.def));\n    const a = cap(c.def);","const wrong = [...same, ...rest].slice(0,3).map(o=>cap(tdef(o)));\n    const a = cap(tdef(c));")
B("  function ctx(c, sent){","  const KINDS =","""  function ctx(c, sent){
    const shown = sent.replace(exactRx(c.w), '$1_____').replace(/\\b(a|an) (?=_____)/gi, m=>/^A/.test(m) ? 'A(n) ' : 'a(n) ');   // no a/an giveaway
    const wrong = shuf(CARDS.filter(o=>!clash(o.w,c.w) && !exactRx(o.w).test(sent))).slice(0,3).map(o=>o.w);
    return {w:c.w, t:'ctx', q:`Which word best completes the sentence?<span class="ts-sent">${esc(shown)}</span>`, say:`Which word best completes the sentence? ${shown.replace('_____','blank')}`, a:c.w, opts:shuf([c.w, ...wrong])};
  }
  /* a Mix-Up clue: every wrong choice is a look-alike picked by hand for this word */
  function mix(c, k){
    const clue = c.c[k % c.c.length];
    return {w:c.w, t:'mix', q:`Who am I? Pick the word that fits the clue.<span class="ts-sent">${esc(clue)}</span>`, say:`Who am I? ${clue}`, a:c.w, opts:shuf([c.w, ...shuf(c.mix.slice()).slice(0,3)])};
  }
  /* what to say after a first miss: name the slip, then point to the key idea */
  function hint(q, picked){
    const c = cardOf(q.w);
    if (q.t==='mean'){ const o = CARDS.find(x=>cap(tdef(x))===picked); return `${o ? `That is what <b>${esc(o.w)}</b> means. ` : ''}Think of this sentence: “${esc(c.s[0])}”`; }
    const o = cardOf(picked); return `${o ? `<b>${esc(o.w)}</b>: ${esc(o.k)}. ` : ''}Look for this idea: ${esc(c.k)}.`;
  }
""")
R("const KINDS = ['mean','ctx','sa'];","const KINDS = ['mean','ctx','mix'];")
B("    if (kind==='ctx') return ctx(c, post ?","  /* a set test:","""    if (kind==='ctx') return ctx(c, c.s[post ? 1 : 0]);
    return mix(c, post ? 1 : 0);
  }
""")
R("qs.push(k==='ctx' ? ctx(c, c.ex) : one(c, k, Math.random()<.5));","qs.push(one(c, k, Math.random()<.5));")
B("    const ks = ['mean','ctx','syn','ant']","  function practice(n){","""    return one(c, KINDS[Math.floor(Math.random()*3)], Math.random()<.5);
  }
""")
R("return {setTest, finalTest, practice, mixed, QTAG, one};","return {setTest, finalTest, practice, mixed, QTAG, one, clash, hint};")
R("all four kinds","all three kinds")
i=s.index("  function hintFor(q){");j=s.index("  function practicePick(k){");s=s[:i]+s[j:]
R("Not quite. ${hintFor(q)} Try again.","Not quite. ${QB.hint(q, q.opts[k])} Try again.")
R("const formsOf = w=>(STORY.forms && STORY.forms[w]) || [w];","const formsOf = w=>[...((STORY.forms && STORY.forms[w]) || [w]), ...(ALT[w] || [])];")
# ---- offline coach
B("function wpLexBank(card){","/* returns {assessment","""const WP_GEN = new Set('computer computers device devices data network networks internet information system systems program programs word use used uses using something work works'.split(' '));
const WP_KEEP = new Set(['same','both','once','two']);
function wpLexBank(card){
  const forms = formsOf(card.w), self = [card.w, ...forms, ...card.w.split(/[ -]/)].map(x=>x.toLowerCase()).filter(x=>x.length>2);
  const clean = list=>[...new Set(list)].filter(w=>!self.some(f=>w===f) && !WP_GEN.has(w));
  const ideas = c=>[...c.kw.map(x=>x.toLowerCase()).filter(x=>!WP_STOP.has(x) || WP_KEEP.has(x)), ...clean([...wpContent(c.def), ...wpContent(c.t||''), ...wpContent(c.k)])];
  return {meaning: ideas(card), scen: clean(typeof SCEN!=='undefined' && SCEN[card.w] ? wpContent(SCEN[card.w]) : []), alike: card.mix.map(m=>({w:m, pool: ideas(cardW(m))})), first: card.kw[0], link: card.link, k: card.k};
}
""")
R("const bank = wpLexBank(card), mine = wpContent(text), name = card.w.toUpperCase();","const bank = wpLexBank(card), mine = [...wpContent(text), ...wpLexWords(text).filter(w=>WP_KEEP.has(w))].filter(w=>!WP_GEN.has(w)), name = card.w;")
R("  if (hit) return {assessment:'correct'","  const hits = pool=>[...new Set(mine)].filter(w=>wpHasAny([w], pool)).length;\n  const own = hits(bank.meaning), rival = field==='s' ? null : bank.alike.map(a=>({w:a.w, n:hits(a.pool)})).sort((a,b)=>b.n-a.n)[0];\n  if (hit && !(rival && rival.n > own)) return {assessment:'correct'")
R("  const opp = wpHasAny(mine, bank.opp);\n  if (attempt >= 3) return flagIt(opp ? 'opposite' : 'unrelated');\n  const syn0 = bank.syn[0];\n","  const alike = rival && rival.n > 0 ? rival : null;\n  if (attempt >= 3) return flagIt(alike ? 'mix-up' : 'unrelated');\n")
R("const hint = attempt >= 2 && syn0 ? `Here's a clue: it's connected to \"${syn0}\".` : `Look at the picture and the memory link: ${String(bank.link||'').toUpperCase()}.`;","const hint = attempt >= 2 ? `Here's the key idea: ${bank.k}. Say it your own way.` : `Look at the picture and the memory link: ${bank.link}.`;")
R("if (opp) return {assessment:'incorrect', misconception:'opposite', feedback:`Careful, that sounds like the opposite of ${name}. Think again about what ${name} means.`, hint};","if (alike) return {assessment:'incorrect', misconception:'mix-up', feedback:`Careful, that sounds more like ${alike.w}. How is ${name} different?`, hint};")
s=s.replace('(definition, synonyms, scenario)','(definition, key ideas, scenario)').replace('definition, synonyms, word family, scenario, memory link','key ideas, scenario, look-alikes, memory link')
R("checkKinds: ()=>['mean','ctx'],","checkKinds: ()=>['mean','mix'],")
R("why: k==='mean' ? `“${esc(w)}” means ${esc(c.def)}.` : `“${esc(w)}” fits because it means ${esc(c.def)}.`","why: `<b>${esc(w)}</b>: ${esc(c.k)}.`")
R("k = ['mean','ctx','sa'][Math.floor(Math.random()*3)], q = QB.one(c, k, Math.random()<.5); return {...q, why: `“${esc(w)}” means ${esc(c.def)}.`};","k = ['mean','ctx','mix'][Math.floor(Math.random()*3)], q = QB.one(c, k, Math.random()<.5); return {...q, why: `<b>${esc(w)}</b>: ${esc(c.k)}.`};")
# coach questions: hint and a second try before the answer is shown
R("const j = +b.dataset.cpick, ok = q.opts[j]===q.a;\n","""const j = +b.dataset.cpick, hit = q.opts[j]===q.a;
      if (!hit && !q.slip){ q.slip = q.opts[j]; b.disabled = true; b.classList.add('wrong'); say('Not yet. Read the hint, then try again.', 'think'); main.querySelector('.co-after').innerHTML = `<p class="co-why">${QB.hint(q, q.slip)}</p>`; return; }
      const ok = hit && !q.slip, late = hit && !!q.slip;
""")
R("else if (i===j) x.classList.add('wrong'); });\n      const go = onAnswer(ok);","else if (i===j) x.classList.add('wrong'); });\n      const go = onAnswer(ok, late);")
R("${q.why && !ok ? `","${q.why && !hit ? `")
R("mcq(`🔥 Warm-up ${k+1} of ${qs.length}`, q, ok=>{","mcq(`🔥 Warm-up ${k+1} of ${qs.length}`, q, (ok, late)=>{")
R("'Yes! That one is sticking.') : `Not quite.","'Yes! That one is sticking.') : late ? `You got it on the second try. I'll bring “${esc(CB.name(id))}” back tomorrow to make it stick.` : `Not quite.")
R("of ${kinds.length}</span>`, q, ok=>{\n        if (!ok){","of ${kinds.length}</span>`, q, (ok, late)=>{\n        if (late){ queue.push(kind); say('Yes, on the second try! Here comes one more like it, to be sure.', 'happy'); }\n        else if (!ok){")
# ---- UNSCRAMBLE: one part of a phrase at a time; short initials are left to the other games
R("const POOL = ()=>CARDS.filter(c=>/^[a-z]{4,}$/i.test(c.w));","const part = c=>c.w.split(' ').find(p=>lettersOf(p).length>=4) || '', sol = c=>lettersOf(part(c)).toUpperCase(), rest = c=>c.w.split(' ').map(p=>p===part(c) ? '_____' : p).join(' ');\n  const POOL = ()=>CARDS.filter(c=>part(c));")
B("  const UN_DUMMY" if "  const UN_DUMMY" in s else "    card = queue.pop(); const w = card.w.toUpperCase();","    tiles =","    card = queue.pop(); const w = sol(card);\n")
R("tiles = scramble(card.w)","tiles = scramble(sol(card))")
R("const w = card.w.toUpperCase(), S = st();","const w = sol(card), S = st();"); R("const w = card.w.toUpperCase(), got","const w = sol(card), got"); R("if (over) return; const w = card.w.toUpperCase();","if (over) return; const w = sol(card);")
R("${w.length} letters. Put them in order to spell the word.</p>","${rest(card)!=='_____' ? `<b>${esc(rest(card))}</b> · ` : ''}${w.length} letters. Put them in order to spell the ${rest(card)!=='_____' ? 'missing ' : ''}word.</p>")
R("<b>${esc(c.w.toUpperCase())}</b> <button class=\"un-say\"","<b>${esc(c.w)}</b> <button class=\"un-say\"")
for bad in ('BATTLE','synonym','antonym','wp2/','Lost Builder','Thesaurus','hintFor'):
    hits=[m.start() for m in re.finditer(bad,s)]
    for h in hits: print('LEFT',bad,s[max(0,h-60):h+60].replace('\n',' '))
os.makedirs(OUT+'/wp3',exist_ok=True); open(OUT+'/index.html','w').write(s)
if '--html' not in sys.argv:
    for w,c in zip(W,CARDS):
        im=fix(w,Image.open(CARDDIR+term(w)['card']).convert('RGB'))
        H=1000; bg=Image.new('RGB',(750,H),'white'); r=min(750/im.width,H/im.height); im=im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
        bg.paste(im,((750-im.width)//2,(H-im.height)//2)); bg.save(OUT+'/'+c['img'],quality=84,method=6)
    for f in sorted(os.listdir(SRC+'/wp2')):
        if f.endswith('.mp3') and not f.startswith(('sensei-09','sensei-10')): shutil.copyfile(SRC+'/wp2/'+f,OUT+'/wp3/'+f)
    os.system(f'python3 {HERE}/hero.py {OUT}/wp3/story-hero.webp')
open(OUT+'/README.txt','w').write('''Word Power III: Computer Systems and Networks - play copy (offline)

Double-click index.html to play. No internet needed. Keep the 'wp3' folder next to index.html.
Progress saves in this browser on this computer only.
Word Power III keeps its own save, so Books I and II on the same computer are not touched.
Story: "The Lost Signal" (Riverside Ravens mystery, book three). The story cover picture (wp3/story-hero.webp) is a placeholder until the painted one is added.
''')
print('built',len(s))
