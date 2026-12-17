# Game design standard

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Gameplay first: meaningful choices, readable feedback, fair progression, replayability where useful. Educational mechanics must teach rather than merely interrupt play. GDD: audience, platform, session length, controls, accessibility, fantasy, three pillars, core loop, resources, rules, win/loss, checkpoints, difficulty, encounters, UI states, art/audio, content, assets, saves, privacy, scope, acceptance criteria and exclusions. Teach safely, practice, combine, assess; telegraph threats; verify alternate puzzle solutions. Keep encounter data separate from engine where feasible. Avoid coercive streaks, monetized random rewards and public rankings for children.

## Reward and timing rules (v1.4)
- What the screen says changed must equal what actually changed; if a floor blocks a penalty, show no loss.
- Multipliers may speed up points but never replace accuracy for ranks or unlocks.
- Timers start only after intro banners clear, and stop under any overlay the player opens (pause, scratch pad, help, settings). Every timed mode has pause.
- Labels match current rules (durations, unlock conditions); keep rule values and their labels in one place.
## Layout rules (v1.4)
- The primary action (Next, Submit, Continue) stays visible without scrolling on every size in playtest_lab/DEVICE_TEST_MATRIX.md, starting at 1024x768.
- Banners and celebrations never cover the active problem or answer box.
- Backgrounds fill the whole scrollable area.
- A title screen offers a short "How to play" (three steps or fewer).
