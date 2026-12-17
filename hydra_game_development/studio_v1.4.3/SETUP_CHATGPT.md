# Setup: ChatGPT

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Secondary platform, kept so HYDRA can run in either assistant. The shared core is identical for Claude and ChatGPT; only this setup differs.

1. **Design session:** a ChatGPT Project named HYDRA GAME DESIGN STUDIO. Paste `01_PROJECT_INSTRUCTIONS.txt` into the project instructions (it stays under 8,000 characters; see PACKAGE_VALIDATION.md). Upload the pack's Markdown files individually as project sources; a ZIP is not indexed automatically.
2. **Code session:** Codex on the eduQuests repository. Repository rules go in `AGENTS.md` only with the director's approval; the root `AGENTS.md` was approved and published (D12). It receives work through HYDRA CODE HANDOFF (`templates/CODE_HANDOFF.md`, also accepted as CODEX HANDOFF) and reports evidence back.
3. Start a fresh project chat with HYDRA GAME INITIALIZE, then HYDRA RESOURCES.
4. **Hybrid Mode (D15):** a Codex session may also carry design work. It keeps the same approvals, CODE HANDOFF record, QA standards and gates; the root `AGENTS.md` applies (its Codex-only section included).
5. **Build checklist (D18):** the edu-game-polish skill is a Claude skill and is not assumed in ChatGPT or Codex. Cover the same points through the HYDRA standards and the Codex-only list in the root `AGENTS.md`, and say so in the build report.
6. Do not assume GitHub links install software or that ChatGPT and Codex share files.

**Editorial (D19):** verify No AI Slop is actually available in this session; when appropriate use it under the controller editorial routing rules. If unavailable, apply the same editorial principles manually and name the fallback. The personal ChatGPT skill and Codex environment copy were verified; Claude availability is not verified. No installation or sync is implied. Root repository instructions still reference v1.4.2; do not modify them or treat v1.4.3 as automatically activated there.
