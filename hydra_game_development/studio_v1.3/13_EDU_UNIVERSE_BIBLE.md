# EDU Universe — game-specific context v1.3
## Established project context from director discussions
EDU Universe is a connected educational game concept. Power of Ten: The Lost Civilization is the selected first lesson/world. Decimal Dojo is a math martial-arts adventure with belt progression. The director wants to explore learning scrolls connecting these games, while preserving existing approved creative and technical decisions. Food Truck Tycoon is another game project, not automatically part of this universe. Current game repositories and assets must be inspected before implementation; no repo review or code migration is established by this file.
## Proposed shared systems (not implemented or canon-approved by this file)
Shared scroll collection; player profile; achievements; experience points; collectibles; universe lore; saved progress; world map; unlockable worlds. Keep each game playable independently. Shared content IDs should be stable, but themed artwork and local gameplay can differ. Do not require one game to complete another unless director approves.
## First integration: scroll pilot
1. Inspect current Power of Ten and Decimal Dojo source and assets; map existing lesson UI, unlock logic and persistence.
2. Identify one overlapping place-value objective and select a candidate scroll with director.
3. Specify shared content record and separate game-specific visual skins. Suggested ID: math.place-value.01 (proposal).
4. Prototype a discover/read/practice flow in one world; validate answers and UI.
5. Explore how second world reads equivalent content, then choose same-origin storage or export/import after reviewing hosting constraints.
6. Test discovery, revisit, mastery distinction, reset and standalone play; obtain director approval before broader migration.
## Decimal Dojo canon (observed in the game, 2026-12-15)
Status OBSERVED means it is in the shipped game's code or assets; it becomes APPROVED when the director confirms it.
| Item | Fact | Source | Status |
|---|---|---|---|
| Premise | For a hundred years the Decimal Dojo guarded the Scrolls of Place Value: six scrolls, six skills | Opening story in `decimalDojo/index.html` | OBSERVED |
| Villain | Kage, who laughs from the rooftop that no one will master decimals without the scrolls; final Black Belt test | Opening story; Kage fight | OBSERVED |
| Thieves | Kage's bandits Rocco (the Rice Thief), Vex (the Scroll Snatcher) and Brutus (the Board Breaker) took every scroll | Opening story; `assets/Decimal_Dojo_Universal_Assets/README.md` | OBSERVED |
| Mentor | Sensei narrates, gives tips and lesson videos; Sensei's Scrolls (help slides) are planned | Game; `docs/plan.md` Step 2 | OBSERVED (scrolls PROPOSED) |
| Belts | White, Yellow, Orange, Green, Blue, Purple, Brown, Black, earned with Ki; skills unlock with belts | `BELTS` table in the game | OBSERVED |
| Fighters | Ryo, Blaze and the master ninja have complete sprite sets but are not yet in the game | Universal Assets package | OBSERVED (use PROPOSED) |
Known mismatch: raids show Kage's sprite for every raider ("Shadow Pupil", "Shadow Scout"…) although the story names Rocco, Vex and Brutus (`docs/plan.md` Step 3). Story and sprites should agree before the next release.
## Canon and content governance
Record each story fact, world name, character, artifact and cross-game connection as approved/proposed. Preserve existing art and story until reviewed. No fabricated lore as established canon. Use curriculum-aligned learning goals and student-friendly feedback; no sensitive student data by default. Keep shared system definitions in reusable architecture source and world-specific content here.
## Next discussion
What does a scroll unlock: knowledge, an optional challenge, a gameplay ability, or a new world? How do students revisit it? Decide before changing game code.
