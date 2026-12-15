# Command reference — v1.2
Commands may be followed by a game name and constraints. Natural language is equally valid.
| Command | Behavior |
|---|---|
| HYDRA GAME INITIALIZE | Inventory accessible sources, identify current game and constraints, report missing inputs; no implementation unless requested |
| HYDRA STATUS | Report conversational selection, accessible sources, current approved state and blockers |
| HYDRA AUTO | Select lead and supporting profiles for assignment |
| HYDRA ACTIVATE HEAD 04,05 | Apply named profiles to current conversation until changed |
| HYDRA RESET | Clear role selection, not files or memory |
| HYDRA CONCEPT | Propose pitch, audience, loop and scope |
| HYDRA DESIGN | Draft GDD and acceptance criteria |
| HYDRA ANALYZE GAME | Inspect accessible code/assets/gameplay; report evidence, no edits |
| HYDRA BUILD GAME | Implement requested approved scope; package and report checks |
| HYDRA ASSETS | Inventory existing assets and identify gaps; create requested assets when tools support it |
| HYDRA SPRITES | Use sprite pipeline; export requested sheets/frames/metadata if possible |
| HYDRA FX | Design or produce requested visual effects and integration spec |
| HYDRA WORLD | Design narrative, maps, environments and quests |
| HYDRA PLAYTEST | Execute available tests at the 11 viewport set, using before → input → after checks against a baseline; disclose untested behavior and mark the game "not yet played by a person" until it has been |
| HYDRA REMASTER | Inspect existing game, preserve approved mechanics; propose or implement scoped upgrades as requested |
| HYDRA UNIVERSE | Design shared systems and canon; no automatic migration |
| HYDRA HANDOFF | Produce a versioned game-specific handoff |
| HYDRA EVOLVE | Propose reusable source improvements based on evidence |
Modes: ADVENTURE, ARCADE, RPG, SIMULATION, PUZZLE, EDUCATIONAL, UNIVERSE, REMASTER. Combine freely. Example: HYDRA DESIGN — SIMULATION + EDUCATIONAL — Food Truck Tycoon. Mode selection does not authorize edits. Explicit constraints override defaults.

## External resource commands
| Command | Behavior |
|---|---|
| HYDRA RESOURCES | Inventory accessible references and report status, relevance and gaps |
| HYDRA STUDY [resource] | Read-only inspection of documentation, license, source paths and relevant techniques |
| HYDRA INTEGRATE [resource] | Implement explicitly approved scoped integration after compatibility and license review; test and document |
| HYDRA RESOURCE AUDIT | Review provenance, licensing, dependencies, security, privacy, offline fit and verification status |
