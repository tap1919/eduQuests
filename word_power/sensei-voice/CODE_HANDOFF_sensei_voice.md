# HYDRA CODE HANDOFF: Talking DJ Sensei in Word Power I

Date: 2026-12-19. Mode: Hybrid (D15). Director approval: Lou chose "Approve, wire into Word Power I" on 2026-12-19, after approving the talking preview.
Lead heads: 04 Sprite & Animation, 08 Sound & Music. Support: 06 UI/UX, 09 Educational Design, 11 QA.
Skills and files: edu-game-polish (build checklist D18), HEAD_04, HEAD_08, Sprite Factory 3.0 folder, playtest_lab DEVICE_TEST_MATRIX and RELEASE_GATE (v1.4.3), LottieFiles motion skill (read-only reference, R7 draft).

## Objective
Add DJ Sensei's 8 recorded lines (ElevenLabs "Eric Indigo") to Word Power I, with Rhubarb mouth timings, at fixed game moments.

## Source and output
- Source: project files `word-power/word-power-play.zip` (index.html md5 01a85622..., identical to PR #7 `word_power/book1/game/index.html`).
- Output: NEW files `word-power/sensei-voice-pilot/word-power-play-voice.zip` and `word-power-scorm12-voice.zip`. The originals stay untouched (rollback = keep using them).

## Scope (hook points)
| Line | Moment |
|---|---|
| 01 welcome | First tap in a session (browsers block sound before a tap) |
| 02 correct | Practice quiz right answer; Word Tag win; any other non-labelled celebration |
| 03 try again | Practice quiz first wrong answer (hint + retry already shown) |
| 04 hint | Word Tag: second miss on a word while the hint is still closed (once per word) |
| 05 streak | Word Tag streak reaches 3; practice quiz 3 first-try answers in a row |
| 06 level up | Labelled celebrations (PERFECT, STAR EARNED, YOU WON, test passed) and Word Tag level unlocked |
| 07 test start | Pre-test, post-test or culminating test starts |
| 08 goodbye | NOT wired: the book has no in-game exit, and a closing page cannot play sound |

Graded tests (pre, post, culminating) get no correct/wrong voice during questions, so the voice never hints at answers (D09).

## Rules
- Caption toast (mini Sensei + line text) bottom-left for every line; pointer-events none, so it never blocks a tap.
- Uses the game's existing mute (FX mute, `bookOfWords.v1.mute`). Muted: caption still shows, no sound.
- Reduced motion (OS setting): voice + caption play, mouth stays still, no slide-in.
- Only one line at a time; a new line waits its turn or is dropped; same line no more than once per 25 s, except welcome/test start.
- Audio files in `wp/` (`sensei-0N-*.mp3`, 64 kbps mono, ~200 KB total) so the SCORM builder picks them up.
- Never blocks play; SCORM wrapper untouched.

## Acceptance tests
Headless: 1024x768 first, then the device matrix sizes; no console errors; each hook fires the right line; mute and reduced motion; toast does not cover the answer buttons at 1024x768; SCORM mock-LMS still reports score and completion. Human: director listens on a classroom device (NOT RUN until then).

## Rollback
Use the original zips. All voice code is in one block marked `SENSEI VOICE` plus one-line hook calls (`SV.say(...)`); removing them restores the old game.

## Update 2026-12-20: Games pack + Word Power II
- Lou chose the Games pack, then said "build it and then update book 2 as well".
- New lines (ElevenLabs Eric Indigo, eleven_v4, 1 take each, about 90 credits): 09-battle-start, 10-battle-win, 11-battle-lose, 12-unscramble-close. Rhubarb cues in mouth-cues/.
- src/patch2.py runs after patch.py. Opposites Battle: 09 at the start of each battle, 10 on a win (through celebrate), 11 on a loss. Silent during the timed rounds. Unscramble: miss with green letters = 12, miss with none = 03, from the 2nd miss with no hint used = 04, every 3-win streak = 05, a win with 2+ misses = 02.
- Fix: celebrations no longer say "Level up!" (they used to on a battle win, Unscramble perfect, story star and test results at 90%+). Only a real Word Tag level unlock says it now.
- Phone landscape: during Battle the caption sits top-left over the health bars so it doesn't cover the rival's line or the answers.
- src/build_voice.py rebuilds all four zips from the untouched originals: Word Power I play + SCORM (sensei-voice-pilot/), Word Power II play + SCORM (book2/word-power-ii/*-voice.zip, assets in wp2/). The SCORM manifests list the 12 mp3s.
- Previous WP I voice zips are kept in previous-2026-12-19/.
- Tests (headless only): src/test5.js (Battle + Unscramble, 1024x768 and 844x390, both books), src/test.js (welcome, practice, graded test silent, mute, reduced motion), scormtest.mjs (both SCORM zips). All pass with no page errors. Not played by a person.
