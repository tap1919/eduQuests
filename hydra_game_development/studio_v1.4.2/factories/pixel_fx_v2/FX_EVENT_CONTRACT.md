# FX event contract

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Logic emits a resolved event with eventId, type, timeMs, sceneId, subjectId, optional position and outcome. FX/audio/UI subscribe without mutating gameplay state. Example: combat.hit.resolved → impact, cue, health display. Define coordinate space and units; deduplicate event IDs where needed; unsubscribe and clear on scene exit. Sound: user gesture unlock, mute/volume, avoid excessive overlap, provide visible equivalent and license record. No audio or FX should determine scoring.
