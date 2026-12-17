# Animation schema

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Use Sprite Factory metadata: id, sheet, cellWidth, cellHeight, columns, rows, facing, pivot, animations with frames, fps, loop and optional hitFrame. Indices zero-based absolute sheet indices. Validate ranges, positive timing, pivot coordinate space and path. Event emitted at specified frame once per intended action. Adapter must document actual renderer behavior; no inferred collision from pixels.
