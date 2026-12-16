# Agent Sprite Forge adapter

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Reference: https://github.com/0x0funky/agent-sprite-forge. **Inspected 2026-12-15** from agent-sprite-forge-main.zip (v0.7.0, MIT, bundles no third-party code). Not installed or run.

- Five skills: `generate2dsprite`, `video2dsprite`, `generate2dmap`, `generate2dmedia`, `codeart2d`, plus about 90 deterministic Python tools.
- Generation goes through paid APIs (OpenAI, Google, xAI, BytePlus, fal.ai) or a signed-in Codex/Grok CLI: art and prompts leave the project. Needs director approval of provider, budget and content.
- Offline tools worth piloting: `sheet_qc.py` (art over cell lines, empty cells, identity and baseline drift) and `export_engine.py` (Aseprite-style JSON for Phaser/PixiJS).
- Requirements: Python 3.10+, numpy, Pillow, scipy, ffmpeg, Node. Tested on Windows only; editor imports verified at parse level only (`docs/known-limitations.md`).
- v0.7 is built for pixel art; Decimal Dojo's sheets are painted 320 px cells. Its `animation-clips.json` schema differs from HYDRA's; convert rather than mix.

Proposed isolated pilot: run `sheet_qc.py` on one approved Decimal Dojo sheet in a sandbox; compare its findings with visual review; reject if it does not fit painted art.
