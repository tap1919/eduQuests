# HYDRA external resource registry — v1.3
Inspected read-only on 2026-12-15 from the director's archives. Nothing was installed or run. Full study: Claude Doc "HYDRA external resources study". Capabilities below were seen in each resource's own docs or code; none has yet been tested on a HYDRA game.

| ID | Resource | Version / licence | Status | Lead heads | Decision |
|---|---|---|---|---|---|
| R1 | Claude Code Game Studios (Donchitos) | v1.3.0, MIT | INSPECTED | 01, 06, 11, 12 | Mine, don't install. Borrow its headless checker (off-screen and overlapping text, console errors, baseline screenshots) in a sandbox copy, and its role checklists and handover wording |
| R2 | Awesome GameDev Agent Skills (Abhishek Barali) | v3.0.1, Apache-2.0 | INSPECTED | 04, 06, 08, 11, 12 | Adopt selectively. First candidates: `web-game-playtest`, `game-ui-ux`, `game-feel` accessibility, `save-systems`. No education content |
| R3 | Agent Sprite Forge (0x0funky) | v0.7.0, MIT | INSPECTED | 03, 04 | Hold. Pilot offline QC (`sheet_qc.py`) and the Pixel FX bridge only. AI generation sends art to paid outside providers and needs director approval of provider, budget and content |
| R4 | Pixel FX (Patch) | v0.3.1, MIT, font excluded | INSPECTED; in use in Decimal Dojo | 04, 06, 08 | Keep and extend. See 08 for details |
| R5 | education-agent-skills plugin (available in the Claude workspace) | not yet recorded | REGISTERED | 09 | Candidate for hint ladders, error analysis and spaced practice; inspect before use |

## Evidence records
| ID | Source | Integrity | Inspected paths | Platforms and dependencies | Risks |
|---|---|---|---|---|---|
| R1 | Claude-Code-Game-Studios-main.zip (project files) | SHA-256 begins fa808b8ecfbf19f2; 794 files | README, CHANGELOG, `.claude/agents` (49), `.claude/skills` (78), `.claude/scripts`, `.claude/hooks` | Claude Code; Python 3, Bash, Chrome/Edge/Chromium; Node recommended | Expects to own the repo root (its CLAUDE.md, hooks, settings); `update-check.sh` calls the GitHub API; `/prototype --from` commits and tags a copy |
| R2 | awesome-gamedev-agent-skills-main.zip | SHA-256 begins 55d76211a7880f45; 355 files | README, NOTICE, 82 SKILL.md files, `web-game-playtest/scripts/playtest.mjs` | Agent Skills format; examples mostly Godot/Unity; playtest runner needs Node 22+ and Playwright | Apache-2.0: keep LICENSE and NOTICE and mark changes when copying; install route uses the network |
| R3 | agent-sprite-forge-main.zip | SHA-256 begins e211d814f85e7b6f; 895 files | README, `docs/known-limitations.md`, THIRD_PARTY_NOTICES, five skills and their scripts | Python 3.10+, numpy, Pillow, scipy, ffmpeg, Node; tested on Windows only | Paid image and video providers; pixel-art focus differs from painted Decimal Dojo art; own sprite schema; showcase files named after commercial games (do not use as references) |
| R4 | pixelfx-main.zip (director upload) | SHA-256 begins 930c7c16d8a1a6c4; 349 files; no git history | package.json, LICENSE, NOTICE, `src/core`, `src/fx`, `tools`, `skills/pixelfx` | Browser, no runtime dependencies; Node 18+ tools; ffmpeg optional | Patch Pixel font is not MIT; no reduced-motion mode |

## Registry record (for new resources)
Resource ID; exact source URL or file; archive hash or commit/tag; author; license and attribution; inspected paths; candidate techniques; supported platforms; dependencies and permissions; security/privacy/offline fit; integration decision; test evidence; last reviewed date.
## Internal reference
The studio knowledge lives in tap1919/eduQuests, folder hydra_game_development/studio_v1.3. The director also maintains game projects; inspect their actual locations and source before making changes.
## Status lifecycle
REGISTERED → INSPECTED → PROPOSED → APPROVED → INTEGRATED → VERIFIED. Mark BLOCKED or REJECTED with reasons. A resource reference is not an installed tool. Re-inspect when a new version is supplied.
