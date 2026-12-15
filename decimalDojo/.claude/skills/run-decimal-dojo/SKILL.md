---
name: run-decimal-dojo
description: Run, play, drive and screenshot Decimal Dojo headless. Use when asked to start or launch the dojo, play training boards, test a belt, Ki, raid or story change in the real page, check a viewport, or confirm a fix works in the browser.
---

Decimal Dojo is one self-contained 7.8 MB `index.html` (art, lesson videos and
Pixel FX inlined; no build). An agent drives it with
`.claude/skills/run-decimal-dojo/driver.mjs`: it serves the folder on
`http://127.0.0.1:4173`, opens headless Chromium (Playwright), and reads one
command per line from stdin.

All paths below are relative to `decimalDojo/`.

## Prerequisites

None to install in the Claude Code cloud container: Node 22 and Playwright with
Chromium are preinstalled (`require('playwright')` resolves via `NODE_PATH`).
Do not run `npx playwright install`.

## Run (agent path)

Fresh student -> skip story -> pick fighter -> three boards (right, wrong, right) -> home:

```bash
node .claude/skills/run-decimal-dojo/driver.mjs < .claude/skills/run-decimal-dojo/training.cmds
```

Expect `Board broken! +10 Ki`, a `Blocked! −10 Ki ... The answer is ...` result,
a home screen for `Tester`, a `decimal-dojo-v1` save and `no errors`.
Screenshots land in `/tmp/shots/` (`dd-board-right.png`, `dd-board-wrong.png`,
`dd-home.png`). Look at them with the Read tool.

Opening story over `file://` (the README's "no server needed" mode):

```bash
node .claude/skills/run-decimal-dojo/driver.mjs --file <<'EOF'
goto index.html
tap #op-next
sleep 3000
ss dd-story-2
errors
quit
EOF
```

Commands (`help` prints this too):

| command | what it does |
|---|---|
| `goto <page.html>` | open a page from the folder (`index.html`, `versions/decimal-dojo-fighters.html`) |
| `click <selector>` | Playwright click (`#id`, `button:has-text("Choose Karate")`) |
| `tap <selector>` | DOM `el.click()`, skips visibility/stability waits (needed for pulsing buttons) |
| `fill <sel> <text>` / `select <sel> <value>` / `press <key>` | input |
| `wait <sel>` / `sleep <ms>` | waits |
| `text [sel]` / `buttons` / `storage` / `errors` | observe (`buttons` lists visible buttons with ids) |
| `eval <js>` | run an expression in the page, prints JSON |
| `ss [name]` | screenshot to `/tmp/shots/<name>.png` |
| `size WxH` / `clear` / `quit` | viewport, wipe localStorage + reload, exit |

Flags: `--file`, `--reduced-motion`, `--size 1366x768`, `--profile DIR` (keep
saves between runs), `--port N`, `--shots DIR`, `--keep-going`.

### Direct invocation (logic changes)

The game script is a classic `<script>`, so `state`, `submit()`, `nextQuestion()`,
`changeKi()`, `show2()`, `fmt()` and friends are reachable from `eval`. To answer
whatever board is showing, define the helper used in `training.cmds`:

```
eval window.right = () => { const q = state.cur.q; return q.choices ? q.ansStr : (q.pre ? fmt(q.ans, 2) : show2(q.ans)); }; [state.cur.q.ask, right()]
eval submit(right())
```

## Run (human path)

Double-click `index.html` (works from `file://`, verified with `--file`). Useless headless.

## Test

No automated test suite in the repo; `training.cmds` is the smoke. Per Playtest
Lab, report these runs as **automated browser tests** in headless Chromium, not
device testing or human playtesting.

## Gotchas

- **`q.ans` is stored in thousandths** (0.1 is `100`, 66.94 is `66940`). Never
  `submit(String(q.ans))`; format it with `show2()` (or `fmt(q.ans,2)` when
  `q.pre` is `$`), as `resultHTML()` does.
- **First visit opens the story overlay** over the name screen; `click #op-skip`.
  It sets `decimal-dojo-intro` so later loads skip it.
- **`#op-next` never becomes "stable"** (endless pulse animation), so `click`
  times out on it. Use `tap #op-next`.
- **Picking a fighter plays a ~2 s animation**; the buttons go `[disabled]` and
  `#trainBtn` clicks do nothing until it ends. `wait #trainBtn` then `sleep 2000`.
- **The first board of each skill opens a lesson video**; `click #lesson-skip`.
- **A right answer fills `#result` only after the board-break animation**
  (~1.5 s); a wrong answer fills it at once. `sleep 1500` before `text #result`.
- **`goto index.html` takes 1-2 s** (7.8 MB parse); the driver waits for `load`.
- **Every driver run starts with an empty save.** Use `--profile DIR` to keep
  one; `http://127.0.0.1:4173` and `file://` are different saves.
- **A failed command stops a piped script**; use `--keep-going` to explore.
- **Bare `import 'playwright'` fails in an `.mjs`** here (only on `NODE_PATH`,
  which ESM ignores); the driver uses `createRequire`.

## Troubleshooting

- **`TypeError: Cannot read properties of null (reading 'q')`** from `eval state.cur...`:
  no board is active yet (still on home, or the lesson overlay is up). Run `buttons`.
- **`EADDRINUSE 127.0.0.1:4173`**: another driver is still running. Stop it or pass `--port 4174`.
