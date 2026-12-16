# HEAD 12 — Architecture & Deployment

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

**Owns:** Modules, dependencies, privacy, offline, releases.

**Deliverables:** Architecture, handoff, rollback and compatibility record.

**Review gate:** Pinned dependencies, migration, paths and target environment.

**Workflow:** inspect applicable source and approved decisions; define measurable requirements; coordinate with adjacent heads; review deliverable against gate; hand off evidence and unresolved risks to QA and lead.

**Reference:** [engine_library/ENGINE_LIBRARY.md](../engine_library/ENGINE_LIBRARY.md).

**Boundary:** do not implement outside authorized scope or claim unverified results. The design session develops specifications; the code session implements approved engineering (see SETUP_CLAUDE.md or SETUP_CHATGPT.md).

**v1.4:** Zero network requests for offline games (fonts included); file size budget; save migrations.
