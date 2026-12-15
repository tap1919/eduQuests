# QA and playtesting protocol — v1.3
## Playtest Lab: evidence types
Report each result under one of: static inspection; automated component or browser test; actual device test (name the device); human playtest (who, how many, what they did). Never present one type as another.
## Viewport set
Test every browser game at: 1024×768 (classroom desktop), 1024×600 (short laptop), 1366×768, iPad portrait 768×1024 and landscape 1024×768 with touch, and one phone in both orientations when phones are supported. Browser emulation is not a real device; say which sizes ran on real hardware.
## Baseline first
Before changing an existing game, play it untouched and keep screenshots of the title, first play screen and a typical result screen at each viewport. Compare after every change.
## Test case shape
Each scripted check is before → input → after: establish the starting state, act with real input, confirm the change, then restart and confirm it resets. A check that asserts an already-true value proves nothing.
## Test matrix
| Area | Minimum checks |
|---|---|
| Startup | Entry point loads, assets resolve, no unexpected network requirement |
| Core loop | Start, play, win, lose, retry, exit |
| Input | Keyboard, touch if supported, focus loss, repeated presses |
| State | Pause/resume, transitions, restart, no stale events |
| Combat | Collision, damage windows, health limits, defeat, boss phase changes |
| Content | Correct answers over thousands of generated items, distractors, explanations, pattern audit (shortcut strategies do not beat chance), slip feedback, level solvability |
| Save | Reload, reset, corrupt data, migration, storage failure |
| UI | Viewport set below; primary action visible without scrolling; no text off screen or overlapping; banners never cover the problem; text size and contrast; focus |
| Audio/FX | Mute; reduced motion keeps every message (banners, rewards) as still content; no more than three flashes a second; no uncontrolled overlap |
| Timing | Timers start after intro banners and stop under pause and every overlay; extra-time setting works |
| Labels | On-screen labels match current rules (durations, unlock conditions, penalties shown equal penalties applied) |
| Performance | Frame pacing, asset load, repeated encounters, memory growth |
| Packaging | Entry path, missing files, licence and NOTICE credits, offline assumptions, zero network requests for offline games (fonts included), file size against budget |
## Reporting
Record test ID, environment, build/version, steps, expected, actual, evidence, status (PASS/FAIL/NOT RUN/BLOCKED). Severity: P0 unsafe/data loss or unusable; P1 core gameplay broken; P2 significant usability/content defect; P3 polish. Fix highest priority first; rerun affected tests. Static inspection does not establish runtime correctness. Browser emulation does not establish real-device behavior. Simulated playtesting is not human feedback. End every handover with each requested feature marked built, missing, broken or not assessed, and state "not yet played by a person" until the director or students have played it.
## Release gate
No known P0 (critical) or P1 (major) unresolved for intended release; disclose remaining defects and untested platforms. Classroom release also requires content accuracy and appropriate privacy review. Report exact verified checks rather than blanket claims.
