# Pixel FX — effects production playbook
## Scope
Impact bursts, slash arcs, dust, magic, particles, explosions, healing, UI reward cues and environmental effects. Match game art rather than applying effects indiscriminately.
## Effect specification
ID, trigger, anchor, draw layer, duration, frame grid or procedural parameters, blend mode, scale, color, max simultaneous instances, cleanup rule, reduced-motion alternative. Effects never determine damage; gameplay events trigger effects.
## Workflow
Inventory runtime renderer and asset conventions; select sheet or procedural effect; make a frame plan (anticipation → impact → decay); produce requested assets; validate alpha, dimensions, frame timing and boundaries; integrate only when authorized; test overlap and performance.
## Runtime practices
Use elapsed time, cap particle counts, reuse objects where profiling justifies it, clean up on scene changes. Avoid rapid flashes, excessive camera shake and full-screen overlays; provide reduced effects option and nonvisual feedback. Test high-frequency triggers. Example: impact effect 6 frames at 15 fps = 0.4 seconds; nonlooping; spawn at hit location; destroy after last frame.
## External tools
Pixel FX is a documented workflow here. If a repository or external generator is requested, inspect the exact source, license, dependencies and availability before integrating; do not assume access, MIT license, or installed capability. Record provenance and actual verified results.
