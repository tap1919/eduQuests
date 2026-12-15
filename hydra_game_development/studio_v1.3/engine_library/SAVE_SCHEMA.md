# Save schema

Version 1.3 | 2026-12-15 | Draft for Creative Director review

Proposed schemaVersion, gameId, progress (checkpoint, unlockedScrolls, readScrolls, mastery, achievements), settings (muted, reducedMotion). Validate before applying, handle malformed data/quota, preserve compatible prior progress, document reset and migration. LocalStorage and IndexedDB are origin-specific; file URLs and private mode may behave differently. Prefer validated export/import or common-origin storage after review; no mandatory cloud accounts. Do not store secrets/student identifiers. See ../templates/SAVE_EXAMPLE.json.
