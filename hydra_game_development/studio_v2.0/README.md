Start with PHASES.md for the RC2 simulator and test evidence.

# Start here • HYDRA 2.0 RC2

Open tracker.html for the four project checklists. No server or account is needed. Export before changing the build or clearing browser data. The tracker stores one draft per game on this device. Changing the build clears checks. The exported review is a human record, never an automatic release approval.

Use the activation paragraph in STUDIO.md for a new session. The sibling studio_v1.4.2 directory is the complete pinned source. The new files extend that core. To roll back, load its original instructions alone. This package does not replace project settings automatically.

## Private local preview

Extract your game ZIP first. In a terminal opened in studio_v2.0, run the following with the folder that directly contains index.html. Use python3 in place of py on macOS or Linux. Python 3.10+ is recommended.

    py preview.py "C:\Games\ORBIT"

The local browser opens a loopback-only page. Ctrl+C stops the server. The URL changes each run, so test persistent saves separately at a stable origin. Use --check for a byte comparison of the served entry. This preview is limited to your computer. Only run trusted builds. It does not connect a remote ChatGPT browser to your PC.

## Automated lab

Requires Node 22+, ffprobe, Playwright and matching Chromium on the test machine. No automatic installations. CHROME_PATH can point to an existing compatible browser executable. Use a fresh evidence folder for every build.

    node test.cjs
    node lab.cjs "C:\Games\ORBIT" "C:\Evidence\ORBIT-v04"

The lab hashes files, checks JS syntax and static HTML/CSS paths, and opens index.html offline. Dynamic assets require runtime coverage. ORBIT V0.4 adds clip duration checks, timed video and portrait checks, hangar, replay and skip. Other games receive entry checks only. The seven targets are simulated desktop and touch viewports. The phone sizes are exploratory. Review PNGs manually for legibility, collisions and animation quality. Listen on a real device. Exit 0 means automated checks completed, 1 means failures, 2 means blocked. Read report.json separately for release status. Keep records.json as a template. Use HYDRA_RECORDS to select a reviewed copy. Attach independent evidence to each gate. Do not check in student data.

## Optional CI

browser-check.yml.example is inactive. Before enabling, review action versions and costs, pin trusted action commits, confirm registry availability and obtain approval. It expects a private game repository with dist/index.html and hydra/lab.cjs plus hydra/records.json. The template uses manual dispatch and five-day evidence retention. No hosted preview, deployments, new accounts, third-party integrations or paid work were enabled.

## Engineering handoff and evidence

Hybrid, Standard. 12 Architecture leads with 11 QA and 05 Programming. Profiles 01–12 informed the workflow changes. The approved scope is a studio candidate only. No game changes. Protect the entire 1.4.2 tree. Verify its manifest, run negative fixtures, then exercise the lab on ORBIT V0.4. Roll back by switching to setup/initial-import. Read start, platform setup, controller, registry, specialist profiles, standards including EDUCATION, factory documentation and Playtest Lab in the inherited core. Library skill used for packaging. edu-game-polish unavailable, educational standards applied. No new game art or effects.

Pilot evidence is in the downloadable pack. Browser execution, dashboard interaction, CI, physical devices, actual listening, student review and release approval remain open. Next test is Chromium on the same machine as the extracted game. The six production workflows are guidance. No new game engine or previously unapproved services are bundled.

## Phase 2: Linux browser fallback
The official Playwright download returned HTTP 403 on December 22, 2026. The director separately approved @sparticuz/chromium@152.0.0 for this test environment. It is a third-party Linux x64 Chromium binary, tested with Playwright 1.62.1. Keep it outside game builds. This is optional and should not be installed on a classroom device. From the studio directory, with Playwright already available:
    npm ci --prefix browser-fallback --ignore-scripts --no-audit --no-fund
    node browser-fallback/run.cjs "/path/to/extracted/game" "/path/to/new/evidence"

The exact dependency lock is included. The installed binary is not included. This is a local test runner, not a publicly hosted preview. Do not use it on other platforms without separate validation.
