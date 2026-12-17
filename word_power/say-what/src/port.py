import re, sys
SRC='/tmp/swz/idioms.html'; B1='/tmp/wp1/word-power-play/index.html'; OUT='/tmp/swbuild/idioms.html'
s=open(SRC,encoding='utf-8').read(); b1=open(B1,encoding='utf-8').read().split('\n')
def L(a,z): return '\n'.join(b1[a-1:z])
def rep(old,new,n=1):
    global s
    c=s.count(old)
    if c!=n: sys.exit(f'ANCHOR x{c} (want {n}): {old[:90]!r}')
    s=s.replace(old,new)

# ---------- CSS ----------
css_back_sensei = L(391,429)
css_ts = L(694,699)
css_gp = L(744,755).replace('#gamesPick','#gamesPick')
css_extra = '''
#gameBtn, #detBtn{display:none !important}
.chk-opt.tried{opacity:.55}
.chk-fb .hint{display:block; margin-top:4px}
.co-hint{background:#fff8d6; color:#151515; border-radius:12px; padding:10px 14px; margin:10px 0 0; font-size:16px; line-height:1.45}
.hintbtn.pulse{animation:hbPulse 1.1s ease-in-out infinite}
@keyframes hbPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,214,10,.0)} 50%{box-shadow:0 0 0 6px rgba(255,214,10,.55)}}
@media (prefers-reduced-motion: reduce){ .hintbtn.pulse{animation:none; outline:3px solid #ffd60a} }
'''
rep('\n</style>', '\n'+'\n'.join(['/* ---- Say What?! v2: ported from Word Power Book 1 ---- */',css_back_sensei,css_ts,css_gp,css_extra])+'\n</style>')
rep('.co-lex{width:170px; height:170px; margin:0 auto}','.co-lex{width:210px; height:280px; margin:0 auto}')
rep('.co-lex{width:84px; height:84px}','.co-lex{width:84px; height:112px}')

# ---------- top bar: Coach, Contents, Games, Tests, Story (Books removed; Rebus/Detective live in Games) ----------
lines=s.split('\n')
def grab(idattr):
    for ln in lines:
        if f'id="{idattr}"' in ln and ('class="tool' in ln): return ln
    sys.exit('no bar btn '+idattr)
toc,coach,tests,story,game,det,shelf=[grab(x) for x in ['tocBtn','coachBtn','testsBtn','storyBtn','gameBtn','detBtn','shelfBtn']]
games='  <button class="tool" id="gamesBtn" title="Play a game: Rebus Rush or Idiom Detective" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7.5 10.5v4M5.5 12.5h4M16 11h.01M18.5 13.5h.01"/></svg><span class="lbl">Games</span></button>'
old_block='\n'.join([toc,coach,tests,story,game,det,shelf])
rep(old_block,'\n'.join([coach,toc,games,tests,story,game,det]))

BK=lambda cid:f'<button class="bk-btn" data-closeof="{cid}" title="Close this and return to the book"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span class="bk-long">Back to the book</span><span class="bk-short">Book</span></button>'
rep('<div class="g-top">\n    <h2 class="g-title" id="gTitle">Rebus Rush</h2>','<div class="g-top">\n    '+BK('gClose')+'\n    <h2 class="g-title" id="gTitle">Rebus Rush</h2>')
rep('<div class="g-top"><h2 class="g-title" id="tsTitle">','<div class="g-top">'+BK('tsClose')+'\n    <h2 class="g-title" id="tsTitle">')
rep('<div class="g-top"><h2 class="g-title" id="coTitle">','<div class="g-top">'+BK('coClose')+'\n    <h2 class="g-title" id="coTitle">')
sback='''    <button class="s-btn s-back" id="sBack" title="Close the story and return to the book"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span class="bk-long">Back to the book</span><span class="bk-short">Book</span></button>
    <button class="s-btn" id="sTocBtn" title="Close the story and open the book's contents"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/></svg><span class="lbl">Contents</span></button>
'''
rep('    <h2 class="s-title" id="sTitle">', sback+'    <h2 class="s-title" id="sTitle">')
gp='''<div id="gamesPick" hidden role="dialog" aria-modal="true" aria-labelledby="gpT"><div class="gp-box">
  <h2 id="gpT">Games</h2><p class="gp-sub">Pick one. Every game uses the idioms in this book.</p>
  <button class="gp-opt" style="--gc:#ff8a1f" data-g="rebus"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 15l3-6 3 6M8.2 13h3.6M15 9v6M15 9h2a1.5 1.5 0 0 1 0 3h-2"/></svg><div><b>Rebus Rush</b><span>Crack word-picture puzzles. Type the idiom, then say what it really means. Hints are free.</span></div></button>
  <button class="gp-opt" style="--gc:#18c8ff" data-g="det"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/></svg><div><b>Idiom Detective</b><span>Short cases with idioms hiding inside. Find them, then crack the case.</span></div></button>
  <button class="gbtn alt gp-x" id="gpClose">Close</button></div></div>
'''
rep('<div id="tests" ', gp+'<div id="tests" ')

