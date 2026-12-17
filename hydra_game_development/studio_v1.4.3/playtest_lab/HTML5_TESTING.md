# HTML5 testing

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Proposed Playwright + Node (not installed; pin reviewed versions). Use local test server where needed, explicit viewport and deterministic fixtures. Check load/errors/assets, start/play/win/lose/retry/exit, keyboard and touch, repeated input, focus loss, pause/restart, transitions and offline operation. Capture screenshots, console logs and actual assertions. Do not equate browser emulation with actual device tests. Avoid tests dependent on arbitrary sleeps; wait for observable state.

## Checks added in v1.4
- Test case shape: before → input → after, then restart and confirm reset; a check that asserts an already-true value proves nothing.
- Network: an offline game makes zero network requests, fonts included (open it as a local file and record every request).
- Timing: timers start after intro banners and stop under pause and overlays.
- Reduced motion: every banner and reward still appears.
- Candidate runners (inspected, not installed): Awesome GameDev Agent Skills `web-game-playtest/scripts/playtest.mjs` (JSON plans, any viewport, offline-file mode flags outside requests) and Claude Code Game Studios `one-shot-check.sh` (off-screen and overlapping text rows; hookless mode). See 03_RESOURCE_REGISTRY.md.
