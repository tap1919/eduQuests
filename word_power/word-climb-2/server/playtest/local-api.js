'use strict';
// PLAYTEST EDITION: stands in for the classroom server inside this browser.
// Same game rules as server.js; players and best scores are kept in this browser's localStorage.
(() => {
  const { Engine, CORRECT_PER_LEVEL } = window.WC_GAME;
  const engine = new Engine(window.WC_WORDS);
  const CODE = 'PLAY';
  const RUN_MS = 5 * 60 * 1000, MIN_READ_MS = 1200;
  const EXTRA = { standard: 1, 'extra-50': 1.5, 'extra-100': 2 };
  const KEY = 'wc2_playtest_db_v1';

  const loadDb = () => {
    try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.players) return d; } catch (e) {}
    return { players: {} };
  };
  let db = loadDb();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  window.WC_PLAYTEST = {
    board: () => { db = loadDb(); return boardFor(); },
    reset() { db = { players: {} }; save(); runs.clear(); },
    players: () => { db = loadDb(); return Object.keys(db.players).length; },
    dashBoard: () => { db = loadDb(); return dashBoardFor(); },
    getCalm: () => { db = loadDb(); return db.calm || 'normal'; },
    setCalm(mode) { db = loadDb(); db.calm = ['normal', 'slow', 'off'].includes(mode) ? mode : 'normal'; save(); },
    setTime(minutes) { db = loadDb(); const k = minutes === 10 ? 'extra-100' : minutes === 7.5 ? 'extra-50' : 'standard'; Object.values(db.players).forEach(p => { p.time = k; }); save(); },
  };

  async function hashPin(pin, salt) {
    if (!(window.crypto && crypto.subtle)) { let h = 5381; const t = salt + ':' + pin; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return 'd' + (h >>> 0).toString(16); }
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ':' + pin));
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
  }
  const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(9)), b => (b < 16 ? '0' : '') + b.toString(16)).join('');
  const cleanFirst = s => { s = String(s || '').replace(/[^A-Za-z\u00C0-\u024F' -]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20); return s ? s[0].toUpperCase() + s.slice(1) : ''; };
  const cleanInitial = s => { const m = String(s || '').match(/[A-Za-z\u00C0-\u024F]/); return m ? m[0].toUpperCase() : ''; };
  const displayName = p => `${p.first} ${p.initial}.`;
  const nameKey = (f, i) => (f + '|' + i).toLowerCase();

  const sessions = new Map(), runs = new Map(), lastSummary = new Map();
  const remaining = (run, now = Date.now()) => Math.max(0, run.endsAt + (run.pausedAt ? now - run.pausedAt : 0) - now);
  const freeze = run => { if (!run.pausedAt) run.pausedAt = Date.now(); };
  const unfreeze = run => { if (run.pausedAt) { run.endsAt += Date.now() - run.pausedAt; run.pausedAt = null; } };
  const runState = run => ({ score: run.score, level: run.level, streak: run.streak, remainingMs: remaining(run), paused: !!run.pausedAt && !run.reviewing, toNext: CORRECT_PER_LEVEL - run.levelCorrect, totalMs: run.totalMs });

  function boardFor() {
    return Object.entries(db.players).filter(([, p]) => (p.best || 0) > 0)
      .map(([pid, p]) => ({ pid, name: displayName(p), best: p.best, level: p.bestLevel || 1, at: p.bestAt }))
      .sort((a, b) => b.best - a.best || String(a.at).localeCompare(String(b.at)));
  }
  function dashBoardFor() {
    return Object.entries(db.players).filter(([, p]) => (p.dashBest || 0) > 0)
      .map(([pid, p]) => ({ pid, name: displayName(p), best: p.dashBest, level: p.dashLevel || 1, at: p.dashAt }))
      .sort((a, b) => b.best - a.best || String(a.at).localeCompare(String(b.at)));
  }
  function finishRun(run, why) {
    if (run.done) return run.summary;
    run.done = true; runs.delete(run.pid);
    const p = db.players[run.pid];
    const summary = {
      score: run.score, level: run.level, correct: run.correct, firstTry: run.correctFirst, answered: run.qDone,
      accuracy: run.qDone ? Math.round(100 * run.correctFirst / run.qDone) : 0, bestStreak: run.bestStreak, ended: why,
      practice: Object.entries(run.missed).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w]) => ({ w, def: engine.byWord[w].def })),
    };
    if (p) {
      p.runs = (p.runs || 0) + 1; p.lastPlayed = new Date().toISOString();
      p.answered = (p.answered || 0) + run.qDone; p.firstTry = (p.firstTry || 0) + run.correctFirst;
      p.missed = p.missed || {}; for (const [w, n] of Object.entries(run.missed)) p.missed[w] = (p.missed[w] || 0) + n;
      const nb = run.score > (p.best || 0);
      if (nb) { p.best = run.score; p.bestLevel = run.level; p.bestAt = p.lastPlayed; }
      summary.newBest = nb && run.score > 0; summary.best = p.best || 0;
      summary.rank = boardFor().findIndex(r => r.pid === run.pid) + 1 || null;
      save();
    }
    run.summary = summary; lastSummary.set(run.pid, summary);
    return summary;
  }
  function session(body) {
    const s = sessions.get(String(body.token || ''));
    if (!s || !db.players[s.pid]) return null;
    return { pid: s.pid, player: db.players[s.pid] };
  }

  const api = {
    async '/api/join'(b) {
      const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code !== CODE) return [404, { error: 'In the playtest edition the class code is PLAY.' }];
      const first = cleanFirst(b.first), initial = cleanInitial(b.initial), pin = String(b.pin || '');
      if (!first || !initial) return [400, { error: 'Type your first name and the first letter of your last name.' }];
      if (!/^\d{4}$/.test(pin)) return [400, { error: 'Your PIN is 4 numbers.' }];
      let pid = Object.keys(db.players).find(k => nameKey(db.players[k].first, db.players[k].initial) === nameKey(first, initial));
      let created = false;
      if (pid) {
        const p = db.players[pid];
        if (await hashPin(pin, p.salt) !== p.pinHash) return [401, { error: `${displayName(p)} is already on this computer and that PIN does not match.` }];
      } else {
        if (!b.newPlayer) return [200, { needConfirm: true, name: `${first} ${initial}.` }];
        pid = rid(); const salt = rid();
        db.players[pid] = { first, initial, salt, pinHash: await hashPin(pin, salt), created: new Date().toISOString(), time: 'standard', best: 0, runs: 0 };
        created = true; save();
      }
      const token = rid(); sessions.set(token, { pid });
      const p = db.players[pid];
      return [200, { token, name: displayName(p), className: 'Playtest', best: p.best || 0, bestLevel: p.bestLevel || 0, runs: p.runs || 0, dashBest: p.dashBest || 0, dashLevel: p.dashLevel || 0, calm: db.calm || 'normal', games: { classic: true, dash: true }, created, minutes: RUN_MS * (EXTRA[p.time] || 1) / 60000 }];
    },
    async '/api/me'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      return [200, { name: displayName(s.player), className: 'Playtest', best: s.player.best || 0, bestLevel: s.player.bestLevel || 0, runs: s.player.runs || 0, dashBest: s.player.dashBest || 0, dashLevel: s.player.dashLevel || 0, calm: db.calm || 'normal', games: { classic: true, dash: true }, minutes: RUN_MS * (EXTRA[s.player.time] || 1) / 60000 }];
    },
    async '/api/run/start'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const old = runs.get(s.pid); if (old && !old.done) finishRun(old, 'restarted');
      const totalMs = Math.round(RUN_MS * (EXTRA[s.player.time] || 1));
      const run = { pid: s.pid, endsAt: Date.now() + totalMs, totalMs, pausedAt: null, score: 0, level: 1, levelCorrect: 0, streak: 0, bestStreak: 0, correct: 0, correctFirst: 0, answered: 0, qDone: 0, asked: 0, seen: {}, recent: [], missQueue: [], missed: {}, tries: 0, reviewing: false, done: false };
      run.q = engine.makeQuestion(run); run.qAt = Date.now();
      runs.set(s.pid, run); lastSummary.delete(s.pid);
      return [200, { state: runState(run), question: engine.publicQuestion(run.q, 0) }];
    },
    async '/api/run/answer'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid);
      if ((!run || run.done) && lastSummary.has(s.pid)) return [200, { over: true, summary: lastSummary.get(s.pid) }];
      if (!run || run.done) return [409, { error: 'norun' }];
      if (remaining(run) <= 0) return [200, { over: true, summary: finishRun(run, 'time') }];
      if (run.pausedAt || run.reviewing) return [409, { error: 'paused' }];
      const q = run.q, ans = String(b.answer || '').slice(0, 200);
      if (q.choices && !q.choices.includes(ans)) return [400, { error: 'Pick one of the choices.' }];
      if (q.disabled && q.disabled.includes(ans)) return [400, { error: 'You already tried that one.' }];
      if (q.choices && Date.now() - (run.qAt || 0) < MIN_READ_MS) return [429, { error: 'slow', message: 'Take a second to read all the choices.' }];
      run.answered++;
      const out = {};
      if (engine.check(q, ans)) {
        let pts;
        if (run.tries === 0) {
          run.streak++; run.correctFirst++; run.bestStreak = Math.max(run.bestStreak, run.streak);
          const bonus = run.streak >= 2 ? Math.min(25, 5 * (run.streak - 1)) : 0;
          pts = 10 * run.level + bonus; out.bonus = bonus;
        } else { pts = 5 * run.level; run.streak = 0; }
        run.score += pts; run.correct++; run.levelCorrect++; run.qDone++;
        out.result = 'correct'; out.points = pts; out.explain = engine.explain(q);
        if (run.levelCorrect >= CORRECT_PER_LEVEL) { run.level++; run.levelCorrect = 0; out.levelUp = run.level; }
        run.tries = 0; run.q = engine.makeQuestion(run); out.question = engine.publicQuestion(run.q, 0);
      } else {
        run.missed[q.word] = (run.missed[q.word] || 0) + 1; run.streak = 0;
        out.feedback = engine.feedback(q, ans);
        if (run.tries === 0) {
          run.tries = 1; if (q.choices) q.disabled = [ans];
          out.result = 'retry'; q.hintLevel = Math.max(q.hintLevel || 0, 1); out.hint = engine.hint(q, q.gaveHint1 ? 2 : 1); if (q.gaveHint1) q.hintLevel = 2; out.hintLevel = q.hintLevel; out.question = engine.publicQuestion(q, 1);
        } else {
          out.result = 'reveal'; run.qDone++; out.explain = engine.explain(q);
          run.missQueue.push({ w: q.word, due: run.asked + 4 });
          run.reviewing = true; freeze(run);
        }
      }
      run.qAt = Date.now();
      out.state = runState(run);
      return [200, out];
    },
    async '/api/run/next'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid); if (!run || run.done) return [409, { error: 'norun' }];
      if (!run.reviewing) return [200, { state: runState(run), question: engine.publicQuestion(run.q, run.tries) }];
      run.reviewing = false; unfreeze(run); run.tries = 0;
      run.q = engine.makeQuestion(run); run.qAt = Date.now();
      return [200, { state: runState(run), question: engine.publicQuestion(run.q, 0) }];
    },
    async '/api/run/hint'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid); if (!run || run.done) return [409, { error: 'norun' }];
      const q = run.q; q.hintLevel = Math.min(2, (q.hintLevel || 0) + 1); if (q.hintLevel === 1) q.gaveHint1 = true;
      return [200, { hint: engine.hint(q, q.hintLevel), hintLevel: q.hintLevel }];
    },
    async '/api/run/pause'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid); if (!run || run.done) return [409, { error: 'norun' }];
      if (!run.reviewing) freeze(run);
      return [200, { state: runState(run) }];
    },
    async '/api/run/resume'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid); if (!run || run.done) return [409, { error: 'norun' }];
      if (!run.reviewing) { unfreeze(run); run.qAt = Date.now(); }
      return [200, { state: runState(run), question: run.reviewing ? null : engine.publicQuestion(run.q, run.tries) }];
    },
    // Wall Dash (playtest edition): the run is played in this browser; this records the result for the Wall Dash board.
    async '/api/around'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const game = b.game === 'dash' ? 'dash' : 'classic', list = game === 'dash' ? dashBoardFor() : boardFor();
      const i = list.findIndex(r => r.pid === s.pid);
      const lo = i < 0 ? Math.max(0, list.length - 3) : Math.max(0, Math.min(i - 2, list.length - 5)), hi = i < 0 ? list.length : Math.min(list.length, lo + 5);
      return [200, { game, range: 'all', rank: i < 0 ? null : i + 1, total: list.length,
        around: list.slice(lo, hi).map((r, k) => ({ rank: lo + k + 1, name: r.name, best: r.best, level: r.level, me: r.pid === s.pid })),
        ahead: i > 0 ? { name: list[i - 1].name, diff: list[i - 1].best - list[i].best + 1 } : null }];
    },
    async '/api/dash/start'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      return [200, { runId: 'pt' + Date.now(), totalMs: Math.round(RUN_MS * (EXTRA[s.player.time] || 1)), calm: db.calm || 'normal' }];
    },
    async '/api/dash/finish'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const p = s.player, score = Math.max(0, Math.min(100000, parseInt(b.score, 10) || 0)), level = Math.max(1, Math.min(99, parseInt(b.level, 10) || 1));
      p.dashRuns = (p.dashRuns || 0) + 1; p.lastPlayed = new Date().toISOString();
      const nb = score > (p.dashBest || 0);
      if (nb) { p.dashBest = score; p.dashLevel = level; p.dashAt = p.lastPlayed; }
      save();
      return [200, { newBest: nb && score > 0, best: p.dashBest || 0, rank: dashBoardFor().findIndex(r => r.pid === s.pid) + 1 || null }];
    },
    async '/api/run/end'(b) {
      const s = session(b); if (!s) return [401, { error: 'signin' }];
      const run = runs.get(s.pid);
      if (!run) return [200, { summary: lastSummary.get(s.pid) || null }];
      if (!run.done && remaining(run) > 0 && !b.quit) return [409, { error: 'Time is not up yet.' }];
      return [200, { summary: finishRun(run, b.quit ? 'quit' : 'time') }];
    },
  };

  const realFetch = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = async (url, opts = {}) => {
    const path = String(url).split('?')[0];
    const h = api[path];
    if (!h) { if (realFetch) return realFetch(url, opts); throw new Error('offline'); }
    let body = {};
    try { body = opts.body ? JSON.parse(opts.body) : {}; } catch (e) {}
    const [status, data] = await h(body);
    return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
  };
})();
