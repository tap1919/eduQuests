# External Pixel FX adapter

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Reference: https://github.com/patch-gg/pixelfx. **Verified 2026-12-15** from the director's archive pixelfx-main.zip (no git history; SHA-256 begins 930c7c16d8a1a6c4).

- Version 0.3.1 (`package.json`, `.claude-plugin/plugin.json`). MIT, © 2026 Patch and © 2026 Hugo Duprez.
- NOTICE.md credits Sprite Fusion's pixel-art VFX (Hugo Duprez, MIT) for `src/core/sim.js` and several effects, and Hollow Crown (rehan-remade, MIT) for `src/core/act.js`. Ship the MIT notice and include the NOTICE credits in game credits.
- `gallery/fonts/PatchPixel-Regular.woff2` is all rights reserved: never ship it. The pixel lettering in `src/core/font.js` is MIT code.
- 244 effects in 21 categories, one file each under `src/fx/<category>/`. Browser core with no runtime dependencies: `createFrame`, `createFx`, `fx.update(dt)`, `fx.draw(frame, "back"|"front")`, `composite`; `createAct` acts an effect out on a 24x38 stand-in character. Effects take `seed`, `palette`, `flip` and their own options.
- Node 18+ tools render PNG sheets with Aseprite-style JSON; GIF/MP4 previews need ffmpeg; esbuild is dev-only. No network calls found in its code.
- Limits: no reduced-motion mode of its own; acted effects suit only small characters.
- In use: Decimal Dojo bundles `explosions/firework-burst`, `ui/combo-counter` and `ui/confetti` with the MIT notice. Open items: it switches all effects off under reduced motion instead of a calm variant, and lacks the NOTICE credits.
- Agent Sprite Forge's `fx_pixelfx.py` can render pixelfx effects to frames with provenance and CREDITS (inspected, not run).

Start with reviewed local exports or the existing bundled layer; isolate the dependency, enforce instance caps, test offline and verify no gameplay change with FX disabled. No software installed by this pack.
