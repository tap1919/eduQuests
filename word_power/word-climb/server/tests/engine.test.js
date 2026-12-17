'use strict';
// Run: node --test tests/
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const { Engine } = require('../lib/game');
const qr = require('../lib/qr');
const words = require(path.join(__dirname, '..', 'content', 'words-book1.json')).words;
const E = new Engine(words);
const newRun = level => ({ level, asked: 0, seen: {}, recent: [], missQueue: [] });

test('content: 60 words, each with definition and at least two sentences using the word', () => {
  assert.strictEqual(words.length, 60);
  for (const w of words) {
    assert.ok(w.def && w.pos && w.link, w.w);
    const n = [w.ex, ...w.s].filter(s => new RegExp('\\b' + w.w + '\\b', 'i').test(s)).length;
    assert.ok(n >= 2, w.w + ' sentences');
  }
});

for (let level = 1; level <= 8; level++) {
  test('questions at level ' + level + ' are well formed', () => {
    const run = newRun(level);
    for (let i = 0; i < 600; i++) {
      const q = E.makeQuestion(run);
      const w = E.byWord[q.word];
      assert.ok(E.typesForLevel(level, w).includes(q.type));
      if (q.choices) {
        assert.ok(q.choices.includes(q.answer), 'answer in choices');
        assert.strictEqual(new Set(q.choices).size, q.choices.length, 'unique choices ' + JSON.stringify(q));
        assert.strictEqual(q.choices.length, level === 1 ? 3 : 4, 'choice count ' + JSON.stringify(q));
        if (q.type === 'same') q.choices.filter(c => c !== q.answer).forEach(c => assert.ok(!w.syn.includes(c), 'second synonym offered ' + c));
        if (q.type === 'opposite') q.choices.filter(c => c !== q.answer).forEach(c => assert.ok(!w.ant.includes(c), 'second antonym offered ' + c));
        if (q.type === 'd2w' || q.type === 'blank') q.choices.filter(c => c !== q.answer).forEach(c => assert.ok(E.safeDistractor(w, E.byWord[c])));
      } else {
        assert.strictEqual(q.type, 'unscramble');
        assert.strictEqual(q.letters.join('').toLowerCase().split('').sort().join(''), w.w.split('').sort().join(''));
        assert.notStrictEqual(q.letters.join('').toLowerCase(), w.w);
      }
      if (q.type === 'blank') { assert.ok(q.sentence.includes('_____')); assert.ok(!new RegExp('\\b' + w.w + '\\b', 'i').test(q.sentence)); }
      assert.ok(E.hint(q).length > 5);
    }
  });
}

test('levels 1-2 never ask unscramble; level 5 always includes it as an option', () => {
  for (const w of words) {
    assert.ok(!E.typesForLevel(1, w).includes('unscramble'));
    assert.ok(E.typesForLevel(5, w).includes('unscramble'));
  }
});

test('feedback names the slip', () => {
  const run = newRun(4);
  let saw = { trap: false, blank: false, scr: false };
  for (let i = 0; i < 2000 && !(saw.trap && saw.blank); i++) {
    const q = E.makeQuestion(run);
    if ((q.type === 'same' || q.type === 'opposite') && q.trap) { assert.match(E.feedback(q, q.trap), /OPPOSITE|SAME/); saw.trap = true; }
    if (q.type === 'blank') { const wrong = q.choices.find(c => c !== q.answer); assert.match(E.feedback(q, wrong), new RegExp('"' + wrong + '" means')); saw.blank = true; }
  }
  assert.ok(saw.trap && saw.blank);
  const q = { type: 'unscramble', word: 'merge', answer: 'merge' };
  assert.match(E.feedback(q, 'gemre'), /Right letters! 2 of 5/);
  assert.match(E.feedback(q, 'mer'), /all 5 letters/);
  assert.ok(E.check(q, ' MERGE '));
});

test('missed words come back later in the run', () => {
  const run = newRun(1);
  const first = E.makeQuestion(run).word;
  const missed = first === 'subtle' ? 'merge' : 'subtle';
  run.missQueue.push({ w: missed, due: run.asked + 4 });
  const got = [];
  for (let i = 0; i < 8; i++) got.push(E.makeQuestion(run).word);
  assert.ok(got.includes(missed));
});

test('two-step hints differ and never repeat the answer for choice words', () => {
  const run = newRun(6);
  for (let i = 0; i < 300; i++) {
    const q = E.makeQuestion(run);
    const h1 = E.hint(q, 1), h2 = E.hint(q, 2);
    assert.notStrictEqual(h1, h2);
    if (q.type === 'd2w' || q.type === 'blank') assert.ok(!new RegExp('\\b' + q.answer + '\\b', 'i').test(h1 + h2), 'hint gives away ' + q.answer);
  }
});

test('QR encoder produces a valid-size symbol', () => {
  assert.strictEqual(qr.encode('http://192.168.1.25:8080/?c=KQ7M').length, 29);
  assert.ok(qr.toSVG('hi').startsWith('<svg'));
  assert.throws(() => qr.encode('x'.repeat(300)));
});
