import base64, json, os, sys
S = '/mnt/project-files/word-power/sensei-voice-pilot'
OUT = S + '/sensei-talk-preview.html'
src = open('/tmp/stalk/sensei_src.js').read().replace('${mouth}', '<g class="sn-mouth">${mouth}</g>')
lines = json.load(open(S + '/lines.json'))['lines']
moods = {'01-welcome': 'happy', '02-correct': 'wow', '03-try-again': 'think', '04-hint': 'think',
         '05-streak': 'wow', '06-level-up': 'wow', '07-test-start': 'happy', '08-goodbye': 'happy'}
data = []
for l in lines:
    i = l['id']
    b64 = base64.b64encode(open('/tmp/stalk/a/%s.mp3' % i, 'rb').read()).decode()
    cues = json.load(open(S + '/mouth-cues/%s.json' % i))['mouthCues']
    data.append({'id': i, 'when': l['when'], 'text': l['text'], 'mood': moods[i],
                 'audio': 'data:audio/mpeg;base64,' + b64,
                 'cues': [[round(c['start'], 2), c['value']] for c in cues]})

html = r'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>DJ Sensei talking preview (voice pilot)</title>
<style>
:root{--bg:#131418;--panel:#1d1a24;--lime:#9dff3b;--gold:#ffc928;--text:#fff;--muted:#b9b4c8;--pink:#ff2e97}
*{box-sizing:border-box}
html,body{margin:0;height:100%;background:var(--bg);color:var(--text);font:16px/1.35 "Trebuchet MS",system-ui,sans-serif;overflow:hidden}
#app{position:absolute;left:0;top:0;width:1024px;height:768px;transform-origin:0 0;padding:18px}
h1{margin:0 0 4px;font:28px Impact,"Arial Black",sans-serif;letter-spacing:1px;color:var(--lime)}
.sub{color:var(--muted);font-size:14px;margin:0 0 12px}
#stage{position:absolute;left:18px;top:86px;width:400px;height:560px;background:var(--panel);border:3px solid var(--lime);border-radius:18px}
#sensei{position:absolute;left:25px;top:112px;width:345px;height:440px}
#bubble{position:absolute;left:16px;top:14px;right:16px;min-height:92px;background:#fff;color:#141018;border:4px solid #141018;border-radius:18px;padding:12px 16px;font-size:22px;font-weight:bold}
#bubble:after{content:"";position:absolute;left:180px;bottom:-22px;border:12px solid transparent;border-top:14px solid #141018}
#bubble.idle{color:#6d6880;font-weight:normal;font-size:18px}
#side{position:absolute;left:438px;top:86px;width:568px}
.lines{margin:0;padding:0;list-style:none}
.lines li{margin:0 0 7px}
button{font:inherit;cursor:pointer;border:3px solid #141018;border-radius:14px;min-height:48px;color:#141018;background:var(--lime);font-weight:bold;box-shadow:0 4px 0 #4c7d16;transition:transform .12s ease-out}
button:active{transform:translateY(3px);box-shadow:0 1px 0 #4c7d16}
.line{width:100%;text-align:left;padding:4px 12px;font-size:15px;background:#2a2635;color:#fff;border-color:#3d3750;box-shadow:0 4px 0 #0c0b10}
.line small{display:inline-block;width:150px;color:var(--muted);font-weight:normal;font-size:13px}
.line.on{border-color:var(--lime);background:#33303f}
.bar{margin:10px 0 0}
.bar button{padding:0 16px;margin:0 8px 8px 0}
.bar .alt{background:#fff;box-shadow:0 4px 0 #77738a}
#shapes{position:absolute;left:18px;top:660px;width:988px;height:96px;background:var(--panel);border-radius:14px;padding:4px 8px;white-space:nowrap}
.shape{display:inline-block;width:104px;height:88px;margin-right:4px;text-align:center;font-size:13px;color:var(--muted);vertical-align:top}
.shape svg{width:104px;height:64px}
.shape.lit{color:var(--lime)}
.shape.lit svg{background:#2f3a22;border-radius:10px}
#note{color:var(--muted);font-size:13px;margin-top:6px}
body.rm *{animation:none !important;transition:none !important}
</style></head><body>
<div id="app">
  <h1>DJ SENSEI TALKS (VOICE PILOT PREVIEW)</h1>
  <p class="sub">8 lines, AI voice "Eric Indigo" (ElevenLabs), mouth timings from Rhubarb Lip Sync. Captions stay on every line. Offline, one file.</p>
  <div id="stage"><div id="bubble" class="idle" aria-live="polite">Tap a line to hear Sensei say it.</div><div id="sensei"></div></div>
  <div id="side">
    <ul class="lines" id="lines"></ul>
    <div class="bar">
      <button id="all">Play all 8</button><button id="stop" class="alt">Stop</button><button id="mute" class="alt" aria-pressed="false">Sound: on</button><button id="rmb" class="alt" aria-pressed="false">Reduced motion: off</button>
    </div>
    <div id="note">Reduced motion: the voice and caption still play; Sensei holds still with his mood face.</div>
  </div>
  <div id="shapes" aria-label="Mouth shapes"></div>
</div>
<script>
__SENSEI__
var LINES = __DATA__;
var K='#141018', O='stroke="'+K+'" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"';
var DK='#6b1a2d', TG='#ff7a93', TH='#fff';
/* Rhubarb mouth shapes, drawn for Sensei (Preston Blair set). Mouth centre ~ (120,150), under the moustache. */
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
var NAMES = {A:'A  M B P',B:'B  K S T ee',C:'C  eh ae',D:'D  aa (wide)',E:'E  ao er',F:'F  oo w',G:'G  f v',H:'H  l',X:'X  rest'};

var box = document.getElementById('sensei'), bubble = document.getElementById('bubble');
var reduce = false, muted = false, cur = null, raf = 0, queue = [];
try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
try { muted = localStorage.getItem('senseiVoiceMuted') === '1'; } catch (e) {}

function draw(mood){ box.innerHTML = senseiSVG(mood); }
function mouthEl(){ return box.querySelector('.sn-mouth'); }
function setMouth(v){ var m = mouthEl(); if (m) m.innerHTML = MOUTH[v] || MOUTH.X; }
function lit(v){ var s = document.querySelectorAll('.shape'); for (var i=0;i<s.length;i++){ s[i].className = 'shape' + (s[i].getAttribute('data-v')===v ? ' lit' : ''); } }

function stop(){
  queue = [];
  if (cur){ cur.audio.pause(); cur.audio.currentTime = 0; }
  cur = null; cancelAnimationFrame(raf); lit('');
  var b = document.querySelectorAll('.line'); for (var i=0;i<b.length;i++) b[i].className='line';
}
function play(i){
  stop(); start(i);
}
function start(i){
  var L = LINES[i];
  draw(L.mood);
  bubble.className = ''; bubble.textContent = L.text;
  document.getElementById('b'+i).className = 'line on';
  var a = new Audio(L.audio); a.muted = muted;
  cur = {i:i, audio:a, last:''};
  a.onended = function(){ done(i); };
  var p = a.play(); if (p && p.catch) p.catch(function(){ /* blocked: caption still shows */ });
  if (!reduce) tick();
}
function done(i){
  cancelAnimationFrame(raf); lit('');
  draw(LINES[i].mood);
  var b = document.getElementById('b'+i); if (b) b.className = 'line';
  cur = null;
  if (queue.length){ var n = queue.shift(); setTimeout(function(){ if (!cur) start(n); }, 450); }
}
function tick(){
  if (!cur) return;
  var t = cur.audio.currentTime, cues = LINES[cur.i].cues, v = 'X';
  for (var k=0;k<cues.length;k++){ if (cues[k][0] <= t) v = cues[k][1]; else break; }
  if (v !== cur.last){ setMouth(v); lit(v); cur.last = v; }
  raf = requestAnimationFrame(tick);
}

var ul = document.getElementById('lines'), h = '';
for (var i=0;i<LINES.length;i++){
  h += '<li><button class="line" id="b'+i+'" data-i="'+i+'"><small>'+(i+1)+'. '+LINES[i].when+'</small>'+LINES[i].text+'</button></li>';
}
ul.innerHTML = h;
ul.addEventListener('click', function(e){ var t = e.target; while (t && t !== ul && !t.getAttribute('data-i')) t = t.parentNode; if (t && t !== ul) play(+t.getAttribute('data-i')); });
document.getElementById('all').addEventListener('click', function(){ stop(); queue = [1,2,3,4,5,6,7]; start(0); });
document.getElementById('stop').addEventListener('click', function(){ var i = cur ? cur.i : -1; stop(); if (i>=0) draw(LINES[i].mood); });
var mb = document.getElementById('mute'), rb = document.getElementById('rmb');
function ui(){
  mb.textContent = 'Sound: ' + (muted ? 'off' : 'on'); mb.setAttribute('aria-pressed', muted ? 'true' : 'false');
  rb.textContent = 'Reduced motion: ' + (reduce ? 'on' : 'off'); rb.setAttribute('aria-pressed', reduce ? 'true' : 'false');
  document.body.className = reduce ? 'rm' : '';
}
mb.addEventListener('click', function(){ muted = !muted; if (cur) cur.audio.muted = muted; try { localStorage.setItem('senseiVoiceMuted', muted ? '1' : '0'); } catch (e) {} ui(); });
rb.addEventListener('click', function(){ reduce = !reduce; if (reduce && cur){ cancelAnimationFrame(raf); draw(LINES[cur.i].mood); lit(''); } else if (cur) tick(); ui(); });

var sh = '', order = ['X','A','B','C','D','E','F','G','H'];
for (var j=0;j<order.length;j++){
  var v = order[j];
  sh += '<div class="shape" data-v="'+v+'"><svg viewBox="90 125 60 45"><ellipse cx="120" cy="150" rx="30" ry="22" fill="#f2b98d"/>'+MOUTH[v]+'<path d="M90 136 Q104 126 120 134 Q136 126 150 136 Q136 146 120 140 Q104 146 90 136 Z" fill="#fff" '+O+'/></svg><br>'+NAMES[v]+'</div>';
}
document.getElementById('shapes').innerHTML = sh;

var st = document.createElement('style'); st.textContent = SENSEI_CSS; document.head.appendChild(st);
function fit(){ var s = Math.min(window.innerWidth/1024, window.innerHeight/768); var app = document.getElementById('app'); app.style.transform = 'scale('+s+')'; app.style.left = ((window.innerWidth-1024*s)/2)+'px'; app.style.top = ((window.innerHeight-768*s)/2)+'px'; }
window.addEventListener('resize', fit); fit();
draw('happy'); ui();
window.__SENSEI_TEST__ = {LINES:LINES, play:play, stop:stop, setMouth:setMouth, cur:function(){return cur;}};
</script></body></html>'''
html = html.replace('__SENSEI__', src).replace('__DATA__', json.dumps(data))
open(OUT, 'w').write(html)
print(OUT, os.path.getsize(OUT))
