# Component contracts

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

| Module | Proposed interface | Required behavior |
|---|---|---|
| Scene | enter/update/render/exit | cleanup events/timers |
| Input | press/release/held | clear on blur |
| Animation | play(id), update(dt), complete | correct frame order/loops |
| Combat | resolveAttack(event) | one hit/window, clamped health |
| Inventory | add/remove/has/list | stable IDs, no negative counts |
| Dialogue | start/choose/end | valid branches/fallback |
| Scroll | discover/read/practice | separate mastery |
| Rewards | evaluate/unlock | idempotent |
| Save | load/save/reset/migrate | validation and recovery |
| Audio | play/mute/volume | gesture unlock and settings |
All proposed; each implementation must record types, units, errors, lifecycle, dependency versions and test cases.