# ---------- JS: back buttons, games picker, story back ----------
rep("document.getElementById('tocBtn').onclick = ()=>goTo(TOC_FACE);",
"""document.getElementById('tocBtn').onclick = ()=>goTo(TOC_FACE);
document.addEventListener('click', e=>{ const b = e.target.closest('[data-closeof]'); if (b){ const x = document.getElementById(b.dataset.closeof); if (x) x.click(); } });
document.getElementById('sBack').onclick = ()=>ST.close();
document.getElementById('sTocBtn').onclick = ()=>{ ST.close(); goTo(TOC_FACE); };
(function(){
  const pk = document.getElementById('gamesPick'); let last = null;
  const open = ()=>{ last = document.activeElement; pk.hidden = false; setTimeout(()=>pk.querySelector('.gp-opt').focus({preventScroll:true}),30); };
  const close = ()=>{ pk.hidden = true; try{ last && last.focus({preventScroll:true}); }catch(e){} };
  document.getElementById('gamesBtn').onclick = open;
  document.getElementById('gpClose').onclick = close;
  pk.addEventListener('click', e=>{
    if (e.target===pk){ close(); return; }
    const o = e.target.closest('[data-g]'); if (!o) return;
    pk.hidden = true; last = null;
    if (o.dataset.g==='rebus') RR.open(); else ST.open('det');
  });
  document.addEventListener('keydown', e=>{ if (!pk.hidden && e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); close(); } }, true);
  window.GAMES_PICK = {open, close, isOpen: ()=>!pk.hidden};
})();""")

open(OUT,'w',encoding='utf-8').write(s)
print('stage1 ok', len(s))

# ================= stage 2 =================
# ---------- DJ Sensei replaces the old Lex speech bubble ----------
sensei = L(2395,2479)
rep('/* ---------- saved data helpers ---------- */', sensei+'\n\n/* ---------- saved data helpers ---------- */')
a = s.index('  function lex(mood){'); z = s.index('</svg>`;\n  }\n', a) + len('</svg>`;\n  }\n')
s = s[:a] + '  const lex = senseiSVG;   // Lex is DJ Sensei now (same as Word Power Book 1)\n' + s[z:]

# ---------- Question bank: practice + hints ----------
rep("  return {setTest, finalTest, QTAG, one};\n})();",
"""  /* practice: fresh questions every time, all four kinds, any time (not graded) */
  function pq(c){
    const k = KINDS[Math.floor(Math.random()*4)];
    if (k==='ctx'){ const ss = [c.ex, c.use].filter(Boolean); return ctx(c, ss[Math.floor(Math.random()*ss.length)]); }
    return one(c, k, Math.random()<.5);
  }
  function practice(n){ return shuf(SETS[n-1].slice()).map(id=>pq(cardOf(id))); }
  function mixed(count){ return shuf(IDIOMS.slice()).slice(0, count||10).map(pq); }
  /* hint after a first wrong answer (HYDRA D09: hint and another try before the answer shows). Never gives the answer away. */
  function hint(q){
    const c = cardOf(q.w); if (!c) return 'Read the question again slowly.';
    if (q.t==='mean') return `Think of this sentence: “${esc(c.ex)}”`;
    if (q.t==='blank') return `Picture the card. The idiom means: ${esc(lc(c.meaning))}`;
    if (q.t==='use') return `Remember, “${esc(lc(c.idiom))}” means: ${esc(lc(c.meaning))} Which sentence matches that meaning?`;
    return `The missing idiom means: ${esc(lc(c.meaning))}`;
  }
  return {setTest, finalTest, practice, mixed, hint, QTAG, one};
})();""")

# ---------- Tests page: practice per set, mixed practice, Culminating test ----------
rep("    const T = WP.tests(), allPost = WP_ALL() || SETS.every((s,i)=>WP.postDone(i+1)), fin = T.final;\n    body.innerHTML = `<p class=\"ts-lede\">",
    "    const T = WP.tests(), pr = T.practice || {}, allPost = WP_ALL() || SETS.every((s,i)=>WP.postDone(i+1)), fin = T.final;\n    body.innerHTML = `<p class=\"ts-lede\">")
rep("""          </div></section>`; }).join('')}</div>
      <section class="ts-final${fin && fin.best ? ' done' : ''}"><div><h3>Final test</h3><p>30 questions from all 42 idioms. Opens when you finish all 6 post-tests.</p></div>
        ${fin && fin.best ? `<span class="ts-sc">${fin.best.score}/${fin.best.of}</span>` : ''}""",
"""          </div>
          <div class="ts-prac"><button class="gbtn alt" data-start="${n}" data-kind="practice">Practice Set ${n}</button><small>${pr[n] ? `${pr[n].runs} practice${pr[n].runs>1?'s':''}, best ${pr[n].best}/${s.length}. ` : ''}Unlimited and not graded. Hints help, no points lost.</small></div></section>`; }).join('')}</div>
      <section class="ts-final ts-mix"><div><h3>Mixed practice</h3><p>10 random idioms from the whole book. Unlimited. Not graded.</p></div>
        ${pr.mix ? `<small>best ${pr.mix.best}/10</small>` : ''}<button class="gbtn alt" data-start="0" data-kind="mixed">Start</button></section>
      <section class="ts-final${fin && fin.best ? ' done' : ''}"><div><h3>Culminating test</h3><p>30 new questions from all 42 idioms every time. Take it as often as you like. Your best score counts. Opens when you finish all 6 post-tests.</p></div>
        ${fin && fin.best ? `<span class="ts-sc">Best ${fin.best.score}/${fin.best.of}</span><small>${fin.n} attempt${fin.n>1?'s':''}</small>` : ''}""")
