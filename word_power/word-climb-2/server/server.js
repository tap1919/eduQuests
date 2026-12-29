'use strict';
// Word Climb classroom server. Node.js only, no installs, no internet.
// Run: node server.js   (or double-click the Start file)

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const { exec } = require('child_process');
const { Engine, CORRECT_PER_LEVEL } = require('./lib/game');
const qr = require('./lib/qr');

const VERSION = '2.0.0';
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const DATA_DIR = process.env.WC_DATA_DIR || path.join(ROOT, 'saved-scores');
const DATA_FILE = path.join(DATA_DIR, 'word-climb-2-data.json');
const START_PORT = Number(process.env.PORT) || 8081;
const RUN_MS = (Number(process.env.WC_RUN_SECONDS) || 300) * 1000; // 5 minutes (override only for testing)
const EXTRA = { standard: 1, 'extra-50': 1.5, 'extra-100': 2 };
const PAUSE_LIMIT_MS = 30 * 60 * 1000;
const MIN_READ_MS = Number(process.env.WC_MIN_READ_MS ?? 1200);

const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'words-book2.json'), 'utf8'));
const engine = new Engine(content.words);

/* ---------------- saved data ---------------- */
let db = { version: 1, classes: {} };
function load() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const d = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
      if (d && typeof d === 'object' && d.classes && typeof d.classes === 'object') db = d;
      else throw new Error('unexpected shape');
    }
  } catch (e) {
    const bad = DATA_FILE + '.unreadable-' + Date.now();
    try { fs.copyFileSync(DATA_FILE, bad); } catch (_) {}
    console.log('  ! The saved scores file could not be read. A copy was kept at ' + bad + ' and a new file was started.');
    db = { version: 1, classes: {} };
  }
}
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 300);
}
function saveNow() {
  clearTimeout(saveTimer);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 1));
  if (fs.existsSync(DATA_FILE)) fs.copyFileSync(DATA_FILE, DATA_FILE + '.bak');
  fs.renameSync(tmp, DATA_FILE);
}

/* ---------------- helpers ---------------- */
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
function newCode() {
  let c;
  do { c = Array.from(crypto.randomBytes(4), b => CODE_CHARS[b % CODE_CHARS.length]).join(''); } while (db.classes[c]);
  return c;
}
function hashPin(pin, salt) { return crypto.scryptSync(String(pin), salt, 32).toString('hex'); }
function cleanFirst(s) {
  s = String(s || '').normalize('NFC').replace(/[^\p{L}\p{M}' -]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 20);
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}
function cleanInitial(s) {
  const m = String(s || '').normalize('NFC').match(/\p{L}/u);
  return m ? m[0].toUpperCase() : '';
}
const displayName = p => `${p.first} ${p.initial}.`;
const nameKey = (first, initial) => (first + '|' + initial).toLowerCase();
const id = () => crypto.randomBytes(9).toString('base64url');

function lanAddresses() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family !== 'IPv4' && a.family !== 4) continue;
      if (a.internal || a.address.startsWith('169.254.')) continue;
      out.push({ name, address: a.address });
    }
  }
  const rank = a => /^192\.168\./.test(a) ? 0 : /^10\./.test(a) ? 1 : /^172\.(1[6-9]|2\d|3[01])\./.test(a) ? 2 : 3;
  return out.sort((a, b) => rank(a.address) - rank(b.address));
}

/* ---------------- sessions & runs (in memory) ---------------- */
const sessions = new Map();   // token -> { code, pid, at }
const runs = new Map();       // pid -> run
const failed = new Map();     // code|namekey -> { n, until }
const lastSummary = new Map(); // pid -> summary of the run that just ended

function runRemaining(run, now = Date.now()) {
  const frozen = run.pausedAt ? now - run.pausedAt : 0;
  return Math.max(0, run.endsAt + frozen - now);
}
function freeze(run) { if (!run.pausedAt) run.pausedAt = Date.now(); }
function unfreeze(run) {
  if (run.pausedAt) { run.endsAt += Date.now() - run.pausedAt; run.pausedAt = null; }
}

