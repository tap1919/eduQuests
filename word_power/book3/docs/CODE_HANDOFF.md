# HYDRA CODE HANDOFF: Word Power III, Computer Systems and Networks

Date: 2026-12-28. Mode: Hybrid (D15). Studio knowledge: v1.4.2.

- **Game / version / ref:** Word Power III v1.0. Base: Word Power II with voice, `book2/word-power-ii/word-power-ii-play-voice.zip` in project files (Books I and II are not edited). Cards: `tap1919/vocabulary`, `APCSP/`, main, commit e3052e9 (read only).
- **Heads:** lead 09 Educational Design and 05 Game Programmer; support 02 (story), 06 (UI), 11 (QA).
- **Objective:** a third book in the exact Word Power style that teaches 60 AP CSP words about computer systems and networks, offline, plus a SCORM 1.2 package.
- **Source paths:** `book3/src/` (words, story, questions, build, tests). Output: `book3/word-power-iii/`.
- **Instruction files:** CLAUDE.md and AGENTS.md of tap1919/eduQuests apply.
- **Approved by the director (2026-12-28):** the third book itself; the 60 core words; the story "The Lost Signal"; the Mix-Up Battle for all 60 words.
- **Allowed changes:** a copied engine in project files; images prepared as copies.
- **Exclusions:** no change to any GitHub repo, no paid generation, no installs, no Word Climb edition, no workbook.
- **Dependencies and rights:** engine, fonts, DJ Sensei art and 12 voice lines are reused from Book II. Cards are the director's. Image rights and the voice licence for classroom use are still unchecked, as for Books I and II.

## What changes in the engine, and why
| Part | Book II | Book III |
|---|---|---|
| Battle | synonym / opposite | Mix-Up: read a clue, choose from look-alikes |
| Battle miss (D09) | answer shown on the first miss | first miss names the slip and gives a second try with no heart lost; second miss costs a heart and shows the answer |
| Battle time (D09) | no pause or extra time | Pause button, and Extra time doubles the beats |
| Word Tag, Unscramble | single lowercase words | phrases, hyphens, capitals and initials |
| Word Tag Legend clue, tests, practice | synonym / opposite | Mix-Up clue |
| Coach "Check it" and story checks (D09) | answer shown on the first miss | one hint and a second try; stars count first tries only |
| Word popup in the story | SAME / OPPOSITE | DON'T MIX UP |
| Offline coach | synonyms | key ideas per word; names the look-alike it sounds like |

## Acceptance tests (expected results)
1. Opens offline with 60 cards, no console errors, no failed files.
2. Save key is `bookOfWords3.v1.`; Books I and II saves are untouched.
3. Every generated question has 4 different choices, one right answer, and does not print the answer in the question.
4. Every look-alike offered in the Battle is a wrong answer for that clue (read by hand, structure checked by code).
5. Battle: first miss keeps the heart and allows a retry; second miss costs one; Pause stops the clock; Extra time doubles it; a full battle can be won and lost.
6. Word Tag and Unscramble can be won with every one of the 60 words on every level that uses it.
7. Story: 60 pages, 15 checks, all 60 words highlighted at least once.
8. No overlap or sideways scrolling at 1024x768, 1024x600, 1366x768, 768x1024, 390x844, 844x390.
9. SCORM 1.2 with a mock LMS: best final test score, passed at 70, progress restored.

- **Baseline:** Book II voice build runs clean in the same test runner.
- **Sequence:** data, build script, engine patches, tests, screens, zips, report.
- **Rollback:** delete `book3/word-power-iii/`; nothing else depends on it.
- **Evidence:** `TEST_REPORT.md` and `screens/`.
- **Remaining risks:** not yet played by a person; fall 2027 AP CSP framework not checked; mock LMS only; story cover is a placeholder drawing.
