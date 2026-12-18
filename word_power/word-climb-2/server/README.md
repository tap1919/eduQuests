# Word Climb II (v0.2.0: Classic Climb + Wall Dash)

A timed vocabulary climb on the 60 Word Power II (Book 2) words with a class leaderboard,
run from a classroom computer on the school LAN. HYDRA: Hybrid mode, D09 learning defaults.

## Run
- `node server.js` (Node 18+; developed on Node 22). No npm packages, no internet, no CDNs.
- Students: `http://<LAN-IP>:8081/?c=<CLASS>`; board: `/board?c=<CLASS>`; teacher: `http://localhost:8081/teacher` (localhost only).
- Port 8081, or the next free port. Env for testing: `PORT`, `WC_DATA_DIR`, `WC_NO_BROWSER=1`, `WC_RUN_SECONDS`, `WC_MIN_READ_MS`.
- Tests: `node --test tests/engine.test.js`

## Files
- `server.js` HTTP server, sign-in, runs (server-side timer and answer checking), teacher API, JSON save file.
- `lib/game.js` question engine (types, levels, hints, slip feedback, distractor safety).
- `lib/qr.js` QR encoder written for this game (byte mode, ECC M, v1-9). Decode-verified with OpenCV.
- `content/words-book2.json` 60 words: CARDS + BATTLE syn/ant from word-power-play index.html, memory links from word-power-book1-words.xlsx.
- `public/` play, board and teacher pages (system fonts, vanilla JS).
- `saved-scores/word-climb-2-data.json` created at runtime (+ `.bak`). Unreadable file is kept aside and a new one started.

## Rules as built
- 5-minute run (teacher can set 7.5 / 10 min per student). Pause any time; question hidden while paused.
- Level up every 5 correct. L1 meaning (3 choices), L2 meaning both ways, L3 sentence blank + meaning,
  L4 blank / same / opposite, L5 unscramble / same / opposite, L6+ everything mixed, same-part-of-speech distractors.
- Points: first try 10 x level + streak bonus (+5 per streak step, max +25); second try 5 x level. No lives.
- Wrong answer: named slip + hint + second try. Second miss: answer shown with meaning and example, clock stopped, word returns later in the run.
- Hints free (no points, no streak loss). Choice taps under 1.2 s after a question appears are not counted ("take a second to read").
- Data: first name, last initial, scrypt-hashed 4-digit PIN, scores, missed-word counts. 5 wrong PINs = 2-minute lock.

## Wall Dash (v0.2)
- Second game, picked on the Ready screen. Opens after one Classic run (or at once if the teacher turns Classic off).
- 5 lanes, player-paced climbing; junk falls (knocks back 2 holds, never costs hearts); book words fall as tiles.
  Catch a word = SAME / OPPOSITE question about it. A word that hits the floor splats: -3 seconds.
- 3 hearts: 1st miss -1/2 heart + hint + retry; 2nd miss shows the answer and slides you to the level's start. Out of hearts ends the run (score kept).
  5 first-try answers in a row refill 1/2 heart. Top ledge opens after 3 right answers per level.
- Wall Dash checks answers in the browser (Classic checks on the server). The server issues a run id and caps the
  posted score and level by how long the run lasted, so a faked score cannot run away.
- Teacher page: per class On/Off switch for each game, and Wall Dash falling junk Normal / Slower / Off.
- Files: `public/dash.js`, `public/dash.css`; `/words.js` and `/game.js` are served from `content/` and `lib/game.js`.

## Start files
- Windows: `Start Word Climb (Windows).bat`. Mac: `Start Word Climb (Mac).command`. Ubuntu: `Start Word Climb (Ubuntu).sh`.
