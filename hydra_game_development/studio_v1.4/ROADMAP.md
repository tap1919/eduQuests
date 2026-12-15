# Consolidated implementation roadmap

Version 1.4 | 2026-12-15 | Draft for Creative Director review

| Phase | Deliverable | Exit gate |
|---|---|---|
| 1 Knowledge | master controller, 12 profiles, five playbooks, registry, standards, tests | director reviews local package |
| 2 Publication | separate studio_v1.3 directory, project instruction update, fresh initialization | explicit upload authorization; verify retrieved ref/files |
| 3 QA baseline | source/asset review, current behavior and test tooling review | baseline and known defects recorded |
| 4 Factory pilots | one character package and three candidate effects | approved assets, playback, reduced motion, performance |
| 5 Engine | shared scroll and smallest supporting modules | independent and scoped integration tests |
| 6 Cross-game validation | second game reuse, regressions, release evidence | director release approval |

Phase 1 approved for drafting only. Later phases are not authorized. Proposed pilot Power of Ten then Decimal Dojo; select character/encounter after source review. Priorities: knowledge → QA baseline → asset/FX pilots → reusable modules → cross-game verification. The design session drafts, designs and reviews; the code session implements approved engineering and executes tests. The four external resources were inspected from the director's archives on 2026-12-15 (03_RESOURCE_REGISTRY.md); none is integrated or runtime-tested. Risk controls: preserve v1.1, pin versions, avoid rewrites, validate learning content and saves, test target devices, keep rollback. No new game engine required.

v1.4 note: Phase 1 knowledge now includes verified resource evidence and Decimal Dojo lessons. Phase 3 (QA baseline) can start from the Decimal Dojo review checklist; Phase 4 pilots must use the Pixel FX reduced-motion rule.