function finishRun(run, why) {
  if (run.done) return run.summary;
  run.done = true;
  runs.delete(run.pid);
  const cls = db.classes[run.code];
  const p = cls && cls.players[run.pid];
  const acc = run.qDone ? Math.round(100 * run.correctFirst / run.qDone) : 0;
  const summary = {
    score: run.score, level: run.level, correct: run.correct, firstTry: run.correctFirst,
    answered: run.qDone, accuracy: acc, bestStreak: run.bestStreak, ended: why,
    practice: Object.entries(run.missed).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w]) => ({ w, def: engine.byWord[w].def })),
  };
  if (p && cls.boardEpoch === run.epoch) {
    p.runs = (p.runs || 0) + 1;
    p.lastPlayed = new Date().toISOString();
    p.answered = (p.answered || 0) + run.qDone;
    p.firstTry = (p.firstTry || 0) + run.correctFirst;
    p.missed = p.missed || {};
    for (const [w, n] of Object.entries(run.missed)) p.missed[w] = (p.missed[w] || 0) + n;
    const rankBefore = rankList(run.code, 'classic', 'all').findIndex(r => r.pid === run.pid) + 1;
    const newBest = run.score > (p.best || 0);
    if (newBest) { p.best = run.score; p.bestLevel = run.level; p.bestAt = p.lastPlayed; }
    record(p, 'c', run.score, run.level);
    celebrate(run.code, run.pid, 'classic', run.score, run.level, newBest && run.score > 0, rankBefore, run.bestStreak);
    summary.newBest = newBest && run.score > 0;
    summary.best = p.best || 0;
    summary.rank = boardFor(run.code).findIndex(r => r.pid === run.pid) + 1 || null;
    save();
  } else {
    summary.best = p ? p.best || 0 : 0;
    summary.boardWasReset = true;
  }
  run.summary = summary;
  lastSummary.set(run.pid, summary);
  return summary;
}

function sweepRuns() {
  const now = Date.now();
  for (const run of runs.values()) {
    if (run.pausedAt ? now - run.pausedAt > PAUSE_LIMIT_MS : runRemaining(run, now) <= 0) finishRun(run, 'time');
  }
  for (const [t, s] of sessions) if (now - s.at > 12 * 3600 * 1000) sessions.delete(t);
}
setInterval(sweepRuns, 2000).unref();

const CALM = ['normal', 'slow', 'off'];
function gamesOf(cls) { const g = cls.games || {}; return { classic: g.classic !== false, dash: g.dash !== false }; }
function meInfo(cls, p) {
  return { best: p.best || 0, bestLevel: p.bestLevel || 0, runs: p.runs || 0, dashBest: p.dashBest || 0, dashLevel: p.dashLevel || 0,
    calm: CALM.includes(cls.calm) ? cls.calm : 'normal', games: gamesOf(cls) };
}
function dashBoardFor(code) {
  const cls = db.classes[code];
  if (!cls) return [];
  return Object.entries(cls.players)
    .filter(([, p]) => (p.dashBest || 0) > 0)
    .map(([pid, p]) => ({ pid, name: displayName(p), best: p.dashBest, level: p.dashLevel || 1, at: p.dashAt }))
    .sort((a, b) => b.best - a.best || String(a.at).localeCompare(String(b.at)));
}
const dashRuns = new Map(); // pid -> { id, code, epoch, startedAt, totalMs }

/* ---------------- leaderboards: ranges, history, live feed ---------------- */
const HIST_MAX = 300;      // runs kept per student (score, level, date only)
const RANGES = ['today', 'week', 'all'];
function rangeStart(range) {
  const d = new Date(); d.setHours(0, 0, 0, 0);
  if (range === 'week') d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // back to Monday
  return range === 'all' ? null : d.toISOString();
}
function record(p, g, score, level) {
  if (!(score > 0)) return;
  p.hist = p.hist || [];
  p.hist.push({ g, s: score, l: level, at: new Date().toISOString() });
  if (p.hist.length > HIST_MAX) p.hist.splice(0, p.hist.length - HIST_MAX);
}
function rankList(code, game, range) {
  const cls = db.classes[code];
  if (!cls) return [];
  const from = rangeStart(range), g = game === 'dash' ? 'd' : 'c';
  const out = [];
  for (const [pid, p] of Object.entries(cls.players)) {
    let best = 0, level = 1, at = null;
    if (!from) {
      best = g === 'd' ? p.dashBest || 0 : p.best || 0;
      level = (g === 'd' ? p.dashLevel : p.bestLevel) || 1; at = g === 'd' ? p.dashAt : p.bestAt;
    } else {
      for (const h of p.hist || []) if (h.g === g && h.at >= from && h.s > best) { best = h.s; level = h.l; at = h.at; }
    }
    if (best > 0) out.push({ pid, name: displayName(p), best, level, at });
  }
  return out.sort((a, b) => b.best - a.best || String(a.at).localeCompare(String(b.at)));
}
const feeds = new Map(); // class code -> recent good news (memory only)
function news(code, kind, text) {
  const f = feeds.get(code) || [];
  f.push({ kind, text, at: Date.now() });
  if (f.length > 12) f.shift();
  feeds.set(code, f);
}
// Call after a run is saved: posts a new best, a jump up the all-time board, or a long streak.
function celebrate(code, pid, game, score, level, newBest, rankBefore, streak) {
  const p = db.classes[code].players[pid], nm = displayName(p), gn = game === 'dash' ? 'Wall Dash' : 'Classic';
  if (newBest) {
    const rankAfter = rankList(code, game, 'all').findIndex(r => r.pid === pid) + 1;
    if (rankAfter && rankAfter <= 10 && (!rankBefore || rankAfter < rankBefore) && rankBefore) news(code, 'up', nm + ' jumped to #' + rankAfter + ' in ' + gn);
    else news(code, 'best', nm + ' scored ' + score + ' in ' + gn + ' (Level ' + level + ')');
  }
  if (streak >= 10) news(code, 'streak', nm + ' got ' + streak + ' right in a row');
}

