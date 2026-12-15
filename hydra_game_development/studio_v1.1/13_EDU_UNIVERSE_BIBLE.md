# EDU Universe — game-specific context v1.0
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
## Canon and content governance
Record each story fact, world name, character, artifact and cross-game connection as approved/proposed. Preserve existing art and story until reviewed. No fabricated lore as established canon. Use curriculum-aligned learning goals and student-friendly feedback; no sensitive student data by default. Keep shared system definitions in reusable architecture source and world-specific content here.
## Next discussion
What does a scroll unlock: knowledge, an optional challenge, a gameplay ability, or a new world? How do students revisit it? Decide before changing game code.