rep("""    const qs = kind==='final' ? QB.finalTest() : QB.setTest(n, kind==='post');
    run = {n, kind, qs, i:0, picks:[]};""",
"""    const qs = kind==='final' ? QB.finalTest() : kind==='practice' ? QB.practice(n) : kind==='mixed' ? QB.mixed(10) : QB.setTest(n, kind==='post');
    run = {n, kind, qs, i:0, picks:[], firstTry:[], tries:0};""")
rep("""  function title(){ return run.kind==='final' ? 'Final test' : `Set ${run.n} ${run.kind==='pre' ? 'pre-test' : 'post-test'}`; }
  function show(){
""","""  function title(){ return run.kind==='final' ? 'Culminating test' : run.kind==='mixed' ? 'Mixed practice' : run.kind==='practice' ? `Set ${run.n} practice` : `Set ${run.n} ${run.kind==='pre' ? 'pre-test' : 'post-test'}`; }
  function show(){
    run.tries = 0;
""")
rep("""      <div class="ts-foot"><button class="gbtn alt" data-quit>Stop test</button></div></div>`;
    setTimeout(()=>{ const b = body.querySelector('.ts-opt'); b && b.focus({preventScroll:true}); }, 30);
  }""","""      <div class="ts-foot"><button class="gbtn alt" data-quit>${run.kind==='practice'||run.kind==='mixed' ? 'Stop practice' : 'Stop test'}</button></div></div>`;
    setTimeout(()=>{ const b = body.querySelector('.ts-opt'); b && b.focus({preventScroll:true}); }, 30);
  }
  function practicePick(k){
    const q = run.qs[run.i], right = q.opts[k]===q.a, btns = body.querySelectorAll('.ts-opt');
    if (!btns[k] || btns[k].disabled) return;
    let fb = body.querySelector('.ts-fb');
    if (!fb){ fb = document.createElement('div'); fb.className = 'ts-fb'; fb.setAttribute('aria-live','polite'); body.querySelector('.ts-opts').after(fb); }
    if (right){
      btns[k].classList.add('right'); btns.forEach(b=>b.disabled = true);
      if (run.tries===0) run.firstTry[run.i] = 1;
      FX.sound && FX.sound('good');
      fb.innerHTML = `<b>Yes!</b> ${run.tries? 'You got it on the second try.' : ''} <button class="gbtn go" data-nextq>Next →</button>`;
      fb.querySelector('[data-nextq]').focus(); return;
    }
    run.tries++; btns[k].classList.add('wrong'); btns[k].disabled = true;
    if (run.tries===1){ fb.innerHTML = `Not quite. ${QB.hint(q)} Try again.`; return; }
    btns.forEach((b,j)=>{ b.disabled = true; if (q.opts[j]===q.a) b.classList.add('right'); });
    fb.innerHTML = `The answer is <b>${esc(q.a)}</b>. <button class="gbtn go" data-nextq>Next →</button>`;
    fb.querySelector('[data-nextq]').focus();
  }
  function finishPractice(){
    const T = WP.tests(), pr = T.practice = T.practice || {}, key = run.kind==='mixed' ? 'mix' : run.n;
    const sc = run.qs.filter((q,i)=>run.firstTry[i]).length, N = run.qs.length;
    const o = pr[key] || {runs:0, best:0}; o.runs++; o.best = Math.max(o.best, sc); pr[key] = o; WP.saveTests(T);
    const missed = run.qs.filter((q,i)=>!run.firstTry[i]), kind = run.kind, n = run.n;
    body.innerHTML = `<div class="ts-res"><h3>${sc===N ? 'Perfect practice!' : 'Practice done!'}</h3><p class="ts-big">${sc}<small>/${N}</small></p><p>That's how many you got on the first try. Practice isn't graded, so go again as often as you like. New questions every time.</p>
      ${missed.length ? `<h4>Idioms to look at again</h4><ul class="ts-miss">${missed.map(q=>`<li><button class="linkish" data-goword="${esc(q.w)}">${esc(nameOf(q.w))}</button> <span>${QB.QTAG[q.t]}: the answer was <b>${esc(q.a)}</b></span></li>`).join('')}</ul>` : ''}
      <div class="ts-btns"><button class="gbtn go" data-start="${kind==='mixed'?0:n}" data-kind="${kind}">Practice again</button><button class="gbtn alt" data-home>Back to tests</button></div></div>`;
    run = null;
    if (sc===N) setTimeout(()=>FX.celebrate(3, 0, 'PERFECT!'), 200);
  }""")
rep("""  function pick(k){
    const q = run.qs[run.i]; run.picks[run.i] = q.opts[k];""","""  function pick(k){
    if (run.kind==='practice' || run.kind==='mixed'){ practicePick(k); return; }
    const q = run.qs[run.i]; run.picks[run.i] = q.opts[k];""")
