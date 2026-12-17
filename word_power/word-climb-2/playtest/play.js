'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const PT = !!window.WC_PLAYTEST; // playtest edition (no server)
  const S = { token: sessionStorage.getItem('wc_token') || '', code: '', q: null, state: null, busy: false, timerAt: 0, remaining: 0, tick: null, ended: false, slots: [] };
  const TYPE_NAME = { w2d: 'MEANING', d2w: 'MEANING', blank: 'FILL THE BLANK', same: 'SAME ENERGY', opposite: 'FLIP IT', unscramble: 'UNSCRAMBLE' };
  const TIPS = {
    w2d: ['Read every meaning before you pick.', 'Which meaning fits the word?', 'Think of the word in a sentence.'],
    d2w: ['Match the meaning to the word.', 'Say each word in your head with that meaning.'],
    blank: ['Read the sentence with each word in the blank.', 'Which word makes the sentence make sense?'],
    same: ['Find the word with the same meaning.', 'Same energy: a word that means the same thing.'],
    opposite: ['Flip it! Find the word that means the opposite.', 'Opposite means the reverse meaning.'],
    unscramble: ['Tap the tiles in order, or type the word.', 'Use the meaning to work out the word.'],
  };
  const boardUrl = () => PT ? 'board.html' : '/board?c=' + encodeURIComponent(S.code || localStorage.getItem('wc2_code') || '');
  const img = w => 'wp/' + w + '.webp';

  async function call(path, body = {}) {
    const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ token: S.token }, body)) });
    let data = {};
    try { data = await r.json(); } catch (e) {}
    if (r.status === 401 && data.error === 'signin') { signOut('Please sign in again.'); throw new Error('signin'); }
    return { ok: r.ok, status: r.status, data };
  }
  function show(id) {
    Array.prototype.forEach.call(document.querySelectorAll('section[id^="scr"]'), s => s.classList.toggle('hidden', s.id !== id));
  }
  function el(tag, attrs = {}, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
    }
    kids.forEach(k => k && e.append(k));
    return e;
  }
  const pick = a => a[Math.floor(Math.random() * a.length)];
  // prompt text with the headword highlighted like the book
  function promptEl(text) {
    const p = el('p', { class: 'prompt', 'data-raw': text });
    const m = text.match(/^(.*?)"([^"]+)"(.*)$/);
    if (m && !m[2].includes(' ')) { p.append(m[1], el('span', { class: 'hw', text: m[2].toUpperCase() }), m[3]); }
    else p.textContent = text;
    return p;
  }

  /* ---------- sign in ---------- */
  const params = new URLSearchParams(location.search);
  $('inCode').value = (PT ? 'PLAY' : (params.get('c') || localStorage.getItem('wc2_code') || '')).toUpperCase();
  $('inFirst').value = localStorage.getItem('wc2_first') || '';
  $('inInitial').value = localStorage.getItem('wc2_initial') || '';
  let pendingNew = false;

  // collage of the book's word cards on the sign-in screen
  (() => {
    const words = ['vivid', 'fragile', 'reveal', 'humble', 'unique', 'crucial'];
    const spots = [[2, 20, -12], [24, 2, -4], [46, 16, 6], [68, 0, 12], [12, 120, 8], [56, 118, -8]];
    words.forEach((w, i) => {
      const [x, y, r] = spots[i];
      const im = el('img', { src: img(w), alt: '', loading: 'lazy' });
      Object.assign(im.style, { left: x + '%', top: y + 'px', transform: `rotate(${r}deg)`, zIndex: String(i) });
      $('collage').append(im);
    });
  })();

  async function doSignin(newPlayer) {
    $('signinErr').textContent = '';
    const body = { code: $('inCode').value.trim(), first: $('inFirst').value, initial: $('inInitial').value, pin: $('inPin').value, newPlayer };
    $('btnSignin').disabled = true;
    try {
      const r = await fetch('/api/join', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json();
      if (d.needConfirm) {
        pendingNew = true;
        $('confirmName').textContent = d.name;
        $('confirmNew').classList.remove('hidden');
        $('btnSignin').classList.add('hidden');
        return;
      }
      if (!r.ok) { $('signinErr').textContent = d.error || 'Could not sign in.'; return; }
      S.token = d.token; S.code = body.code.toUpperCase();
      sessionStorage.setItem('wc_token', d.token);
      localStorage.setItem('wc2_code', S.code);
      localStorage.setItem('wc2_first', body.first.trim());
      localStorage.setItem('wc2_initial', body.initial.trim());
      $('inPin').value = '';
      ready(d);
    } catch (e) {
      $('signinErr').textContent = 'Cannot reach Word Climb. Check you are on the school Wi-Fi.';
    } finally { $('btnSignin').disabled = false; }
  }
  $('signinForm').addEventListener('submit', e => { e.preventDefault(); doSignin(false); });
  $('btnYesNew').onclick = () => { $('confirmNew').classList.add('hidden'); $('btnSignin').classList.remove('hidden'); doSignin(true); };
  $('btnNoNew').onclick = () => { pendingNew = false; $('confirmNew').classList.add('hidden'); $('btnSignin').classList.remove('hidden'); $('inFirst').focus(); };
  ['inCode', 'inFirst', 'inInitial'].forEach(i => $(i).addEventListener('input', () => {
    if (pendingNew) { pendingNew = false; $('confirmNew').classList.add('hidden'); $('btnSignin').classList.remove('hidden'); }
  }));

  function signOut(msg) {
    S.token = ''; sessionStorage.removeItem('wc_token');
    clearInterval(S.tick);
    show('scrSignin');
    $('signinErr').textContent = msg || '';
  }
  $('btnSignout').onclick = () => { localStorage.removeItem('wc2_first'); localStorage.removeItem('wc2_initial'); $('inFirst').value = ''; $('inInitial').value = ''; signOut(); };

  function ready(d) {
    $('rdName').textContent = d.name; $('gName').textContent = d.name;
    S.bestLevel = d.best ? (d.bestLevel || 0) : 0; S.games = d.games;
    $('rdClass').textContent = d.className || '';
    $('rdBest').textContent = d.best ? `Your best so far: ${d.best} points. Can you beat it?` : 'No score yet. Your first run sets your best.';
    $('rdMin').textContent = String(d.minutes).replace('.5', '½');
    $('lnkBoard').href = boardUrl(); $('lnkBoard2').href = boardUrl();
    WCArt.sensei($('readySensei'), 'happy');
    WCArt.you($('readyYou'), 'idle');
    $('readySay').textContent = d.best ? `Welcome back, ${d.name}! Let's beat ${d.best}.` : "Yo! I'm DJ Sensei. Climb the wall one word at a time.";
    show('scrReady');
    $('btnStart').focus();
    if (window.WCDash) window.WCDash.onReady(d);
  }

  /* ---------- timer + stats ---------- */
  function syncState(st) {
    if (!st) return;
    S.state = st;
    S.remaining = st.remainingMs; S.timerAt = performance.now();
    WCArt.countUp($('gScore'), st.score); $('gLevel').textContent = st.level; $('gStreak').textContent = st.streak;
    $('stStreak').classList.toggle('hot', st.streak >= 3);
    WCArt.drawWall($('wall'), st, S.bestLevel);
    renderTime();
  }
  function remainingNow() {
    if (S.frozen) return S.remaining;
    return Math.max(0, S.remaining - (performance.now() - S.timerAt));
  }
  function renderTime() {
    const ms = remainingNow(), s = Math.ceil(ms / 1000);
    $('gTime').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    $('stTimer').classList.toggle('low', s <= 30);
    if (ms <= 0 && !S.ended && !S.frozen) endRun(false);
  }
  function freezeClock(on) {
    if (on && !S.frozen) { S.remaining = remainingNow(); S.frozen = true; }
    else if (!on && S.frozen) { S.frozen = false; S.timerAt = performance.now(); }
  }

  /* ---------- DJ Sensei coach ---------- */
  function coach(mood, text, kind, label) {
    const sn = $('coachSn'), b = $('bubble');
    if (!sn || !b) return;
    WCArt.sensei(sn, mood);
    b.className = 'bubble' + (kind ? ' ' + kind : '');
    b.textContent = '';
    b.append(el('span', { class: 'who', text: label || 'DJ SENSEI' }), document.createTextNode(text));
  }

  /* ---------- questions ---------- */
  function renderQuestion(q, extra = {}) {
    S.q = q; S.slots = [];
    const card = $('qcard');
    card.textContent = '';
    card.append(el('div', { class: 'qtype t-' + q.type, text: (TYPE_NAME[q.type] || '') + (q.tries ? ' · SECOND TRY' : '') }));
    card.append(promptEl(q.prompt));
    if (q.sentence) card.append(el('div', { class: 'sentence', text: q.sentence }));
    if (q.clue) card.append(el('div', { class: 'clue', text: q.clue }));
    if (q.choices) {
      const wordy = q.type !== 'w2d';
      const grid = el('div', { class: 'choices' + (wordy && q.choices.length === 4 ? ' words' : ''), id: 'choices' });
      q.choices.forEach((c, i) => {
        const b = el('button', { class: 'choice' + (wordy ? ' word' : '') + (c.length > 44 ? ' long' : ''), type: 'button' }, el('span', { class: 'k', text: String(i + 1) }), el('span', { text: c }));
        if (q.disabled && q.disabled.includes(c)) b.disabled = true;
        b.onclick = () => answer(c, b);
        grid.append(b);
      });
      card.append(grid);
    } else {
      const slots = el('div', { class: 'slots', id: 'slots' });
      const tiles = el('div', { class: 'tiles', id: 'tiles' });
      q.letters.forEach((L, i) => {
        slots.append(el('button', { class: 'slot', type: 'button', 'data-i': i, 'aria-label': 'empty' }));
        tiles.append(el('button', { class: 'tile', type: 'button', 'data-t': i, text: L, 'aria-label': 'letter ' + L }));
      });
      card.append(slots, tiles);
      const row = el('div', { class: 'actions' });
      const input = el('input', { class: 'typein', id: 'typein', placeholder: 'or type the word here', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Type the word' });
      row.append(input, el('button', { class: 'btn small', type: 'button', id: 'btnCheck', text: 'Check', onclick: e => submitWord(e.currentTarget) }),
        el('button', { class: 'btn small secondary', type: 'button', text: 'Clear', onclick: clearTiles }));
      card.append(row);
      tiles.addEventListener('click', e => { const t = e.target.closest('.tile'); if (t && !t.classList.contains('used')) placeTile(+t.dataset.t); });
      slots.addEventListener('click', e => { const s = e.target.closest('.slot.filled'); if (s) removeSlot(+s.dataset.i); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitWord($('btnCheck')); } });
    }
    const coachRow = el('div', { class: 'coach' }, el('div', { class: 'sn', id: 'coachSn', 'aria-hidden': 'true' }), el('div', { class: 'bubble', id: 'bubble', role: 'status' }),
      el('button', { class: 'btn small secondary', type: 'button', id: 'btnHint', text: (q.hintLevel || 0) >= 1 ? '💡 Hint 2 (free)' : '💡 Hint (free)', onclick: getHint }));
    S.hintLevel = extra.hintLevel || 0;
    card.append(coachRow);
    if (extra.feedback) {
      coach('think', 'Not quite. ' + extra.feedback + (extra.hint ? '  💡 ' + extra.hint : ''), 'bad');
      setHintBtn(extra.hintLevel || 1);
      const hb = $('btnHint'); if (hb && !hb.disabled && !WCArt.reduced()) hb.classList.add('pulse');
    }
    else if (extra.say) coach(extra.mood || 'happy', extra.say, extra.kind || 'good');
    else coach('happy', pick(TIPS[q.type] || ['You got this.']));
    const first = card.querySelector('.choice:not([disabled]), #typein');
    if (first) first.focus({ preventScroll: true });
  }
  function placeTile(t) {
    const q = S.q; if (S.slots.length >= q.letters.length) return;
    S.slots.push(t);
    document.querySelector(`.tile[data-t="${t}"]`).classList.add('used');
    const s = document.querySelector(`.slot[data-i="${S.slots.length - 1}"]`);
    s.textContent = q.letters[t]; s.classList.add('filled'); s.setAttribute('aria-label', q.letters[t]);
    $('typein').value = S.slots.map(i => q.letters[i]).join('').toLowerCase();
  }
  function removeSlot(i) {
    const q = S.q; const removed = S.slots.splice(i);
    removed.forEach(t => document.querySelector(`.tile[data-t="${t}"]`).classList.remove('used'));
    document.querySelectorAll('.slot').forEach((s, k) => { if (k >= i) { s.textContent = ''; s.classList.remove('filled'); s.setAttribute('aria-label', 'empty'); } });
    $('typein').value = S.slots.map(k => q.letters[k]).join('').toLowerCase();
  }
  function clearTiles() { if (S.slots.length) removeSlot(0); $('typein').value = ''; $('typein').focus(); }
  function submitWord(btn) {
    const v = $('typein').value.trim();
    if (!v) { $('typein').focus(); return; }
    answer(v, btn || $('btnCheck'));
  }
  function setHintBtn(level) {
    const b = $('btnHint'); if (!b) return;
    if (level >= 2) { b.textContent = '💡 Hints used'; b.disabled = true; }
    else if (level === 1) b.textContent = '💡 Hint 2 (free)';
  }
  async function getHint() {
    WCArt.SFX.click();
    const r = await call('/api/run/hint');
    if (r.ok) { S.hintLevel = r.data.hintLevel; coach('think', '💡 ' + r.data.hint, 'hint', 'DJ SENSEI · HINT ' + r.data.hintLevel + ' OF 2'); setHintBtn(r.data.hintLevel); }
  }

  async function startRun() {
    S.ended = false; S.frozen = false;
    const r = await call('/api/run/start');
    if (!r.ok) return;
    show('scrGame');
    $('pauseOv').classList.add('hidden');
    syncState(r.data.state);
    renderQuestion(r.data.question, { say: "Let's climb! " + pick(TIPS[r.data.question.type]), kind: '' });
    clearInterval(S.tick);
    S.tick = setInterval(renderTime, 250);
  }

  async function answer(a, btn) {
    if (S.busy || S.ended) return;
    S.busy = true;
    try {
      const r = await call('/api/run/answer', { answer: a });
      const d = r.data;
      if (d.over) return showResults(d.summary);
      if (!r.ok) {
        if (d.error === 'norun') return endRun(false);
        if (d.error === 'slow') coach('think', '👀 ' + d.message, 'hint');
        return;
      }
      const prevStreak = S.state ? S.state.streak : 0;
      syncState(d.state);
      const wall = $('wall');
      if (d.result === 'correct') {
        if (btn) btn.classList.add('right');
        WCArt.SFX.correct(d.state.streak);
        WCArt.sparks(btn);
        WCArt.pop('+' + d.points + (d.bonus ? ' 🔥' : ''), $('stScore'), d.bonus ? '#ff2e97' : '#9dff3b');
        WCArt.bump($('stScore'));
        if (d.state.streak > prevStreak && d.state.streak >= 2) WCArt.bump($('stStreak'));
        let say = pick(['Nice!', 'Clean!', 'Fresh!', 'That\'s it!', 'Word up!']) + ` ${d.explain.word} means ${d.explain.def}.`;
        let mood = 'happy';
        if (d.levelUp) {
          WCArt.levelUp(d.levelUp); WCArt.SFX.levelUp();
          WCArt.flash(wall._climber || wall, 'win', 1400);
          say = `Level ${d.levelUp}! The words get trickier now.`; mood = 'wow';
        } else {
          WCArt.flash(wall._climber || wall, 'win', 500);
          if (d.state.streak >= 3) { say = `${d.state.streak} in a row! Streak bonus +${d.bonus}.`; mood = 'wow'; }
          if ([3, 5, 10].indexOf(d.state.streak) >= 0 || (d.state.streak > 10 && d.state.streak % 5 === 0)) WCArt.banner('ON FIRE x' + d.state.streak + ' 🔥');
        }
        renderQuestion(d.question, { say, mood });
      } else if (d.result === 'retry') {
        WCArt.SFX.wrong();
        WCArt.shake(btn);
        WCArt.flash(wall._climber || wall, 'hit', 650);
        renderQuestion(d.question, { feedback: d.feedback, hint: d.hint, hintLevel: d.hintLevel });
      } else if (d.result === 'reveal') {
        WCArt.SFX.wrong();
        WCArt.flash(wall._climber || wall, 'lose', 1200);
        freezeClock(true);
        showReveal(d);
      }
    } finally { S.busy = false; }
  }

  function showReveal(d) {
    const card = $('qcard'); const x = d.explain;
    card.textContent = '';
    card.append(el('div', { class: 'qtype t-learn', text: "LET'S LEARN THIS ONE · CLOCK STOPPED" }));
    card.append(el('div', { class: 'reveal' },
      el('div', {},
        el('div', { text: x.line }),
        el('div', { class: 'ans', text: x.big.toUpperCase() }),
        el('div', {}, el('b', { text: x.word }), document.createTextNode(' means ' + x.def + '.')),
        el('div', { class: 'ex', text: '"' + x.example + '"' })),
      el('img', { class: 'card-img', src: img(x.word), alt: 'Word Power card for ' + x.word })));
    const next = el('button', { class: 'btn lime', type: 'button', text: 'Got it, next word', onclick: async () => {
      next.disabled = true;
      const r = await call('/api/run/next');
      if (!r.ok) return endRun(false);
      freezeClock(false); syncState(r.data.state); renderQuestion(r.data.question);
    } });
    card.append(el('div', { class: 'coach' }, el('div', { class: 'sn', id: 'coachSn', 'aria-hidden': 'true' }), el('div', { class: 'bubble', id: 'bubble', role: 'status' }), next));
    coach('sad', 'Not quite. ' + d.feedback + ' No stress: this word comes back later in your climb.', 'bad');
    next.focus();
  }

  async function pause() {
    if (S.ended || !$('pauseOv').classList.contains('hidden')) return;
    const r = await call('/api/run/pause');
    if (!r.ok) return;
    freezeClock(true);
    syncState(r.data.state);
    WCArt.sensei($('pauseSensei'), 'think');
    $('pauseOv').classList.remove('hidden');
    $('qcard').style.visibility = 'hidden';
    $('btnResume').focus();
  }
  async function resume() {
    const r = await call('/api/run/resume');
    if (!r.ok) return endRun(false);
    $('pauseOv').classList.add('hidden');
    $('qcard').style.visibility = '';
    if (r.data.question) { freezeClock(false); syncState(r.data.state); renderQuestion(r.data.question, { say: 'Welcome back. Same question, fresh eyes.' }); }
  }
  function drawMute() { const m = WCArt.SFX.muted; $('btnMute').textContent = m ? '🔇' : '🔊'; $('btnMute').setAttribute('aria-label', m ? 'Sound off. Turn sound on' : 'Sound on. Turn sound off'); }
  $('btnMute').onclick = () => { WCArt.SFX.setMuted(!WCArt.SFX.muted); drawMute(); WCArt.SFX.click(); };
  drawMute();
  $('btnPause').onclick = pause;
  $('btnRestart').onclick = () => { if (S.ended) return; S.ended = true; clearInterval(S.tick); call('/api/run/end', { quit: true }).then(() => startRun()); };
  $('btnResume').onclick = resume;
  $('btnQuit').onclick = () => endRun(true);

  async function endRun(quit) {
    if (S.ended) return;
    S.ended = true; clearInterval(S.tick);
    const r = await call('/api/run/end', { quit });
    if (r.status === 409) { S.ended = false; S.tick = setInterval(renderTime, 250); return; }
    showResults(r.data.summary);
  }

  function showResults(sum) {
    S.ended = true; clearInterval(S.tick);
    WCArt.clearFx();
    $('qcard').style.visibility = '';
    if (!sum) { show('scrReady'); return; }
    $('resWhy').textContent = sum.ended === 'quit' ? 'RUN ENDED' : 'TIME IS UP!';
    $('resScore').textContent = sum.score;
    $('resNew').classList.toggle('hidden', !sum.newBest);
    if (sum.newBest && sum.level) S.bestLevel = sum.level;
    $('resBest').textContent = sum.boardWasReset ? 'Your teacher reset the board during this run, so this score was not saved.'
      : `Your best: ${sum.best} points` + (sum.rank ? ` · #${sum.rank} on the board` : '');
    $('resLevel').textContent = sum.level;
    $('resAcc').textContent = sum.accuracy + '%';
    $('resStreak').textContent = sum.bestStreak;
    const ul = $('resPractice'); ul.textContent = '';
    sum.practice.forEach(p => ul.append(el('li', {}, el('img', { src: img(p.w), alt: '' }), el('div', {}, el('b', { text: p.w.toUpperCase() }), el('span', { text: p.def })))));
    $('resPracticeWrap').classList.toggle('hidden', !sum.practice.length);
    WCArt.you($('resYou'), sum.newBest ? 'win' : 'idle');
    if (window.WCAround && !sum.boardWasReset) WCAround.render($('resAround'), 'classic', call, S.games); else if ($('resAround')) $('resAround').textContent = '';
    show('scrResults');
    $('btnAgain').focus();
  }
  $('btnStart').onclick = () => (window.WCDash && window.WCDash.pickedDash()) ? window.WCDash.start() : startRun();
  $('btnAgain').onclick = startRun;
  // shared helpers for add-on modes (Wall Dash, playtest edition)
  window.WCApp = { show, call, el, promptEl, img, pick, TIPS, boardUrl, startClassic: startRun,
    backToReady: async () => { try { const r = await call('/api/me'); if (r.ok) return ready(r.data); } catch (e) {} show('scrReady'); } };

  document.addEventListener('keydown', e => {
    if ($('scrGame').classList.contains('hidden') || e.target.id === 'typein') return;
    if (!$('pauseOv').classList.contains('hidden')) return;
    if (/^[1-4]$/.test(e.key) && S.q && S.q.choices) {
      const b = document.querySelectorAll('.choice')[+e.key - 1];
      if (b && !b.disabled) b.click();
    } else if (S.q && !S.q.choices && /^[a-z]$/i.test(e.key)) {
      const L = e.key.toUpperCase();
      const t = Array.from(document.querySelectorAll('.tile:not(.used)')).find(x => x.textContent === L);
      if (t) t.click();
    } else if (S.q && !S.q.choices && e.key === 'Backspace' && S.slots.length) {
      e.preventDefault(); removeSlot(S.slots.length - 1);
    } else if (S.q && !S.q.choices && e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      submitWord();
    }
  });

  /* ---------- resume a session after reload ---------- */
  (async () => {
    if (!S.token) return show('scrSignin');
    try {
      const r = await call('/api/me');
      if (r.ok) { S.code = localStorage.getItem('wc2_code') || ''; ready(r.data); }
    } catch (e) { show('scrSignin'); }
  })();
})();
