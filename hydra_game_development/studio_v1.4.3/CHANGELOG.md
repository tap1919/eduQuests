# Changelog

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

v1.4.3 (published 2026-12-17, D19): editorial routing, scoped draft discretion, No AI Slop resource R6 and observed Power of Ten findings. Existing architecture and all prior directories unchanged; root instructions intentionally unchanged. No runtime integration or game edits.

v1.4.2 (published 2026-12-16, D18): lesson-based tightening under the architecture freeze (D17). `../studio_v1.4.1/` kept unchanged as the historical version.
- New BUILD CHECKLIST rule in 01_PROJECT_INSTRUCTIONS (7,716 characters), 02_STUDIO_CONTROLLER, 00_START_HERE, SETUP_CLAUDE and SETUP_CHATGPT: read the studio files the work touches, apply the edu-game-polish skill for educational games (Codex and ChatGPT cover the same points through the standards), name heads, skills and files used.
- Root AGENTS.md (shared Build checklist section; Codex-only list of the skill's points) and CLAUDE.md (invoke edu-game-polish) now reference v1.4.2.
- LESSONS.md adds the Word Climb lesson; D18 recorded; header labels, README, ROADMAP, BASELINE_CROSSWALK, INSTRUCTION_UPDATES, PACKAGE_VALIDATION and MANIFEST.sha256 updated. No head, factory, playbook, command, module, standard, template or game file changed in content.

v1.4.1 final configuration (published, 2026-12-15, revises the first v1.4.1 commit aa9c2bf in place; earlier state stays in git history):
- Decisions approved by the director: D02, D04, D05 (design direction only), D09; new D14 technical-standard rulings, D15 operating modes (Design, Engineering, Hybrid), D16 platform sync, D17 architecture freeze.
- 01_PROJECT_INSTRUCTIONS adds MODES, pilot order, D05/D09/D14 notes and the freeze; 02_STUDIO_CONTROLLER, 04_COMMANDS, SETUP_CLAUDE and SETUP_CHATGPT describe Hybrid Mode; PERFORMANCE_BUDGETS, DEVICE_TEST_MATRIX and EDUCATION carry the D14 rulings; ROADMAP status updated.
- Root AGENTS.md and CLAUDE.md now reference v1.4.1, with shared, Codex-only and Claude-only sections (INSTRUCTION_UPDATES.md records the change).
- MANIFEST.sha256 and PACKAGE_VALIDATION.md regenerated. No game, template, factory playbook, specialist profile, lesson or universe file changed.

v1.4.1 (published, 2026-12-15, commit aa9c2bf): documentation-only administrative cleanup authorized by the director (D13). `../studio_v1.4/` kept unchanged as the historical version.
- Status labels: file headers now read "Version 1.4.1 | Published on setup/initial-import (D13)" instead of "Draft for Creative Director review".
- Decisions: D03 (v1.3 publication) recorded as APPROVED with evidence; new D11 (v1.4 publication, PR 3), D12 (AGENTS.md and CLAUDE.md), D13 (this update). D09 learning defaults left PROPOSED and listed for director review with D02, D04, D05 and the unvalidated thresholds.
- Routing: 00_START_HERE, 01_PROJECT_INSTRUCTIONS, SETUP_CLAUDE, SETUP_CHATGPT, README, ROADMAP and BASELINE_CROSSWALK point to `studio_v1.4.1/` and record publication.
- New: INSTRUCTION_UPDATES.md lists the changes needed in the root AGENTS.md, CLAUDE.md and the Claude Project instructions (not applied).
- PACKAGE_VALIDATION.md and MANIFEST.sha256 regenerated. No specialist profile, standard, factory, template, lesson, universe or game file changed in content.

v1.4 (published 2026-12-15 by PR 3 merge ee81085, D11; drafted as "draft"): built on the published v1.3 pack (unchanged in `../studio_v1.3/`).
- Platforms: one shared core for Claude (primary, D07) and ChatGPT; thin SETUP_CLAUDE.md and SETUP_CHATGPT.md. ChatGPT/Codex wording made neutral ("design session", "code session"). CODEX HANDOFF renamed CODE HANDOFF (old name kept as an alias); template renamed templates/CODE_HANDOFF.md.
- Resources: 03_RESOURCE_REGISTRY.md now records all four resources as INSPECTED with versions, licences, archive hashes, inspected paths and risks; education-agent-skills registered for Head 09. Pixel FX and Agent Sprite Forge adapters rewritten from the inspected source.
- Decimal Dojo review rules: hint ladder, free help, slip-specific feedback, generator pattern audit, mastery-gated ranks, teacher PIN (standards/EDUCATION.md); reward, timing and layout rules (standards/GAME_DESIGN.md); reduced motion keeps the message (standards/ACCESSIBILITY.md, FX_ACCESSIBILITY.md); story-to-sprite and unused-art checks (standards/ART.md); no font CDNs, outside-provider rule (SECURITY_LICENSING.md); viewport set, baseline, network check, size budget and handover wording (playtest_lab/); save migration rule (SAVE_SCHEMA.md).
- Canon: Decimal Dojo facts added to universe/EDU_UNIVERSE.md as OBSERVED.
- New: LESSONS.md (nine lesson records); acceptance criteria ED-01–05 and UI-01–05 (55 total); decisions D07–D10; v1.4 duties in seven head profiles; 01 adds learning defaults and session roles and stays under 8,000 characters.
- New thresholds not yet validated in a game: file size budget (under 5 MB, flag over 8 MB), mastery example (8 of last 10), viewport set.
- Replaces the unmerged "v1.2/v1.3 Claude edition" numbered draft from PR 3; its content is folded in here. No game files changed.

v1.3 (published 2026-12-15 by director commit 609ee73, D03): consolidate v1.1 knowledge and prior v1.2 project instructions into modular controller, individual specialist profiles, Sprite Factory 3.0, Pixel FX 2.0, Playtest Lab, Engine Library and 45 acceptance criteria. See `../studio_v1.3/CHANGELOG.md`.