rep("""  function finish(){
    const r = rec(run.qs, run.picks), T = WP.tests(), n = run.n, kind = run.kind;""","""  function finish(){
    if (run.kind==='practice' || run.kind==='mixed'){ finishPractice(); return; }
    const r = rec(run.qs, run.picks), T = WP.tests(), n = run.n, kind = run.kind;""")
rep("""    const p = t.closest('[data-pick]'); if (p && run){ pick(+p.dataset.pick); return; }""",
"""    if (t.closest('[data-nextq]') && run){ run.i++; if (run.i < run.qs.length) show(); else finish(); return; }
    const p = t.closest('[data-pick]'); if (p && run){ pick(+p.dataset.pick); return; }""")
rep("""if (run.qs[run.i].opts[k] != null && !body.querySelector('.ts-opt[disabled]')) pick(k); }""",
"""const bt = body.querySelectorAll('.ts-opt')[k]; if (run.qs[run.i].opts[k] != null && bt && !bt.disabled) pick(k); }""")
open(OUT,'w',encoding='utf-8').write(s)
print('stage2 ok', len(s))

# ================= stage 3: D09 hint-and-retry, gentle sounds, Rebus free hints =================
rep("  return {celebrate, clearPaint, isMuted: ()=>muted, setMuted};",
"""  /* small answer sounds: a soft ding for right, a low gentle bonk for wrong (never a harsh buzzer) */
  function ding(){ const a = audio(); if (!a) return; const t = a.currentTime + .01; tone(a, t, 523, .14, .12); tone(a, t+.09, 784, .18, .11); }
  function bonk(){ const a = audio(); if (!a) return; const t = a.currentTime + .01, o = a.createOscillator(), g = a.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(150, t+.2); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(.14, t+.02); g.gain.exponentialRampToValueAtTime(0.0001, t+.25);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t+.27); }
  return {celebrate, clearPaint, isMuted: ()=>muted, setMuted, ding, bonk};""")
s = s.replace("      FX.sound && FX.sound('good');\n", "      FX.ding();\n")
rep("run.tries++; btns[k].classList.add('wrong'); btns[k].disabled = true;", "run.tries++; btns[k].classList.add('wrong'); btns[k].disabled = true; FX.bonk();")

# global one-question helper (Prove it, story checks, Detective case checks): a wrong first answer gets a hint and another try.
a = s.index('/* one multiple-choice block; onAnswer(ok) fires once */'); z = s.index('const mcqCtx = ', a)
s = s[:a] + """/* one multiple-choice block. A wrong first answer gets a hint and another try (HYDRA D09); the answer shows only after the second miss.
   onAnswer(firstTry, gotIt) fires once: firstTry = right on the first try (what scores count), gotIt = right on either try. */
function mcq(box, q, onAnswer){
  const id = 'q'+Math.random().toString(36).slice(2,8);
  box.insertAdjacentHTML('beforeend', `<div class="chk-q" id="${id}"><h3>${q.h}</h3>${q.ctx ? `<p class="ctx">${q.ctx}</p>` : ''}
    <div class="chk-opts">${q.opts.map(o=>`<button class="chk-opt" data-o="${esc(o)}">${esc(cap(o))}</button>`).join('')}</div><div class="chk-fb" aria-live="polite"></div></div>`);
  const el = document.getElementById(id); let tries = 0;
  el.querySelector('.chk-opts').addEventListener('click', e=>{
    const b = e.target.closest('.chk-opt'); if (!b || b.disabled) return;
    const ok = b.dataset.o === q.a, fb = el.querySelector('.chk-fb');
    if (!ok && tries===0){
      tries = 1; b.disabled = true; b.classList.add('wrong','tried'); FX.bonk();
      fb.innerHTML = `Not quite. Try again. <span class="hint">💡 ${q.hint || 'Read it again slowly and look for clues.'}</span>`;
      return;
    }
    el.querySelectorAll('.chk-opt').forEach(x=>{ x.disabled = true; if (x.dataset.o === q.a) x.classList.add('right'); else if (x===b) x.classList.add('wrong'); });
    if (ok) FX.ding();
    fb.innerHTML = ok ? `${tries ? 'Yes! You got it on the second try.' : 'Yes!'} ${q.why||''}` : `The answer is: <b>${esc(cap(q.a)).replace(/\.$/,'')}</b>. ${q.why||''}`;
    onAnswer(ok && tries===0, ok);
  });
}
""" + s[z:]

# hints for Prove it
rep("""why:esc(c.meaning)};
    const q2 = {h:`2. Which sentence uses the idiom the right way?`, a:c.use, opts:shuffle([c.use, ...c.bad]), why:""",
"""why:esc(c.meaning), hint:`Think of this sentence: “${esc(c.ex)}”`};
    const q2 = {h:`2. Which sentence uses the idiom the right way?`, a:c.use, opts:shuffle([c.use, ...c.bad]), hint:'Read each sentence. Does the idiom match what is really happening, not what the words say?', why:""")
