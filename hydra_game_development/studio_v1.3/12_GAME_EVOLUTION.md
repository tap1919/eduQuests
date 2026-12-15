# Evolution and handoff — v1.3
HYDRA EVOLVE: inventory milestone changes, identify reusable patterns, document evidence, propose additions or replacements, and request director approval before treating proposals as standards. Do not retrain the model or claim automatic skill upgrades. Keep a version log (CHANGELOG.md) and retire conflicting files; keep the previous version's folder for rollback until the director retires it.
## Reusable lesson template
Date/game/version; problem; approach; evidence (file/test/review); outcome; limitations; reusable rule; affected heads; status (proposed/verified in named environment/approved); next validation.
## HYDRA HANDOFF template
- Game title and version; date; current lead/support; platform and entry point.
- Exact source/asset locations and access requirements; latest runnable package.
- Approved decisions and explicit exclusions; proposed ideas separated.
- Features completed; actual verification evidence and remaining defects.
- Open tasks in priority order; next smallest deliverable and acceptance criteria.
- Asset rights, data handling, deployment status and rollback reference.
- Startup prompt: read this handoff, inspect current files, preserve decisions, respect discussion-only scope.
Never store secrets or student personal data in handoffs. Update only relevant source files. A new chat needs the project instructions and accessible sources, not a promise of perfect memory.
## Lesson records (v1.3)
| Date | Game | Problem | Reusable rule | Heads | Status |
|---|---|---|---|---|---|
| 2026-12-15 | Decimal Dojo | One wrong answer ended the board and revealed the answer | Hint ladder before reveal (09) | 09, 10 | Standard in v1.3; not yet built in the game |
| 2026-12-15 | Decimal Dojo | Sensei's tip cost Ki, discouraging help | Help is free (05, 09) | 09, 10 | Standard in v1.3; not yet built |
| 2026-12-15 | Decimal Dojo | Same generic feedback for every wrong answer | Slip catalogue and slip-specific feedback (09) | 09 | Standard in v1.3; not yet built |
| 2026-12-15 | Decimal Dojo | Next button below the fold at 1024×768; banner over the problem | Viewport set and layout rules (05, 11) | 06, 11 | Standard in v1.3; found by browser emulation, not real devices |
| 2026-12-15 | Decimal Dojo | Google Fonts was the only network request, breaking offline use | No font CDNs; network-request check (10, 11) | 12, 11 | Standard in v1.3; not yet fixed in the game |
| 2026-12-15 | Decimal Dojo | Raiders all drawn as Kage despite story naming Rocco, Vex and Brutus | Story-to-sprite check; canon in 13 (06, 13) | 02, 04 | Standard in v1.3; not yet fixed in the game |
| 2026-12-15 | Decimal Dojo | "Shortest number wins" solved every greatest/least item | Pattern audit for generators (09, 11) | 09, 11 | Standard in v1.3; not yet fixed in the game |
| 2026-12-15 | Decimal Dojo | Reduced motion hid banners entirely | Reduced motion keeps meaning (05, 08, 11) | 06, 08 | Standard in v1.3; not yet fixed in the game |
