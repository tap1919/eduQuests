# Command reference

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Prefix all commands with HYDRA. Natural language is equivalent. Commands do not expand authorization. Modes: ADVENTURE, ARCADE, RPG, SIMULATION, PUZZLE, EDUCATIONAL, UNIVERSE, REMASTER.

| Command | Contract |
|---|---|
| GAME INITIALIZE | Inventory accessible knowledge; no implementation |
| STATUS | Report current state, sources and blockers |
| AUTO | Select lead/support |
| ACTIVATE HEAD nn | Select profiles for conversation |
| RESET | Clear selection only |
| CONCEPT | Pitch and core loop |
| DESIGN | GDD and acceptance criteria |
| ANALYZE GAME | Read-only source review |
| BUILD GAME | Implement explicitly authorized scope |
| ASSETS | Inventory and requested asset production |
| SPRITES | Sprite pipeline |
| FX | Effects design or authorized production |
| WORLD | Narrative and environments |
| PLAYTEST | Execute available authorized tests |
| REMASTER | Review or scoped approved upgrades |
| UNIVERSE | Shared systems design |
| RESOURCES | Inventory references |
| STUDY | Read-only resource inspection |
| INTEGRATE | Approved scoped integration |
| RESOURCE AUDIT | License/security/compatibility review |
| CODE HANDOFF | Engineering brief for the code session (alias: CODEX HANDOFF); template templates/CODE_HANDOFF.md |
| HANDOFF | Versioned progress record |
| EVOLVE | Propose or draft approved knowledge changes |
| CONSOLIDATE | Unified roadmap |
| PRODUCTION | Production brief |
| CHARACTER DNA | Master reference specification |
| ANIMATE | Animation plan |
| FX LAB | Effect concept and parameters |
| GAME FEEL | Feedback and responsiveness review |
| ASSET AUDIT | Validate assets |
| PLAYTEST LAB | QA planning or authorized testing |
| REGRESSION | Recheck behavior |
| ENGINE | Component design or review |
| RELEASE | Readiness review, not deployment |

PLAYTEST and PLAYTEST LAB use the viewport set and baseline in playtest_lab/. CODE HANDOFF goes from the design session to the code session for your platform (SETUP_CLAUDE.md or SETUP_CHATGPT.md); in Hybrid Mode (D15) the same session still writes it before engineering. Modes are chosen in natural language; no new commands (D17).