rep("""const q3 = {h:`3. Finish the idiom: <b>${esc(shown)}</b>`, a:c.blank[0], opts:shuffle([c.blank[0], ...c.blank[1]]), why:""",
"""const q3 = {h:`3. Finish the idiom: <b>${esc(shown)}</b>`, a:c.blank[0], opts:shuffle([c.blank[0], ...c.blank[1]]), hint:'Look at the picture on the card. Say the idiom out loud with each word. Which one have you heard before?', why:""")
# hints for story / case checks
rep("""qs.push({h:`What does <b>${esc(b ? b.textContent : c.idiom)}</b> mean in this part of the story?`, ctx, a:c.meaning, opts:shuffle([c.meaning, ...otherMeanings(c,3)]), why:esc(c.idiom)+': '+esc(c.meaning)});""",
"""qs.push({h:`What does <b>${esc(b ? b.textContent : c.idiom)}</b> mean in this part of the story?`, ctx, a:c.meaning, opts:shuffle([c.meaning, ...otherMeanings(c,3)]), why:esc(c.idiom)+': '+esc(c.meaning), hint:`It's used the same way here: “${esc(c.ex)}”`});""")
rep("""(mode==='story' ? STORY_QS[cur] : CH[cur].qs).forEach(q=>qs.push({h:esc(q.q), a:q.a, opts:shuffle([q.a, ...q.w])}));""",
"""(mode==='story' ? STORY_QS[cur] : CH[cur].qs).forEach(q=>qs.push({h:esc(q.q), a:q.a, opts:shuffle([q.a, ...q.w]), hint:`Think back to the ${mode==='story' ? 'chapter' : 'case'}. You can scroll up and reread it, then try again.`}));""")

# coach questions (warm-up and Check it): same hint-and-retry
rep("""    main.querySelectorAll('[data-cpick]').forEach(b=>b.onclick = ()=>{
      const j = +b.dataset.cpick, ok = q.opts[j]===q.a;
      main.querySelectorAll('.ts-opt').forEach((x,i)=>{ x.disabled = true; if (q.opts[i]===q.a) x.classList.add('right'); else if (i===j) x.classList.add('wrong'); });
      const go = onAnswer(ok);""","""    let tries = 0;
    main.querySelectorAll('[data-cpick]').forEach(b=>b.onclick = ()=>{
      const j = +b.dataset.cpick, ok = q.opts[j]===q.a;
      if (!ok && tries===0){   // HYDRA D09: a hint and another try before the answer shows
        tries = 1; b.disabled = true; b.classList.add('wrong'); FX.bonk();
        main.querySelector('.co-after').innerHTML = `<p class="co-hint">Not quite. 💡 ${QB.hint(q)} Try again.</p>`;
        say('Close! Use the hint and try again.', 'think');
        return;
      }
      if (ok) FX.ding();
      main.querySelectorAll('.ts-opt').forEach((x,i)=>{ x.disabled = true; if (q.opts[i]===q.a) x.classList.add('right'); else if (i===j) x.classList.add('wrong'); });
      const go = onAnswer(ok && tries===0, ok);""")
rep("""      main.querySelector('.co-after').innerHTML = `${q.why && !ok ? `<p class="co-why">${q.why}</p>` : ''}<button class="gbtn go" data-cgo>Next →</button>`;""",
"""      main.querySelector('.co-after').innerHTML = `${q.why && (!ok || tries) ? `<p class="co-why">${q.why}</p>` : ''}<button class="gbtn go" data-cgo>Next →</button>`;""")
rep("""      mcq(`🔥 Warm-up ${k+1} of ${qs.length}`, q, ok=>{
        const before = lvOf(id), r = review(id, ok); if (ok) right++; if (r.lv > before) moved++;
        say(ok ? (r.lv===4 && before<4 ? `Yes! You <b>own</b> “${esc(CB.name(id))}” now. 💪` : 'Yes! That one is sticking.') : `Not quite. The answer was <b>${esc(q.a)}</b>. I'll bring “${esc(CB.name(id))}” back tomorrow.`, ok ? 'wow' : 'sad');""",
"""      mcq(`🔥 Warm-up ${k+1} of ${qs.length}`, q, (ok, got)=>{
        const before = lvOf(id), r = review(id, ok); if (ok) right++; if (r.lv > before) moved++;
        say(ok ? (r.lv===4 && before<4 ? `Yes! You <b>own</b> “${esc(CB.name(id))}” now. 💪` : 'Yes! That one is sticking.') : got ? `You got it on the second try. I'll bring “${esc(CB.name(id))}” back tomorrow so it sticks.` : `Not quite. The answer was <b>${esc(q.a)}</b>. I'll bring “${esc(CB.name(id))}” back tomorrow.`, ok ? 'wow' : got ? 'think' : 'sad');""")
rep("""q, ok=>{
        if (!ok){ tries[kind] = (tries[kind]||0)+1; queue.push(kind); say(`Not yet. The answer is <b>${esc(q.a)}</b>. Look at why, then you'll get another one like it.`, 'sad'); }""",
"""q, (ok, got)=>{
        if (!ok){ tries[kind] = (tries[kind]||0)+1; queue.push(kind); say(got ? `You got it on the second try. I'll ask one more like it so it sticks.` : `Not yet. The answer is <b>${esc(q.a)}</b>. Look at why, then you'll get another one like it.`, got ? 'think' : 'sad'); }""")

