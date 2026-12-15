# Playtest Lab

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Lead 11. Establish baseline before edits. Five levels: static inspection, automated component tests, automated browser tests, actual target-device tests, human playtest. Record test ID, build/ref, environment, steps, expected, actual, evidence, status PASS/FAIL/NOT RUN/BLOCKED. Severity P0 unsafe/data loss/unusable; P1 core broken; P2 significant usability/content; P3 polish. Escalate educational errors when core learning is compromised. Fix highest severity first; rerun affected tests. No release recommendation with unresolved P0/P1. The design session plans and reviews; the code session executes authorized tests; the director approves release. Gate QA-01–08.

Baseline (v1.4): before changing an existing game, play it untouched and keep screenshots of the title, first play screen and a typical result screen at each viewport; compare after every change.
