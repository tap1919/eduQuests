# Art and asset standards

Version 1.3 | 2026-12-15 | Draft for Creative Director review

Create an art bible: approved references, palette, proportions, line weight, lighting, perspective, facing, density, UI typography and contrast. Preserve existing style; do not force pixel art. Asset manifest: ID, path, role, format, dimensions, grid, pivot, facing, source/license, version, approval. Keep masters separate from exports; PNG for alpha, WebP/JPEG for appropriate backgrounds, SVG for suitable vector UI. Use nearest-neighbor only for true pixel art; avoid text baked into UI where possible. Lowercase hyphenated stable filenames; do not silently rename existing paths. Review at target scale, including silhouettes, alpha edges, clipping and lighting. Verify dimensions programmatically.
