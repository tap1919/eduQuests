# Art and asset standards — v1.3
Create a game-specific art bible: reference style, palette, line weight, lighting, camera perspective, character proportions, facing, pixel density, UI typography and contrast. Never force pixel art onto games with a different approved style.
## Asset manifest
Each record: asset ID, relative path, role, format, width/height, frame grid, origin/pivot, facing, source/license, version, approval state. Distinguish original, generated, licensed and placeholder assets. Do not imply placeholder art is client work or licensed stock.
## Production rules
Keep original masters separate from exports. Use PNG for alpha sprite sheets; WebP/JPEG for suitable backgrounds; SVG for simple vector interfaces when supported. Use nearest-neighbor sampling for true pixel art, appropriate smooth scaling otherwise. Avoid text baked into UI images where localization or accessibility matters. Name files lowercase with hyphens and stable IDs; do not silently rename referenced assets.
## Review
Check silhouettes at target size, color separation, clipping, margins, alpha edges, consistent perspective and lighting. Inspect actual exports; verify dimensions programmatically. Maintain game-specific style across batches. Do not assert generated frame consistency without reviewing it.
## Asset coverage checks (v1.3)
- Story to sprite: every named character who appears on screen uses their own approved art, not a stand-in. List each character, the sprite set it uses and where.
- Unused approved art: compare the asset manifest with what the game references. Approved art that is unused is either scheduled (with a reason) or archived.
- Generated or AI-assisted art records its tool, model, date and prompt reference in the manifest, and is never presented as hand-made or licensed stock.
