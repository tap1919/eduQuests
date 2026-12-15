# Game architecture and proposed engine library — v1.3
## Platform choices
HTML5/JS: static offline-capable builds when feasible; use local assets, relative paths and avoid external CDN dependencies for offline deployment. This includes web fonts: no Google Fonts or other font CDNs; embed fonts locally after checking their licence, or use system fonts. Verify with a network-request check (11).
Single-file HTML games: set a size budget (aim under 5 MB; flag anything over 8 MB for older tablets). Load large media such as lesson videos on demand instead of decoding everything at start. Record the file size in each handoff. Python/Pygame: document Python and dependency versions, run command and platform assumptions. Scratch: use native sprites, broadcasts and variables; document project constraints. Choose platform per brief, not by defaulting to a universal engine.
## Engine library rules
Prefer small verified modules; never require an engine migration. A module becomes "reusable" only after independent tests and use in two distinct games or contexts; until then it is a game-specific module. Each module records interface, version, dependencies, error behavior, tests and rollback.
## Module contract catalog (specification only)
| Module | Proposed interface | Acceptance checks |
|---|---|---|
| Scene manager | enter/update/render/exit | No leaked input, timers or entities |
| Input | action map, press/release/held | Keyboard and touch equivalent; focus loss clears state |
| Animation | play(id), update(dt), complete | Correct frame order and loop behavior |
| Combat | attack event, hit resolution, cooldown | One hit per intended window; health clamped |
| Inventory | add/remove/has/list | No negative quantities; stable IDs |
| Dialogue | start(node), choose(option), end | Valid graph and fallback |
| Scrolls | discover(id), read(id), practice(id) | Discovery distinct from mastery |
| Rewards | evaluate(event), unlock(id) | Idempotent awards; transparent rules |
| Save | load/save/reset/migrate | Invalid data handled; versioned schema |
| Audio | play/mute/volume | User gesture unlock; persistent preference where appropriate |
## Example save contract (proposal)
```json
{"schemaVersion":1,"gameId":"example","progress":{"checkpoint":"start","unlockedScrolls":[],"mastery":{},"achievements":[]},"settings":{"muted":false,"reducedMotion":false}}
```
Every save carries `schemaVersion`; loading runs one small migration function per version step (v1→v2→v3) and keeps a backup of the previous save until the new one loads cleanly. Validate imported data; handle corruption/quota errors; no secrets or sensitive student details in browser storage. On shared devices, destructive actions on another player's record (remove, reset) need a teacher PIN or confirmation. LocalStorage is origin-specific, not guaranteed across files/devices or private browsing. For shared universe use a common origin or explicit export/import with validation before considering accounts/server sync. Never promise persistence without testing target host.
## Release
Pin dependencies as applicable, use case-correct paths, include README and attribution, package actual runnable files. Verify ZIP contents, entrypoint, assets and relative links. Test offline behavior when possible. Keep previous release for rollback. Do not push/deploy without authorization. Repository references are not proof of access. Library implementations belong in a separate code repository once actually built and tested.
