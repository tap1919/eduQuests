'use strict';
// WORD CLIMB: WALL DASH v0.1 (playtest edition). Original code-drawn game for Word Power.
// Climb 5 lanes at your own pace, dodge falling junk, catch falling words for synonym/antonym questions.
// Rules decided by the director 2026-12-16: 3 hearts; 1st miss = -1/2 heart (+ free hint and retry);
// 2nd miss = answer shown + slide to this level's ledge; out of hearts = run ends (score kept);
// 5 right first-try answers in a row = +1/2 heart (max 3); hits only knock you back (never cost hearts).
(() => {
  const A = window.WCApp, ART = typeof WCArt !== 'undefined' ? WCArt : window.WCArt;
  if (!A || !ART || !window.WC_GAME) return;
  const $ = id => document.getElementById(id);
  const el = A.el;
  const engine = new window.WC_GAME.Engine(window.WC_WORDS);
  // Wall Dash asks only Same Energy / Flip It; a word with neither list gets a meaning question.
  engine.typesForLevel = (level, w) => {
    const t = [];
    if (w.syn.length) t.push('same');
    if (w.ant.length) t.push('opposite');
    return t.length ? t : ['w2d'];
  };
  // A caught word tile decides which word the next question is about.
  const pickNext = engine.nextWord.bind(engine);
  let forcedWord = null;
  engine.nextWord = run => { if (forcedWord) { const w = forcedWord; forcedWord = null; return w; } return pickNext(run); };

  const C = {
    LANES: 5, ROWS: 10, STARS_TO_OPEN: 3, HALF_HEARTS: 6, REFILL_EVERY: 5,
    WARN_MS: 700, STUN_MS: 450, SAFE_MS: 900, MOVE_MS: 105, REPEAT_FIRST_MS: 170, REPEAT_MS: 115, MIN_READ_MS: 1200,
    CATCH_RANGE: 0.75, SPLAT_MS: 3000,
  };
  const TYPE = { same: 'SAME ENERGY', opposite: 'FLIP IT', w2d: 'MEANING' };
  const JUNK = ['can', 'shoe', 'tape'];
  const SVG = {
    can: '<svg viewBox="0 0 44 54"><rect x="4" y="8" width="36" height="42" rx="6" fill="#18c8ff" stroke="#141018" stroke-width="4"/><rect x="10" y="2" width="24" height="10" rx="3" fill="#ccc" stroke="#141018" stroke-width="4"/><path d="M8 26 h28" stroke="#ff2e97" stroke-width="6"/><circle cx="34" cy="42" r="3" fill="#ff2e97"/></svg>',
    shoe: '<svg viewBox="0 0 62 40"><path d="M4 30 L6 10 Q20 6 26 16 L52 22 Q60 24 58 32 L4 32 Z" fill="#ff2e97" stroke="#141018" stroke-width="4" stroke-linejoin="round"/><path d="M4 32 h54" stroke="#fff" stroke-width="6"/><path d="M16 14 l6 6 M22 12 l6 6" stroke="#fff" stroke-width="3"/></svg>',
    tape: '<svg viewBox="0 0 60 40"><rect x="3" y="3" width="54" height="34" rx="5" fill="#9dff3b" stroke="#141018" stroke-width="4"/><rect x="12" y="10" width="36" height="14" rx="6" fill="#fff" stroke="#141018" stroke-width="3"/><circle cx="20" cy="17" r="4" fill="#141018"/><circle cx="40" cy="17" r="4" fill="#141018"/></svg>',
  };
  const HEART = (k) => '<svg viewBox="0 0 32 28" class="hrt"><defs><clipPath id="hh' + k + '"><rect x="0" y="0" width="16" height="28"/></clipPath></defs>' +
    '<path d="M16 26 C6 18 2 13 2 8 A6.5 6.5 0 0 1 16 6 A6.5 6.5 0 0 1 30 8 C30 13 26 18 16 26Z" fill="#3a3c45" stroke="#141018" stroke-width="3"/>' +
    '<path class="f" d="M16 26 C6 18 2 13 2 8 A6.5 6.5 0 0 1 16 6 A6.5 6.5 0 0 1 30 8 C30 13 26 18 16 26Z" fill="#ff2e97" stroke="#141018" stroke-width="3"/>' +
    '<path class="h" clip-path="url(#hh' + k + ')" d="M16 26 C6 18 2 13 2 8 A6.5 6.5 0 0 1 16 6 A6.5 6.5 0 0 1 30 8 C30 13 26 18 16 26Z" fill="#ff2e97" stroke="#141018" stroke-width="3"/></svg>';

  let me = null;           // signed-in player info from /api/me
  let G = null;            // current run
  let picked = 'classic';

  /* ---------- picker on the Ready screen ---------- */
  function games() { return (me && me.games) || { classic: true, dash: true }; }
  function unlocked() { const g = games(); return !!(me && g.dash && (!g.classic || (me.runs || 0) > 0)); }
  function dashLockText() { return !games().dash ? 'Your teacher has turned Wall Dash off for now.' : 'Wall Dash unlocks after you finish one Classic Climb run.'; }
  const lastKey = () => 'wc2_lastgame_' + (me ? me.name : '');
  function onReady(d) {
    me = d;
    let pk = 'classic';
    try { pk = localStorage.getItem(lastKey()) || 'classic'; } catch (e) {}
    picked = (pk === 'dash' || !games().classic) && unlocked() ? 'dash' : 'classic';
    let box = $('gamePick');
    if (!box) {
      box = el('div', { class: 'gpick', id: 'gamePick', role: 'radiogroup', 'aria-label': 'Choose a game' });
      const rules = document.querySelector('#scrReady .rules');
      rules.parentNode.insertBefore(box, rules);
      const dr = el('ul', { class: 'rules dash-rules hidden', id: 'dashRules' },
        el('li', { text: 'Arrow keys (or the big buttons) move you. You set the pace.' }),
        el('li', { text: 'Catch the falling words before they splat (a splat costs 3 seconds). Dodge the junk. Answer 3 right to open the top ledge.' }),
        el('li', { text: 'Hints are free. A miss costs half a heart, then a hint and another try.' }),
        el('li', { text: 'Dodge falling junk: it knocks you back, never costs hearts.' }));
      rules.parentNode.insertBefore(dr, rules.nextSibling);
    }
    box.textContent = '';
    const card = (id, title, sub, best, locked) => {
      const b = el('button', { type: 'button', class: 'gcard' + (picked === id ? ' on' : '') + (locked ? ' locked' : ''), role: 'radio', 'aria-checked': String(picked === id), id: 'pick-' + id },
        el('span', { class: 'gt', text: title }), el('span', { class: 'gs', text: sub }), el('span', { class: 'gb', text: best }));
      b.onclick = () => {
        if (locked) { $('pickMsg').textContent = id === 'dash' ? dashLockText() : 'Your teacher has turned Classic Climb off for now.'; return; }
        picked = id; try { localStorage.setItem(lastKey(), id); } catch (e) {}
        onReady(me);
      };
      return b;
    };
    box.append(
      card('classic', 'CLASSIC CLIMB', 'Answer questions to climb', !games().classic ? '🔒 Off for now' : me.best ? 'Best: ' + me.best : 'No score yet', !games().classic),
      card('dash', 'WALL DASH', 'Climb, dodge junk, catch words', !games().dash ? '🔒 Off for now' : !unlocked() ? '🔒 Finish 1 Classic run' : me.dashBest ? 'Best: ' + me.dashBest : 'No score yet', !unlocked()),
      el('p', { class: 'pickmsg', id: 'pickMsg', role: 'status' }));
    const isDash = picked === 'dash';
    document.querySelector('#scrReady .rules:not(.dash-rules)').classList.toggle('hidden', isDash);
    $('dashRules').classList.toggle('hidden', !isDash);
    $('rdBest').textContent = isDash ? (me.dashBest ? 'Your Wall Dash best: ' + me.dashBest + ' points.' : 'No Wall Dash score yet.') :
      (me.best ? 'Your best so far: ' + me.best + ' points. Can you beat it?' : 'No score yet. Your first run sets your best.');
    $('btnStart').textContent = isDash ? 'Start Wall Dash' : 'Start climbing';
    addSwitchButton();
  }
  function addSwitchButton() {
    if ($('btnSwitch')) return;
    const again = $('btnAgain');
    const b = el('button', { class: 'btn secondary', id: 'btnSwitch', type: 'button', text: 'Switch game' });
    b.onclick = () => A.backToReady();
    again.parentNode.insertBefore(b, again.nextSibling);
  }

  /* ---------- screens ---------- */
  function build() {
    if ($('scrDash')) return;
    const sec = el('section', { id: 'scrDash', class: 'game dash hidden' });
    sec.innerHTML =
      '<header class="topbar">' +
      '<div class="logo small"><span class="w">Wall</span><span class="c">Dash</span></div>' +
      '<div class="hearts" id="dHearts" role="img" aria-label="3 hearts"></div>' +
      '<div class="stat timer" id="dStTimer"><b id="dTime">5:00</b><small>TIME</small></div>' +
      '<div class="stat pts"><b id="dScore">0</b><small>POINTS</small></div>' +
      '<div class="stat lv"><b id="dLevel">1</b><small>LEVEL</small></div>' +
      '<div class="stat streak" id="dStStreak"><b id="dStreak">0</b><small>STREAK</small></div>' +
      '<button class="stat mute" id="dMute" type="button" aria-label="Sound on or off"></button>' +
      '<button class="btn small secondary" id="dPause" aria-label="Pause">❚❚ Pause</button></header>' +
      '<div class="dstage">' +
      '<aside class="dside"><div class="dcard"><h4>MOVE</h4><span class="key">←</span><span class="key">→</span> switch lane<br><span class="key">↑</span> climb one hold<br><span class="key">P</span> pause</div>' +
      '<div class="dcard"><h4>TOP LEDGE</h4><div id="dGate">Answer 3 caught words right to open it.</div><div class="gatebar"><i id="dGateBar"></i></div></div>' +
      '<div class="dcard"><h4>DODGE</h4>Junk knocks you back (no hearts lost). A word that hits the floor splats: -3 seconds.</div></aside>' +
      '<div class="dwall" id="dWall" aria-label="Climbing wall"></div>' +
      '<aside class="dside"><div class="dcard"><h4>THIS RUN</h4>Words caught: <b id="dStars">0</b><br>Right first try: <b id="dFirst">0</b><br>Words to review: <b id="dMissed">0</b><br>Words splatted: <b id="dSplats">0</b></div>' +
      '<div class="dcard"><h4>YOUR BEST</h4><span id="dBest">-</span></div>' +
      '<div class="dcard dsensei"><div class="sn" id="dSn" aria-hidden="true"></div><div id="dSay" role="status">Catch a falling word!</div></div></aside>' +
      '</div>' +
      '<div class="dpad" id="dPad" aria-hidden="true"><div class="side"><button type="button" data-k="left" aria-label="Left">◀</button><button type="button" data-k="right" aria-label="Right">▶</button></div>' +
      '<div class="side"><button type="button" class="up" data-k="up" aria-label="Climb">▲</button></div></div>' +
      '<div class="dq hidden" id="dQ" role="dialog" aria-modal="true" aria-label="Word question"><div class="panel qcard" id="dQcard"></div></div>' +
      '<div class="dq hidden" id="dPauseOv" role="dialog" aria-label="Paused"><div class="panel dpause"><h2>Paused</h2><div class="sn" id="dPauseSn" aria-hidden="true"></div><p>The clock is stopped. Take your time.</p>' +
      '<button class="btn lime" id="dResume">Resume</button> <button class="btn small secondary" id="dRestart">Restart run</button> <button class="btn small secondary" id="dQuit">End this run</button></div></div>';
    document.body.append(sec);

    const res = el('section', { id: 'scrDashResults', class: 'center hidden' });
    res.innerHTML = '<div class="results-wrap"><div class="results-art" aria-hidden="true"><div class="you" id="drYou"></div></div><div class="panel">' +
      '<span class="qtype t-learn" id="drWhy">Time is up!</span>' +
      '<div style="margin-top:10px"><span class="bigscore" id="drScore">0</span> <span class="muted" style="font-family:var(--block)">points</span><span class="newbest hidden" id="drNew">New Wall Dash best!</span></div>' +
      '<p id="drBest" class="muted" style="margin:6px 0 0"></p>' +
      '<div class="grid3"><div><b id="drLevel">1</b>Level reached</div><div><b id="drStars">0</b>Words caught</div><div><b id="drAcc">0%</b>Right on first try</div></div>' +
      '<div id="drAround"></div><div id="drPracticeWrap"><h3 style="margin:6px 0">Words to practise</h3><ul class="practice" id="drPractice"></ul></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button class="btn lime" id="drAgain">Play again</button><button class="btn secondary" id="drSwitch">Switch game</button><a class="btn secondary small" id="drBoard" href="board.html?game=dash" style="align-self:center">See the board</a></div>' +
      '</div></div>';
    document.body.append(res);

    // walls: holds, ledges, gate, climber
    const w = $('dWall');
    for (let i = 1; i < C.LANES; i++) w.append(el('div', { class: 'lane', style: 'left:' + (i * 100 / C.LANES) + '%' }));
    for (let r = 1; r < C.ROWS; r++) for (let l = 0; l < C.LANES; l++) {
      const h = el('div', { class: 'hold' }); place(h, l + ((r * 7 + l * 3) % 5 - 2) * 0.04, r); w.append(h);
    }
    w.append(el('div', { class: 'ledge', style: 'bottom:' + rowPct(0) + '%' }), el('div', { class: 'ledge top', id: 'dTopLedge', style: 'bottom:' + rowPct(C.ROWS) + '%' }));
    w.append(el('div', { class: 'lbl stk', id: 'dLbLow', style: 'bottom:calc(' + rowPct(0) + '% - 30px);background:var(--lime)' }), el('div', { class: 'lbl stk', id: 'dLbTop', style: 'bottom:calc(' + rowPct(C.ROWS) + '% + 22px);background:var(--yellow)' }));
    w.append(el('div', { class: 'lock stk', id: 'dLock', style: 'bottom:calc(' + rowPct(C.ROWS) + '% - 8px)', text: '🔒 0/3 WORDS' }));
    w.append(el('div', { class: 'msg stk hidden', id: 'dMsg' }));
    const cl = el('div', { class: 'climber', id: 'dClimber' }); w.append(cl); ART.you(cl, 'idle');

    // controls
    $('dPause').onclick = pause; $('dResume').onclick = resume;
    $('dQuit').onclick = () => endRun('quit');
    $('dRestart').onclick = () => { endRun('restart', true); start(); };
    $('dMute').onclick = () => { ART.SFX.setMuted(!ART.SFX.muted); drawMute(); };
    $('drAgain').onclick = start; $('drSwitch').onclick = () => A.backToReady();
    Array.prototype.forEach.call(document.querySelectorAll('#dPad button'), b => {
      const k = b.getAttribute('data-k');
      b.addEventListener('pointerdown', e => { e.preventDefault(); hold(k); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => release(k)));
    });
    let t0 = null;
    w.addEventListener('touchstart', e => { const t = e.changedTouches[0]; t0 = { x: t.clientX, y: t.clientY }; }, { passive: true });
    w.addEventListener('touchend', e => {
      if (!t0) return; const t = e.changedTouches[0], dx = t.clientX - t0.x, dy = t.clientY - t0.y; t0 = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 28) return;
      input(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy < 0 ? 'up' : null));
    }, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', () => Object.keys(held).forEach(release));
    document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.state === 'play') pause(); });
  }
  const rowPct = r => 7 + r * (81 / C.ROWS);
  const lanePct = l => (l + 0.5) * 100 / C.LANES;
  function place(node, lane, row) { node.style.left = lanePct(lane) + '%'; node.style.bottom = rowPct(row) + '%'; }
  function drawMute() { $('dMute').textContent = ART.SFX.muted ? '🔇' : '🔊'; }

  /* ---------- run ---------- */
  function calmMode() { return (me && me.calm) || 'normal'; }
  async function start() {
    let srv = null;
    try { const x = await A.call('/api/dash/start', {}); if (x.ok) srv = x.data; else { const msg = (x.data && x.data.error) || 'Could not start Wall Dash.'; if ($('scrReady').classList.contains('hidden')) A.backToReady(); setTimeout(() => { const m = $('pickMsg'); if (m) m.textContent = msg; }, 400); return; } } catch (e) { return; }
    if (srv.calm && me) me.calm = srv.calm;
    if (srv.totalMs && me) me.minutes = srv.totalMs / 60000;
    build(); ART.clearFx();
    if (G && G.raf) cancelAnimationFrame(G.raf);
    const total = Math.round((me && me.minutes ? me.minutes : 5) * 60000);
    G = {
      state: 'play', runId: srv.runId, total, left: total, last: performance.now(), raf: 0,
      level: 1, row: 0, lane: 2, score: 0, streak: 0, bestStreak: 0, refillRun: 0, hearts: C.HALF_HEARTS,
      levelRight: 0, stars: 0, splats: 0, firstTry: 0, answered: 0, missed: {},
      hz: [], st: [], nextHz: 1200, nextWord: 700, stunUntil: 0, safeUntil: 0, lastMove: 0,
      erun: { level: 1, seen: {}, recent: [], missQueue: [], asked: 0 }, q: null, tries: 0, hintLevel: 0, qAt: 0,
    };
    Array.prototype.forEach.call(document.querySelectorAll('#dWall .junk,#dWall .warn,#dWall .wtile,#dWall .splat'), n => n.remove());
    $('dBest').textContent = me && me.dashBest ? me.dashBest + ' pts · Level ' + (me.dashLevel || 1) : 'Play to set one!';
    $('dQ').classList.add('hidden'); $('dPauseOv').classList.add('hidden');
    ART.sensei($('dSn'), 'happy'); say('Catch a falling word! Answer 3 right to open the ledge.');
    A.show('scrDash'); measure();
    drawMute(); hud(); drawClimber(true); drawGate();
    G.raf = requestAnimationFrame(loop);
  }
  function say(t) { $('dSay').textContent = t; }
  function flashMsg(t) {
    const m = $('dMsg'); m.textContent = t; m.classList.remove('hidden');
    clearTimeout(flashMsg.t); flashMsg.t = setTimeout(() => m.classList.add('hidden'), 1500);
  }
  function hud() {
    $('dScore').textContent = G.score; $('dLevel').textContent = G.level; $('dStreak').textContent = G.streak;
    $('dStStreak').classList.toggle('hot', G.streak >= 3);
    $('dStars').textContent = G.stars; $('dFirst').textContent = G.firstTry; $('dMissed').textContent = Object.keys(G.missed).length; $('dSplats').textContent = G.splats;
    const H = $('dHearts'); H.textContent = '';
    for (let i = 0; i < C.HALF_HEARTS / 2; i++) {
      const v = Math.max(0, Math.min(2, G.hearts - i * 2));
      const s = el('span', { class: 'heart h' + v }); s.innerHTML = HEART(i); H.append(s);
    }
    H.setAttribute('aria-label', (G.hearts / 2) + ' of 3 hearts');
    const sec = Math.ceil(G.left / 1000);
    $('dTime').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    $('dStTimer').classList.toggle('low', sec <= 30);
  }
  function drawGate() {
    const n = Math.min(G.levelRight, C.STARS_TO_OPEN), open = n >= C.STARS_TO_OPEN;
    $('dGate').textContent = open ? 'Open! Climb to the top.' : 'Answer ' + (C.STARS_TO_OPEN - n) + ' more word' + (C.STARS_TO_OPEN - n === 1 ? '' : 's') + ' right to open it.';
    $('dGateBar').style.width = (100 * n / C.STARS_TO_OPEN) + '%';
    $('dLock').textContent = open ? 'OPEN!' : '🔒 ' + n + '/' + C.STARS_TO_OPEN + ' WORDS';
    $('dLock').classList.toggle('open', open);
    $('dTopLedge').classList.toggle('open', open);
    $('dLbLow').textContent = 'LEVEL ' + G.level; $('dLbTop').textContent = 'LEVEL ' + (G.level + 1);
  }
  // The climber glides toward its hold every frame (eased), drawn with transform for smooth motion.
  let WW = 0, WH = 0;
  function measure() { const w = $('dWall'); if (w) { WW = w.clientWidth; WH = w.clientHeight; } }
  window.addEventListener('resize', measure);
  const px = (lane, row) => [lanePct(lane) / 100 * WW, -rowPct(row) / 100 * WH];
  function drawClimber(instant) {
    if (instant || ART.reduced()) { G.vx = G.lane; G.vy = G.row; renderClimber(); }
  }
  function renderClimber() {
    const p = px(G.vx, G.vy);
    $('dClimber').style.transform = 'translate3d(' + p[0].toFixed(1) + 'px,' + p[1].toFixed(1) + 'px,0)';
  }
  function glide(dt) {
    const k = ART.reduced() ? 1 : Math.min(1, dt / 1000 * 16);
    G.vx += (G.lane - G.vx) * k; G.vy += (G.row - G.vy) * k;
    if (Math.abs(G.lane - G.vx) < 0.01) G.vx = G.lane;
    if (Math.abs(G.row - G.vy) < 0.01) G.vy = G.row;
    renderClimber();
  }

  /* ---------- input ---------- */
  function onKey(e) {
    if (!G || $('scrDash').classList.contains('hidden')) return;
    const k = e.key;
    if (G.state === 'question' && /^[1-4]$/.test(k)) { const b = document.querySelectorAll('#dQcard .choice')[+k - 1]; if (b && !b.disabled) b.click(); return; }
    if (k === 'p' || k === 'P' || k === 'Escape') { e.preventDefault(); if (G.state === 'paused') resume(); else if (G.state === 'play' || G.state === 'question') pause(); return; }
    const map = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ' ': 'up' };
    if (map[k]) { e.preventDefault(); if (e.repeat) return; hold(map[k]); }
  }
  function onKeyUp(e) {
    const map = { ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right', ArrowUp: 'up', w: 'up', W: 'up', ' ': 'up' };
    if (map[e.key]) release(map[e.key]);
  }
  const held = {};
  function hold(dir) { held[dir] = performance.now() + C.REPEAT_FIRST_MS; input(dir, true); }
  function release(dir) { delete held[dir]; }
  function repeatHeld(now) {
    Object.keys(held).forEach(d => { if (now >= held[d]) { held[d] = now + C.REPEAT_MS; input(d, true); } });
  }
  function input(dir, fromHold) {
    if (!G || G.state !== 'play' || !dir) return;
    const now = performance.now();
    if (now < G.stunUntil || (!fromHold && now - G.lastMove < C.MOVE_MS)) return;
    G.lastMove = now;
    if (dir === 'left' && G.lane > 0) G.lane--;
    else if (dir === 'right' && G.lane < C.LANES - 1) G.lane++;
    else if (dir === 'up') {
      if (G.row >= C.ROWS - 1 && G.levelRight < C.STARS_TO_OPEN) {
        flashMsg('Answer ' + (C.STARS_TO_OPEN - G.levelRight) + ' more word' + (C.STARS_TO_OPEN - G.levelRight === 1 ? '' : 's') + ' to open the ledge');
        ART.bump($('dLock')); return;
      }
      G.row++;
    } else return;
    ART.SFX.click();
    drawClimber(); checkGrab();
    if (G.row >= C.ROWS) levelUp();
  }

  /* ---------- world ---------- */
  function hazardParams() {
    const L = G.level, calm = calmMode();
    let speed = Math.min(12, 6 + 0.7 * (L - 1));      // rows per second
    let every = Math.max(380, 950 - 85 * (L - 1));    // ms between drops
    const max = Math.min(5, 2 + Math.floor((L - 1) * 0.7));
    const aim = Math.min(0.6, 0.3 + 0.05 * (L - 1));  // share of throws aimed at your lane
    const dbl = L >= 3 ? Math.min(0.45, 0.2 + 0.05 * (L - 3)) : 0;
    if (calm === 'slow') { speed *= 0.6; every *= 1.6; }
    let wSpeed = Math.min(4.2, 1.9 + 0.3 * (L - 1));   // words fall slower than junk
    const wEvery = Math.max(1500, 2600 - 140 * (L - 1));
    if (calm === 'slow') wSpeed *= 0.7;
    return { speed, every, max, aim, dbl, wSpeed, wEvery, off: calm === 'off' };
  }
  function loop(now) {
    if (!G) return;
    const dt = Math.min(50, now - G.last); G.last = now;
    if (G.state === 'play' || G.state === 'question') {
      G.left -= dt;
      if (G.left <= 0) { G.left = 0; hud(); return endRun('time'); }
    }
    if (G.state === 'play') { repeatHeld(now); step(dt, now); }
    glide(dt);
    if (Math.floor(G.left / 250) !== G._lastTick) { G._lastTick = Math.floor(G.left / 250); hud(); }
    G.raf = requestAnimationFrame(loop);
  }
  function step(dt, now) {
    const P = hazardParams(), w = $('dWall');
    // spawn junk with a 1 s warning in its lane
    G.nextHz -= dt;
    if (!P.off && G.nextHz <= 0 && G.hz.length < P.max) {
      G.nextHz = P.every * (0.75 + Math.random() * 0.5);
      const busy = G.hz.map(h => h.lane);
      const lanes = [0, 1, 2, 3, 4].filter(l => busy.indexOf(l) < 0);
      // never block every lane at once
      const n = Math.random() < P.dbl ? 2 : 1;
      for (let j = 0; j < n && lanes.length > 1 && G.hz.length < P.max + 1; j++) {
        const lane = j === 0 && lanes.indexOf(G.lane) >= 0 && Math.random() < P.aim ? G.lane : A.pick(lanes);
        lanes.splice(lanes.indexOf(lane), 1);
        const node = el('div', { class: 'junk' }); node.innerHTML = SVG[A.pick(JUNK)];
        const warn = el('div', { class: 'warn', text: '!' }); warn.style.left = lanePct(lane) + '%';
        const trail = el('div', { class: 'trail' }); trail.style.left = lanePct(lane) + '%';
        node.style.visibility = 'hidden';
        w.append(warn, trail, node);
        G.hz.push({ lane, y: C.ROWS + 1.2, warnLeft: C.WARN_MS, node, warn, trail, spin: Math.random() * 360, vr: (Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 240) });
      }
    }
    for (let i = G.hz.length - 1; i >= 0; i--) {
      const h = G.hz[i];
      if (h.warnLeft > 0) {
        h.warnLeft -= dt;
        if (h.warnLeft <= 0) { h.warn.remove(); h.trail.remove(); h.node.style.visibility = ''; }
        continue;
      }
      h.y -= P.speed * dt / 1000;
      const pp = px(h.lane, h.y); if (!ART.reduced()) h.spin += h.vr * dt / 1000;
      h.node.style.transform = 'translate3d(' + pp[0].toFixed(1) + 'px,' + pp[1].toFixed(1) + 'px,0) rotate(' + (ART.reduced() ? 0 : h.spin.toFixed(0)) + 'deg)';
      if (h.lane === G.lane && Math.abs(h.y - G.row) < 0.6 && now > G.safeUntil) hit(now);
      if (h.y < -1.5) { h.node.remove(); G.hz.splice(i, 1); }
    }
    // falling words: catch one to get its question
    G.nextWord -= dt;
    if (G.nextWord <= 0 && G.st.length < 2) {
      G.nextWord = P.wEvery * (0.8 + Math.random() * 0.4);
      const falling = G.st.map(t => t.w);
      let wd = null, due = null;
      for (let k = 0; k < 6 && !wd; k++) {
        const before = G.erun.missQueue.slice();
        const cand = pickNext(G.erun);
        if (falling.indexOf(cand.w) < 0) { wd = cand; due = before.length !== G.erun.missQueue.length; }
        else G.erun.missQueue = before;
      }
      if (wd) {
        const jl = G.hz.filter(h => h.y > C.ROWS - 2).map(h => h.lane), wl = G.st.map(t => t.lane);
        const lanes = [0, 1, 2, 3, 4].filter(l => jl.indexOf(l) < 0 && wl.indexOf(l) < 0);
        const lane = A.pick(lanes.length ? lanes : [0, 1, 2, 3, 4]);
        const node = el('div', { class: 'wtile' + (wd.w.length > 9 ? ' long' : '') }, el('span', { text: wd.w }));
        w.append(node);
        G.st.push({ lane, y: C.ROWS + 0.8, w: wd.w, word: wd, due, node });
      }
    }
    for (let i = G.st.length - 1; i >= 0; i--) {
      const t = G.st[i];
      t.y -= P.wSpeed * dt / 1000;
      const pp = px(t.lane, t.y);
      if (!t.half) t.half = (t.node.firstChild.offsetWidth || 80) / 2 + 6;
      const x = Math.max(t.half, Math.min(WW - t.half, pp[0]));   // keep edge-lane words fully on the wall
      t.node.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + pp[1].toFixed(1) + 'px,0)';
      if (t.y < -0.35) { splat(t, x, pp[1]); G.st.splice(i, 1); }
    }
    checkGrab();
  }
  // A word that reaches the floor splats and costs time (director's call 2026-12-16).
  function splat(t, x, y) {
    if (t.due) G.erun.missQueue.unshift({ w: t.w, due: 0 }); // a review word comes back
    t.node.remove();
    G.left = Math.max(0, G.left - C.SPLAT_MS); G.splats++;
    const sp = el('div', { class: 'splat' + (ART.reduced() ? ' still' : '') });
    sp.innerHTML = '<svg class="blob" viewBox="0 0 160 70" aria-hidden="true"><path d="M14 52 C4 50 2 40 14 38 C10 26 26 20 36 28 C40 14 58 12 64 24 C72 8 96 10 98 24 C108 14 128 16 128 30 C142 26 156 36 146 46 C158 52 150 64 136 60 C128 70 112 66 106 60 C96 70 76 70 70 60 C60 68 40 68 36 60 C26 66 10 64 14 52 Z" fill="#ffd60a" stroke="#141018" stroke-width="4" stroke-linejoin="round"/><path d="M40 58 q2 16 6 0 M84 62 q2 20 7 0 M120 60 q2 13 5 0" fill="#ffd60a" stroke="#141018" stroke-width="3"/></svg>';
    sp.append(el('span', { class: 'sw', text: t.w }), el('b', { class: 'minus', text: '-' + (C.SPLAT_MS / 1000) + 's' }));
    const drops = [];
    if (!ART.reduced()) for (let k = 0; k < 9; k++) { const d = el('i', { class: 'drop' }); drops.push(d); sp.append(d); }
    x = Math.max(76, Math.min(WW - 76, x)); // keep the whole splat on the wall
    sp.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
    $('dWall').append(sp);
    // fling the drops in an arc (transitions, not keyframe variables, so older iPads animate them too)
    requestAnimationFrame(() => requestAnimationFrame(() => drops.forEach((d, k) => {
      const ang = Math.PI * (0.08 + 0.84 * k / 8) + (Math.random() - 0.5) * 0.25, r = 38 + Math.random() * 34;
      d.style.transform = 'translate(' + (Math.cos(ang) * r * 1.4).toFixed(0) + 'px,' + (-Math.sin(ang) * r).toFixed(0) + 'px) scale(' + (0.5 + Math.random() * 0.6).toFixed(2) + ')';
      d.style.opacity = '0';
    })));
    setTimeout(() => sp.remove(), ART.reduced() ? 1400 : 2300);
    ART.SFX.splat(); ART.shake($('dWall')); flashMsg('Splat! "' + t.w + '" hit the floor: -' + (C.SPLAT_MS / 1000) + ' seconds');
    const tm = $('dStTimer'); if (tm) { tm.classList.add('lose'); setTimeout(() => tm.classList.remove('lose'), 600); }
    hud();
  }
  function hit(now) {
    G.safeUntil = now + C.SAFE_MS; G.stunUntil = now + C.STUN_MS;
    const drop = Math.min(2, G.row);
    G.row -= drop;
    ART.flash($('dClimber'), 'hit', 600); ART.shake($('dWall')); ART.SFX.wrong();
    $('dWall').classList.add('hurt'); setTimeout(() => $('dWall').classList.remove('hurt'), 350);
    flashMsg(drop ? 'Bonk! Back ' + drop + ' hold' + (drop === 1 ? '' : 's') : 'Bonk!');
    drawClimber(); checkGrab();
  }
  function checkGrab() {
    if (G.state !== 'play') return;
    const i = G.st.findIndex(t => t.lane === G.lane && Math.abs(t.y - G.row) < C.CATCH_RANGE);
    if (i < 0) return;
    const t = G.st[i]; t.node.remove(); G.st.splice(i, 1);
    forcedWord = t.word;
    G.stars++; ART.sparks($('dClimber'), 10); ART.SFX.correct(0);
    ask();
  }
  function levelUp() {
    G.level++; G.levelRight = 0; G.row = 0; G.erun.level = G.level;
    G.hz.forEach(h => { h.node.remove(); if (h.warn) h.warn.remove(); if (h.trail) h.trail.remove(); }); G.hz = [];
    G.st.forEach(s => s.node.remove()); G.st = []; G.nextHz = 1500; G.nextWord = 600;
    ART.levelUp(G.level); ART.SFX.levelUp(); ART.flash($('dClimber'), 'win', 900);
    say('Level ' + G.level + '! The junk drops faster now.');
    drawGate(); drawClimber(true); hud();
  }

  /* ---------- questions ---------- */
  function ask() {
    G.state = 'question'; G.tries = 0; G.hintLevel = 0; G.gaveHint1 = false;
    G.q = engine.makeQuestion(G.erun); G.qAt = performance.now();
    renderQ();
    $('dQ').classList.remove('hidden');
  }
  function renderQ(extra) {
    extra = extra || {};
    const q = G.q, card = $('dQcard'); card.textContent = '';
    card.append(el('span', { class: 'qtype t-' + q.type, text: TYPE[q.type] || 'WORD STAR' }), A.promptEl(q.prompt));
    const grid = el('div', { class: 'choices' + (q.type !== 'w2d' && q.choices.length === 4 ? ' words' : ''), id: 'dChoices' });
    q.choices.forEach((c, i) => {
      const b = el('button', { class: 'choice' + (q.type === 'w2d' ? '' : ' word'), type: 'button' }, el('span', { class: 'k', text: String(i + 1) }), el('span', { text: c }));
      if (q.disabled && q.disabled.indexOf(c) >= 0) b.disabled = true;
      b.onclick = () => answer(c, b);
      grid.append(b);
    });
    card.append(grid);
    const hintBtn = el('button', { class: 'btn small secondary', id: 'dHint', type: 'button', text: G.hintLevel >= 2 ? '💡 No more hints' : G.hintLevel === 1 ? '💡 Hint 2 (free)' : '💡 Hint (free)' });
    if (G.hintLevel >= 2) hintBtn.disabled = true;
    hintBtn.onclick = () => {
      G.hintLevel = Math.min(2, G.hintLevel + 1); if (G.hintLevel === 1) G.gaveHint1 = true;
      coach('think', '💡 ' + engine.hint(q, G.hintLevel), 'hint', 'DJ SENSEI · HINT ' + G.hintLevel + ' OF 2');
      hintBtn.textContent = G.hintLevel >= 2 ? '💡 No more hints' : '💡 Hint 2 (free)'; hintBtn.disabled = G.hintLevel >= 2;
    };
    card.append(el('div', { class: 'coach' }, el('div', { class: 'sn', id: 'dQsn', 'aria-hidden': 'true' }), el('div', { class: 'bubble', id: 'dBubble', role: 'status' }), hintBtn));
    if (extra.bad) coach('think', extra.bad, 'bad');
    else coach('happy', 'Nice grab! The wall is frozen. ' + A.pick(A.TIPS[q.type] || ['You got this.']));
    if (extra.pulse) hintBtn.classList.add('pulse');
    const first = card.querySelector('.choice:not([disabled])'); if (first) first.focus();
  }
  function coach(mood, text, kind, label) {
    ART.sensei($('dQsn'), mood);
    const b = $('dBubble'); b.className = 'bubble ' + (kind || 'good'); b.textContent = '';
    b.append(el('span', { class: 'who', text: label || 'DJ SENSEI' }), document.createTextNode(text));
  }
  function answer(c, btn) {
    if (G.state !== 'question') return;
    if (performance.now() - G.qAt < C.MIN_READ_MS) { coach('think', '👀 Take a second to read all the choices.', 'hint'); return; }
    const q = G.q;
    G.answered++;
    if (engine.check(q, c)) {
      btn.classList.add('right');
      let pts, boost;
      if (G.tries === 0) {
        G.streak++; G.firstTry++; G.refillRun++; G.bestStreak = Math.max(G.bestStreak, G.streak);
        pts = 10 * G.level + (G.streak >= 2 ? Math.min(25, 5 * (G.streak - 1)) : 0); boost = 2;
        if (G.refillRun >= C.REFILL_EVERY) {
          G.refillRun = 0;
          if (G.hearts < C.HALF_HEARTS) { G.hearts++; setTimeout(() => { ART.banner('+½ HEART!', '#ff2e97'); }, 250); }
        }
        if ([3, 5, 10].indexOf(G.streak) >= 0) ART.banner('ON FIRE x' + G.streak + ' 🔥');
      } else { pts = 5 * G.level; G.streak = 0; G.refillRun = 0; boost = 1; }
      G.score += pts; G.levelRight++;
      ART.SFX.correct(G.streak); ART.sparks(btn, 12); ART.pop('+' + pts, $('dScore').parentNode);
      ART.bump($('dScore').parentNode);
      const cap = G.levelRight >= C.STARS_TO_OPEN ? C.ROWS : C.ROWS - 1;
      G.row = Math.min(cap, G.row + boost);
      setTimeout(() => {
        closeQ(); drawGate(); drawClimber(); ART.flash($('dClimber'), 'win', 600);
        say(G.levelRight >= C.STARS_TO_OPEN ? 'Ledge open! Climb to the top.' : 'Boost! ' + (C.STARS_TO_OPEN - G.levelRight) + ' more to open the ledge.');
        checkGrab();
        if (G.row >= C.ROWS) levelUp();
      }, 550);
      return;
    }
    // wrong
    G.missed[q.word] = (G.missed[q.word] || 0) + 1; G.streak = 0; G.refillRun = 0;
    ART.SFX.wrong(); ART.shake(btn);
    const fb = engine.feedback(q, c);
    if (G.tries === 0) {
      G.tries = 1; q.disabled = [c];
      G.hearts = Math.max(0, G.hearts - 1); hud();
      const hearts = $('dHearts'); ART.bump(hearts);
      if (G.hearts === 0) return reveal('Not quite. ' + fb, true);
      G.hintLevel = Math.max(G.hintLevel, 1);
      const hint = engine.hint(q, G.gaveHint1 ? 2 : 1); if (G.gaveHint1) G.hintLevel = 2;
      renderQ({ bad: 'Not quite (−½ heart). ' + fb + '  💡 ' + hint + ' Try again.', pulse: true });
      G.qAt = performance.now() - C.MIN_READ_MS + 400;
    } else {
      reveal('Not quite. ' + fb, false);
    }
  }
  // Second miss (or hearts gone): show the answer, freeze the clock, then slide to the ledge or end the run.
  function reveal(fbText, outOfHearts) {
    G.state = 'reveal';
    const q = G.q, x = engine.explain(q), card = $('dQcard');
    G.erun.missQueue.push({ w: q.word, due: G.erun.asked + 3 });
    card.textContent = '';
    card.append(el('span', { class: 'qtype t-learn', text: outOfHearts ? 'OUT OF HEARTS' : "LET'S LEARN THIS ONE · CLOCK STOPPED" }));
    const rv = el('div', { class: 'reveal' },
      el('div', {}, el('p', { text: x.line }), el('div', { class: 'ans', text: x.big.toUpperCase() }),
        el('p', {}, el('b', { text: x.word }), document.createTextNode(' means ' + x.def + '.')), el('p', { class: 'ex', text: '"' + x.example + '"' })),
      el('img', { class: 'card-img', src: A.img(x.word), alt: 'Word Power card for ' + x.word }));
    card.append(rv);
    const next = el('button', { class: 'btn lime', id: 'dNext', type: 'button', text: outOfHearts ? 'See my results' : 'Got it, slide to the ledge' });
    next.onclick = () => {
      if (outOfHearts) { closeQ(); return endRun('hearts'); }
      G.row = 0; closeQ(); drawClimber(); drawGate();
      say('Back to the ledge. That word comes back later.');
      G.state = 'play'; G.last = performance.now();
    };
    card.append(el('div', { class: 'coach' }, el('div', { class: 'sn', id: 'dQsn', 'aria-hidden': 'true' }), el('div', { class: 'bubble', id: 'dBubble', role: 'status' }), next));
    coach('sad', fbText + (outOfHearts ? ' That was your last half heart.' : ' No stress: this word comes back later.'), 'bad');
    next.focus();
  }
  function closeQ() {
    $('dQ').classList.add('hidden'); G.q = null;
    if (G.state === 'question') { G.state = 'play'; G.last = performance.now(); }
  }

  /* ---------- pause / end ---------- */
  function pause() {
    if (!G || (G.state !== 'play' && G.state !== 'question')) return;
    G.prev = G.state; G.state = 'paused';
    $('dQ').classList.add('hidden');
    ART.sensei($('dPauseSn'), 'think');
    $('dPauseOv').classList.remove('hidden'); $('dResume').focus();
  }
  function resume() {
    if (!G || G.state !== 'paused') return;
    $('dPauseOv').classList.add('hidden');
    G.state = G.prev || 'play'; G.last = performance.now();
    if (G.state === 'question') { $('dQ').classList.remove('hidden'); G.qAt = performance.now(); }
  }
  async function endRun(why, silent) {
    if (!G || G.state === 'over') return;
    G.state = 'over'; cancelAnimationFrame(G.raf);
    $('dQ').classList.add('hidden'); $('dPauseOv').classList.add('hidden');
    if (silent) return;
    let r = { newBest: false, best: me ? me.dashBest || 0 : 0, rank: null };
    try { const x = await A.call('/api/dash/finish', { runId: G.runId, score: G.score, level: G.level, streak: G.bestStreak }); if (x.ok) r = x.data; } catch (e) {}
    if (me) { me.dashBest = r.best; if (r.newBest) me.dashLevel = G.level; }
    ART.clearFx();
    $('drWhy').textContent = why === 'hearts' ? 'OUT OF HEARTS' : why === 'quit' ? 'RUN ENDED' : 'TIME IS UP!';
    $('drScore').textContent = G.score;
    $('drNew').classList.toggle('hidden', !r.newBest);
    $('drBest').textContent = 'Your Wall Dash best: ' + r.best + ' points' + (r.rank ? ' · #' + r.rank + ' on the Wall Dash board' : '');
    $('drLevel').textContent = G.level; $('drStars').textContent = G.stars;
    $('drAcc').textContent = (G.stars ? Math.round(100 * G.firstTry / G.stars) : 0) + '%';
    const ul = $('drPractice'); ul.textContent = '';
    Object.keys(G.missed).slice(0, 6).forEach(wd => {
      const w = engine.byWord[wd];
      ul.append(el('li', {}, el('img', { src: A.img(wd), alt: '' }), el('div', {}, el('b', { text: wd.toUpperCase() }), el('span', { text: w.def }))));
    });
    $('drPracticeWrap').classList.toggle('hidden', !ul.children.length);
    if (window.WCAround) WCAround.render($('drAround'), 'dash', A.call, me && me.games);
    ART.you($('drYou'), r.newBest ? 'win' : 'idle');
    A.show('scrDashResults'); $('drAgain').focus();
  }

  window.WCDash = { onReady, start, pickedDash: () => picked === 'dash' && unlocked(), _state: () => G, _C: C };
})();