function boardFor(code) {
  const cls = db.classes[code];
  if (!cls) return [];
  return Object.entries(cls.players)
    .filter(([, p]) => (p.best || 0) > 0)
    .map(([pid, p]) => ({ pid, name: displayName(p), best: p.best, level: p.bestLevel || 1, at: p.bestAt }))
    .sort((a, b) => b.best - a.best || String(a.at).localeCompare(String(b.at)));
}

/* ---------------- HTTP plumbing ---------------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json' };
const SEC = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cache-Control': 'no-store' };

function send(res, status, body, type = 'application/json; charset=utf-8') {
  const data = typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': type, ...SEC });
  res.end(data);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > 16384) { reject(new Error('too big')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
function isLocal(req) {
  const a = req.socket.remoteAddress || '';
  return a === '127.0.0.1' || a === '::1' || a === '::ffff:127.0.0.1';
}
// The browser copy of the question engine and word list (Wall Dash asks its questions on the device).
const CLIENT_FILES = {
  '/words.js': 'window.WC_WORDS = ' + JSON.stringify(content.words) + ';\n',
  '/game.js': 'var module = { exports: {} };\n' + fs.readFileSync(path.join(ROOT, 'lib', 'game.js'), 'utf8') + '\nwindow.WC_GAME = module.exports;\n',
};
function serveStatic(req, res, urlPath) {
  if (CLIENT_FILES[urlPath]) return send(res, 200, CLIENT_FILES[urlPath], MIME['.js']);
  const map = { '/': '/play.html', '/play': '/play.html', '/board': '/board.html', '/teacher': '/teacher.html' };
  const rel = map[urlPath] || urlPath;
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC + path.sep)) return send(res, 404, 'Not found', 'text/plain');
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, 'Not found', 'text/plain');
    send(res, 200, data, MIME[path.extname(file)] || 'application/octet-stream');
  });
}

function session(body) {
  const s = sessions.get(String(body.token || ''));
  if (!s) return null;
  const cls = db.classes[s.code];
  if (!cls || !cls.players[s.pid]) { sessions.delete(body.token); return null; }
  s.at = Date.now();
  return { ...s, cls, player: cls.players[s.pid] };
}

function runState(run) {
  return {
    score: run.score, level: run.level, streak: run.streak, remainingMs: runRemaining(run),
    paused: !!run.pausedAt && !run.reviewing, toNext: CORRECT_PER_LEVEL - run.levelCorrect, totalMs: run.totalMs,
  };
}

/* ---------------- student API ---------------- */
const api = {
  async 'POST /api/join'(req, body) {
    const code = String(body.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    const cls = db.classes[code];
    if (!cls) return [404, { error: 'That class code was not found. Check the code on the board.' }];
    const first = cleanFirst(body.first), initial = cleanInitial(body.initial);
    const pin = String(body.pin || '');
    if (!first || !initial) return [400, { error: 'Type your first name and the first letter of your last name.' }];
    if (!/^\d{4}$/.test(pin)) return [400, { error: 'Your PIN is 4 numbers.' }];
    const key = code + '|' + nameKey(first, initial);
    const f = failed.get(key);
    if (f && f.until > Date.now()) return [429, { error: 'Too many wrong PINs. Wait 2 minutes or ask your teacher.' }];
    let pid = Object.keys(cls.players).find(k => nameKey(cls.players[k].first, cls.players[k].initial) === nameKey(first, initial));
    let created = false;
    if (pid) {
      const p = cls.players[pid];
      if (hashPin(pin, p.salt) !== p.pinHash) {
        const n = (f && f.until && f.until <= Date.now() ? 0 : (f ? f.n : 0)) + 1;
        failed.set(key, { n, until: n >= 5 ? Date.now() + 120000 : 0 });
        return [401, { error: `${displayName(p)} is already in this class and that PIN does not match. If this is a different student, ask your teacher.` }];
      }
      failed.delete(key);
    } else {
      if (!body.newPlayer) return [200, { needConfirm: true, name: `${first} ${initial}.` }];
      if (Object.keys(cls.players).length >= 200) return [400, { error: 'This class is full.' }];
      pid = id();
      const salt = crypto.randomBytes(12).toString('hex');
      cls.players[pid] = { first, initial, salt, pinHash: hashPin(pin, salt), created: new Date().toISOString(), time: 'standard', best: 0, runs: 0 };
      created = true;
      save();
    }
    const token = crypto.randomBytes(18).toString('base64url');
    sessions.set(token, { code, pid, at: Date.now() });
    const p = cls.players[pid];
    return [200, { token, name: displayName(p), className: cls.name, ...meInfo(cls, p), created, minutes: RUN_MS * (EXTRA[p.time] || 1) / 60000 }];
  },

  async 'POST /api/me'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    return [200, { name: displayName(s.player), className: s.cls.name, ...meInfo(s.cls, s.player), minutes: RUN_MS * (EXTRA[s.player.time] || 1) / 60000, activeRun: !!(run && !run.done) }];
  },

  async 'POST /api/run/start'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    if (!gamesOf(s.cls).classic) return [403, { error: 'Your teacher has turned Classic Climb off for now.' }];
    const old = runs.get(s.pid);
    if (old && !old.done) finishRun(old, 'restarted');
    const totalMs = Math.round(RUN_MS * (EXTRA[s.player.time] || 1));
    const run = {
      pid: s.pid, code: s.code, epoch: s.cls.boardEpoch, startedAt: Date.now(), endsAt: Date.now() + totalMs, totalMs, pausedAt: null,
      score: 0, level: 1, levelCorrect: 0, streak: 0, bestStreak: 0, correct: 0, correctFirst: 0, answered: 0, qDone: 0,
      asked: 0, seen: {}, recent: [], missQueue: [], missed: {}, tries: 0, reviewing: false, done: false,
    };
    run.q = engine.makeQuestion(run); run.qAt = Date.now();
    runs.set(s.pid, run); lastSummary.delete(s.pid);
    return [200, { state: runState(run), question: engine.publicQuestion(run.q, 0) }];
  },

  async 'POST /api/run/answer'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if ((!run || run.done) && lastSummary.has(s.pid)) return [200, { over: true, summary: lastSummary.get(s.pid) }];
    if (!run || run.done) return [409, { error: 'norun' }];
    if (runRemaining(run) <= 0) return [200, { over: true, summary: finishRun(run, 'time') }];
    if (run.pausedAt || run.reviewing) return [409, { error: 'paused' }];
    const q = run.q;
    const ans = String(body.answer || '').slice(0, 200);
    if (q.choices && !q.choices.includes(ans)) return [400, { error: 'Pick one of the choices.' }];
    if (q.disabled && q.disabled.includes(ans)) return [400, { error: 'You already tried that one.' }];
    // guessing guard: a choice tapped faster than anyone can read is not counted
    if (q.choices && Date.now() - (run.qAt || 0) < MIN_READ_MS) return [429, { error: 'slow', message: 'Take a second to read all the choices.' }];
    run.answered++;
    const out = {};
    if (engine.check(q, ans)) {
      let pts;
      if (run.tries === 0) {
        run.streak++; run.correctFirst++;
        run.bestStreak = Math.max(run.bestStreak, run.streak);
        const bonus = run.streak >= 2 ? Math.min(25, 5 * (run.streak - 1)) : 0;
        pts = 10 * run.level + bonus;
        out.bonus = bonus;
      } else {
        pts = 5 * run.level;
        run.streak = 0;
      }
      run.score += pts; run.correct++; run.levelCorrect++; run.qDone++;
      out.result = 'correct'; out.points = pts;
      out.explain = engine.explain(q);
      if (run.levelCorrect >= CORRECT_PER_LEVEL) { run.level++; run.levelCorrect = 0; out.levelUp = run.level; }
      run.tries = 0;
      run.q = engine.makeQuestion(run);
      out.question = engine.publicQuestion(run.q, 0);
    } else {
      run.missed[q.word] = (run.missed[q.word] || 0) + 1;
      run.streak = 0;
      out.feedback = engine.feedback(q, ans);
      if (run.tries === 0) {
        run.tries = 1;
        if (q.choices) q.disabled = [ans];
        out.result = 'retry';
        q.hintLevel = Math.max(q.hintLevel || 0, 1);
        out.hint = engine.hint(q, q.gaveHint1 ? 2 : 1);
        if (q.gaveHint1) q.hintLevel = 2;
        out.hintLevel = q.hintLevel;
        out.question = engine.publicQuestion(q, 1);
      } else {
        out.result = 'reveal'; run.qDone++;
        out.explain = engine.explain(q);
        run.missQueue.push({ w: q.word, due: run.asked + 4 });
        run.reviewing = true; freeze(run); // reading the answer never costs time
      }
    }
    run.qAt = Date.now();
    out.state = runState(run);
    return [200, out];
  },

  async 'POST /api/run/next'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if (!run || run.done) return [409, { error: 'norun' }];
    if (!run.reviewing) return [200, { state: runState(run), question: engine.publicQuestion(run.q, run.tries) }];
    run.reviewing = false; unfreeze(run);
    run.tries = 0;
    run.q = engine.makeQuestion(run); run.qAt = Date.now();
    return [200, { state: runState(run), question: engine.publicQuestion(run.q, 0) }];
  },

  async 'POST /api/run/hint'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if (!run || run.done) return [409, { error: 'norun' }];
    run.hints = (run.hints || 0) + 1;
    const q = run.q;
    q.hintLevel = Math.min(2, (q.hintLevel || 0) + 1);
    if (q.hintLevel === 1) q.gaveHint1 = true;
    return [200, { hint: engine.hint(q, q.hintLevel), hintLevel: q.hintLevel }];
  },

  async 'POST /api/run/pause'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if (!run || run.done) return [409, { error: 'norun' }];
    if (!run.reviewing) freeze(run);
    return [200, { state: runState(run) }];
  },

  async 'POST /api/run/resume'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if (!run || run.done) return [409, { error: 'norun' }];
    if (!run.reviewing) { unfreeze(run); run.qAt = Date.now(); }
    return [200, { state: runState(run), question: run.reviewing ? null : engine.publicQuestion(run.q, run.tries) }];
  },

  async 'POST /api/run/end'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const run = runs.get(s.pid);
    if (!run) return [200, { summary: lastSummary.get(s.pid) || null }];
    if (!run.done && runRemaining(run) > 0 && !body.quit) return [409, { error: 'Time is not up yet.' }];
    return [200, { summary: finishRun(run, body.quit ? 'quit' : 'time') }];
  },

  async 'POST /api/dash/start'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const g = gamesOf(s.cls);
    if (!g.dash) return [403, { error: 'Your teacher has turned Wall Dash off for now.' }];
    if (g.classic && !(s.player.runs > 0)) return [403, { error: 'Wall Dash unlocks after you finish one Classic Climb run.' }];
    const r = { id: id(), code: s.code, epoch: s.cls.boardEpoch, startedAt: Date.now(), totalMs: Math.round(RUN_MS * (EXTRA[s.player.time] || 1)) };
    dashRuns.set(s.pid, r);
    return [200, { runId: r.id, totalMs: r.totalMs, calm: meInfo(s.cls, s.player).calm }];
  },

  async 'POST /api/dash/finish'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const r = dashRuns.get(s.pid);
    if (!r || r.id !== String(body.runId || '')) return [409, { error: 'norun' }];
    dashRuns.delete(s.pid);
    const p = s.player;
    let score = Math.max(0, Math.floor(Number(body.score) || 0)), level = Math.max(1, Math.floor(Number(body.level) || 1));
    // Wall Dash checks answers on the device, so cap what a run could really earn in the time it lasted.
    const secs = (Date.now() - r.startedAt) / 1000;
    level = Math.min(level, 1 + Math.floor(secs / 8), 40);
    score = Math.min(score, Math.ceil(secs / 1.2) * (10 * level + 25));
    if (r.epoch !== s.cls.boardEpoch) return [200, { newBest: false, best: p.dashBest || 0, rank: null, boardWasReset: true }];
    p.dashRuns = (p.dashRuns || 0) + 1; p.lastPlayed = new Date().toISOString();
    const rankBefore = rankList(s.code, 'dash', 'all').findIndex(x => x.pid === s.pid) + 1;
    const nb = score > (p.dashBest || 0);
    if (nb) { p.dashBest = score; p.dashLevel = level; p.dashAt = p.lastPlayed; }
    record(p, 'd', score, level);
    celebrate(s.code, s.pid, 'dash', score, level, nb && score > 0, rankBefore, Math.min(Math.floor(Number(body.streak) || 0), Math.ceil(secs / 1.2)));
    save();
    return [200, { newBest: nb && score > 0, best: p.dashBest || 0, rank: dashBoardFor(s.code).findIndex(x => x.pid === s.pid) + 1 || null }];
  },

  // The student's own board: their rank and the climbers just above and below them.
  async 'POST /api/around'(req, body) {
    const s = session(body); if (!s) return [401, { error: 'signin' }];
    const game = body.game === 'dash' ? 'dash' : 'classic';
    const range = RANGES.includes(body.range) ? body.range : 'week';
    const list = rankList(s.code, game, range), i = list.findIndex(r => r.pid === s.pid);
    const lo = i < 0 ? Math.max(0, list.length - 3) : Math.max(0, Math.min(i - 2, list.length - 5)), hi = i < 0 ? list.length : Math.min(list.length, lo + 5);
    const around = list.slice(lo, hi).map((r, k) => ({ rank: lo + k + 1, name: r.name, best: r.best, level: r.level, me: r.pid === s.pid }));
    const ahead = i > 0 ? { name: list[i - 1].name, diff: list[i - 1].best - list[i].best + 1 } : null;
    return [200, { game, range, rank: i < 0 ? null : i + 1, total: list.length, around, ahead, best: i < 0 ? 0 : list[i].best,
      players: Object.keys(s.cls.players).length }];
  },

  async 'GET /api/board'(req, body, url) {
    const code = String(url.searchParams.get('c') || '').toUpperCase();
    const cls = db.classes[code];
    if (!cls) return [404, { error: 'Class not found' }];
    const climbing = [...runs.values()].filter(r => r.code === code && !r.done).length;
    const range = RANGES.includes(url.searchParams.get('range')) ? url.searchParams.get('range') : 'all';
    const strip = l => l.slice(0, 10).map(({ pid, ...r }) => r);
    const classic = strip(rankList(code, 'classic', range)), dash = strip(rankList(code, 'dash', range));
    return [200, { className: cls.name, code, games: gamesOf(cls), range, classic, dash, top: url.searchParams.get('game') === 'dash' ? dash : classic,
      feed: (feeds.get(code) || []).slice(-6).map(({ kind, text }) => ({ kind, text })), players: Object.keys(cls.players).length, climbing }];
  },

  async 'GET /api/info'() {
    return [200, { version: VERSION, port: server.address().port, addresses: lanAddresses().map(a => a.address) }];
  },

  async 'GET /qr.svg'(req, body, url) {
    const text = String(url.searchParams.get('t') || '').slice(0, 150);
    try { return [200, qr.toSVG(text, 8), 'image/svg+xml']; } catch (e) { return [400, { error: 'too long' }]; }
  },
};

