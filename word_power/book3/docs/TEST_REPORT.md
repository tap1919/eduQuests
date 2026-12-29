# Word Power III: Computer Systems and Networks, test report

Build 2, 2026-12-29 (new card art). **Not yet played by a person. Not run on a real tablet, a Dell desktop or Schoology itself.**

- Mode: Hybrid (handoff written first: `../CODE_HANDOFF.md`).
- Heads: lead 09 Educational Design and 05 Game Programmer; support 02 World Building, 06 UI/UX, 11 QA.
- Skill: edu-game-polish.
- Studio files used: templates/CODE_HANDOFF, standards/EDUCATION, playtest_lab/DEVICE_TEST_MATRIX and RELEASE_GATE, specialist profiles 05, 06, 09, 11.
- Base: the Word Power II play copy. Books I and II and both repos were not changed.

## What changed in build 2
- 41 of the 60 cards now use the redesigned art from tap1919/vocabulary commit b3faf4e. The other 19 cards were not part of that redesign.
- Every word on the 41 new cards was read against the book: titles, definitions, links, sentences and questions all match, so no questions, games or story text changed.
- The packet loss repair was dropped because the new picture does not need it. Nine repairs remain, all on cards that were not redesigned.
- All tests below were run again on this build.

## Results (automated, headless Chromium, final build)
| Test | Result |
|---|---|
| 60 cards, 6 sets of 10, no missing pictures | PASS |
| 13,560 generated questions: four different choices, one right answer | PASS (4 hints use the everyday word "data"; harmless) |
| Final test: 30 different words | PASS |
| Word Tag won with all 60 words on all 3 levels | PASS |
| Unscramble won with all 50 words it uses | PASS (10 words skipped: three-letter initials and the like) |
| Mix-Up Battle: free first miss, heart on second, pause, extra time, win, lose | PASS |
| Story: all 60 words appear; all 15 chapter checks earn a star; hint and retry | PASS |
| Coach: hint, retry, own-words check | PASS (238 of 240 look-alike answers caught) |
| Six screen sizes, no sideways scrolling | PASS (battle scrolls up to 53 px down on small phones) |
| Schoology package against a pretend gradebook: score, passed at 70, progress restored | PASS |
| Own save file, separate from Books I and II | PASS |
| Real device, real Schoology, human playtest | NOT RUN |

Sizes: 1024x768, 1024x600, 1366x768, 768x1024, 390x844, 844x390. Total size 7.6 MB unzipped, up from 5.5 (target 5, warning 8), because the new art is more detailed.

## Known limits
- Two look-alike answers can still pass the coach's own-words check: "authentication" for digital certificate, "Wi-Fi" for Ethernet. The coach matches key words; it does not truly understand writing.
- The word list was checked against the 2020-21 College Board framework, not the fall 2027 one.
- 34 of the 60 words appear only once in the story.
- The story cover is a placeholder (`story-cover-prompt.md`).
- Nine card pictures were repaired on the book's copies only.
- Two Sensei battle voice lines were left out because they say "opposite".
- Rights for the card pictures have not been checked.

## Skipped from the checklist, and why
- One single file: Word Power uses index.html plus a picture folder, like Books I and II.
- pixelfx and the navy and neon look: kept Word Power's own effects and graffiti style to match the series.
- Sprite Factory and Pixel FX Factory: no new sprites or effects were made.
- Old iPad (iOS 10) mode: not tested.

## Rollback
Build 1 is in `previous-build-1/`.
