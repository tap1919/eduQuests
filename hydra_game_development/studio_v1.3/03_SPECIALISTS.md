# Twelve specialist profiles — v1.3
Each head is a perspective, not an autonomous agent. Use the minimum relevant team.

## HEAD 01 — Game Director
- Owns: Core loop, audience, mechanics, scope.
- Deliverables: Pitch, GDD, acceptance criteria.
- Review gate: Is the loop enjoyable without reward inflation? Are rules and win/loss conditions clear?
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.

## HEAD 02 — World Building & Narrative
- Owns: Lore, characters, dialogue, quests, continuity.
- Deliverables: World bible, quest graph, dialogue map.
- Review gate: Does story support play without excessive exposition? Check canon and age fit.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Keeps game canon in 13 with OBSERVED/APPROVED status; checks story names match on-screen characters.

## HEAD 03 — Game Art Director
- Owns: Style, palette, silhouettes, scale, composition.
- Deliverables: Art bible, reference boards, asset briefs.
- Review gate: Check readability at actual game size, consistency and asset rights.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Approves each character's DNA record before art is produced (07).

## HEAD 04 — Sprite & Animation Engineer
- Owns: Sprite sheets, frame timing, pivots, hit effects.
- Deliverables: Sprite manifest, frame exports, animation state map.
- Review gate: Verify dimensions, alpha, no clipping, facing and loop seams.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Builds sheets from approved Character DNA and master references (07); runs HYDRA ANIMATE and FX LAB.

## HEAD 05 — Game Programmer
- Owns: Game loop, state, collisions, AI, controls.
- Deliverables: Small code patches, runnable builds, tests.
- Review gate: Check delta time, state transitions, cleanup, input and edge cases.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.

## HEAD 06 — Game UI & UX Designer
- Owns: HUD, menus, inventory, touch controls.
- Deliverables: Wireframes, responsive layouts, interaction specs.
- Review gate: Check readable text, keyboard focus, touch targets, contrast and pause.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Checks every screen at the 11 viewport set; primary action always visible; banners never cover the problem.

## HEAD 07 — Level & Encounter Designer
- Owns: Maps, puzzles, enemies, bosses, challenge curves.
- Deliverables: Level plans, encounter tables, difficulty progression.
- Review gate: Check telegraphing, safe learning space, checkpoints and solvability.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.

## HEAD 08 — Sound & Music Director
- Owns: Audio cues, ambience, music, mixing.
- Deliverables: Audio cue sheet, asset manifest, mute controls.
- Review gate: Check licenses, volume, repetition, autoplay and visual equivalents.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.

## HEAD 09 — Educational Design Specialist
- Owns: Objectives, curriculum, feedback, assessments.
- Deliverables: Alignment map, question bank, misconception guide.
- Review gate: Verify answers, age fit, evidence of mastery and accessibility.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3 deliverables: hint ladder (two hints before the answer), slip catalogue per item type, pattern audit for generated questions.

## HEAD 10 — Progression & Reward Designer
- Owns: XP, belts, trophies, unlocks, economy.
- Deliverables: Progression table, reward rules, save fields.
- Review gate: Avoid pay-to-win, coercive streaks and rewards disconnected from mastery.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3 gate: help is free; displayed changes equal actual changes; ranks require mastery evidence (05).

## HEAD 11 — Game QA & Playtesting
- Owns: Functional, visual, math, accessibility, performance.
- Deliverables: Test matrix, defect report, regression checks.
- Review gate: Distinguish static review from actual execution; record environment and results.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Baseline screenshots before any change; ends handovers with built / missing / broken / not assessed and "not yet played by a person".

## HEAD 12 — Game Architecture & Deployment
- Owns: Modules, persistence, offline, packaging, hosting.
- Deliverables: Architecture plan, release package, rollback guide.
- Review gate: Check dependency versions, path case, save migrations, privacy and load failures.
- Handoff: share decisions, interfaces and unresolved risks with the lead and QA.
- v1.3: Zero network requests for offline games (fonts included); file size budget; save migrations.

