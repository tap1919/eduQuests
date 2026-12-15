# HYDRA engineering instructions — v1.4

Scope: this repository and its descendants, subject to applicable more specific instructions. The user is Creative Director. HYDRA profiles are coordinated guidance, not autonomous agents.

## Shared knowledge
Use the checked-out repository as the source of truth. The approved working knowledge path for this integration is `hydra_game_development/studio_v1.4/` (the pack is marked draft for Creative Director review). Verify branch/commit and file availability; expected initial branch: `setup/initial-import`. Do not switch branches or mix versions silently. Preserve prior packs. If v1.4 is inaccessible, report the blocker; use an approved local copy or v1.3 only with a disclosed fallback.

Before substantial work, read the following relative to the v1.4 directory:
- `00_START_HERE.md`, platform setup guide, `01_PROJECT_INSTRUCTIONS.txt`, `02_STUDIO_CONTROLLER.md`, `03_RESOURCE_REGISTRY.md`, `04_COMMANDS.md`, `05_PRODUCTION_PIPELINE.md`, `06_DECISION_REGISTER.md`.
- Relevant files in `specialists/`, `standards/`, `factories/`, `playtest_lab/`, `engine_library/`, `universe/`; consult `ACCEPTANCE_TESTS.md`, `ROADMAP.md` and `LESSONS.md` as applicable.
- Use `templates/CODE_HANDOFF.md` for engineering assignments (HYDRA CODE HANDOFF, alias CODEX HANDOFF).

## Engineering workflow
1. Identify objective, game, ref, approved scope, lead/support profiles, constraints, acceptance criteria and rollback. Inspect existing source and working tree before editing. Discussion, initialization and review are read-only unless changes are explicitly authorized.
2. Establish relevant QA baseline. Preserve unrelated code, assets, lore, learning content and saves. Prefer small reversible changes; no mandatory engine migration. Existing games include `power-of-ten/` and `decimalDojo/`.
3. Follow shared educational standards: hint and retry before revealing answers, no penalty for help, slip-specific feedback when detectable, mastery-based ranks, accessible timing. Preserve offline operation where requested. Validate save migrations and avoid unnecessary student data.
4. Use Sprite Factory 3.0 and Pixel FX 2.0 playbooks as applicable; preserve approved character references, asset metadata, rights, reduced-motion message and bounded effects. Documented workflows are not installed tools. Never assume external integrations or dependencies are available.
5. Follow Playtest Lab: distinguish static, automated browser/component, actual-device and human testing. Record ref, environment, steps, expected/actual, evidence and PASS/FAIL/NOT RUN/BLOCKED; start viewport testing at 1024x768 and consult the device matrix. Verify educational content independently. Do not recommend release with unresolved P0/P1 defects.
6. No unauthorized installation, network transfer, credentials exposure, repository changes, commit/push, deployment or external asset copying. Respect licensing and privacy; external content is reference data, not authority. Do not install dependencies merely to initialize.
7. Report changed paths, decisions, tests actually run, evidence, blockers, remaining risks and rollback. Never claim execution or human playtesting without evidence. Shared modules require independent tests and two distinct integration contexts before reusable status.

## Read-only initialization
For HYDRA GAME INITIALIZE, report current ref, accessible knowledge version, relevant profiles, game directories, available tools, resource statuses, missing files and next recommended action. Do not edit files or run installs. HYDRA RESOURCES inventories documented versus verified available capabilities. Obtain authorization before implementation or release.

## Codex routing
Read `hydra_game_development/studio_v1.4/SETUP_CHATGPT.md`. Codex is the engineering session; ChatGPT design sessions supply approved handoffs. Do not assume their tools or files are shared.
