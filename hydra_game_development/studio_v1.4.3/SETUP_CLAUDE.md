# Setup: Claude

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Primary platform (director decision D07). The shared core is identical for Claude and ChatGPT; only this setup differs.

1. **Design session:** a Claude Project named HYDRA GAME DESIGN STUDIO. Paste `01_PROJECT_INSTRUCTIONS.txt` into the project instructions. Add the pack's Markdown files as project knowledge, or give the project GitHub access to tap1919/eduQuests and point it at `hydra_game_development/studio_v1.4.3/` on `setup/initial-import`.
2. **Code session:** Claude Code (or a Claude session with repository access) on the eduQuests repository. Repository rules go in `CLAUDE.md` only with the director's approval; the root `CLAUDE.md` (which imports `AGENTS.md`) was approved and published (D12). It receives work through HYDRA CODE HANDOFF (`templates/CODE_HANDOFF.md`) and reports evidence back.
3. Start a fresh design conversation with HYDRA GAME INITIALIZE, then HYDRA RESOURCES.
4. **Hybrid Mode (D15):** a Claude Project thread or Claude Code session holding the repository may design and engineer in one place. It keeps the same approvals, CODE HANDOFF record, QA standards and gates; the root `CLAUDE.md` applies.
5. **Build checklist (D18):** for educational game builds, invoke the `edu-game-polish` skill (listed as anthropic-skills:edu-game-polish in Claude sessions where it is installed) after reading the relevant studio files. If the skill is not loaded, say so and cover the same points through the HYDRA standards.
6. Connectors, skills or plugins available in one Claude session are not assumed in another; report what is actually available.

**Editorial (D19):** verify No AI Slop is actually available in this session; when appropriate use it under the controller editorial routing rules. If unavailable, apply the same editorial principles manually and name the fallback. The personal ChatGPT skill and Codex environment copy were verified; Claude availability is not verified. No installation or sync is implied. Root repository instructions still reference v1.4.2; do not modify them or treat v1.4.3 as automatically activated there.
