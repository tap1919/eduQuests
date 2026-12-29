var module = { exports: {} };
'use strict';
// Word Climb question engine. Builds questions from Word Power II (Book 2) words,
// checks answers, and names the specific slip when it can.

const POS_NAME = { 'adj.': 'an adjective (describing word)', 'v.': 'a verb (action word)', 'n.': 'a noun (thing or idea)', 'n. or v.': 'a noun or a verb' };
const CORRECT_PER_LEVEL = 5;

// Words close enough in meaning that one should never be a wrong choice for the other.
const FAMILIES = [['anticipate', 'assume', 'optimistic'], ['investigate', 'detect', 'reveal'], ['hinder', 'obstacle', 'prohibit'], ['crucial', 'primary', 'relevant'], ['brief', 'temporary'], ['durable', 'reliable', 'consistent'], ['distinct', 'unique', 'diverse', 'vivid'], ['exaggerate', 'emphasize'], ['expand', 'accumulate', 'acquire', 'retain', 'enormous'], ['isolate', 'remote'], ['persist', 'tolerate', 'survive', 'prosper'], ['valid', 'genuine', 'relevant'], ['cautious', 'anxious'], ['conflict', 'obstacle', 'hostile'], ['cooperate', 'contribute'], ['cease', 'collapse', 'decline'], ['adequate', 'capable'], ['restore', 'benefit'], ['summarize', 'emphasize'], ['convince', 'deceive'], ['dense', 'enormous'], ['fragile', 'flexible'], ['eliminate', 'isolate'], ['frequent', 'consistent'], ['trait', 'perspective'], ['fragile', 'durable'], ['humble', 'hostile']];

