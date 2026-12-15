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
## Reward and timing rules (v1.3)
- What the screen says changed must equal what actually changed. If a penalty is blocked by a floor, show no loss.
- Ranks, belts and unlocks need evidence of mastery on the skill (for example 8 of the last 10 correct), not points alone. Multipliers may speed up points but must not replace accuracy.
- Asking for help never costs points, lives, time or rank.
- Timers start only after intro banners have cleared, and stop under any overlay the player opens (pause, scratch pad, help, settings).
- Every timed mode has pause, and a teacher or player setting for extra time or untimed play, so speed is never the only route to success.
- Labels must match current rules (durations, unlock conditions). Keep rule values and their labels in one place.
## Layout rules (v1.3)
- The primary action (Next, Submit, Continue) stays visible without scrolling at 1024×768 and on the other sizes in 11's viewport set.
- Banners and celebrations never cover the active problem or the answer box; place them above or beside the board.
- Backgrounds fill the whole scrollable area; no bare bands when the page is taller than the art.
- A title screen offers a short "How to play" (three steps or fewer).
- With reduced motion on, banners and rewards still appear as still text or images; only the movement goes.
