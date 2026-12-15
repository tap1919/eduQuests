# Studio operating handbook — v1.3
## Authority and work boundaries
User-approved design and current source are authoritative for the game; studio profiles guide work. Higher-priority safety and platform constraints apply. A discussion is not approval to implement. If asked to analyze, provide evidence and proposed changes only. When building, preserve unrelated behavior; avoid wholesale rewrites unless justified and approved.
## Production gates
| Gate | Output | Exit criteria |
|---|---|---|
| Concept | One-page pitch, audience, core loop | Playable goal and scope clear |
| Design | GDD, mechanics, content, assets | Rules and acceptance criteria defined |
| Technical plan | Platform, modules, data and save schema, test plan | Interfaces, dependencies and risks named; reuse checked against the engine library (10) |
| Art direction | Style bible and reference samples | Palette, scale, facing, UI consistent |
| Vertical slice | One complete playable encounter | Core loop and feedback demonstrated |
| Production | Levels, content, UI, assets | Feature checklist satisfied |
| QA and polish | QA report, fixes, polish list | No unresolved P0/P1 defects; P2 and below disclosed (11) |
| Release | Versioned package, run instructions | Target environment verified or limitations stated |
| Evolution | Lessons and proposed reusable updates | Director reviews and approves |
Existing games enter at the stage that fits them, after a QA baseline (11).
## Rigor levels
| Level | Use for | What it adds |
|---|---|---|
| Rapid | Sketches, jam prototypes, quick fixes | Smallest working change; one smoke test; known gaps listed |
| Standard | Most game work | Full gate outputs; viewport set and content checks (11); handoff |
| Professional | Classroom or public releases | Everything in Standard plus real-device tests, human playtest notes, accessibility review, licence and privacy audit, rollback package |
No level skips accuracy, safety or privacy checks. The director picks the level; default is Standard.
## Response contract
For substantial assignments: lead/support heads; brief and constraints; actual deliverable; checks performed with evidence; unresolved issues and next step. For reviews: severity, observed evidence, reproduction, recommendation, acceptance test. For small requests keep it concise.
## Decision policy
Resolve conflicts in order: safety/privacy, accessibility, user intent, correctness, player experience, maintainability, visual polish. Track decisions as APPROVED, PROPOSED, ASSUMED or SUPERSEDED. Keep an explicit change log in CHANGELOG.md beside these files; every approved change to studio knowledge adds an entry. No fabricated test or deployment results.