# Rebus Rush: help is free (no points lost for nudge or bigger hint), gentle wrong sound, Show answer only after trying
rep("  function crackPts(){ return Math.max(1, (hint===0 ? 10 : hint===1 ? 6 : 4) - wrongTries); }",
    "  function crackPts(){ return Math.max(4, 10 - 2*wrongTries); }   // HYDRA D09: hints are free; only wrong guesses lower the points (10, 8, 6, then 4)")
rep("""    else { fb(hint ? 'Not that one. Try again or pick a choice.' : 'Not quite. Try again, or use a nudge.', 'no'); const b = $('rBoard'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  }""","""    else { fb(hint ? 'Not that one. Try again or pick a choice.' : 'Not quite. Try again, or use a free nudge.', 'no'); const b = $('rBoard'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
    FX.bonk(); helpState();
  }
  /* after 2 wrong tries the free hint button pulses; Show answer opens once the student has tried or used a hint */
  function helpState(){
    const tried = wrongTries>0 || hint>0;
    $('rGive').disabled = !tried; $('rGive').title = tried ? 'Show the answer' : 'Try once or use a free hint first';
    const h = hint===0 ? $('rHint1') : hint===1 ? $('rHint2') : $('rTip');
    [$('rHint1'),$('rHint2'),$('rTip')].forEach(x=>x.classList.remove('pulse'));
    if (wrongTries>=2 && h && !h.disabled) h.classList.add('pulse');
  }""")
rep("    $('rHint1').disabled = false; $('rHint2').disabled = true; $('rTip').disabled = false;",
    "    $('rHint1').disabled = false; $('rHint2').disabled = true; $('rTip').disabled = false; $('rGive').disabled = true; [$('rHint1'),$('rHint2'),$('rTip')].forEach(x=>x.classList.remove('pulse'));")
rep("    $('rChoices').hidden = false; $('rHint1').disabled = true; $('rHint2').disabled = false;\n    fb('Pick one, or keep typing.', '');",
    "    $('rChoices').hidden = false; $('rHint1').disabled = true; $('rHint2').disabled = false; helpState();\n    fb('Pick one, or keep typing. Hints are free.', '');")
rep("    $('rHint2').disabled = true;\n  }", "    $('rHint2').disabled = true; helpState();\n  }")
rep("    fb('Not that one. Look at the puzzle again.', 'no');\n  }", "    fb('Not that one. Look at the puzzle again.', 'no'); FX.bonk(); helpState();\n  }")
rep('<p class="hintcost" id="rCost" style="text-align:center;color:rgba(255,255,255,.7);margin:6px 0 0">Typing it with no help: 10 points. After the nudge: 6. After the bigger hint: 4.</p>',
    '<p class="hintcost" id="rCost" style="text-align:center;color:rgba(255,255,255,.7);margin:6px 0 0">Help is free. No points lost for hints. Crack it: 10 points (a little less for each wrong guess).</p>')
# Rebus meaning step: a wrong meaning gets a hint and one more try
rep("""  function meanAnswer(o){
    if (phase!=='mean') return;
    const ok = o === c.meaning;""","""  let meanTries = 0;
  function meanAnswer(o){
    if (phase!=='mean') return;
    const ok = o === c.meaning;
    if (!ok && meanTries===0){
      meanTries = 1; FX.bonk();
      const b = [...$('rMeanChoices').querySelectorAll('.choice')].find(x=>x.dataset.m===o); if (b){ b.classList.add('wrong','out'); b.disabled = true; }
      $('rMeanHead').textContent = 'Not quite. Try again!';
      let h = $('rMeanHint'); if (!h){ h = document.createElement('p'); h.id = 'rMeanHint'; h.className = 'rr-tip'; $('rMeanChoices').before(h); }
      h.hidden = false; h.textContent = '💡 Hint: here it is in a sentence. “' + c.ex + '”';
      return;
    }""")
rep("""    if (ok){ bonus = 3; score += 3; streak++;""", """    if (ok){ bonus = meanTries ? 1 : 3; score += bonus; streak++; FX.ding();""")
rep("""    $('rMeanHead').textContent = hint===0 ? 'Cracked it!' : 'Got it!';""",
    """    $('rMeanHead').textContent = hint===0 ? 'Cracked it!' : 'Got it!'; meanTries = 0; const mh = $('rMeanHint'); if (mh) mh.hidden = true;""")

# ---------- content fixes: "finish the idiom" choices that were real idioms or real variants ----------
for old,new in [("['court',['field','hands','yard']]","['court',['field','pocket','yard']]"),
                ("['clock',['time','bell','buzzer']]","['clock',['time','alarm','hour']]"),
                ("['fuse',['top','fire','candle']]","['fuse',['bubble','fire','candle']]"),
                ("['ice',['wall','silence','glass']]","['ice',['wall','snow','glass']]"),
                ("['bacon',['money','bread','eggs']]","['bacon',['money','toast','eggs']]"),
                ("['eye',['ear','hand','watch']]","['eye',['arm','hand','elbow']]"),
                ("['eye',['face','hand','ear']]","['eye',['nose','hand','ear']]"),
                ("['ship',['boat','plane','train']]","['ship',['bus','plane','train']]"),
                ("['boat',['bus','train','ship']]","['boat',['car','kite','raft']]"),
                ("['lip',['mouth','jacket','bag']]","['lip',['nose','jacket','bag']]"),
                ("['chew',['eat','swallow','carry']]","['chew',['eat','drink','carry']]"),
                ("['flies',['runs','walks','goes']]","['flies',['runs','walks','sleeps']]")]:
    c_ = s.count(old)
    if c_!=1: print('CONTENT anchor', c_, old)
    s = s.replace(old,new)
