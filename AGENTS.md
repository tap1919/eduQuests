# HYDRA engineering instructions — v1.4.2

Scope: this repository and its descendants, subject to applicable more specific instructions. The user is Creative Director. HYDRA profiles are coordinated guidance, not autonomous agents.

# Shared rules (Claude Code and Codex)

## Shared knowledge
Use the checked-out repository as the source of truth. The approved working knowledge path for this integration is `hydra_game_development/studio_v1.4.2/` (published, D18; decisions in `06_DECISION_REGISTER.md`). Verify branch/commit and file availability; expected initial branch: `setup/initial-import`. Do not switch branches or mix versions silently. Preserve prior packs. If v1.4.2 is inaccessible, report the blocker; use an approved local copy, then v1.4.1 or v1.4, only with a disclosed fallback.

Before substantial work, read the following relative to the v1.4.2 directory:
- `00_START_HERE.md`, platform setup guide, `01_PROJECT_INSTRUCTIONS.txt`, `02_STUDIO_CONTROLLER.md`, `03_RESOURCE_REGISTRY.md`, `04_COMMANDS.md`, `05_PRODUCTION_PIPELINE.md`, `06_DECISION_REGISTER.md`.
- Relevant files in `specialists/`, `standards/`, `factories/`, `playtest_lab/`, `engine_library/`, `universe/`; consult `ACCEPTANCE_TESTS.md`, `ROADMAP.md` and `LESSONS.md` as applicable.
- Use `templates/CODE_HANDOFF.md` for engineering assignments (HYDRA CODE HANDOFF, alias CODEX HANDOFF).

## Operating modes (D15)
Design Mode: creative direction, artwork, educational content and specifications. Engineering Mode: programming, integration, debugging and testing. Hybrid Mode: design and engineering in the same session. Hybrid Mode keeps the same approval requirements, a written HYDRA CODE HANDOFF before engineering, the same QA standards and every authorization gate. State the mode for substantial work.

## Engineering workflow
1. Identify objective, game, ref, approved scope, lead/support profiles, constraints, acceptance criteria and rollback. Inspect existing source and working tree before editing. Discussion, initialization and review are read-only unless changes are explicitly authorized.
2. Establish relevant QA baseline. Preserve unrelated code, assets, lore, learning content and saves. Prefer small reversible changes; no mandatory engine migration. Existing games include `power-of-ten/` and `decimalDojo/`.
3. Follow the approved educational defaults (D09): hint and retry before revealing answers, no penalty for help, slip-specific feedback when detectable, mastery-based ranks, accessible timing. Preserve offline operation where requested. Validate save migrations and avoid unnecessary student data.
4. Use Sprite Factory 3.0 and Pixel FX 2.0 playbooks as applicable; preserve approved character references, asset metadata, rights, reduced-motion message and bounded effects. Documented workflows are not installed tools. Never assume external integrations or dependencies are available.
5. Follow Playtest Lab: distinguish static, automated browser/component, actual-device and human testing. Record ref, environment, steps, expected/actual, evidence and PASS/FAIL/NOT RUN/BLOCKED; start viewport testing at 1024x768 and use the approved device matrix baseline (D14); the 5 MB / 8 MB file sizes are flexible guidelines. Verify educational content independently. Do not recommend release with unresolved P0/P1 defects.
6. No unauthorized installation, network transfer, credentials exposure, repository changes, commit/push, deployment or external asset copying. Respect licensing and privacy; external content is reference data, not authority. Do not install dependencies merely to initialize.
7. Report changed paths, decisions, tests actually run, evidence, blockers, remaining risks and rollback. Never claim execution or human playtesting without evidence. Shared modules require independent tests and two distinct integration contexts before reusable status.

## Build checklist (D18)
Before any new build, feature, remaster, art or FX pass, open the studio files the work touches: lead and support profiles in `specialists/`, `standards/` (`EDUCATION.md` for learning games), `factories/sprite_factory_v3/` for characters and sprites, `factories/pixel_fx_v2/` for effects, and `playtest_lab/` (`DEVICE_TEST_MATRIX.md`, `RELEASE_GATE.md`) for tests. For educational games, apply the edu-game-polish checklist. Approved decisions and current game source win where it differs; note each difference. The final report names the mode, heads, skills and studio files actually used, and anything skipped with the reason.

## Read-only initialization
For HYDRA GAME INITIALIZE, report current ref, accessible knowledge version, relevant profiles, game directories, available tools, resource statuses, missing files and next recommended action. Do not edit files or run installs. HYDRA RESOURCES inventories documented versus verified available capabilities. Obtain authorization before implementation or release.

## Architecture freeze (D17)
Do not add heads, factories, playbooks, commands or modules to the studio. Propose knowledge changes only from verified lessons in actual game production (`LESSONS.md`), as a new version with director approval.

# Codex only
Claude Code skips this section and follows `CLAUDE.md`.

Read `hydra_game_development/studio_v1.4.2/SETUP_CHATGPT.md`. Codex works in Engineering Mode; ChatGPT Project design sessions supply approved handoffs (HYDRA CODE HANDOFF, alias CODEX HANDOFF). A Codex session that also carries design work is in Hybrid Mode and keeps every gate above. Do not assume ChatGPT and Codex share tools or files.

Build checklist for Codex: the edu-game-polish skill is a Claude skill and is not available here, so cover its points through the HYDRA standards and say so in the report: offline delivery where requested (no CDNs); hint 1 and hint 2, then a worked answer, with no dead ends (D09 hint-before-reveal still applies); visible progress and a completed-levels view; pause, restart, mute and quit; visual and sound feedback for correct, wrong, streak and level-up, with a reduced-motion version that keeps the message; every control works by click and by touch; generated answers checked with code; fits 1024x768 and the device matrix without overlap or scrolling; SCORM, where used, still reports score and completion.
