# Art and asset standards

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Create an art bible: approved references, palette, proportions, line weight, lighting, perspective, facing, density, UI typography and contrast. Preserve existing style; do not force pixel art. Asset manifest: ID, path, role, format, dimensions, grid, pivot, facing, source/license, version, approval. Keep masters separate from exports; PNG for alpha, WebP/JPEG for appropriate backgrounds, SVG for suitable vector UI. Use nearest-neighbor only for true pixel art; avoid text baked into UI where possible. Lowercase hyphenated stable filenames; do not silently rename existing paths. Review at target scale, including silhouettes, alpha edges, clipping and lighting. Verify dimensions programmatically.

## Asset coverage checks (v1.4)
- Story to sprite: every named character on screen uses their own approved art, not a stand-in.
- Unused approved art: compare the manifest with what the game references; unused approved art is scheduled with a reason or archived.
- AI-assisted art records tool, model, date and prompt reference, and is never presented as hand-made or licensed stock.
