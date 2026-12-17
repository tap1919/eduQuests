# Lessons

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Evolution records (templates/EVOLUTION_RECORD.md) from the Decimal Dojo HYDRA review, 2026-12-15. Each became a v1.4 standard; none is yet built in the game. Found by static reading and browser emulation, not real devices or students.

| Problem | Reusable rule | Where | Heads |
|---|---|---|---|
| One wrong answer ended the board and revealed the answer | Hint ladder before reveal | standards/EDUCATION.md | 09, 10 |
| Sensei's tip cost Ki, discouraging help | Help is free | standards/EDUCATION.md | 09, 10 |
| Same generic feedback for every wrong answer | Slip catalogue and slip-specific feedback | standards/EDUCATION.md | 09 |
| Next button below the fold at 1024x768; banner over the problem | Viewport set and layout rules | DEVICE_TEST_MATRIX.md, GAME_DESIGN.md | 06, 11 |
| Google Fonts was the only network request, breaking offline use | No font CDNs; network-request check | SECURITY_LICENSING.md, HTML5_TESTING.md | 12, 11 |
| Raiders all drawn as Kage despite the story naming Rocco, Vex and Brutus | Story-to-sprite check; canon in the universe file | ART.md, EDU_UNIVERSE.md | 02, 04 |
| "Shortest number wins" solved every greatest/least item | Pattern audit for generators | EDUCATION.md, CURRICULUM_QA.md | 09, 11 |
| Reduced motion hid banners and all effects | Reduced motion keeps the message | ACCESSIBILITY.md, FX_ACCESSIBILITY.md | 06, 08 |
| Belts came from Ki; multipliers let shaky accuracy climb | Mastery-gated ranks | EDUCATION.md, GAME_DESIGN.md | 10, 09 |

## v1.4.2 production lesson (2026-12-16)

Word Climb (Word Power series), built 2026-12-15/16 in a Claude Project thread in Hybrid Mode. The build followed the HYDRA rules carried in the project instructions, but never opened the v1.4.1 studio files (Sprite Factory 3.0, Pixel FX 2.0, Playtest Lab) and never invoked the edu-game-polish skill, and its report did not say so. Found by the director's review, not by a test. Status: rule APPROVED (D18); not yet verified on a following build.

| Problem | Reusable rule | Where | Heads |
|---|---|---|---|
| A build applied only the short project-instruction summary; studio files and the edu-game-polish skill went unused and the report did not show it | BUILD CHECKLIST: read the studio files the work touches, apply edu-game-polish (or its points through the standards) for educational games, and name heads, skills and files used, with anything skipped | 01_PROJECT_INSTRUCTIONS.txt, 02_STUDIO_CONTROLLER.md, root AGENTS.md and CLAUDE.md | 01, 11 |

Next validation: the next build report (any game) lists the heads, skills and studio files used.

## v1.4.3 editorial pilot (2026-12-17)
Read-only review of Power of Ten playtest/crystal-crossing-v0.6 at 8be8debfa98dcdf3d5073bee81b5642bf10b6316. Files: power-of-ten/playtests/crystal-crossing-v0.6/crossing.html and render_lesson.py; power-of-ten/playtests/chamber-of-ten-v0.5/chamber.html. No approved text or game code edited. User approved publication of the editorial knowledge package (D19), not game edits.
| Finding | Observed source | Reusable rule |
|---|---|---|
| E01 | crossing.html L5, L31: nearest place-value landing stone | Distinguish requested place and rounded value. |
| E02 | crossing.html L33: lower/higher multiple rule | Keep numeric rule clear and grade-appropriate; use number line. |
| E03 | crossing.html L47: try remaining platform | Prompt specific reasoning rather than elimination. |
| E04 | crossing.html L39, L49–50: independent correct | Explain first try without hints; preserve proposed threshold and free help. |
| E05 | chamber.html L25, L43: another ring energizes although count may not increase | Reward feedback must match actual state; use action-specific praise. |
| E06 | render_lesson.py L20: find nearest place value | Preserve approved narration until separate cue, timing and cost authorization. |

No AI Slop was used with its evaluation checklist for proposed edits; 8/8 independent numerical rounding samples passed (347→350, 4682→4700, 8650→9000, 12.73→13, 8.46→8.5, 6.347→6.35, 9.96→10, 8.995→9, at their respective target places). Formatting, full campaign dialogue, browser/device, audio and human playtesting NOT RUN. Character voice acceptance remains tentative. Retain strong TEN lines, approved canon and scores; the studio rule is a documentation-level improvement, not a claim of shipped integration. Next validation: fresh session routes the skill, then an authorized game build verifies state-aligned copy and human readability.
