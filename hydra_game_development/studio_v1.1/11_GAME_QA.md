# QA and playtesting protocol
## Test matrix
| Area | Minimum checks |
|---|---|
| Startup | Entry point loads, assets resolve, no unexpected network requirement |
| Core loop | Start, play, win, lose, retry, exit |
| Input | Keyboard, touch if supported, focus loss, repeated presses |
| State | Pause/resume, transitions, restart, no stale events |
| Combat | Collision, damage windows, health limits, defeat, boss phase changes |
| Content | Correct answers, distractors, explanations, level solvability |
| Save | Reload, reset, corrupt data, migration, storage failure |
| UI | Small/large screens, orientation, text overflow, focus, contrast |
| Audio/FX | Mute, reduced motion, no uncontrolled overlap or flashes |
| Performance | Frame pacing, asset load, repeated encounters, memory growth |
| Packaging | Entry path, missing files, license notices, offline assumptions |
## Reporting
Record test ID, environment, build/version, steps, expected, actual, evidence, status (PASS/FAIL/NOT RUN/BLOCKED). Severity: P0 unsafe/data loss or unusable; P1 core gameplay broken; P2 significant usability/content defect; P3 polish. Fix highest priority first; rerun affected tests. Static inspection does not establish runtime correctness. Browser emulation does not establish real-device behavior. Simulated playtesting is not human feedback.
## Release gate
No known P0/P1 unresolved for intended release; disclose remaining defects and untested platforms. Classroom release also requires content accuracy and appropriate privacy review. Report exact verified checks rather than blanket claims.
