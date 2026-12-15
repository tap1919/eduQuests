# Decision register

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

| ID | Decision | Status |
|---|---|---|
| D01 | Draft consolidated Phase 1 knowledge package | APPROVED by user 2026-12-15 |
| D02 | Retain twelve heads and preserve prior studio/game files | Design baseline |
| D03 | Publish studio_v1.3 and update project instructions | APPROVED by user 2026-12-15: published by director commit 609ee73 ("Publish approved HYDRA Game Studio v1.3 knowledge pack"); recorded in v1.4.1 |
| D04 | Power of Ten first pilot, Decimal Dojo second | PROPOSED |
| D05 | Shared scroll content and local persistence | PROPOSED |
| D06 | External installs, runtime integrations and game edits | NOT AUTHORIZED |
| D07 | Claude is the primary platform; ChatGPT setup kept as a thin alternative over one shared core | APPROVED by user 2026-12-15 |
| D08 | Build v1.4 on the published v1.3 pack, adding verified resource findings and Decimal Dojo review rules | APPROVED by user 2026-12-15 (drafting); publication recorded as D11 |
| D09 | Learning defaults: hint before reveal, free help, slip-specific feedback, mastery-gated ranks, pause and extra time | PROPOSED; awaiting explicit director review. Written into v1.4 standards and project instructions as defaults and published with v1.4 (D11), but no separate approval of the rules themselves is recorded |
| D10 | Four external resources INSPECTED (03_RESOURCE_REGISTRY.md) | Evidence recorded 2026-12-15 |
| D11 | Publish HYDRA v1.4 in `studio_v1.4/` | APPROVED by user 2026-12-15: PR 3 merged by the director at 17:27:58 UTC (merge commit ee81085) |
| D12 | Create and publish repository engineering instructions: root `AGENTS.md` (shared rules, Codex) and `CLAUDE.md` (Claude Code, imports AGENTS.md) | APPROVED by user 2026-12-15: director commits 9d2cec6 and e4609fa; confirmed in the v1.4.1 authorization |
| D13 | v1.4.1 documentation-only cleanup in `studio_v1.4.1/`, published directly to `setup/initial-import`; v1.4 kept as historical | APPROVED by user 2026-12-15 (written authorization in the project thread) |

## Awaiting director review (v1.4.1)
Not approved; do not treat as approved until the director decides:
- D02: status reads "Design baseline", not an explicit approval.
- D04 pilot order and D05 shared scrolls and local persistence: PROPOSED.
- D09 learning defaults: PROPOSED (see above). 01_PROJECT_INSTRUCTIONS and standards/EDUCATION.md already apply them by default "unless the director decides otherwise".
- Unvalidated thresholds from v1.4: file size budget (under 5 MB, flag over 8 MB), mastery example (8 of last 10), viewport starting list.
- D06 remains NOT AUTHORIZED (external installs, runtime integrations, game edits).

New record: ID, date, decision, status (APPROVED/PROPOSED/ASSUMED/SUPERSEDED), authority, affected files, evidence, rollback. Do not treat drafting approval as approval of runtime architecture.
