import json, sys
src, dst = sys.argv[1], sys.argv[2]
S = '/mnt/project-files/word-power/sensei-voice-pilot'
h = open(src, encoding='utf-8').read()
lines = json.load(open(S + '/lines.json'))['lines']
cues = {}
for l in lines:
    c = json.load(open(S + '/mouth-cues/%s.json' % l['id']))['mouthCues']
    cues[l['id']] = {'t': l['text'], 'c': [[round(x['start'], 2), x['value']] for x in c]}

def rep(old, new, count=1):
    global h
    n = h.count(old)
    if n != count:
        raise SystemExit('expected %d of %r, found %d' % (count, old[:60], n))
    h = h.replace(old, new)

# 1. wrap the mouth so it can be swapped
rep('      ${mouth}\n', '      <g class="sn-mouth">${mouth}</g>\n')

# 2. toast CSS
css = '''
/* ---------- SENSEI VOICE: caption toast ---------- */
#svToast{position:fixed; left:12px; bottom:12px; z-index:270; pointer-events:none; display:flex; align-items:center; max-width:min(440px, calc(100vw - 24px));
  background:#fff; color:#141018; border:3px solid #141018; border-radius:16px; box-shadow:0 6px 0 rgba(0,0,0,.35); padding:6px 14px 6px 6px;
  font:bold 17px/1.3 var(--read, "Trebuchet MS"), sans-serif; opacity:0; transform:translateY(16px); transition:opacity .18s ease-out, transform .22s cubic-bezier(.2,1.4,.4,1)}
#svToast.on{opacity:1; transform:none}
#svToast .sv-face{width:64px; height:75px; flex:0 0 64px; margin-right:10px; background:#9dff3b; border:3px solid #141018; border-radius:12px; overflow:hidden}
#svToast .sv-face svg{width:100%; height:100%}
@media (max-height:540px){ #svToast{left:50%; bottom:auto; top:6px; margin-left:-200px; width:400px; max-width:none; font-size:14px; padding:3px 10px 3px 3px; transform:translateY(-12px)}
  #svToast.on{transform:none} #svToast .sv-face{width:40px; height:46px; flex-basis:40px; margin-right:8px} }
@media (max-height:540px) and (max-width:430px){ #svToast{width:300px; margin-left:-150px} }
@media (prefers-reduced-motion: reduce){ #svToast, #svToast.on{transition:none; transform:none} }
'''
rep('#gFx{position:fixed; inset:0; pointer-events:none; z-index:260}', '#gFx{position:fixed; inset:0; pointer-events:none; z-index:260}' + css)

# 3. toast element
rep('<canvas id="gFx" aria-hidden="true"></canvas>', '<canvas id="gFx" aria-hidden="true"></canvas>\n<div id="svToast" role="status" aria-live="polite"><div class="sv-face"></div><div class="sv-txt"></div></div>')

