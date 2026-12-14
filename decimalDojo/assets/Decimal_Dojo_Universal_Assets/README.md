# Decimal Dojo expanded edition
16 sets • 168 individual frames • sunrise temple background
See rivals.jpg for the 72 added poses and review_contact_sheet.jpg for the original ten sets. Use sheet.png with animations.json. Raw source sheets are for reference only.

Rocco the Rice Thief | White to Orange | rice_rush
Vex the Scroll Snatcher | Green to Purple | scroll_swirl
Brutus the Board Breaker | Brown and Black | board_burst

Each rival has 16 left-facing action poses and eight views. Brutus turnaround row 0 column 3 uses a mirrored back-right view. The normalized sheet restores the eight-view order. Use the 125 ms action frames as a starting point. Return attacks and hit to guard, hold block while active, and hold victory or defeat until dismissed. No gameplay changes. Verification scores are editorial assessments. Timing and integration remain untested.

## Original batch
# Decimal Dojo Universal Asset Package

96 individual transparent PNG frames, 10 sprite sets, and one sunrise temple background.

## Included
- Ryo: action (16), turnaround (8)
- Blaze: action (16), turnaround (8)
- Master Ninja: action (16), turnaround (8), teleport (4), ending (4)
- Karate hero: ending (8)
- Ninja hero: ending (8)
- Sunrise temple background, 1920 x 880

Kage and the original hero action sheets were references; the boss document marks Kage as already done. They are not newly generated assets in this batch.

## Files in each set
`sheet.png` is the cleaned, aligned atlas. `frames/` contains identical full-cell PNGs. `animations.json` lists frame rectangles, names, pivots, facing, playback order, suggested durations and looping. `source_sheet.png` preserves the original selected generation, before alignment and alpha cleanup.

Use the exported sheet, not the source sheet, with the JSON metadata. Coordinates start at the top left. Frame indices start at 0; frames are in row-major order. Names use lowercase snake_case. Pivots use pixel coordinates within each frame. Place each pivot at the same world ground position when animating. Do not trim the individual PNG canvases without adjusting the pivot.

Action sheets: 1280 x 1280, 320 px cells. Turnarounds: 1792 x 896, 448 px cells. Hero endings: 1280 x 640. Master ending and teleport: 1280 x 320. Sizes are rounded to exact equal-cell grids rather than the approximate source-document dimensions.

Boss actions face left. Hero endings face right. Turnarounds follow front, front-left, left, back-left, back, back-right, right, front-right. Turnarounds are view selections, not a looping action.

Punch, kick and special each use four frames. Block, hit, defeat and victory are separate single-frame states, never one combined reaction animation. Idle aliases the guard frame. Timings are starting values for implementation; tune them to combat speed. Endings are eight story poses with suggested holds, not in-between animation frames.

## Verification
See verification.json for alpha, atlas/frame equality, naming, margins and source-boundary checks. See review_contact_sheet.jpg for all ten aligned sets. All final sprite cells have transparent outer margins and a shared ground anchor per set. Source drawings can retain small stylistic and pose variations; these are generated key poses, not rigged animation. The scenic background is intentionally opaque.

No engine-specific code or project files are included.
