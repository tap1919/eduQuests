# Sprite Factory — production playbook — v1.3
## Character DNA (Sprite Factory 3.0)
Before any new art, each character has one DNA record, kept with the game's asset manifest: character ID and name; role and personality in a line; silhouette and proportions (head-to-body ratio, height in cells); palette with hex values; signature features that must always appear; outfit and props; default facing; approved master reference image and its path; do and don't list (for example "scarf always red", "never show the face uncovered"). Every new sheet is checked against the DNA and the master reference. Static single-image sheets remain supported.
## Input brief
Character ID, role, style reference, target game size, sheet dimensions, rows/columns, action list, facing, frame duration, pivot, background/alpha, file naming. Use existing approved assets as reference when accessible. If no format specified, choose a reversible format and label it proposed.
## Workflow
1. Inventory existing sprites and runtime animation definitions. Identify missing states.
2. Build a frame plan: idle, walk/run, attack, hit, block, defeat, victory as appropriate. Map each action to ordered cell indices, FPS, loop flag and optional event frames.
3. Produce sheet with equal cells, stable character proportions, consistent baseline and no labels or shadows unless requested. Keep each sprite within its cell.
4. Inspect alpha, bounds, identity, orientation and pose continuity. Crop/export cells without resampling unless requested; resize using appropriate filtering.
5. Export source sheet, individual frames, metadata and preview; zip only requested assets. Preserve originals.
## Metadata standard (from the Decimal Dojo Universal Assets package)
HYDRA uses the format already built for Decimal Dojo (`decimalDojo/assets/Decimal_Dojo_Universal_Assets/`): one `animations.json` per sprite set beside `sheet.png`, `frames/` and the untouched `source_sheet.png`. Abridged real example from `rocco/action/animations.json`:
```json
{"schema_version":"1.0","character":"rocco","set":"action","sheet":"sheet.png","source_sheet":"source_sheet.png","sheet_size":[1280,1280],"grid":{"columns":4,"rows":4,"cell_width":320,"cell_height":320},"pivot_convention":"bottom-center ground anchor in pixels; identical for all frames","frames":[{"id":"punch_guard","index":0,"file":"frames/rocco_action_00_punch_guard.png","rect":{"x":0,"y":0,"w":320,"h":320},"pivot":{"x":160.0,"y":300}}]}
```
The full file also has an `animations` map (frame order, suggested durations, looping) and, for rivals, a `belt_range`. A package-level `manifest.json` lists every set, its metadata path and frame count. Agent Sprite Forge exports a different schema (`animation-clips.json`); convert rather than mix formats.
Indices are zero-based, row-major; event frames such as a hit frame refer to the sheet index. Visual frame and gameplay collision are separate. Never infer actual hitboxes from artwork without verifying in runtime. Use an explicit collision shape and state-specific hit windows. Preview loops and verify exports. Sprite Factory 2.0 is a workflow label, not an installed engine or tool.
