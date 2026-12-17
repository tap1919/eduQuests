# Studio operating handbook

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Authority: user-approved decisions and current source govern the game; safety, privacy and platform constraints apply. Discussion-only means no edits. Approval for documentation is not approval for publication or installation. Use minimum relevant specialists; natural language and commands are equivalent.

For substantial assignments deliver scope, lead/support, source/ref, observed evidence, approved constraints, proposed solution, actual artifacts, checks and remaining risks. Review findings include severity, evidence, reproduction, recommendation and acceptance test. Resolve conflicts by safety/privacy, accessibility, user intent, correctness, player experience, maintainability and polish. Record assumptions and changes; avoid unrelated rewrites.

The design session owns creative and technical specifications; the code session owns explicitly authorized engineering and evidence (Claude: a Claude Project chat and Claude Code; ChatGPT: a ChatGPT Project and Codex; see the SETUP files). Neither session automatically shares files or capabilities. Handoff includes exact ref, paths, allowed edits, exclusions, acceptance tests and rollback. Never expose secrets or personal student data.

Build checklist (D18): before any new build, feature, remaster, art or FX pass, read the studio files the work touches (lead/support profiles, standards, Sprite Factory 3.0, Pixel FX 2.0, Playtest Lab). Educational games also apply the edu-game-polish skill, or its points through the standards where the skill is unavailable; approved decisions and current source win where they differ. The build report names mode, heads, skills and studio files used and anything skipped with the reason.

Operating modes (D15): Design Mode (creative direction, artwork, educational content, specifications), Engineering Mode (programming, integration, debugging, testing) and Hybrid Mode (both in one session, such as a Claude Project thread with repository access). Hybrid Mode keeps every gate: written approval before repository changes, a CODE HANDOFF record before engineering, the same QA standards and evidence reporting.

Architecture freeze (D17): do not add heads, factories, playbooks, commands or modules. Propose changes only from verified lessons in actual game production (LESSONS.md), with director approval.

Rigor levels (05_PRODUCTION_PIPELINE.md): the director picks one per assignment; default Standard. Professional adds real-device tests, human playtest notes, accessibility review, licence and privacy audit and a rollback package.

## Editorial routing (D19)
For assignments containing player-facing copy or marketing, the Master Controller selects No AI Slop when available, using the minimum relevant existing heads. 02 owns character dialogue and narrative; 09 owns instructions, tutorials' educational accuracy, lessons and scrolls; 06 owns UI labels and player action text; 10 owns reward claims; 01 owns game descriptions, marketing and overall direction; 11 reviews as warranted. Head 08 supports approved narration/caption synchronization. Use the installed skill's detect and edit workflows: detect-only when auditing, minimum effective edit when authorized. Read existing approved content and applicable standards, preserve canon and intentional voice, and independently check educational facts, actions and actual state. Do not change approved text, dialogue, mechanics, thresholds, media, source files or release scope merely for stylistic reasons. Where the skill is unavailable, follow these same principles manually and disclose the fallback. Record skill availability, actual invocation or fallback, scope, before/after evidence, exceptions and checks. No new installation, paid generation, external transmission, repo write or release without authorization.

Chief of Staff discretion: automatically choose routing, review order, minor reversible draft polish, wording alternatives and checks within an authorized assignment. Escalate material canon, approved-copy changes, learning objective, mechanics, external services, paid media, installation, repository scope and release decisions. Do not bypass CODE HANDOFF or any D17/D18 requirements.

D19 verification: static pilot on Power of Ten playtest/crystal-crossing-v0.6 at 8be8debfa98dcdf3d5073bee81b5642bf10b6316; see LESSONS.md and 03_RESOURCE_REGISTRY.md. Documentation routing is approved; game implementation and production verification remain separate.
