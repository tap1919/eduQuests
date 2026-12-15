# HTML5 testing

Version 1.3 | 2026-12-15 | Draft for Creative Director review

Proposed Playwright + Node (not installed; pin reviewed versions). Use local test server where needed, explicit viewport and deterministic fixtures. Check load/errors/assets, start/play/win/lose/retry/exit, keyboard and touch, repeated input, focus loss, pause/restart, transitions and offline operation. Capture screenshots, console logs and actual assertions. Do not equate browser emulation with actual device tests. Avoid tests dependent on arbitrary sleeps; wait for observable state.