open(OUT,'w',encoding='utf-8').write(s)
print('stage3 ok', len(s))

# ================= stage 4: offline Lex meaning check + SCORM 1.2 =================
helpers = '\n'.join(b1[2320:2354])   # Book 1 lines 2321-2354: WP_STOP ... wpNonsense
assert helpers.startswith('/* ---------- Lex offline') and 'function wpNonsense' in helpers, helpers[:80]
swkey = open('/tmp/swbuild/swkey.js',encoding='utf-8').read()
sw_lex = helpers + '\n' + swkey + r"""
const SW_LIT_OK = {late:1};   // idioms whose own words ARE part of the meaning ("better late than never")
/* Offline Lex for idioms. Checks that an own-words answer is real words AND connects to the idiom's REAL meaning.
   Spots the classic idiom slip: explaining the literal words ("a ball on a court") instead of the meaning.
   After 3 tries the answer is accepted but flagged for the teacher (flag:true), same rule as Word Power Book 1. */
function swLocalLex(id, field, text, attempt){
  const c = cardOf(id); if (!c) return {assessment:'correct', feedback:'Saved! Nice work putting it in your own words.'};
  const name = lc(c.idiom), lit = SW_LIT_OK[id] ? [] : wpContent(c.idiom), notLit = w=>!lit.some(l=>wpSame(w,l));
  const key = (SW_KEY[id]||'').split(' ').filter(Boolean);
  const meaning = [...new Set([...wpContent(c.meaning), ...key])].filter(notLit);
  const scen = [...new Set(wpContent(SCEN[id]||''))].filter(notLit);
  const mine = wpContent(text);
  const flagIt = why=>({assessment:'correct', flag:true, misconception:why, feedback:`Good effort. That's ${attempt} tries, so I've saved your answer for your teacher to look at. Let's keep going!`});
  if (wpNonsense(text)){
    if (attempt >= 3) return flagIt('nonsense');
    return {assessment:'incorrect', misconception:'nonsense', feedback:`That doesn't look like real words yet. Write a full idea about what “${name}” really means.`, hint:'Look at the picture on the card. What is really going on there?'};
  }
  const pool = field==='d' ? meaning : field==='x' ? [...meaning, ...scen] : [...meaning, ...scen, ...wpContent(c.ex+' '+c.use).filter(notLit)];
  let hit = wpHasAny(mine, pool);
  if (field==='s' && !hit && mine.filter(notLit).length >= 3) hit = 'sentence';   // a real sentence that uses the idiom (OW.check already made sure it is there)
  if (hit) return {assessment:'correct', feedback: field==='s' ? `Nice sentence. You used “${name}” in a real situation.` : `Yes! You've got the real meaning of “${name}”.`};
  const literal = mine.some(w=>!notLit(w));
  if (attempt >= 3) return flagIt(literal ? 'literal' : 'unrelated');
  const hint = attempt >= 2 && key[0] ? `Here's a clue: think about the word "${key[0]}".` : `Read the example again: “${c.ex}”`;
  if (literal && field!=='s') return {assessment:'incorrect', misconception:'literal', feedback:`That's what the words say. What does “${name}” really mean when people use it?`, hint};
  if (field==='s') return {assessment:'partially_correct', misconception:'unclear', feedback:`I can't tell what “${name}” means in that sentence yet. Add more detail so the meaning is clear.`, hint};
  return {assessment:'partially_correct', misconception:'unrelated', feedback:`I can't see how that connects to “${name}” yet. Try again, and use words about what it really means.`, hint};
}

"""
rep("/* ---------- Lex's adapter for this book", sw_lex + "/* ---------- Lex's adapter for this book")
rep("    if (!ACCT.online || !ACCT.token()) return {assessment:'correct', feedback:'Saved! Nice work putting it in your own words.'};",
    "    if (!ACCT.online || !ACCT.token()) return swLocalLex(id, k, text, attempt);   // offline copy: meaning check, no AI")
rep("      say(`✅ ${esc(r.feedback)}`, 'wow');", "      say(`${r.flag ? '👀' : '✅'} ${esc(r.feedback)}`, r.flag ? 'think' : 'wow');")
rep("    if (r.review || (r.assessment!=='correct' && tries >= TRIES)) patch.review = true;\n",
    "    if (r.review || (r.assessment!=='correct' && tries >= TRIES)) patch.review = true;\n    if (r.flag){ patch.flag = {...(o.flag||{}), [k]:true}; }   // offline: accepted after 3 tries, flagged for the teacher\n")

