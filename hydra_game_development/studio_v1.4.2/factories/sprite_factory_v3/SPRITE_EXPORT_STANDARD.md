# Sprite export standard

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Package reference/, spritesheets/, frames/, previews/, animations.json, asset-manifest.json, license-and-provenance.md and validation-report.md. Keep source masters untouched. PNG RGBA for transparent sheets. Grid must divide exact sheet dimensions. Record cellWidth, cellHeight, columns, rows, pivot, facing, animations and source version. Export only requested assets; verify relative paths and ZIP contents. Example schema in ../../templates/ANIMATION_EXAMPLE.json.

Working example (v1.4): the Decimal Dojo Universal Assets package (`decimalDojo/assets/Decimal_Dojo_Universal_Assets/`) already follows this standard: per set `sheet.png`, `frames/`, untouched `source_sheet.png` and `animations.json` with `schema_version`, `grid` (columns, rows, cell size), per-frame `rect`, `pivot` and `content_bounds`, an `animations` map and a package `manifest.json`. Use it as the reference for new HYDRA sheets.
