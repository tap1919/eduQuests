// Builds the no-install playtest edition from this folder.
// Usage: node tools/build-playtest.js <output-folder>
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.resolve(process.argv[2] || path.join(ROOT, 'dist', 'word-climb-playtest'));
const P = f => path.join(ROOT, 'public', f);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'art'), { recursive: true });
fs.cpSync(P('wp'), path.join(OUT, 'wp'), { recursive: true });
for (const f of ['fonts.css', 'style.css', 'art.js', 'play.js', 'art/cast.js', 'art/sensei.js', 'dash.js', 'dash.css', 'around.js']) fs.copyFileSync(P(f), path.join(OUT, f));
for (const f of ['local-api.js', 'board.html', 'README - how to playtest.txt']) fs.copyFileSync(path.join(ROOT, 'playtest', f), path.join(OUT, f));
const words = JSON.parse(fs.readFileSync(path.join(ROOT, 'content', 'words-book2.json'), 'utf8')).words;
fs.writeFileSync(path.join(OUT, 'words.js'), 'window.WC_WORDS = ' + JSON.stringify(words) + ';\n');
fs.writeFileSync(path.join(OUT, 'game.js'), 'var module = { exports: {} };\n' + fs.readFileSync(path.join(ROOT, 'lib', 'game.js'), 'utf8') + '\nwindow.WC_GAME = module.exports;\n');
let html = fs.readFileSync(P('play.html'), 'utf8')
  .replace('<title>Word Climb</title>', '<title>Word Climb · Playtest edition</title>')
  .replace('<!--PLAYTEST_NOTICE-->', '<p class="notice"><b>Playtest edition.</b> Scores stay in this browser on this computer only. Class code is <b>PLAY</b>. <a href="board.html">Open the board</a></p>')
  .replace('<!--SCRIPTS-->', '<script src="local-api.js"></script>');
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log('Playtest edition written to', OUT);