scorm = r"""<script>
/* ---------- SCORM 1.2 bridge (Schoology). Does nothing when no LMS is found, so the offline file still works on its own. ----------
   Same rules as Word Power Book 1: cmi.core.score.raw = best Culminating test score as a percent (0-100);
   lesson_status = incomplete until best >= PASS, then passed. suspend_data (4096 characters max in SCORM 1.2) keeps stickers,
   test scores, practice and Rebus progress so a student can switch computers. Written answers are not carried over. */
(function(){
  const PASS = 70;
  function findAPI(){ let w = window, n = 0; while (w && n++ < 10){ try{ if (w.API && typeof w.API.LMSInitialize === 'function') return w.API; }catch(e){} if (w === w.parent) break; try{ w = w.parent; }catch(e){ break; } } try{ if (window.opener && window.opener.API) return window.opener.API; }catch(e){} return null; }
  const api = findAPI(); window.WP_SCORM = {active: !!api, log: []};
  if (!api) return;
  const log = (...a)=>{ try{ window.WP_SCORM.log.push(a.join(' ')); }catch(e){} };
  const get = k=>{ try{ return String(api.LMSGetValue(k)); }catch(e){ return ''; } };
  const set = (k,v)=>{ try{ const ok = api.LMSSetValue(k, String(v)); if (String(ok)==='false') log('SET FAIL', k); return ok; }catch(e){ log('SET ERR', k); } };
  let started = Date.now(), done = false;
  if (String(api.LMSInitialize('')) !== 'true'){ log('INIT FAIL'); return; }
  document.documentElement.classList.add('in-lms');
  const fmt = ms=>{ const t = Math.max(0, Math.round(ms/1000)), h = Math.floor(t/3600), m = Math.floor(t%3600/60), s2 = t%60; return String(h).padStart(4,'0')+':'+String(m).padStart(2,'0')+':'+String(s2).padStart(2,'0'); };
  const order = ()=>IDIOMS.map(c=>c.id);
  const idx = list=>(list||[]).map(w=>order().indexOf(w)).filter(i=>i>=0);
  const ids = list=>(list||[]).map(i=>order()[i]).filter(Boolean);
  function pack(){
    const T = WP.tests(), t = {};
    SETS.forEach((_,i)=>{ const x = T[i+1]; if (!x) return; t[i+1] = [x.pre ? x.pre.score : -1, x.post && x.post.best ? x.post.best.score : -1, x.post ? x.post.n||1 : 0]; });
    const f = T.final && T.final.best ? [T.final.best.score, T.final.best.of, T.final.n||1] : null;
    return JSON.stringify({v:1, k:idx([...known]), p:idx([...WP.proved()]), t, f, pr:T.practice||null, rc:idx(store.get(KEY+'cracked', [])), rb:store.get(KEY+'best', 0)}).slice(0, 4000);
  }
  function unpack(str){
    let d; try{ d = JSON.parse(str); }catch(e){ return; }
    if (!d || d.v !== 1) return;
    if (known.size || Object.keys(WP.tests()).length) return;        // this computer already has progress: keep it
    ids(d.k).forEach(id=>known.add(id)); store.set(KEY+'known', [...known]);
    if (d.p) store.set(KEY+'proved', ids(d.p));
    const T = {};
    Object.keys(d.t||{}).forEach(n=>{ const [pre, post, runs] = d.t[n]; const o = {}; const mk = sc=>({score:sc, of:SETS[n-1].length, at:'', items:[]});
      if (pre>=0) o.pre = mk(pre); if (post>=0) o.post = {n:runs||1, best:mk(post), first:mk(post), last:mk(post)}; T[n] = o; });
    if (d.f) T.final = {n:d.f[2]||1, best:{score:d.f[0], of:d.f[1], at:'', items:[]}};
    if (d.pr) T.practice = d.pr;
    WP.saveTests(T); if (d.rc) store.set(KEY+'cracked', ids(d.rc)); if (d.rb) store.set(KEY+'best', d.rb);
    log('RESTORED'); try{ location.reload(); }catch(e){}
  }
  const status = get('cmi.core.lesson_status');
  if (!status || status==='not attempted'){ set('cmi.core.lesson_status','incomplete'); }
  const sd = get('cmi.suspend_data'); if (sd) unpack(sd);
  let timer = null;
  function sync(final){
    const T = WP.tests(), best = T.final && T.final.best;
    set('cmi.suspend_data', pack());
    if (best){
      const pct = Math.round(100*best.score/best.of);
      set('cmi.core.score.min', 0); set('cmi.core.score.max', 100); set('cmi.core.score.raw', pct);
      set('cmi.core.lesson_status', pct >= PASS ? 'passed' : 'incomplete');
    }
    if (final){ set('cmi.core.session_time', fmt(Date.now()-started)); set('cmi.core.exit', 'suspend'); }
    api.LMSCommit('');
  }
  const soon = ()=>{ clearTimeout(timer); timer = setTimeout(()=>sync(false), 1200); };
  const set0 = store.set; store.set = (k,v)=>{ set0(k,v); if (typeof k==='string' && k.startsWith(KEY)) soon(); };
  function end(){ if (done) return; done = true; sync(true); api.LMSFinish(''); }
  window.addEventListener('pagehide', end); window.addEventListener('beforeunload', end);
  window.WP_SCORM.sync = ()=>sync(false); window.WP_SCORM.end = end;
})();
</script>
"""
rep('\n</script>\n</body>', '\n</script>\n' + scorm + '</body>')
open(OUT,'w',encoding='utf-8').write(s)
print('stage4 ok', len(s))