function rnd(n) { return Math.floor(Math.random() * n); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function pick(a) { return a[rnd(a.length)]; }
const fromPairs = a => { const o = {}; a.forEach(([k, v]) => { o[k] = v; }); return o; };
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

class Engine {
  constructor(words) {
    this.words = words;
    this.byWord = fromPairs(words.map(w => [w.w, w]));
    this.allSyn = new Set(words.flatMap(w => w.syn));
    this.allAnt = new Set(words.flatMap(w => w.ant));
  }

  // Can `other` safely be a wrong choice when the answer is `target`?
  safeDistractor(target, other) {
    if (other.w === target.w) return false;
    if (FAMILIES.some(f => f.includes(target.w) && f.includes(other.w))) return false;
    const T = new Set([target.w, ...target.syn]);
    if (other.syn.some(s => T.has(s)) || T.has(other.w)) return false;
    if (other.syn.includes(target.w)) return false;
    return true;
  }

  distractorWords(target, n, samePos) {
    let pool = this.words.filter(o => this.safeDistractor(target, o));
    if (samePos) {
      const same = pool.filter(o => o.pos === target.pos);
      if (same.length >= n) pool = same;
    }
    return shuffle(pool).slice(0, n);
  }

  typesForLevel(level, word) {
    const canSyn = word.syn.length > 0, canAnt = word.ant.length > 0;
    const t = [];
    if (level === 1) t.push('w2d');
    else if (level === 2) t.push('w2d', 'd2w');
    else if (level === 3) t.push('blank', 'd2w');
    else if (level === 4) { t.push('blank'); if (canSyn) t.push('same'); if (canAnt) t.push('opposite'); }
    else if (level === 5) { t.push('unscramble'); if (canSyn) t.push('same'); if (canAnt) t.push('opposite'); }
    else { t.push('w2d', 'd2w', 'blank', 'unscramble', 'unscramble'); if (canSyn) t.push('same'); if (canAnt) t.push('opposite'); }
    return t;
  }

  // Choose the next word: missed words come back after a gap, otherwise least-seen words first.
  nextWord(run) {
    const recent = run.recent.slice(-8);
    const due = run.missQueue.find(m => m.due <= run.asked && !recent.includes(m.w));
    if (due) { run.missQueue = run.missQueue.filter(m => m !== due); return this.byWord[due.w]; }
    const seen = run.seen;
    const cands = this.words.filter(w => !recent.includes(w.w));
    const min = Math.min(...cands.map(w => seen[w.w] || 0));
    return pick(cands.filter(w => (seen[w.w] || 0) === min));
  }

  makeQuestion(run) {
    const level = run.level;
    const word = this.nextWord(run);
    const type = pick(this.typesForLevel(level, word));
    const nChoices = level === 1 ? 3 : 4;
    const samePos = level >= 6;
    const q = { type, word: word.w, level };
    if (type === 'w2d') {
      const ds = this.distractorWords(word, nChoices - 1, samePos);
      q.prompt = `What does "${word.w}" mean?`;
      q.choices = shuffle([word.def, ...ds.map(d => d.def)]);
      q.answer = word.def;
      q.choiceWords = fromPairs([[word.def, word.w], ...ds.map(d => [d.def, d.w])]);
    } else if (type === 'd2w') {
      const ds = this.distractorWords(word, nChoices - 1, samePos || level >= 3);
      q.prompt = `Which word means "${word.def}"?`;
      q.choices = shuffle([word.w, ...ds.map(d => d.w)]);
      q.answer = word.w;
    } else if (type === 'blank') {
      const re = new RegExp('\\b' + esc(word.w) + '\\b', 'i');
      const sents = [word.ex, ...word.s].filter(s => re.test(s));
      const s = pick(sents);
      q.prompt = 'Which word fits in the blank?';
      q.sentence = s.replace(re, '_____');
      q.full = s;
      const ds = this.distractorWords(word, nChoices - 1, samePos);
      q.choices = shuffle([word.w, ...ds.map(d => d.w)]);
      q.answer = word.w;
    } else if (type === 'same' || type === 'opposite') {
      const list = type === 'same' ? word.syn : word.ant;
      const ans = pick(list);
      const block = new Set([...word.syn, ...word.ant, word.w]);
      // trap: on "same" questions include one opposite of the word (and the reverse), so the slip can be named
      const trapList = type === 'same' ? word.ant : word.syn;
      const choices = [ans];
      if (level >= 4 && trapList.length) choices.push(pick(trapList));
      const others = shuffle(Array.from(new Set([...this.allSyn, ...this.allAnt])).filter(x => !block.has(x) && !this.relatedToWord(word, x)));
      while (choices.length < nChoices && others.length) choices.push(others.pop());
      q.prompt = type === 'same' ? `Which word means the SAME as "${word.w}"?` : `Which word means the OPPOSITE of "${word.w}"?`;
      q.choices = shuffle(choices);
      q.answer = ans;
      q.trap = choices.find(c => trapList.includes(c)) || null;
    } else { // unscramble
      let letters;
      do { letters = shuffle(word.w.split('')).join(''); } while (letters === word.w && word.w.length > 1);
      q.prompt = 'Unscramble the word that means:';
      q.clue = word.def;
      q.letters = letters.toUpperCase().split('');
      q.answer = word.w;
    }
    run.asked++;
    run.seen[word.w] = (run.seen[word.w] || 0) + 1;
    run.recent.push(word.w);
    return q;
  }

  // a choice word that is a synonym of any word whose synonyms overlap the target is risky
  relatedToWord(word, x) {
    for (const o of this.words) {
      if (o.w === word.w) continue;
      if ((o.syn.includes(x) || o.ant.includes(x)) && !this.safeDistractor(word, o)) return true;
    }
    return false;
  }

  publicQuestion(q, tries) {
    const p = { type: q.type, level: q.level, prompt: q.prompt, tries };
    if (q.choices) p.choices = q.choices;
    if (q.sentence) p.sentence = q.sentence;
    if (q.clue) p.clue = q.clue;
    if (q.letters) p.letters = q.letters;
    if (q.disabled) p.disabled = q.disabled;
    return p;
  }

  // Two-step hints (edu-game-polish): hint 1 is a nudge, hint 2 is a bigger step. Hints never cost points.
  hint(q, level) {
    const w = this.byWord[q.word];
    const pos = POS_NAME[w.pos] || w.pos;
    const first = `"${w.w[0].toUpperCase()}"`;
    const two = level >= 2;
    // some memory links contain the word itself, so only use them when the word is already on screen
    const stem = w.w.slice(0, Math.min(5, w.w.length)).toLowerCase();
    const linkSafe = !w.link.toLowerCase().includes(stem);
    const blanked = w.ex.replace(new RegExp('\\b' + esc(w.w) + '\\w*', 'ig'), '_____');
    switch (q.type) {
      case 'w2d': return two ? `Memory link: ${w.link}. It is ${pos}.` : `Think of the sentence: "${w.ex}"`;
      case 'd2w': return two ? `It starts with ${first}. ` + (linkSafe ? `Memory link: ${w.link}.` : `Example: "${blanked}"`) : `Look for ${pos}. Say each choice with the meaning.`;
      case 'blank': return two ? `The missing word starts with ${first} and means: ${w.def}.` : `The missing word is ${pos}. Read the sentence with each choice.`;
      case 'same': case 'opposite': {
        if (!two) return `"${w.w}" means: ${w.def}.`;
        const ans = q.answer;
        return `The answer starts with "${ans[0].toUpperCase()}" and has ${ans.length} letters.`;
      }
      default: {
        if (!two) return `It is ${pos} with ${w.w.length} letters.` + (linkSafe ? ` Memory link: ${w.link}.` : '');
        const n = Math.min(w.w.length - 1, Math.max(2, Math.ceil(w.w.length / 3)));
        return `It starts with "${w.w.slice(0, n).toUpperCase()}".`;
      }
    }
  }

  check(q, answer) {
    const a = String(answer || '').trim();
    if (q.type === 'unscramble') return a.toLowerCase() === q.answer;
    return a === q.answer;
  }

  // Name the specific slip (D09).
  feedback(q, answer) {
    const a = String(answer || '').trim();
    const w = this.byWord[q.word];
    if (q.type === 'w2d') {
      const other = q.choiceWords && q.choiceWords[a];
      return other ? `That is the meaning of "${other}", not "${w.w}".` : 'Not that one.';
    }
    if (q.type === 'd2w' || q.type === 'blank') {
      const o = this.byWord[a];
      if (!o) return 'Not that one.';
      return q.type === 'blank'
        ? `"${o.w}" means ${o.def}. That does not fit this sentence.`
        : `"${o.w}" means ${o.def}.`;
    }
    if (q.type === 'same' || q.type === 'opposite') {
      if (q.trap && a === q.trap) return q.type === 'same'
        ? `"${a}" is an OPPOSITE of "${w.w}". Look for a word that means the same.`
        : `"${a}" means the SAME as "${w.w}". Look for the opposite.`;
      return `"${a}" is not connected to "${w.w}".`;
    }
    // unscramble
    const guess = a.toLowerCase();
    const sorted = s => s.split('').sort().join('');
    if (guess.length !== w.w.length) return `Use all ${w.w.length} letters, each one once.`;
    if (sorted(guess) !== sorted(w.w)) return 'Some letters do not match the tiles. Use each tile once.';
    let right = 0; for (let i = 0; i < guess.length; i++) if (guess[i] === w.w[i]) right++;
    return `Right letters! ${right} of ${w.w.length} are in the right place.`;
  }

  explain(q) {
    const w = this.byWord[q.word];
    const ans = q.type === 'w2d' ? w.w : q.answer;
    const line = q.type === 'w2d' ? `Here is what "${w.w}" means:` : q.type === 'same' || q.type === 'opposite'
      ? `"${q.answer}" means the ${q.type === 'same' ? 'same as' : 'opposite of'} "${w.w}".`
      : `The answer is "${ans}".`;
    return { answer: q.answer, big: q.type === 'w2d' ? w.w : q.answer, line, word: w.w, def: w.def, example: q.full || w.ex };
  }
}

module.exports = { Engine, CORRECT_PER_LEVEL };

window.WC_GAME = module.exports;