# 4. the SV module, right after FX
sv = r'''
/* ---------- SENSEI VOICE (pilot 2026-12-19): 8 recorded lines, ElevenLabs voice "Eric Indigo",
   mouth timings from Rhubarb Lip Sync. Captions always shown; uses the game's mute; reduced motion = still mouth. ---------- */
var SV = (function(){
  var LINES = __CUES__;
  var MOOD = {'01-welcome':'happy','02-correct':'wow','03-try-again':'think','04-hint':'think','05-streak':'wow','06-level-up':'wow','07-test-start':'happy','08-goodbye':'happy'};
  var K='#141018', O='stroke="'+K+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"', DK='#6b1a2d', TG='#ff7a93', TH='#fff';
  var MOUTH = {
    A: '<path d="M107 148 Q120 152 133 148" fill="none" stroke="'+K+'" stroke-width="5.5" stroke-linecap="round"/>',
    B: '<ellipse cx="120" cy="149" rx="13" ry="5.5" fill="'+DK+'" '+O+'/><rect x="109" y="145.5" width="22" height="5" rx="2" fill="'+TH+'"/>',
    C: '<ellipse cx="120" cy="151" rx="13" ry="8.5" fill="'+DK+'" '+O+'/><ellipse cx="120" cy="156" rx="7" ry="3" fill="'+TG+'"/><rect x="110" y="143.5" width="20" height="3.5" rx="1.5" fill="'+TH+'"/>',
    D: '<ellipse cx="120" cy="153" rx="15" ry="12.5" fill="'+DK+'" '+O+'/><ellipse cx="120" cy="161" rx="9" ry="4" fill="'+TG+'"/><rect x="109" y="142" width="22" height="4" rx="1.5" fill="'+TH+'"/>',
    E: '<ellipse cx="120" cy="151" rx="10" ry="8.5" fill="'+DK+'" '+O+'/><ellipse cx="120" cy="155.5" rx="5.5" ry="2.5" fill="'+TG+'"/>',
    F: '<ellipse cx="120" cy="150" rx="6.5" ry="6.5" fill="'+DK+'" stroke="'+K+'" stroke-width="6"/>',
    G: '<ellipse cx="120" cy="150" rx="12" ry="5.5" fill="'+DK+'" '+O+'/><path d="M110 145 h20 v4.5 q-10 3 -20 0 Z" fill="'+TH+'"/>',
    H: '<ellipse cx="120" cy="151" rx="13" ry="9" fill="'+DK+'" '+O+'/><ellipse cx="120" cy="148.5" rx="7" ry="3.5" fill="'+TG+'"/><rect x="110" y="143.5" width="20" height="3" rx="1.5" fill="'+TH+'"/>',
    X: '<path d="M107 146 Q120 155 133 146" fill="none" stroke="'+K+'" stroke-width="4.5" stroke-linecap="round"/>'
  };
  var FILE = {'01-welcome':1,'02-correct':1,'03-try-again':1,'04-hint':1,'05-streak':1,'06-level-up':1,'07-test-start':1,'08-goodbye':1};
  var toast = null, face = null, txt = null, cur = null, raf = 0, hideT = 0, lastAt = {}, log = [];
  function reduce(){ try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){ return false; } }
  function muted(){ try { return FX.isMuted(); } catch(e){ return false; } }
  function els(){ if (!toast){ toast = document.getElementById('svToast'); if (toast){ face = toast.querySelector('.sv-face'); txt = toast.querySelector('.sv-txt'); } } return !!toast; }
  function mouth(v){ var m = face && face.querySelector('.sn-mouth'); if (m) m.innerHTML = MOUTH[v] || MOUTH.X; }
  function stop(){
    if (cur){ try { cur.a.pause(); } catch(e){} cur.a.onended = null; }
    cur = null; if (raf) cancelAnimationFrame(raf); raf = 0;
  }
  function hide(id){ clearTimeout(hideT); hideT = setTimeout(function(){ if (!cur && toast){ toast.className = ''; } }, 700); }
  function tick(){
    if (!cur) return;
    var t = cur.a.currentTime, c = LINES[cur.id].c, v = 'X';
    for (var k=0;k<c.length;k++){ if (c[k][0] <= t) v = c[k][1]; else break; }
    if (v !== cur.v){ mouth(v); cur.v = v; }
    raf = requestAnimationFrame(tick);
  }
  /* say(id, urgent): one line at a time; a busy voice drops the new line unless urgent; same line rests 25 s */
  function say(id, urgent){
    if (!LINES[id] || !els()) return false;
    var now = Date.now();
    if (cur && !urgent) return false;
    if (!urgent && lastAt[id] && now - lastAt[id] < 25000) return false;
    stop(); lastAt[id] = now; log.push(id);
    var L = LINES[id], mood = MOOD[id] || 'happy';
    face.innerHTML = senseiSVG(mood).replace('viewBox="0 0 240 320"', 'viewBox="58 30 124 146"');
    txt.textContent = L.t; toast.className = 'on'; clearTimeout(hideT);
    var a; try { a = new Audio('wp/sensei-' + id + '.mp3'); } catch(e){ a = null; }
    var self = {id:id, a:a, v:''};
    var end = function(){ if (cur === self){ stop(); face.innerHTML = senseiSVG(mood).replace('viewBox="0 0 240 320"', 'viewBox="58 30 124 146"'); hide(); } };
    if (!a){ setTimeout(end, 2600); cur = self; return true; }
    cur = self; a.muted = muted(); a.onended = end; a.onerror = function(){ setTimeout(end, 2200); };
    var p; try { p = a.play(); } catch(e){ p = null; }
    if (p && p.catch) p.catch(function(){ setTimeout(end, 2600); });
    if (!reduce()) tick();
    return true;
  }
  /* celebrations map to lines: labelled big wins = level up, everything else = correct */
  function celebrated(level, streak, label){ say(label && level===3 ? '06-level-up' : '02-correct'); }
  /* line 1 on the first tap of each session (sound needs a tap first) */
  function first(){
    document.removeEventListener('pointerdown', first, true); document.removeEventListener('keydown', first, true);
    var seen = false; try { seen = sessionStorage.getItem('wpSenseiHi') === '1'; sessionStorage.setItem('wpSenseiHi', '1'); } catch(e){}
    if (!seen) setTimeout(function(){ say('01-welcome'); }, 250);
  }
  document.addEventListener('pointerdown', first, true); document.addEventListener('keydown', first, true);
  return {say:say, celebrated:celebrated, stop:stop, _log:log, _cur:function(){ return cur; }};
})();
'''
sv = sv.replace('__CUES__', json.dumps(cues))
rep('\n/* ---------- Word Tag game ---------- */\nconst G = (()=>{', sv + '\n/* ---------- Word Tag game ---------- */\nconst G = (()=>{')

