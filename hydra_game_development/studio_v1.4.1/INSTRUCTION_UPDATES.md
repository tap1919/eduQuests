# Instruction updates for v1.4.1

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Status: APPLIED under D16 (director's final configuration approval, 2026-12-15). Historical root instruction text remains in git history (commits 9d2cec6 and e4609fa).

## Root AGENTS.md
- Title and paths now name v1.4.1 (`studio_v1.4.1/`, published, D13); fallback is v1.4, then v1.3, disclosed.
- Split into **Shared rules** (Claude Code and Codex) and **Codex only**. Claude Code ignores the Codex-only section.
- Shared rules add operating modes (D15) and the architecture freeze (D17).

## Root CLAUDE.md
- Title and path now name v1.4.1 (`studio_v1.4.1/SETUP_CLAUDE.md`).
- Imports AGENTS.md for the shared rules and adds a **Claude only** section: Claude Code works in Engineering Mode; a Claude Project thread with repository access works in Hybrid Mode with every gate kept.

## Project instructions (Claude Project and ChatGPT Project)
Paste `01_PROJECT_INSTRUCTIONS.txt` from this directory into both projects. It is the same text for both platforms and stays under the 8,000-character limit (PACKAGE_VALIDATION.md).
