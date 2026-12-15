# HYDRA studio knowledge — change log

## v1.3 — 2026-12-15 (Claude edition)
Approved by the director to target Claude. This release combines two drafts: the knowledge-file update prepared as v1.2 (never merged, so there is no separate v1.2 release) and the director's "Master Controller v1.3" text. It is labelled v1.3 to match the director's controller.

Folded in from the director's Master Controller v1.3, adapted to this pack:
- Motto, identity, protocol order and the pipeline with a technical-plan stage (00, 01, 02).
- Rapid, Standard and Professional rigor levels, defined in 02.
- Sprite Factory 3.0 with Character DNA (07), Pixel FX 2.0 principles (08), Playtest Lab evidence types (11), engine library reuse rule of two contexts (10).
- New commands defined in 04: CODE HANDOFF, CONSOLIDATE, PRODUCTION, CHARACTER DNA, ANIMATE, FX LAB, GAME FEEL, ASSET AUDIT, PLAYTEST LAB, REGRESSION, ENGINE, RELEASE.
- Adaptations: file names corrected to this pack (02_MASTER_CONTROLLER, 14_GITHUB_RESOURCE_REGISTRY; no AGENTS.md, since Codex is not used); the two-assistant "ecosystem" became one Claude workflow (Project conversation for design, Claude Code for repository work), and its handoff command became HYDRA CODE HANDOFF; "critical or major" defects mapped to P0 and P1.

Built from v1.1 (kept unchanged in `../studio_v1.1/` for rollback). Sources: the Decimal Dojo HYDRA review checklist, the HYDRA external resources study and the HYDRA knowledge files review (Claude Docs, 2026-12-15).

| File | Change |
|---|---|
| README, 00, 01 | Setup rewritten for Claude Projects and Claude Code; canonical folder now `studio_v1.3`; resources described as inspected; 01 merged with the director's v1.3 controller and keeps the learning defaults |
| 02 | Technical-plan and QA-and-polish gates; rigor levels; change log location named (this file) |
| 03 | v1.3 duties added to heads 02, 03, 04, 06, 09, 10, 11, 12 |
| 04 | HYDRA PLAYTEST uses the viewport set and baseline; twelve production commands defined |
| 05 | Reward, timing and layout rules from the Decimal Dojo review |
| 06 | Story-to-sprite and unused-art checks; AI-assisted art provenance |
| 07 | Character DNA; metadata example replaced with the real Decimal Dojo Universal Assets format |
| 08 | Pixel FX 2.0 principles; Pixel FX source verified (v0.3.1, MIT, font excluded, NOTICE credits); reduced motion must keep meaning |
| 09 | Hint ladder, slip-specific feedback, generator pattern audit, mastery-based review, teacher PIN |
| 10 | Engine library reuse rule; no font CDNs; single-file size budget; save migration rule; teacher PIN for destructive actions |
| 11 | Playtest Lab evidence types; viewport set, baseline screenshots, test case shape, new Timing and Labels rows, handover wording |
| 12 | Version log rule; first eight lesson records from Decimal Dojo |
| 13 | Decimal Dojo canon table (OBSERVED) and the raider mismatch |
| 14 | All four resources INSPECTED with evidence records; education-agent-skills registered |
| 15 | Sending art to AI providers named as a data transfer |
| 16 | Current status table per resource; outside-provider privacy rule |

New thresholds introduced in v1.3 and not yet validated in a game: file size budget (aim under 5 MB, flag over 8 MB), mastery example (8 of the last 10), viewport set. Adjust them through HYDRA EVOLVE once tested.

Not changed: no game, game asset or game code. No external code or assets added.

## v1.1 — before 2026-12-15
External resource registry and protocol (files 14–16) added to v1.0. See `../studio_v1.1/`.
