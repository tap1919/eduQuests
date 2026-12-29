# Games pack (2026-12-20): Sensei lines 09-12 in Opposites Battle + Unscramble, and a celebration fix.
# Run on the output of patch.py. Usage: python3 patch2.py in.html out.html
import sys
src, dst = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
def rep(old, new):
    global h
    n = h.count(old)
    if n != 1: raise SystemExit('expected 1 of %r, found %d' % (old[:70], n))
    h = h.replace(old, new)
# moods for the new lines
rep("'08-goodbye':'happy'};", "'08-goodbye':'happy','09-battle-start':'happy','10-battle-win':'wow','11-battle-lose':'think','12-unscramble-close':'think'};")
# celebrations: battle wins get their own line; nothing else says "Level up!" (only a real Word Tag level unlock does)
rep("function celebrated(level, streak, label){ say(label && level===3 ? '06-level-up' : '02-correct'); }",
    "function celebrated(level, streak, label){ if (label==='YOU WON!' || label==='CHAMPION!') say('10-battle-win', true); else say('02-correct'); }")
# Opposites Battle: start + lose (win comes through celebrate). Nothing plays during the timed rounds.
rep("meters(); startBeat(); nextRound();", "meters(); startBeat(); nextRound(); SV.say('09-battle-start', true);")
rep("$('bEndHead').className = 'lose';", "SV.say('11-battle-lose', true); $('bEndHead').className = 'lose';")
# Unscramble: a miss with green letters = 12; no green = try again, or a hint nudge from the 2nd miss if no hint used yet
rep("if (misses>=TAG.length){ result(false); return; }",
    "if (misses>=TAG.length){ result(false); return; }\n    SV.say(right ? '12-unscramble-close' : (misses>=2 && !hinted ? '04-hint' : '03-try-again'));")
# Unscramble: streak of 3 (and 6, 9...) = streak line; a win with 2+ misses still gets "You nailed it"
rep("store.set(KEY+'unscr', S);",
    "store.set(KEY+'unscr', S);\n    if (win && S.streak % 3 === 0) SV.say('05-streak', true); else if (win && misses > 1) SV.say('02-correct');")
# phone landscape: during Battle the top-centre toast would cover the rival's line, so it sits top-left (over the health bars) there
rep("txt.textContent = L.t; toast.className = 'on';", "txt.textContent = L.t; toast.className = 'on' + ((typeof BT!=='undefined' && BT.isOpen()) ? ' low' : '');")
rep("@media (max-height:540px) and (max-width:430px){", "@media (max-height:540px){ #svToast.low{left:6px; top:4px; bottom:auto; margin-left:0; width:300px} }\n@media (max-height:540px) and (max-width:430px){")
open(dst, 'w', encoding='utf-8').write(h)
print('ok', len(h))
