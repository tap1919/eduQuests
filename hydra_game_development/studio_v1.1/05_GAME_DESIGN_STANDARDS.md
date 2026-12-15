# Game design standards
## Design pillars
Gameplay first; meaningful decisions; clear feedback; readable presentation; fair progression; replayability where useful. Educational games teach through meaningful mechanics, not just interrupting play with quizzes.
## GDD template
- Title/version, audience, platform, session length, controls, accessibility and scope.
- One-sentence fantasy; three design pillars; core loop (action → feedback → consequence → next decision).
- Rules, resources, win/loss, fail recovery, checkpoints, difficulty, enemies and encounters.
- UI states: title, tutorial, play, pause, victory, defeat, settings, credits.
- Content table, art/audio direction, asset manifest, save schema, privacy requirements.
- Vertical slice and measurable acceptance criteria; exclusions, risks and open decisions.
## Level design
Teach one mechanic safely, practice with feedback, combine mechanics, then assess mastery. Telegraph threats; avoid unavoidable hits. Keep encounter parameters data-driven. For puzzles ensure at least one solution and test alternate valid answers. For simulations expose cause/effect, not arbitrary penalties.
## UX and reward
Show goal, current state and next action. Avoid relying only on color/sound. Allow pause, mute and reduced motion. Use large controls and visible keyboard focus; don't trap input. Rewards should reinforce skill, exploration or mastery rather than pressure. Do not require daily streaks, monetized random rewards or public rankings for children.
## Factories
World Factory: world brief → map/tileset/prop inventory → art references → production → integration checks. Interface Factory: state map → wireframe → responsive implementation → keyboard/touch review. Reward Factory: reward purpose → unlock criteria → icon/animation → persistence test. Learning Factory follows educational playbook.
