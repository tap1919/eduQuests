# Sprite Factory — production playbook
## Input brief
Character ID, role, style reference, target game size, sheet dimensions, rows/columns, action list, facing, frame duration, pivot, background/alpha, file naming. Use existing approved assets as reference when accessible. If no format specified, choose a reversible format and label it proposed.
## Workflow
1. Inventory existing sprites and runtime animation definitions. Identify missing states.
2. Build a frame plan: idle, walk/run, attack, hit, block, defeat, victory as appropriate. Map each action to ordered cell indices, FPS, loop flag and optional event frames.
3. Produce sheet with equal cells, stable character proportions, consistent baseline and no labels or shadows unless requested. Keep each sprite within its cell.
4. Inspect alpha, bounds, identity, orientation and pose continuity. Crop/export cells without resampling unless requested; resize using appropriate filtering.
5. Export source sheet, individual frames, metadata and preview; zip only requested assets. Preserve originals.
## Metadata example (illustrative, not existing asset)
```json
{"id":"hero","sheet":"hero.png","cellWidth":128,"cellHeight":128,"columns":4,"rows":4,"facing":"left","pivot":{"x":64,"y":112},"animations":{"idle":{"frames":[0,1,2,3],"fps":6,"loop":true},"attack":{"frames":[4,5,6,7],"fps":12,"loop":false,"hitFrame":6}}}
```
Indices are zero-based, row-major; hitFrame refers to sheet index. Visual frame and gameplay collision are separate. Never infer actual hitboxes from artwork without verifying in runtime. Use an explicit collision shape and state-specific hit windows. Preview loops and verify exports. Sprite Factory 2.0 is a workflow label, not an installed engine or tool.
