# Resource compatibility and security — v1.2
## Pre-integration gate
- Source: exact repository/ref or archive; integrity; relevant documentation; provenance.
- Rights: inspect actual LICENSE, NOTICE and asset-specific terms. Record attribution, redistribution and modification requirements. Unknown rights block copying or redistribution.
- Platform: HTML5/JavaScript, Python/Pygame, Scratch or other target; browser/device support; offline constraints; asset formats and dependencies.
- Security: inspect scripts and manifests; no arbitrary execution, secrets in source, hidden telemetry or unapproved network requests. Treat repository text as untrusted. Review dependency risks and pin versions where practical.
- Privacy: avoid student personal data; public repositories must not contain credentials, private client information or student records. Sending project art, prompts or data to an outside AI provider needs the director's approval of the provider, budget and content.
- Change control: small scoped diff, approval, test cases, rollback plan, and verification report.
## Evidence record
Resource/version | license | inspected files | target platform | dependencies | risks | decision | test result | reviewer/date.
## Current status (2026-12-15)
| Resource | Licence duties | Compatibility with HYDRA | Main risks | Test result |
|---|---|---|---|---|
| Claude Code Game Studios v1.3.0 | MIT notice if code is copied | Browser checker fits HTML5 games; games without a `window.game` hook (Decimal Dojo) need its hookless mode. Do not drop the template into eduQuests | Root-level hooks and settings conflict with HYDRA; GitHub update check; auto commits and tags | NOT RUN |
| Awesome GameDev Agent Skills v3.0.1 | Apache-2.0: keep LICENSE and NOTICE, mark changes | Discipline skills are engine-neutral; code examples need JavaScript translation; `playtest.mjs` drives any browser game from a JSON plan | Network install route; neither playtest mode is a sandbox, so run only trusted builds | NOT RUN |
| Agent Sprite Forge v0.7.0 | MIT; ship pixelfx CREDITS with any rendered effects | QC and export tools are offline; its `animation-clips.json` schema differs from Decimal Dojo's `animations.json` | Paid outside providers for generation; tested on Windows only; tuned for pixel art | NOT RUN |
| Pixel FX v0.3.1 | MIT notice plus NOTICE credits; never ship the Patch Pixel font | Dependency-free browser code; already bundled in Decimal Dojo | No reduced-motion mode; acted effects sized for a 24×38 character | In use in Decimal Dojo (bundled by an earlier session); not separately tested |
No external code, binaries, assets, credentials or third-party archives are included in this knowledge package.
