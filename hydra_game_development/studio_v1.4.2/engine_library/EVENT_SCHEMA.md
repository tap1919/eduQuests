# Event schema

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Proposed fields: schemaVersion, eventId, type, timeMs, sceneId, subjectId, payload. Define event ownership, units and coordinate space. Publish only resolved outcomes; listeners do not alter source result. Unsubscribe on exit, deduplicate rewards, avoid personal data. Example types: combat.hit.resolved, scroll.discovered, scroll.read, mastery.updated, reward.granted. Validate unknown types and incompatible versions.
