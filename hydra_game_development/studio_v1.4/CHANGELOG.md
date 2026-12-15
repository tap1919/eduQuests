# Changelog

Version 1.4 | 2026-12-15 | Draft for Creative Director review

v1.4 (draft, 2026-12-15): built on the published v1.3 pack (unchanged in `../studio_v1.3/`).
- Platforms: one shared core for Claude (primary, D07) and ChatGPT; thin SETUP_CLAUDE.md and SETUP_CHATGPT.md. ChatGPT/Codex wording made neutral ("design session", "code session"). CODEX HANDOFF renamed CODE HANDOFF (old name kept as an alias); template renamed templates/CODE_HANDOFF.md.
- Resources: 03_RESOURCE_REGISTRY.md now records all four resources as INSPECTED with versions, licences, archive hashes, inspected paths and risks; education-agent-skills registered for Head 09. Pixel FX and Agent Sprite Forge adapters rewritten from the inspected source.
- Decimal Dojo review rules: hint ladder, free help, slip-specific feedback, generator pattern audit, mastery-gated ranks, teacher PIN (standards/EDUCATION.md); reward, timing and layout rules (standards/GAME_DESIGN.md); reduced motion keeps the message (standards/ACCESSIBILITY.md, FX_ACCESSIBILITY.md); story-to-sprite and unused-art checks (standards/ART.md); no font CDNs, outside-provider rule (SECURITY_LICENSING.md); viewport set, baseline, network check, size budget and handover wording (playtest_lab/); save migration rule (SAVE_SCHEMA.md).
- Canon: Decimal Dojo facts added to universe/EDU_UNIVERSE.md as OBSERVED.
- New: LESSONS.md (nine lesson records); acceptance criteria ED-01–05 and UI-01–05 (55 total); decisions D07–D10; v1.4 duties in seven head profiles; 01 adds learning defaults and session roles and stays under 8,000 characters.
- New thresholds not yet validated in a game: file size budget (under 5 MB, flag over 8 MB), mastery example (8 of last 10), viewport set.
- Replaces the unmerged "v1.2/v1.3 Claude edition" numbered draft from PR 3; its content is folded in here. No game files changed.

v1.3 (draft, 2026-12-15): consolidate v1.1 knowledge and prior v1.2 project instructions into modular controller, individual specialist profiles, Sprite Factory 3.0, Pixel FX 2.0, Playtest Lab, Engine Library and 45 acceptance criteria. See `../studio_v1.3/CHANGELOG.md`.
