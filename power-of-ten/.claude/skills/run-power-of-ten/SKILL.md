---
name: run-power-of-ten
description: Run, play, drive and screenshot Power of Ten (The Lost Civilization) headless. Use when asked to start or launch the game, play Chapter One, test a seal or Falling Seals change in the real page, check a viewport, or confirm a fix works in the browser.
---

Power of Ten is a static HTML/JS game (no build, no dependencies). An agent
drives it with `.claude/skills/run-power-of-ten/driver.mjs`: it serves the
folder on `http://127.0.0.1:4173`, opens headless Chromium (Playwright), and
reads one command per line from stdin. Two ready command scripts sit beside it.

All paths below are relative to `power-of-ten/`.

## Prerequisites

None to install in the Claude Code cloud container: Node 22 and Playwright with
Chromium are preinstalled (`require('playwright')` resolves via `NODE_PATH`).
Do not run `npx playwright install`.

## Run (agent path)

Play Chapter One end to end from a fresh save (includes a wrong answer + hint):

```bash
node .claude/skills/run-power-of-ten/driver.mjs < .claude/skills/run-power-of-ten/chapter1.cmds
```

Expect seven `✦ ...` success lines, `You awakened the archive.`, a saved
`power-of-ten-ch1-v1` with `"crystals":140` and `no errors`.
Screenshots land in `/tmp/shots/` (`ch1-00-cover.png`, `ch1-04-wrong-then-hint.png`,
`ch1-08-complete.png`). Look at them with the Read tool.

Falling Seals (timed rounds, pause/resume, wrong lane -> guided retry):

```bash
node .claude/skills/run-power-of-ten/driver.mjs < .claude/skills/run-power-of-ten/falling-seals.cmds
```

Ad-hoc driving: pipe a heredoc. Example that loads every page and checks for errors:

```bash
node .claude/skills/run-power-of-ten/driver.mjs <<'EOF'
goto falling-seals.html
ss pages-falling-seals
goto mummy-battle.html
ss pages-mummy-battle
goto scribes.html
goto rounding-ruins.html
goto place-value-scroll.html
goto rounding-scroll.html
errors
quit
EOF
```

Viewport check (D14 baseline starts at 1024x768): is the primary action above the fold?

```bash
node .claude/skills/run-power-of-ten/driver.mjs <<'EOF'
goto index.html
clear
size 1024x600
eval (r=>[Math.round(r.bottom), innerHeight])(document.querySelector('#start').getBoundingClientRect())
ss vp-1024x600-cover
size 768x1024
ss vp-768x1024-cover
quit
EOF
```

Commands (`help` prints this too):

| command | what it does |
|---|---|
| `goto <page.html>` | open a page from the folder |
| `click <selector>` | Playwright click (`#id`, `[data-tile="2"]`, `text=Foo`, `button:has-text("Next")`) |
| `tap <selector>` | DOM `el.click()`, skips visibility/stability waits |
| `fill <sel> <text>` / `select <sel> <value>` / `press <key>` | input |
| `wait <sel>` / `sleep <ms>` | waits |
| `text [sel]` / `buttons` / `storage` / `errors` | observe (`buttons` lists visible buttons with ids) |
| `eval <js>` | run an expression in the page, prints JSON |
| `ss [name]` | screenshot to `/tmp/shots/<name>.png` |
| `size WxH` / `clear` / `quit` | viewport, wipe localStorage + reload, exit |

Flags: `--file` (load over `file://`, the classroom double-click mode),
`--reduced-motion`, `--size 1366x768`, `--profile DIR` (keep saves between runs),
`--port N`, `--shots DIR`, `--keep-going`.

### Direct invocation (logic changes)

Each page is a classic script, so its top-level functions and `let`/`const`
variables are reachable from `eval`. Most PRs here touch that logic
(lane picking, Guardian rule, expanded-form checking), so test it directly:

```bash
node .claude/skills/run-power-of-ten/driver.mjs <<'EOF'
goto index.html
eval [expandedValid('6 + 200 + 40',[200,40,6]), expandedValid('2 + 4 + 6',[200,40,6]), numberInput('4,005.08')]
quit
EOF
```

prints `[true,false,4005.08]`. In `falling-seals.html`, `answer(options.indexOf(examples[roundIndex][1]))`
answers the current round correctly whatever the random lane order.

## Run (human path)

Double-click `index.html`: it runs from `file://` with no server (verified with the
driver's `--file` flag; all seven pages load with no errors). Useless headless.

## Test

There is no automated test suite in the repo. The two `.cmds` scripts are the
regression smoke. Per Playtest Lab, report these runs as **automated browser
tests** in headless Chromium: they are not device testing or human playtesting.

## Gotchas

- **Every driver run starts with an empty save** (fresh browser context). Chain
  steps in one script, or pass `--profile /tmp/pot-profile` to keep localStorage.
  Saves are per origin: `http://127.0.0.1:4173` and `file://` are different saves,
  and so is a different `--port`.
- **A seal solved but not continued is replayed after reload.** The save records
  `solved:[1]` but `stage` only advances on `#next` ("Continue expedition"), so a
  resumed game shows the seal unsolved again. Click `#next` before quitting.
- **Seal ids:** Seal 1 `#tens` then `#new-value` = 50 (Check stays disabled until
  exactly 50); Seals 2/5 tiles: click `[data-tile="N"]` then `[data-slot="i"]`;
  Seal 3 `[data-scan="4"]`, `#place`, `#value`; Seals 4/6 `#expanded`; Seal 7
  `#standard`, `#value`. Check is always `#check`, next is `#next`.
- **Toasts and confetti linger** into the next screenshot for about a second;
  `sleep 1500` before `ss` if you need a clean frame.
- **Falling Seals timed rounds start at round index 2**; practice rounds 0-1 have
  no timer and no `#pause`. Pause freezes `#time-left` width; `press P` resumes.
- **A failed command stops a piped script** (otherwise every later step waits out
  its 5 s timeout). Use `--keep-going` for exploratory runs.
- **Bare `import 'playwright'` fails in an `.mjs`** here: the package is only on
  `NODE_PATH`, which ESM ignores. The driver uses `createRequire`.
- `document.fonts.check()` returns true even for fonts not loaded; do not use it
  to verify the bundled OFL fonts.

## Troubleshooting

- **`ERROR locator.click: Timeout 5000ms exceeded`** on `#next` right after start:
  the save resumed mid-seal (see above) or you are on a different screen. Run
  `buttons` to see what is clickable.
- **`EADDRINUSE 127.0.0.1:4173`**: another driver is still running. Stop it or pass `--port 4174`.
