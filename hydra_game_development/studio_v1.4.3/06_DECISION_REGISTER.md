# Decision register

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

| ID | Decision | Status |
|---|---|---|
| D01 | Draft consolidated Phase 1 knowledge package | APPROVED by user 2026-12-15 |
| D02 | Retain all twelve specialist heads and preserve previous studio versions and existing game files | APPROVED by user 2026-12-15 (final configuration approval) |
| D03 | Publish studio_v1.3 and update project instructions | APPROVED by user 2026-12-15: published by director commit 609ee73 ("Publish approved HYDRA Game Studio v1.3 knowledge pack"); recorded in v1.4.1 |
| D04 | Power of Ten: The Lost Civilization is the first production pilot, followed by Decimal Dojo | APPROVED by user 2026-12-15 (final configuration approval) |
| D05 | Shared educational scroll system and local persistence | APPROVED by user 2026-12-15 as design direction; implementation requires separate approval |
| D06 | External installs, runtime integrations and game edits | NOT AUTHORIZED |
| D07 | Claude is the primary platform; ChatGPT setup kept as a thin alternative over one shared core | APPROVED by user 2026-12-15 |
| D08 | Build v1.4 on the published v1.3 pack, adding verified resource findings and Decimal Dojo review rules | APPROVED by user 2026-12-15 (drafting); publication recorded as D11 |
| D09 | Learning defaults: hint before reveal, free help, slip-specific feedback, mastery-gated ranks, pause and extra time | APPROVED by user 2026-12-15 (final configuration approval) |
| D10 | Four external resources INSPECTED (03_RESOURCE_REGISTRY.md) | Evidence recorded 2026-12-15 |
| D11 | Publish HYDRA v1.4 in `studio_v1.4/` | APPROVED by user 2026-12-15: PR 3 merged by the director at 17:27:58 UTC (merge commit ee81085) |
| D12 | Create and publish repository engineering instructions: root `AGENTS.md` (shared rules, Codex) and `CLAUDE.md` (Claude Code, imports AGENTS.md) | APPROVED by user 2026-12-15: director commits 9d2cec6 and e4609fa; confirmed in the v1.4.1 authorization |
| D13 | v1.4.1 documentation-only cleanup in `studio_v1.4.1/`, published directly to `setup/initial-import`; v1.4 kept as historical | APPROVED by user 2026-12-15 (written authorization in the project thread) |

| D14 | Technical standards: 5 MB target and 8 MB warning are flexible performance guidelines, not mandatory limits; mastery of 8 of the last 10 is a proposed threshold to validate in playtesting; the current device and viewport matrix is the initial testing baseline | APPROVED by user 2026-12-15 (final configuration approval) |
| D15 | Three operating modes: Design, Engineering and Hybrid (design and engineering in one session). Hybrid keeps the same approvals, CODE HANDOFF record, QA standards and authorization gates | APPROVED by user 2026-12-15 (final configuration approval) |
| D16 | Synchronize platforms: root AGENTS.md and CLAUDE.md reference v1.4.1 with Codex-only and Claude-only sections separated; master project instructions updated for D02–D05, D09, D14, D15, D17 in `studio_v1.4.1/` | APPROVED by user 2026-12-15 (final configuration approval) |
| D17 | Freeze studio architecture: no new heads, factories, playbooks, commands or modules; future improvements come from lessons learned in actual game production | APPROVED by user 2026-12-15 (final configuration approval) |
| D18 | BUILD CHECKLIST: before every build read the studio files the work touches, apply the edu-game-polish skill (or its points through the standards) for educational games, and name heads, skills and files used in the report. Published as v1.4.2 in `studio_v1.4.2/`; v1.4.1 kept as historical. Lesson-based tightening under D17: no new heads, factories, playbooks, commands or modules | APPROVED by user 2026-12-16 (project thread). Evidence: Word Climb lesson in LESSONS.md. Affected: 00, 01, 02, SETUP_CLAUDE, SETUP_CHATGPT, root AGENTS.md and CLAUDE.md. Rollback: revert the v1.4.2 commit; v1.4.1 is unchanged |

| D19 | Publish v1.4.3 separate knowledge package: automatic editorial routing using available No AI Slop, preserve canon, voice, educational accuracy and state, allow scoped reversible draft decisions | APPROVED by director 2026-12-17 (publication command). Pilot evidence LESSONS.md; root instructions, prior studio versions, game code and assets unchanged. Rollback: select v1.4.2. |

Still not authorized: D06 (external installs, runtime integrations, game edits) and any Engine Library implementation. Next assignment named by the director: read-only QA baseline and professional remaster planning for Power of Ten, stopping before game changes.

New record: ID, date, decision, status (APPROVED/PROPOSED/ASSUMED/SUPERSEDED), authority, affected files, evidence, rollback. Do not treat drafting approval as approval of runtime architecture.
