# Pixel FX — effects production playbook — v1.3
## Scope
Impact bursts, slash arcs, dust, magic, particles, explosions, healing, UI reward cues and environmental effects. Match game art rather than applying effects indiscriminately.
## Pixel FX 2.0 principles
- Event-driven: gameplay events spawn effects; effects never decide outcomes.
- Contact synchronization: the impact frame of an effect lines up with the gameplay contact (hit, answer judged, belt earned), not with when the animation happened to start.
- Cleanup: every effect ends or is removed on scene change; nothing lingers off screen.
- Bounded load: cap simultaneous effects and particles per effect and per screen; drop the oldest rather than slow the game.
- Reduced motion: a calm variant that keeps the message (below).
## Effect specification
ID, trigger, anchor, draw layer, duration, frame grid or procedural parameters, blend mode, scale, color, max simultaneous instances, cleanup rule, reduced-motion variant. Effects never determine damage; gameplay events trigger effects.
## Workflow
Inventory runtime renderer and asset conventions; select sheet or procedural effect; make a frame plan (anticipation → impact → decay); produce requested assets; validate alpha, dimensions, frame timing and boundaries; integrate only when authorized; test overlap and performance.
## Runtime practices
Use elapsed time, cap particle counts, reuse objects where profiling justifies it, clean up on scene changes. Avoid rapid flashes, excessive camera shake and full-screen overlays; keep any large flash to three or fewer per second (WCAG 2.3.1). Provide nonvisual feedback. Test high-frequency triggers. Example: impact effect 6 frames at 15 fps = 0.4 seconds; nonlooping; spawn at hit location; destroy after last frame.
## Reduced motion
Reduced motion means calmer, not absent. Keep the message: show a still frame, a short fade or static text in place of the moving effect. Never let a reduced-motion setting remove information the player needs (a banner, a reward, a hit). Test every effect with reduced motion on.
## The pixelfx library (verified 2026-12-15)
- Source: github.com/patch-gg/pixelfx, inspected from the director's archive pixelfx-main.zip (no git history, so no commit hash; SHA-256 begins 930c7c16d8a1a6c4). Version 0.3.1.
- Licence: MIT, © 2026 Patch and © 2026 Hugo Duprez. NOTICE.md also credits Sprite Fusion's pixel-art VFX (Hugo Duprez, MIT) for `src/core/sim.js` and several effects, and Hollow Crown (rehan-remade, MIT) for `src/core/act.js`. Ship the MIT notice with any game that uses it, and include the NOTICE credits in the game's credits.
- Not covered: `gallery/fonts/PatchPixel-Regular.woff2` is Patch's own font, all rights reserved. Never ship it. The pixel lettering in `src/core/font.js` is MIT code and may be used.
- Contents: 244 effects in 21 categories, one file each under `src/fx/<category>/`. Browser core with no runtime dependencies: `createFrame`, `createFx`, `fx.update(dt)`, `fx.draw(frame, "back"|"front")`, `composite`; `createAct` plays an effect acted out by a 24×38 stand-in character. Effects take `seed`, `palette`, `flip` and their own options.
- Tools: Node 18+ scripts render PNG sheets with Aseprite-style JSON; GIF and MP4 previews need ffmpeg. Bundling uses esbuild (dev only). No network calls found in its code.
- Limits: no reduced-motion option of its own (HYDRA must supply one); acted effects are drawn for the 24×38 stand-in, so only free-standing effects suit large painted characters.
- In use: Decimal Dojo bundles `explosions/firework-burst`, `ui/combo-counter` and `ui/confetti` with the MIT notice; it currently disables all effects under reduced motion and does not include the NOTICE credits (both open items).
## Other external tools
For any other effect library or generator, inspect the exact source, licence, dependencies and availability before integrating (file 16). Record provenance and actual verified results.
