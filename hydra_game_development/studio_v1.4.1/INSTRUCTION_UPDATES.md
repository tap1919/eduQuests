# Instruction updates for v1.4.1

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

These changes follow from the v1.4.1 upgrade. They are PROPOSED and not applied: the root instruction files and the Claude Project settings change only with the director's approval. Until they are applied, code sessions read `studio_v1.4/` (historical; same rules, older status labels) and design sessions keep the v1.4 controller text.

## Root AGENTS.md (D12)
| Line | Current | Proposed |
|---|---|---|
| 1 | `# HYDRA engineering instructions — v1.4` | `# HYDRA engineering instructions — v1.4.1` |
| 6 | path `studio_v1.4/` "(the pack is marked draft for Creative Director review)"; fallback "If v1.4 is inaccessible … v1.3" | path `studio_v1.4.1/` "(published, D13)"; fallback "If v1.4.1 is inaccessible … v1.4, then v1.3" |
| 8 | "relative to the v1.4 directory" | "relative to the v1.4.1 directory" |
| 26 | `studio_v1.4/SETUP_CHATGPT.md` | `studio_v1.4.1/SETUP_CHATGPT.md` |

Optional clarification: title the last section "Codex routing (Codex only; Claude Code follows CLAUDE.md)", because CLAUDE.md imports the whole of AGENTS.md.

## Root CLAUDE.md (D12)
| Line | Current | Proposed |
|---|---|---|
| 1 | `# Claude Code — HYDRA v1.4` | `# Claude Code — HYDRA v1.4.1` |
| 5 | `studio_v1.4/SETUP_CLAUDE.md` | `studio_v1.4.1/SETUP_CLAUDE.md` |

Gap for review: a Claude Project thread can also hold the repository, acting as design and code session at once. Neither file says that the handoff and authorization gates still apply inside one session. A one-sentence rule would close it.

## Claude Project instructions (and the ChatGPT Project, if used)
Replace the pasted controller with `01_PROJECT_INSTRUCTIONS.txt` from this directory. Differences from v1.4: title "MASTER CONTROLLER v1.4.1" and the KNOWLEDGE path `studio_v1.4.1/` with v1.4 as the disclosed fallback. Its length stays under the 8,000-character limit (PACKAGE_VALIDATION.md).
