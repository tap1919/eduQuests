# External resource registry

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Inspected read-only on 2026-12-15 from the director's archives and, for Pixel FX, the director's upload of its source. Nothing was installed or run. Capabilities below were seen in each resource's own docs or code; none has been tested on a HYDRA game. Full study: Claude Doc "HYDRA external resources study".

| ID | Resource | Version / licence | Status | Lead heads | Decision |
|---|---|---|---|---|---|
| R1 | [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | v1.3.0, MIT | INSPECTED | 01, 06, 11, 12 | Mine, don't install. Borrow its headless checker (off-screen and overlapping text, console errors, baseline screenshots) in a sandbox copy, and its role checklists and handover wording |
| R2 | [Awesome GameDev Agent Skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | v3.0.1, Apache-2.0 | INSPECTED | 04, 06, 08, 11, 12 | Adopt selectively: `web-game-playtest`, `game-ui-ux`, `game-feel` accessibility, `save-systems`. No education content |
| R3 | [Agent Sprite Forge](https://github.com/0x0funky/agent-sprite-forge) | v0.7.0, MIT | INSPECTED | 03, 04 | Hold. Pilot offline QC (`sheet_qc.py`) and its Pixel FX bridge only; AI generation sends art to paid outside providers and needs director approval |
| R4 | [Pixel FX](https://github.com/patch-gg/pixelfx) | v0.3.1, MIT, font excluded | INSPECTED; in use in Decimal Dojo | 04, 06, 08 | Keep and extend; see factories/pixel_fx_v2/PIXEL_FX_ADAPTER.md |
| R5 | education-agent-skills plugin (available in the Claude workspace) | not recorded | REGISTERED | 09 | Candidate for hint ladders, error analysis and spaced practice; inspect before use |

## Evidence records
| ID | Source and integrity | Inspected paths | Platforms and dependencies | Risks |
|---|---|---|---|---|
| R1 | Claude-Code-Game-Studios-main.zip; SHA-256 begins fa808b8ecfbf19f2; 794 files | README, CHANGELOG, `.claude/agents` (49), `.claude/skills` (78), `.claude/scripts`, `.claude/hooks` | Claude Code; Python 3, Bash, Chrome/Edge/Chromium; Node recommended | Expects to own the repo root (CLAUDE.md, hooks, settings); `update-check.sh` calls the GitHub API; `/prototype --from` commits and tags a copy. Games without a `window.game` hook (Decimal Dojo) need its hookless mode |
| R2 | awesome-gamedev-agent-skills-main.zip; SHA-256 begins 55d76211a7880f45; 355 files | README, NOTICE, 82 SKILL.md files, `web-game-playtest/scripts/playtest.mjs` | Agent Skills format; examples mostly Godot/Unity; playtest runner needs Node 22+ and Playwright | Apache-2.0: keep LICENSE and NOTICE and mark changes when copying; network install route; playtest modes are not a sandbox |
| R3 | agent-sprite-forge-main.zip; SHA-256 begins e211d814f85e7b6f; 895 files | README, `docs/known-limitations.md`, THIRD_PARTY_NOTICES, five skills and scripts | Python 3.10+, numpy, Pillow, scipy, ffmpeg, Node; tested on Windows only | Paid image/video providers; pixel-art focus differs from painted Decimal Dojo art; own `animation-clips.json` schema; showcase files named after commercial games (not to be used as references) |
| R4 | pixelfx-main.zip (director upload); SHA-256 begins 930c7c16d8a1a6c4; 349 files; no git history | package.json, LICENSE, NOTICE, `src/core`, `src/fx`, `tools`, `skills/pixelfx` | Browser, no runtime dependencies; Node 18+ tools; ffmpeg optional; esbuild dev-only | Patch Pixel font not MIT; no reduced-motion mode |

Before integration follow resources/ADOPTION_PROTOCOL.md and record approval, test results and reviewer. Unknown rights block copying.
