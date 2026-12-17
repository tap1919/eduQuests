# Consolidated implementation roadmap

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

| Phase | Deliverable | Exit gate |
|---|---|---|
| 1 Knowledge | master controller, 12 profiles, five playbooks, registry, standards, tests | director reviews local package |
| 2 Publication | separate versioned studio directory, project instruction update, fresh initialization | explicit upload authorization; verify retrieved ref/files |
| 3 QA baseline | source/asset review, current behavior and test tooling review | baseline and known defects recorded |
| 4 Factory pilots | one character package and three candidate effects | approved assets, playback, reduced motion, performance |
| 5 Engine | shared scroll and smallest supporting modules | independent and scoped integration tests |
| 6 Cross-game validation | second game reuse, regressions, release evidence | director release approval |

Status (v1.4.2, 2026-12-16): BUILD CHECKLIST added from the Word Climb lesson (D18); no phase or gate changed. Status (v1.4.1): Phase 1 complete (D01, D08). Phase 2 publication done for v1.3 (D03), v1.4 (D11) and v1.4.1 (D13); fresh initialization on v1.4 run 2026-12-15 in Claude Code at commit e4609fa; project instructions updated to v1.4.1 (D16; the director pastes them into each project). Architecture frozen (D17). Approved pilot order: Power of Ten: The Lost Civilization, then Decimal Dojo (D04); select character/encounter after source review. Phase 3 next: read-only QA baseline and remaster planning for Power of Ten, with no game changes until separately approved. Priorities: knowledge → QA baseline → asset/FX pilots → reusable modules → cross-game verification. The design session drafts, designs and reviews; the code session implements approved engineering and executes tests. The four external resources were inspected from the director's archives on 2026-12-15 (03_RESOURCE_REGISTRY.md); none is integrated or runtime-tested. Risk controls: preserve v1.1, v1.3 and v1.4, pin versions, avoid rewrites, validate learning content and saves, test target devices, keep rollback. No new game engine required.

v1.4 note: Phase 1 knowledge now includes verified resource evidence and Decimal Dojo lessons. Phase 3 (QA baseline) can start from the Decimal Dojo review checklist; Phase 4 pilots must use the Pixel FX reduced-motion rule.

Status (v1.4.3, 2026-12-17, D19): editorial knowledge package approved after a read-only Power of Ten pilot. No phase or release gate changed. Fresh initialization and game implementation require separate evidence.