/* ---------------- teacher API (this computer only) ---------------- */
function teacherView() {
  const now = Date.now();
  return {
    version: VERSION, dataFile: DATA_FILE, addresses: lanAddresses().map(a => a.address), port: server.address().port,
    classes: Object.entries(db.classes).map(([code, c]) => ({
      code, name: c.name, created: c.created, lastReset: c.lastReset || null, games: gamesOf(c), calm: CALM.includes(c.calm) ? c.calm : 'normal',
      players: Object.entries(c.players).map(([pid, p]) => {
        const run = runs.get(pid);
        return {
          pid, name: displayName(p), first: p.first, initial: p.initial, best: p.best || 0, bestLevel: p.bestLevel || 0,
          dashBest: p.dashBest || 0, dashLevel: p.dashLevel || 0, dashRuns: p.dashRuns || 0,
          runs: p.runs || 0, lastPlayed: p.lastPlayed || null, time: p.time || 'standard',
          accuracy: p.answered ? Math.round(100 * (p.firstTry || 0) / p.answered) : null,
          missed: Object.entries(p.missed || {}).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([w, n]) => ({ w, n })),
          dashing: (() => { const d = dashRuns.get(pid); return !!(d && now - d.startedAt < d.totalMs + 600000); })(),
          playing: !!(run && !run.done), remainingMs: run && !run.done ? runRemaining(run, now) : 0,
        };
      }).sort((a, b) => b.best - a.best || a.name.localeCompare(b.name)),
      classMissed: (() => {
        const m = {};
        Object.values(c.players).forEach(p => Object.entries(p.missed || {}).forEach(([w, n]) => { m[w] = (m[w] || 0) + n; }));
        return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 10).map(([w, n]) => ({ w, n }));
      })(),
    })),
  };
}
function tClass(body) {
  const c = db.classes[String(body.code || '')];
  if (!c) throw Object.assign(new Error('Class not found'), { status: 404 });
  return c;
}
function tPlayer(c, body) {
  const p = c.players[String(body.pid || '')];
  if (!p) throw Object.assign(new Error('Student not found'), { status: 404 });
  return p;
}
function endSessionsFor(pid) { for (const [t, s] of sessions) if (s.pid === pid) sessions.delete(t); }

