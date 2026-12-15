# Save schema

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Proposed schemaVersion, gameId, progress (checkpoint, unlockedScrolls, readScrolls, mastery, achievements), settings (muted, reducedMotion). Validate before applying, handle malformed data/quota, preserve compatible prior progress, document reset and migration. LocalStorage and IndexedDB are origin-specific; file URLs and private mode may behave differently. Prefer validated export/import or common-origin storage after review; no mandatory cloud accounts. Do not store secrets/student identifiers. See ../templates/SAVE_EXAMPLE.json.

Migration rule (v1.4): one small migration function per version step (v1→v2→v3); keep a backup of the previous save until the new one loads cleanly. On shared devices, destructive actions on another player's record need a teacher PIN.