# 5. hooks
rep('  function celebrate(level, streak, label){\n    size(); sound(level);',
    '  function celebrate(level, streak, label){\n    size(); sound(level); if (typeof SV!=="undefined") SV.celebrated(level, streak, label);')
# Word Tag: hint nudge on second miss
rep('    misses++; drawMisses();\n', '    misses++; drawMisses();\n    if (misses === 2 && !hint && !over && misses < TAG.length) SV.say(\'04-hint\');\n')
# Word Tag: streak of 3 + level unlocked
rep('      score += pts; streak++; if (streak > best){ best = streak; store.set(KEY+\'best\', best); }\n',
    '      score += pts; streak++; if (streak > best){ best = streak; store.set(KEY+\'best\', best); }\n      if (streak === 3) SV.say(\'05-streak\');\n')
rep("      if (wasLocked && open_(lv+1)) setTimeout(()=>{ $('gMsg').textContent += ` ${LEVELS[lv+1].name} level unlocked!`; }, 0);",
    "      if (wasLocked && open_(lv+1)) setTimeout(()=>{ $('gMsg').textContent += ` ${LEVELS[lv+1].name} level unlocked!`; SV.say('06-level-up', true); }, 0);")
# tests: start voice for graded tests only
rep("    run = {n, kind, qs, i:0, picks:[], firstTry:[], tries:0};\n    show();",
    "    run = {n, kind, qs, i:0, picks:[], firstTry:[], tries:0, row:0};\n    show();\n    if (kind==='pre' || kind==='post' || kind==='final') SV.say('07-test-start', true);")
# practice: right / first wrong / streak of 3
rep("      if (run.tries===0) run.firstTry[run.i] = 1;\n",
    "      if (run.tries===0){ run.firstTry[run.i] = 1; run.row = (run.row||0) + 1; } else run.row = 0;\n      SV.say(run.row === 3 ? '05-streak' : '02-correct', run.row === 3);\n")
rep("    if (run.tries===1){ fb.innerHTML = `Not quite. ${hintFor(q)} Try again.`; return; }",
    "    if (run.tries===1){ fb.innerHTML = `Not quite. ${hintFor(q)} Try again.`; SV.say('03-try-again'); return; }")

open(dst, 'w', encoding='utf-8').write(h)
print('ok', len(h))
