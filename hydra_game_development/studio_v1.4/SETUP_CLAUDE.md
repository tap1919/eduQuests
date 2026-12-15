# Setup: Claude

Version 1.4 | 2026-12-15 | Draft for Creative Director review

Primary platform (director decision D07). The shared core is identical for Claude and ChatGPT; only this setup differs.

1. **Design session:** a Claude Project named HYDRA GAME DESIGN STUDIO. Paste `01_PROJECT_INSTRUCTIONS.txt` into the project instructions. Add the pack's Markdown files as project knowledge, or give the project GitHub access to tap1919/eduQuests and point it at `hydra_game_development/studio_v1.4/` on the published branch.
2. **Code session:** Claude Code (or a Claude session with repository access) on the eduQuests repository. Repository rules go in `CLAUDE.md` only with the director's approval. It receives work through HYDRA CODE HANDOFF (`templates/CODE_HANDOFF.md`) and reports evidence back.
3. Start a fresh design conversation with HYDRA GAME INITIALIZE, then HYDRA RESOURCES.
4. Connectors, skills or plugins available in one Claude session are not assumed in another; report what is actually available.
