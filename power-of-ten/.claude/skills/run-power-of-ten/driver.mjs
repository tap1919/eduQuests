#!/usr/bin/env node
// Headless Playwright driver for a static HTML game folder.
// Serves the folder (cwd by default) on a random localhost port, opens Chromium,
// and reads one command per line from stdin (pipe a heredoc or run under tmux).
//
//   node .claude/skills/run-power-of-ten/driver.mjs [--root DIR] [--file] [--size 1024x768]
//        [--shots DIR] [--port 4173] [--profile DIR] [--keep-going] [--reduced-motion]
//
// --file        load pages over file:// instead of http:// (classroom "double-click" mode)
// --profile DIR keep the browser profile (localStorage saves) in DIR between runs.
//               Saves are per origin, so keep the same --port (default 4173) or --file.
// --reduced-motion  emulate prefers-reduced-motion: reduce
// --keep-going  with piped stdin, keep running after a failed command (default: stop,
//               because every later step would wait out the 5 s timeout too)
// Commands: see HELP below or type `help`.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

// Bare `import 'playwright'` fails in ESM: the container's Playwright is only
// reachable through NODE_PATH, which only CommonJS resolution honors.
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : def; };
const ROOT = path.resolve(opt('--root', process.cwd()));
const FILE_MODE = args.includes('--file');
const SHOTS = path.resolve(opt('--shots', '/tmp/shots'));
let [W, H] = opt('--size', '1024x768').split('x').map(Number);
const PORT = Number(opt('--port', 4173));
const PROFILE = opt('--profile', null);
const CTX = { viewport: { width: W, height: H }, reducedMotion: args.includes('--reduced-motion') ? 'reduce' : 'no-preference' };
const KEEP_GOING = args.includes('--keep-going') || process.stdin.isTTY;
fs.mkdirSync(SHOTS, { recursive: true });

const HELP = `commands:
  goto <page.html>            open a page from the game folder (e.g. index.html)
  click <selector>            click (Playwright selector: #id, text=Foo, button:has-text("Next"))
  tap <selector>              DOM element.click(): skips Playwright's visible/stable
                              checks (for buttons with endless pulse animations)
  fill <selector> <text>      type into an input (fires input events)
  select <selector> <value>   choose a <select> option by label/value
  press <key>                 keyboard press (Enter, P, ArrowLeft, ...)
  wait <selector>             wait up to 5 s for a selector to be visible
  sleep <ms>                  fixed pause (animations)
  text [selector]             print innerText (default: body), trimmed to 1500 chars
  buttons                     list visible buttons with id/text
  eval <js>                   evaluate an expression in the page, print JSON result
  ss [name]                   screenshot -> ${SHOTS}/<name>.png
  size <W>x<H>                change the viewport
  storage                     dump localStorage
  clear                       clear localStorage and reload
  errors                      print console errors + page errors seen so far
  quit                        close browser and server`;

// --- static server ---------------------------------------------------------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.json': 'application/json', '.ttf': 'font/ttf', '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.pdf': 'application/pdf' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  fs.readFile(p, (err, buf) => {
    if (err) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream' }).end(buf);
  });
});
await new Promise(r => server.listen(PORT, '127.0.0.1', r));
const BASE = FILE_MODE ? 'file://' + ROOT + '/' : `http://127.0.0.1:${server.address().port}/`;

// --- browser ---------------------------------------------------------------
const browser = PROFILE ? null : await chromium.launch();
const context = PROFILE
  ? await chromium.launchPersistentContext(path.resolve(PROFILE), CTX)
  : await browser.newContext(CTX);
const page = context.pages()[0] || await context.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('requestfailed', r => errors.push('requestfailed: ' + r.url()));
page.setDefaultTimeout(5000);
console.log(`ready root=${ROOT} base=${BASE} size=${W}x${H} motion=${CTX.reducedMotion} shots=${SHOTS}`);

async function run(line) {
  const sp = line.indexOf(' ');
  const cmd = sp < 0 ? line : line.slice(0, sp);
  const rest = sp < 0 ? '' : line.slice(sp + 1).trim();
  const two = () => { const i = rest.indexOf(' '); return [rest.slice(0, i), rest.slice(i + 1)]; };
  switch (cmd) {
    case 'help': return HELP;
    case 'goto': await page.goto(BASE + rest, { waitUntil: 'load' }); return 'at ' + page.url();
    case 'click': await page.locator(rest).first().click(); return 'clicked ' + rest;
    case 'tap': await page.locator(rest).first().evaluate(el => el.click()); return 'tapped ' + rest;
    case 'fill': { const [s, t] = two(); await page.locator(s).first().fill(t); return `filled ${s}`; }
    case 'select': { const [s, v] = two(); await page.locator(s).first().selectOption(v); return `selected ${v}`; }
    case 'press': await page.keyboard.press(rest); return 'pressed ' + rest;
    case 'wait': await page.locator(rest).first().waitFor({ state: 'visible' }); return 'visible ' + rest;
    case 'sleep': await page.waitForTimeout(Number(rest) || 500); return 'slept';
    case 'text': return (await page.locator(rest || 'body').first().innerText()).replace(/\n{2,}/g, '\n').slice(0, 1500);
    case 'buttons': return (await page.$$eval('button', bs => bs.filter(b => b.offsetParent !== null)
      .map(b => `${b.id ? '#' + b.id : '-'}\t${b.disabled ? '[disabled] ' : ''}${b.innerText.trim().replace(/\s+/g, ' ').slice(0, 60)}`))).join('\n');
    case 'eval': return JSON.stringify(await page.evaluate(rest));
    case 'ss': { const f = path.join(SHOTS, (rest || 'shot-' + Date.now()) + '.png'); await page.screenshot({ path: f }); return 'saved ' + f; }
    case 'size': [W, H] = rest.split('x').map(Number); await page.setViewportSize({ width: W, height: H }); return `size ${W}x${H}`;
    case 'storage': return JSON.stringify(await page.evaluate(() => ({ ...localStorage })), null, 1).slice(0, 3000);
    case 'clear': await page.evaluate(() => localStorage.clear()); await page.reload(); return 'storage cleared, reloaded';
    case 'errors': return errors.length ? errors.join('\n') : 'no errors';
    case 'quit': return null;
    default: return `unknown command "${cmd}" (try help)`;
  }
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
for await (const raw of rl) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  console.log('> ' + line);
  try {
    const out = await run(line);
    if (out === null) break;
    console.log(out);
  } catch (e) {
    console.log('ERROR ' + e.message.split('\n')[0]);
    if (!KEEP_GOING) { console.log('stopping after error (pass --keep-going to continue)'); process.exitCode = 1; break; }
  }
}
await context.close();
if (browser) await browser.close();
server.close();
console.log('bye');
