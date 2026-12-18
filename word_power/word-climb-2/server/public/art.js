'use strict';
// Word Climb art + effects. Characters reuse Word Power's own code-drawn art:
// the Opposites Battle cast ("You") and DJ Sensei. Effects are event driven, bounded and cleaned up;
// with reduced motion they are replaced by still versions that keep the message.
const WCArt = (() => {
  const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cssDone = false;
  function injectCSS() {
    if (cssDone) return; cssDone = true;
    const st = document.createElement('style');
    st.textContent = (typeof CAST !== 'undefined' ? CAST.CSS : '') + '\n' + (typeof SENSEI_CSS !== 'undefined' ? SENSEI_CSS : '');
    document.head.append(st);
  }
  function sensei(el, mood) {
    injectCSS();
    if (el.dataset.mood === mood) return;
    el.dataset.mood = mood;
    el.innerHTML = senseiSVG(mood); // our own static art string
  }
  function you(el, state) {
    injectCSS();
    if (!el.querySelector('svg')) { el.classList.add('castbox'); el.style.setProperty('--beat', '.6s'); el.innerHTML = CAST.svg('you'); }
    el.dataset.st = state || 'idle';
  }
  const timers = new WeakMap();
  function flash(el, state, ms, back = 'idle') {
    you(el, state);
    clearTimeout(timers.get(el));
    timers.set(el, setTimeout(() => you(el, back), ms));
  }

  /* ---------- the climbing wall ---------- */
  const TAGS = [['VIVID', '#ff2e97', 12, 30], ['UNIQUE!', '#18c8ff', 58, 52], ['HUMBLE', '#9dff3b', 20, 66], ['REVEAL', '#ffd60a', 50, 18], ['CRUCIAL', '#ff8a1f', 8, 44]];
  function buildWall(wall) {
    wall.textContent = '';
    TAGS.forEach(([t, c, x, y]) => {
      const s = document.createElement('div'); s.className = 'tag'; s.textContent = t;
      Object.assign(s.style, { left: x + '%', top: y + '%', color: c, fontSize: '26px' }); wall.append(s);
    });
    const mk = (cls, css) => { const d = document.createElement('div'); d.className = cls; Object.assign(d.style, css); wall.append(d); return d; };
    wall._bottom = mk('ledge', { bottom: '9%' });
    wall._top = mk('ledge', { bottom: '84%' });
    wall._lb = mk('ledge-label stk', { bottom: 'calc(9% - 30px)', background: '#9dff3b', fontSize: '12px' });
    wall._lt = mk('ledge-label stk', { bottom: 'calc(84% + 22px)', background: '#ffd60a', fontSize: '12px' });
    wall._holds = [1, 2, 3, 4].map(i => mk('hold', { bottom: (9 + i * 15) + '%', left: (i % 2 ? 34 : 66) + '%' }));
    wall._climber = mk('climber', {});
    wall._togo = mk('togo', {});
    wall._ghost = mk('ghost', {}); wall._ghostTxt = document.createElement('span'); wall._ghost.append(wall._ghostTxt);
    you(wall._climber, 'idle');
  }
  function drawWall(wall, st, bestLevel) {
    if (!wall._climber) buildWall(wall);
    // "Your best" marker: the level reached in the player's best-scoring run
    const g = wall._ghost, bl = bestLevel || 0;
    g.className = 'ghost ' + (!bl ? 'hidden' : st.level < bl ? 'above' : st.level === bl ? 'here' : 'past');
    wall._ghostTxt.textContent = !bl ? '' : st.level < bl ? 'YOUR BEST: LEVEL ' + bl + ' \u2191' : st.level === bl ? 'YOUR BEST' : 'PAST YOUR BEST!';
    const done = 5 - st.toNext;
    wall._lb.textContent = 'LEVEL ' + st.level;
    wall._lt.textContent = 'LEVEL ' + (st.level + 1);
    wall._holds.forEach((h, i) => h.classList.toggle('done', i < done));
    const pos = done === 0 ? { b: 9, l: 50 } : { b: 9 + done * 15, l: done % 2 ? 34 : 66 };
    const newLevel = wall._lvl !== undefined && wall._lvl !== st.level;
    wall._lvl = st.level;
    if (newLevel) { wall._climber.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { wall._climber.style.transition = ''; })); }
    wall._climber.style.bottom = `calc(${pos.b}% + 6px)`;
    wall._climber.style.left = pos.l + '%';
    wall._togo.textContent = st.toNext + ' TO GO';
  }

  /* ---------- effects ---------- */
  const COLORS = ['#ff2e97', '#9dff3b', '#18c8ff', '#ffd60a', '#ff8a1f'];
  function layer() {
    let l = document.getElementById('fxLayer');
    if (!l) { l = document.createElement('div'); l.id = 'fxLayer'; l.className = 'fx-layer'; document.body.append(l); }
    return l;
  }
  function sparks(fromEl, n = 12) {
    if (reduced() || !fromEl) return;
    const r = fromEl.getBoundingClientRect(), L = layer();
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span'); s.className = 'spark';
      const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = 60 + Math.random() * 60;
      s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px';
      s.style.background = COLORS[i % COLORS.length];
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px'); s.style.setProperty('--r', (Math.random() * 360) + 'deg');
      L.append(s); setTimeout(() => s.remove(), 750);
    }
  }
  function pop(text, nearEl, color = '#9dff3b') {
    const r = nearEl.getBoundingClientRect();
    const p = document.createElement('div'); p.className = 'pop stk'; p.textContent = text; p.style.background = color;
    p.style.left = (r.left + r.width / 2) + 'px'; p.style.top = (r.bottom + 30) + 'px';
    document.body.append(p); setTimeout(() => p.remove(), reduced() ? 700 : 950);
  }
  function shake(el) { if (reduced() || !el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 450); }
  function bump(el) { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  function levelUp(n) {
    const fx = document.createElement('div'); fx.className = 'levelup';
    const lv = document.createElement('div'); lv.className = 'lv'; lv.textContent = 'Level ' + n + '!';
    const sm = document.createElement('small'); sm.textContent = 'harder words ahead'; lv.append(sm); fx.append(lv);
    document.body.append(fx); setTimeout(() => fx.remove(), reduced() ? 1200 : 1650);
    if (reduced()) return;
    const L = layer();
    for (let i = 0; i < 30; i++) {
      const c = document.createElement('span'); c.className = 'confetti';
      c.style.left = (Math.random() * 100) + 'vw'; c.style.background = COLORS[i % COLORS.length];
      c.style.animationDelay = (Math.random() * 250) + 'ms';
      c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      L.append(c); setTimeout(() => c.remove(), 1900);
    }
  }
  function clearFx() { document.querySelectorAll('.levelup,.pop').forEach(x => x.remove()); const l = document.getElementById('fxLayer'); if (l) l.textContent = ''; }

  /* ---------- sound: synthesized with Web Audio, no files; starts after the first tap ---------- */
  const SFX = (() => {
    let ctx = null, master = null;
    let muted = false;
    try { muted = localStorage.getItem('wc2_muted') === '1'; } catch (e) {}
    function ensure() {
      if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return ctx; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.3; master.connect(ctx.destination);
      return ctx;
    }
    function tone(freq, start, dur, type, vol) {
      const c = ensure(); if (!c || muted) return;
      const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + start;
      o.type = type || 'triangle'; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.6, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
    }
    return {
      unlock: ensure,
      click() { tone(880, 0, 0.05, 'sine', 0.25); },
      correct(step) { const k = Math.pow(2, Math.min(step || 0, 8) / 12); tone(523 * k, 0, 0.12); tone(784 * k, 0.09, 0.18); },
      wrong() { tone(200, 0, 0.22, 'sine', 0.5); },
      splat() { // wet thud: falling pitch plus a short filtered noise burst
        const c = ensure(); if (!c || muted) return;
        const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(70, t + 0.18);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.7, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.25);
        const n = Math.floor(c.sampleRate * 0.16), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
        const src = c.createBufferSource(), f = c.createBiquadFilter(), g2 = c.createGain();
        src.buffer = buf; f.type = 'lowpass'; f.frequency.value = 900; g2.gain.value = 0.5;
        src.connect(f); f.connect(g2); g2.connect(master); src.start(t);
      },
      levelUp() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.22)); },
      get muted() { return muted; },
      setMuted(m) { muted = !!m; try { localStorage.setItem('wc2_muted', muted ? '1' : '0'); } catch (e) {} },
    };
  })();
  document.addEventListener('pointerdown', () => SFX.unlock(), { once: true });
  document.addEventListener('touchstart', () => SFX.unlock(), { once: true });

  function banner(text, color) {
    const b = document.createElement('div'); b.className = 'streak-banner stk'; b.textContent = text; b.style.background = color || '#ff2e97';
    document.body.append(b); setTimeout(() => b.remove(), reduced() ? 1200 : 1300);
  }
  // score counts up instead of jumping
  function countUp(el, to) {
    const from = parseInt(el.textContent, 10) || 0;
    if (reduced() || to <= from) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 450;
    const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  return { injectCSS, sensei, you, flash, drawWall, sparks, pop, shake, bump, levelUp, clearFx, reduced, SFX, banner, countUp };
})();
