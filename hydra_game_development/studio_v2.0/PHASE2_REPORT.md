# HYDRA Phase 2 — ORBIT V0.4 browser pilot
2026-12-22 | Engineering | 12 Architecture, 11 QA, 05 Programmer, 06 UI
Studio v2 RC1 and inherited 1.4.2: production tracker, Playtest Lab and accessibility standards. Library used for artifacts. No game code changes or new gameplay/paid services.
 
**Verified:** Official Playwright installer failed HTTP 403; director separately authorized isolated npm fallback @sparticuz/chromium@152.0.0 after automated review declined the initial attempt. Playwright 1.62.1 + Chromium 152.0.7977.0 launched successfully on Linux x64. The npm lockfile records dependencies. Browser evidence comes from the original V0.4 download, SHA-256 e8e27a66e5ef39a93a6adb15d1721fb671c811e9c8d2e2ad7350e702821444c0.
 
## Test results
- PASS static path/syntax (103 files), eight MP4 audio/video durations, local preview HTTP entry and existing regression tests including 9,900 math items.
- PASS full opening at 1024x768: advance media clock, Commander visible, natural handoff; six additional simulated viewports reached hangar via skip.
- Strict automated matrix 6 PASS, 1 FAIL: Return to title below fold at 1024x768. Separate follow-up successfully scrolled, replayed, skipped and entered embedded First Patrol.
- PASS separate first patrol browser run: hint, pause/resume, extra time, correct answer, 1/15, full shield and 100 points.
- PASS full muted reduced-motion arrival; portrait opacity zero, 247 decoded frames at 10 s, natural hangar handoff.
- First Patrol button within viewport at all seven sizes; Begin training exceeds viewport at exploratory 844x390 landscape phone only.
- Actual audibility, music mix, lip-sync perception, complete campaign, physical hardware and human approval NOT RUN. Shots are automated browser screenshots, not physical-device validation.
 
## Open defects
ORB-UI-01 P2: Open V0.4, finish or skip arrival, observe Return to title below viewport at y=988 on 1024x768. Expected convenient replay access. Scroll then click works; no progression impact. Proposed compact navigation. 
ORB-UI-02 P2: at 844x390 landscape phone, Begin training is partly below fold. Expected primary action visible; first patrol action is visible. Proposed responsive spacing. This is exploratory, not a confirmed supported device.
No code fixes were made because this pilot preserved existing games. Retest on isolated ORBIT branch.
 
## Gate
Browser infrastructure operational in this workspace. ORBIT release remains HOLD. No hosted preview, CI activation or live publishing. Physical device and listener review remain necessary.