const teacherApi = {
  'GET /api/teacher/state'() { return teacherView(); },
  'POST /api/teacher/class/create'(b) {
    const name = String(b.name || '').replace(/[<>]/g, '').trim().slice(0, 40) || 'My class';
    const code = newCode();
    db.classes[code] = { name, created: new Date().toISOString(), players: {}, boardEpoch: 1 };
    saveNow();
    return { code };
  },
  'POST /api/teacher/class/rename'(b) {
    const c = tClass(b); c.name = String(b.name || '').replace(/[<>]/g, '').trim().slice(0, 40) || c.name; saveNow(); return {};
  },
  'POST /api/teacher/class/reset-board'(b) {
    const c = tClass(b);
    if (b.confirm !== 'RESET') throw Object.assign(new Error('Type RESET to confirm.'), { status: 400 });
    for (const p of Object.values(c.players)) { p.best = 0; p.bestLevel = 0; p.bestAt = null; p.dashBest = 0; p.dashLevel = 0; p.dashAt = null; p.dashRuns = 0; p.hist = []; p.runs = 0; p.answered = 0; p.firstTry = 0; p.missed = {}; }
    c.boardEpoch = (c.boardEpoch || 1) + 1; // runs in progress will not post to the new board
    c.lastReset = new Date().toISOString(); feeds.delete(b.code);
    saveNow();
    return {};
  },
  'POST /api/teacher/class/games'(b) {
    const c = tClass(b), g = gamesOf(c);
    if (b.game !== 'classic' && b.game !== 'dash') throw Object.assign(new Error('Unknown game'), { status: 400 });
    g[b.game] = !!b.on;
    if (!g.classic && !g.dash) throw Object.assign(new Error('Keep at least one game on.'), { status: 400 });
    c.games = g; saveNow(); return {};
  },
  'POST /api/teacher/class/calm'(b) {
    const c = tClass(b);
    if (!CALM.includes(b.calm)) throw Object.assign(new Error('Unknown setting'), { status: 400 });
    c.calm = b.calm; saveNow(); return {};
  },
  'POST /api/teacher/class/delete'(b) {
    tClass(b);
    if (b.confirm !== 'DELETE') throw Object.assign(new Error('Type DELETE to confirm.'), { status: 400 });
    for (const p of Object.keys(db.classes[b.code].players)) endSessionsFor(p);
    delete db.classes[b.code]; saveNow(); return {};
  },
  'POST /api/teacher/player/rename'(b) {
    const c = tClass(b), p = tPlayer(c, b);
    const first = cleanFirst(b.first), initial = cleanInitial(b.initial);
    if (!first || !initial) throw Object.assign(new Error('Enter a first name and a last initial.'), { status: 400 });
    const clash = Object.entries(c.players).find(([k, o]) => k !== b.pid && nameKey(o.first, o.initial) === nameKey(first, initial));
    if (clash) throw Object.assign(new Error('Another student in this class already has that name.'), { status: 409 });
    p.first = first; p.initial = initial; saveNow(); return {};
  },
  'POST /api/teacher/player/pin'(b) {
    const c = tClass(b), p = tPlayer(c, b);
    if (!/^\d{4}$/.test(String(b.pin || ''))) throw Object.assign(new Error('A PIN is 4 numbers.'), { status: 400 });
    p.salt = crypto.randomBytes(12).toString('hex'); p.pinHash = hashPin(b.pin, p.salt);
    endSessionsFor(b.pid); saveNow(); return {};
  },
  'POST /api/teacher/player/time'(b) {
    const c = tClass(b), p = tPlayer(c, b);
    if (!EXTRA[b.time]) throw Object.assign(new Error('Unknown time setting'), { status: 400 });
    p.time = b.time; saveNow(); return {};
  },
  'POST /api/teacher/player/remove'(b) {
    const c = tClass(b); tPlayer(c, b);
    endSessionsFor(b.pid); const r = runs.get(b.pid); if (r) { r.done = true; runs.delete(b.pid); }
    delete c.players[b.pid]; saveNow(); return {};
  },
};

