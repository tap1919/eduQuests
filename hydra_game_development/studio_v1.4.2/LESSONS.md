# Lessons

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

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