function csvFor(code) {
  const c = db.classes[code]; if (!c) return null;
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Name', 'Best score', 'Best level', 'Runs', 'Wall Dash best', 'Wall Dash level', 'Wall Dash runs', 'First-try %', 'Last played', 'Most missed words', 'Time setting']];
  for (const p of Object.values(c.players)) rows.push([displayName(p), p.best || 0, p.bestLevel || '', p.runs || 0, p.dashBest || 0, p.dashLevel || '', p.dashRuns || 0,
    p.answered ? Math.round(100 * (p.firstTry || 0) / p.answered) : '', p.lastPlayed || '',
    Object.entries(p.missed || {}).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([w]) => w).join(' '), p.time || 'standard']);
  return rows.map(r => r.map(q).join(',')).join('\r\n');
}

/* ---------------- router ---------------- */
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const key = req.method + ' ' + url.pathname;
  try {
    if (url.pathname.startsWith('/api/teacher/') || url.pathname === '/teacher' || url.pathname === '/teacher.html') {
      if (!isLocal(req)) return send(res, 403, url.pathname.startsWith('/api/') ? { error: 'Teacher tools only open on the computer running Word Climb.' } : '<p style="font:20px sans-serif">The teacher page only opens on the computer that is running Word Climb.</p>', url.pathname.startsWith('/api/') ? undefined : 'text/html; charset=utf-8');
      if (url.pathname.startsWith('/api/teacher/')) {
        if (url.pathname === '/api/teacher/export.csv') {
          const csv = csvFor(String(url.searchParams.get('c') || ''));
          if (!csv) return send(res, 404, 'Not found', 'text/plain');
          res.writeHead(200, { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="word-climb-scores.csv"', ...SEC });
          return res.end('﻿' + csv);
        }
        // blocks other web pages from driving the teacher tools (they cannot set this header)
        if (req.headers['x-word-climb'] !== 'teacher') return send(res, 403, { error: 'Missing header' });
        const h = teacherApi[key]; if (!h) return send(res, 404, { error: 'Not found' });
        const body = req.method === 'POST' ? await readBody(req) : {};
        try { return send(res, 200, h(body) || {}); } catch (e) { return send(res, e.status || 500, { error: e.message }); }
      }
    }
    const h = api[key];
    if (h) {
      const body = req.method === 'POST' ? await readBody(req) : {};
      const [status, out, type] = await h(req, body, url);
      return send(res, status, out, type);
    }
    if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'Not found' });
    if (req.method !== 'GET') return send(res, 405, 'Method not allowed', 'text/plain');
    return serveStatic(req, res, url.pathname);
  } catch (e) {
    return send(res, 400, { error: 'Bad request' });
  }
});

function start(port, tries = 0) {
  server.once('error', e => {
    if (e.code === 'EADDRINUSE' && tries < 20) return start(port + 1, tries + 1);
    console.log('Word Climb could not start: ' + e.message);
    process.exit(1);
  });
  server.listen(port, '0.0.0.0', () => {
    const p = server.address().port;
    const addrs = lanAddresses();
    console.log('');
    console.log('  ==============================================');
    console.log('   WORD CLIMB is running  (v' + VERSION + ')');
    console.log('  ==============================================');
    console.log('');
    if (addrs.length) {
      console.log('   Students go to:   http://' + addrs[0].address + ':' + p);
      addrs.slice(1).forEach(a => console.log('              or:   http://' + a.address + ':' + p + '   (' + a.name + ')'));
    } else {
      console.log('   ! No Wi-Fi or network address found. Connect this computer to the school Wi-Fi.');
    }
    console.log('   Teacher page:     http://localhost:' + p + '/teacher   (this computer only)');
    console.log('   Scores are saved in: ' + DATA_FILE);
    console.log('');
    console.log('   Keep this window open while students play. Close it to stop Word Climb.');
    console.log('');
    if (!process.env.WC_NO_BROWSER) {
      const u = 'http://localhost:' + p + '/teacher';
      const cmd = process.platform === 'win32' ? `start "" "${u}"` : process.platform === 'darwin' ? `open "${u}"` : `xdg-open "${u}"`;
      exec(cmd, () => {});
    }
  });
}

load();
const shutdown = () => { try { saveNow(); } catch (_) {} process.exit(0); };
process.on('SIGINT', shutdown); process.on('SIGTERM', shutdown);
if (process.platform === 'win32') process.on('SIGHUP', shutdown);
start(START_PORT);
